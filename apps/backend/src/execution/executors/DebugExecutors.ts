import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';
import { ExpressionResolver } from '../expressions/ExpressionResolver';

interface DebugNodeData {
  expression?: string;
}

export class DebugExecutor
  implements NodeExecutor
{
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const data =
      node.data as DebugNodeData;

    if (!data.expression) {
      throw new Error(
        `Debug node ${node.id} is missing an expression`,
      );
    }

    const resolver =
      new ExpressionResolver(context);

    const result =
      resolver.resolve(
        data.expression,
      );

    console.log(
      'Resolved expression:',
      result,
    );

    context.setNodeOutput(
      node.id,
      result,
    );
  }
}