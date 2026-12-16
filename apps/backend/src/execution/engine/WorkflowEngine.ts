
import { WorkflowGraph } from '../types/workflow-graph';
import { GraphUtils } from './GraphUtils';
import { ExecutionContext } from './ExecutionContext';
import { ExecutionNodeStore } from '../ExecutionNodeStore';
import { ExecutionStatus } from '../types/execution-status';
import { NodeExecutor } from './NodeExecutor';

export class WorkflowEngine {
  constructor(
    private readonly graph: WorkflowGraph,
    private readonly nodeStore: ExecutionNodeStore,
    private readonly executionId: string,
    private readonly executorRegistry: Record<string, NodeExecutor>,

  ) {}

  async execute(input?: unknown) {
    GraphUtils.validateGraph(this.graph);

    const context = new ExecutionContext(this.executionId);
    context.setExecutionInput(input);

    const completed = new Set<string>();
    const skipped = new Set<string>();
    const failed = new Set<string>();
    const errors: Record<string, string> = {};

    const activeEdges = new Set<number>();
    const inactiveEdges = new Set<number>();

    for (const node of this.graph.nodes) {
      const key = node.data?.key;

      if (typeof key === 'string' && key.length > 0) {
        context.registerNodeKey(key, node.id);
      }
    }

    const startNode = GraphUtils.findStartNode(this.graph);

    if (!startNode) {
      throw new Error('Workflow has no starting node');
    }

    const incoming = (nodeId: string) =>
      this.graph.edges
        .map((edge, index) => ({ edge, index }))
        .filter(item => item.edge.target === nodeId);

    const outgoing = (nodeId: string) =>
      this.graph.edges
        .map((edge, index) => ({ edge, index }))
        .filter(item => item.edge.source === nodeId);

    const pending = new Set(this.graph.nodes.map(node => node.id));

    const settings = (this.graph as WorkflowGraph & {
      settings?: {
        errorPolicy?: 'stop' | 'continue';
        concurrencyLimit?: number;
      };
    }).settings;

    const errorPolicy = settings?.errorPolicy ?? 'stop';

    const concurrencyLimit = Math.max(
      1,
      Math.floor(settings?.concurrencyLimit ?? 5),
    );

    const findLoopBody = (loopNodeId: string) => {
      const loopEnd = this.graph.nodes.find(node => {
        const data = node.data as { loopNodeId?: string };

        return node.type === 'loopEnd' &&
          data.loopNodeId === loopNodeId;
      });

      if (!loopEnd) {
        throw new Error(`Loop ${loopNodeId} has no matching Loop End`);
      }

      const body = new Set<string>();

      const queue = outgoing(loopNodeId)
        .filter(({ edge }) => edge.sourceHandle === 'loop')
        .map(({ edge }) => edge.target);

      while (queue.length > 0) {
        const currentId = queue.shift()!;

        if (currentId === loopEnd.id || body.has(currentId)) {
          continue;
        }

        body.add(currentId);

        for (const { edge } of outgoing(currentId)) {
          queue.push(edge.target);
        }
      }

      if (body.size === 0) {
        throw new Error(`Loop ${loopNodeId} has an empty body`);
      }

      return { body, loopEnd };
    };

    const propagateSkipped = () => {
      let changed = true;

      while (changed) {
        changed = false;

        for (const node of this.graph.nodes) {
          if (!pending.has(node.id)) continue;

          const edges = incoming(node.id);

          const resolved = edges.every(({ index }) =>
            activeEdges.has(index) || inactiveEdges.has(index),
          );

          const hasActive = edges.some(({ index }) =>
            activeEdges.has(index),
          );

          if (resolved && !hasActive) {
            pending.delete(node.id);
            skipped.add(node.id);

            for (const { index } of outgoing(node.id)) {
              inactiveEdges.add(index);
            }

            changed = true;
          }
        }
      }
    };

    while (pending.size > 0) {
      context.throwIfCancelled();

      propagateSkipped();

      const ready = this.graph.nodes.filter(node => {
        if (!pending.has(node.id)) return false;

        const edges = incoming(node.id);

        return edges.every(({ index, edge }) =>
          inactiveEdges.has(index) ||
          (activeEdges.has(index) && completed.has(edge.source)),
        );
      });

      if (ready.length === 0) {
        if (pending.size === 0) break;

        throw new Error(
          `Workflow blocked or contains a cycle. Unresolved nodes: ${[...pending].join(', ')}`,
        );
      }

      // Execute only a limited batch of ready nodes.
      const batch = ready.slice(0, concurrencyLimit);

      const results = await Promise.allSettled(
        batch.map(async node => {
          context.throwIfCancelled();

          const executor = this.executorRegistry[node.type];

          if (!executor) {
            throw new Error(
              `No executor registered for node type: ${node.type}`,
            );
          }

          const previousOutputs = incoming(node.id)
            .filter(({ index }) => activeEdges.has(index))
            .map(({ edge }) => context.getNodeOutput(edge.source));

          let executionNodeId: string | undefined;
          const startedAt = Date.now();

          try {
            executionNodeId = await this.nodeStore.startNode(
              context.getExecutionId(),
              node,
              previousOutputs,
            );

            context.set(`nodeInputs.${node.id}`, previousOutputs);

            const policy = node.data as {
              retries?: number;
              timeoutMs?: number;
            };

            const retries = Math.max(
              0,
              Math.floor(policy.retries ?? 0),
            );

            const timeoutMs = Math.max(
              0,
              policy.timeoutMs ?? 0,
            );

            let attempt = 0;

            while (true) {
              let timer: ReturnType<typeof setTimeout> | undefined;

              try {
                context.throwIfCancelled();

                const execution = executor.execute(node, context);

                if (timeoutMs > 0) {
                  await Promise.race([
                    execution,
                    new Promise<never>((_, reject) => {
                      timer = setTimeout(
                        () => reject(
                          new Error(
                            `Node ${node.id} timed out after ${timeoutMs}ms`,
                          ),
                        ),
                        timeoutMs,
                      );
                    }),
                  ]);
                } else {
                  await execution;
                }

                break;
              } catch (error) {
                if (attempt >= retries) {
                  throw error;
                }

                attempt++;
              } finally {
                if (timer) clearTimeout(timer);
              }
            }

            const output = context.getNodeOutput(node.id);

            // IF and Switch branching
            if (node.type === 'if' || node.type === 'switch') {
              let selectedHandle: string | undefined;

              if (node.type === 'if') {
                const decision = context.getBranchDecision(node.id);

                if (decision === undefined) {
                  throw new Error(
                    `IF node ${node.id} produced no decision`,
                  );
                }

                selectedHandle = decision ? 'true' : 'false';
              } else {
                selectedHandle = (
                  output as { selectedHandle?: string } | undefined
                )?.selectedHandle;
              }

              if (!selectedHandle) {
                throw new Error(
                  `No branch selected by node ${node.id}`,
                );
              }

              for (const { edge, index } of outgoing(node.id)) {
                if (edge.sourceHandle === selectedHandle) {
                  activeEdges.add(index);
                } else {
                  inactiveEdges.add(index);
                }
              }

            // Loop branching
            } else if (node.type === 'loop') {
              const state = context.getLoopState(node.id);

              if (!state) {
                throw new Error(`Loop ${node.id} has no loop state`);
              }

              for (const { edge, index } of outgoing(node.id)) {
                if (
                  state.items.length > 0
                    ? edge.sourceHandle === 'loop'
                    : edge.sourceHandle === 'done'
                ) {
                  activeEdges.add(index);
                } else {
                  inactiveEdges.add(index);
                }
              }

              if (state.items.length === 0) {
                context.setNodeOutput(node.id, {
                  totalItems: 0,
                  results: [],
                });
              }

            // Loop End
            } else if (node.type === 'loopEnd') {
              const data = node.data as { loopNodeId?: string };
              const loopNodeId = data.loopNodeId;

              if (!loopNodeId) {
                throw new Error(
                  `Loop End ${node.id} has no loopNodeId`,
                );
              }

              const state = context.getLoopState(loopNodeId);

              if (!state) {
                throw new Error(
                  `Loop state ${loopNodeId} not found`,
                );
              }

              const { body, loopEnd } = findLoopBody(loopNodeId);

              const iterationOutput: Record<string, unknown> = {};

              for (const bodyNodeId of body) {
                iterationOutput[bodyNodeId] =
                  context.getNodeOutput(bodyNodeId);
              }

              state.results.push(iterationOutput);

              if (state.index + 1 < state.items.length) {
                state.index++;

                context.set(
                  `loop.${loopNodeId}.item`,
                  state.items[state.index],
                );

                const resetNodes = new Set([
                  ...body,
                  loopEnd.id,
                ]);

                for (const id of resetNodes) {
                  completed.delete(id);
                  skipped.delete(id);
                  pending.add(id);
                }

                for (
                  let i = 0;
                  i < this.graph.edges.length;
                  i++
                ) {
                  const edge = this.graph.edges[i];

                  if (
                    resetNodes.has(edge.source) ||
                    resetNodes.has(edge.target)
                  ) {
                    activeEdges.delete(i);
                    inactiveEdges.delete(i);
                  }
                }

                for (const { edge, index } of outgoing(loopNodeId)) {
                  if (edge.sourceHandle === 'loop') {
                    activeEdges.add(index);
                  }
                }

              } else {
                completed.add(node.id);
                pending.delete(node.id);

                context.setNodeOutput(loopNodeId, {
                  totalItems: state.items.length,
                  results: state.results,
                });

                for (const { edge, index } of outgoing(loopNodeId)) {
                  if (edge.sourceHandle === 'done') {
                    activeEdges.add(index);
                    inactiveEdges.delete(index);
                  } else if (edge.sourceHandle === 'loop') {
                    activeEdges.delete(index);
                    inactiveEdges.add(index);
                  }
                }
              }

            } else {
              for (const { index } of outgoing(node.id)) {
                activeEdges.add(index);
              }
            }

            await this.nodeStore.completeNode(
              executionNodeId,
              ExecutionStatus.SUCCESS,
              context.getNodeOutput(node.id),
              undefined,
              Date.now() - startedAt,
            );

            if (node.type !== 'loopEnd') {
              completed.add(node.id);
              pending.delete(node.id);
            }

          } catch (error) {
            if (executionNodeId) {
              await this.nodeStore.completeNode(
                executionNodeId,
                ExecutionStatus.FAILED,
                undefined,
                error instanceof Error
                  ? error.message
                  : String(error),
                Date.now() - startedAt,
              );
            }

            throw error;
          }
        }),
      );

      // Stop / Continue error policies
      for (let i = 0; i < results.length; i++) {
        const result = results[i];

        if (result.status !== 'rejected') continue;

        const node = batch[i];

        const message =
          result.reason instanceof Error
            ? result.reason.message
            : String(result.reason);

        failed.add(node.id);
        errors[node.id] = message;

        pending.delete(node.id);

        for (const { index } of outgoing(node.id)) {
          inactiveEdges.add(index);
        }

        if (errorPolicy === 'stop') {
          throw result.reason;
        }
      }
    }

    context.set('execution.failedNodes', [...failed]);
    context.set('execution.skippedNodes', [...skipped]);
    context.set('execution.errors', errors);
    context.set(
      'execution.status',
      failed.size > 0 ? 'partial' : 'success',
    );

    console.log('Execution completed:', context);

    return context;
  }
}
