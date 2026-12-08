import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';

export class TriggerExecutor
  implements NodeExecutor
{
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const input =
      context.getExecutionInput();

    context.setNodeOutput(
      node.id,
      {
        startedAt: new Date(),
        input,
      },
    );
  }
}