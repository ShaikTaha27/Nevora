import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';
import { ExpressionResolver } from '../expressions/ExpressionResolver';

interface IfNodeData {
  expression?: string;
  equals?: unknown;
}

export class IfExecutor
  implements NodeExecutor
{
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const data =
      node.data as IfNodeData;

    if (!data.expression) {
      throw new Error(
        `IF node ${node.id} is missing an expression`,
      );
    }

    if (data.equals === undefined) {
      throw new Error(
        `IF node ${node.id} is missing a comparison value`,
      );
    }

    const resolver =
      new ExpressionResolver(context);

    const actual =
      resolver.resolve(
        data.expression,
      );

    const result =
      actual === data.equals;

    context.setBranchDecision(
      node.id,
      result,
    );

    context.setNodeOutput(
      node.id,
      {
        actual,
        expected: data.equals,
        result,
      },
    );
  }
}