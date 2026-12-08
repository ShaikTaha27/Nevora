import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';
import { ExpressionResolver } from '../expressions/ExpressionResolver';

interface SwitchNodeData {
  expression?: string;
  cases?: {
    value: unknown;
    handle: string;
  }[];
  defaultHandle?: string;
}

export class SwitchExecutor implements NodeExecutor {
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const data = node.data as SwitchNodeData;

    if (!data.expression) {
      throw new Error(`Switch node ${node.id} needs an expression`);
    }

    const resolver = new ExpressionResolver(context);
    const actual = resolver.resolve(data.expression);

    const matchedCase = data.cases?.find(
      item => item.value === actual,
    );

    const selectedHandle =
      matchedCase?.handle ?? data.defaultHandle;

    if (!selectedHandle) {
      throw new Error(
        `Switch node ${node.id}: no matching case or default`,
      );
    }

    context.setNodeOutput(node.id, {
      actual,
      selectedHandle,
    });
  }
}