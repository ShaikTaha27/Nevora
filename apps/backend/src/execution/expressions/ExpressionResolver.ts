import { ExecutionContext } from '../engine/ExecutionContext';

export class ExpressionResolver {
  constructor(
    private readonly context: ExecutionContext,
  ) {}

  resolve(
    expression: string,
  ): unknown {
    const match =
      expression.match(
        /^\{\{\s*([a-zA-Z0-9_-]+)((?:\.[a-zA-Z0-9_-]+)*)\s*\}\}$/,
      );

    if (!match) {
      throw new Error(
        `Invalid expression: ${expression}`,
      );
    }

    const nodeKey = match[1];

    const path =
      match[2]
        ? match[2]
            .split('.')
            .filter(Boolean)
        : [];

    const nodeOutput =
      this.findNodeOutputByKey(
        nodeKey,
      );

    if (
      nodeOutput === undefined
    ) {
      throw new Error(
        `No output found for node key: ${nodeKey}`,
      );
    }

    return this.readPath(
      nodeOutput,
      path,
    );
  }

  private findNodeOutputByKey(
    nodeKey: string,
  ): unknown {
    const nodeId =
      this.context.getNodeIdByKey(
        nodeKey,
      );

    if (!nodeId) {
      throw new Error(
        `Unknown node key: ${nodeKey}`,
      );
    }

    return this.context.getNodeOutput(
      nodeId,
    );
  }

  private readPath(
    value: unknown,
    path: string[],
  ): unknown {
    let current: unknown = value;

    for (const segment of path) {
      if (
        current === null ||
        current === undefined ||
        typeof current !== 'object'
      ) {
        return undefined;
      }

      current = (
        current as Record<
          string,
          unknown
        >
      )[segment];
    }

    return current;
  }
}