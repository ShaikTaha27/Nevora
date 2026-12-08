import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';

export class LoopEndExecutor implements NodeExecutor {
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const loopNodeId = node.data.loopNodeId;

    if (typeof loopNodeId !== 'string') {
      throw new Error('Loop End requires a loopNodeId');
    }

    context.setNodeOutput(node.id, {
      completed: true,
      loopNodeId,
    });
  }
}