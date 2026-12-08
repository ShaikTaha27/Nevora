import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';
import { ExpressionResolver } from '../expressions/ExpressionResolver';

interface LoopData {
  expression: string;
}

export class LoopExecutor implements NodeExecutor {
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const data = node.data as unknown as LoopData;

    if (!data.expression) {
      throw new Error('Loop requires an expression');
    }

    const resolver = new ExpressionResolver(context);
    const items = resolver.resolve(data.expression);

    if (!Array.isArray(items)) {
      throw new Error('Loop expression must return an array');
    }

    context.setLoopState(node.id, {
      items,
      index: 0,
      results: [],
    });
    if (items.length > 0) {
        context.set(`loop.${node.id}.item`, items[0])
    }

    context.setNodeOutput(node.id, {
      totalItems: items.length,
      items,
    });
  }
}