import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';
import { ExpressionResolver } from '../expressions/ExpressionResolver';

interface TransformData {
  operation: 'map' | 'filter' | 'reshape';
  expression: string;
  fields?: string[];
  field?: string;
  operator?: 'equals' | 'notEquals' | 'greaterThan' | 'lessThan';
  value?: unknown;
  mapping?: Record<string, string>;
}

export class TransformExecutor implements NodeExecutor {
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const data = node.data as unknown as TransformData;

    if (!data.expression) {
      throw new Error('Transform requires an expression');
    }

    const resolver = new ExpressionResolver(context);
    const input = resolver.resolve(data.expression);

    let output: unknown;

    switch (data.operation) {
      case 'map': {
        if (!Array.isArray(input)) {
          throw new Error('Map requires an array');
        }

        output = input.map(item => {
          if (!data.fields) return item;

          return Object.fromEntries(
            data.fields.map(field => [
              field,
              item?.[field],
            ]),
          );
        });

        break;
      }

      case 'filter': {
        if (!Array.isArray(input) || !data.field) {
          throw new Error('Filter requires an array and field');
        }

        output = input.filter(item => {
          const actual = item?.[data.field!];

          switch (data.operator) {
            case 'equals':
              return actual === data.value;
            case 'notEquals':
              return actual !== data.value;
            case 'greaterThan':
              return actual > (data.value as number);
            case 'lessThan':
              return actual < (data.value as number);
            default:
              throw new Error('Invalid filter operator');
          }
        });

        break;
      }

      case 'reshape': {
        if (!data.mapping || typeof input !== 'object' || input === null) {
          throw new Error('Reshape requires an object and mapping');
        }

        const reshape = (item: Record<string, unknown>) =>
          Object.fromEntries(
            Object.entries(data.mapping!).map(([key, source]) => [
              key,
              item[source],
            ]),
          );

        output = Array.isArray(input)
          ? input.map(reshape)
          : reshape(input as Record<string, unknown>);

        break;
      }

      default:
        throw new Error('Unsupported transform operation');
    }

    context.setNodeOutput(node.id, output);
  }
}