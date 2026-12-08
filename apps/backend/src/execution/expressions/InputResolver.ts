import { ExecutionContext } from '../engine/ExecutionContext';
import { ExpressionResolver } from './ExpressionResolver';

export class InputResolver {
  private readonly expressionResolver: ExpressionResolver;

  constructor(
    private readonly context: ExecutionContext,
  ) {
    this.expressionResolver =
      new ExpressionResolver(context);
  }

  resolveString(
    value: string,
  ): string {
    const expressionPattern =
      /\{\{\s*([a-zA-Z0-9_-]+)((?:\.[a-zA-Z0-9_-]+)*)\s*\}\}/g;

    return value.replace(
      expressionPattern,
      (expression) => {
        const resolved =
          this.expressionResolver.resolve(
            expression,
          );

        if (
          resolved === undefined ||
          resolved === null
        ) {
          return '';
        }

        return String(resolved);
      },
    );
  }
}