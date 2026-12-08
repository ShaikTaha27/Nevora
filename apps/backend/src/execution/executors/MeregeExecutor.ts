import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';

interface MergeData {
  strategy?: 'append' | 'combine' | 'first' | 'last';
}

export class MergeExecutor implements NodeExecutor {
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const data = node.data as unknown as MergeData;

    const inputs =
      context.get<unknown[]>(`nodeInputs.${node.id}`) ?? [];

    if (inputs.length === 0) {
      throw new Error(`Merge node ${node.id} received no inputs`);
    }

    let output: unknown;

    switch (data.strategy ?? 'combine') {
      case 'append':
        output = inputs.flatMap(value =>
          Array.isArray(value) ? value : [value],
        );
        break;

      case 'combine': {
        if (
          inputs.some(
            value =>
              typeof value !== 'object' ||
              value === null ||
              Array.isArray(value),
          )
        ) {
          throw new Error('Combine requires object inputs');
        }

        output = Object.assign({}, ...inputs);
        break;
      }

      case 'first':
        output = inputs[0];
        break;

      case 'last':
        output = inputs[inputs.length - 1];
        break;

      default:
        throw new Error('Unsupported merge strategy');
    }

    context.setNodeOutput(node.id, output);
  }
}