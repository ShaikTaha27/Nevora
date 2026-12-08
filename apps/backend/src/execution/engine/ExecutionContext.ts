
export class ExecutionContext {
  private readonly executionId: string;

  private cancelled = false;
  private cancellationReason?: string;

  constructor(executionId: string) {
    this.executionId = executionId;
  }

  private readonly values = new Map<string, unknown>();

  private readonly nodeOutputs = new Map<string, unknown>();

  private previousNodeId: string | null = null;

  private readonly nodeKeys = new Map<string, string>();

  private executionInput: unknown;

  private readonly branchDecisions = new Map<string, boolean>();

  private readonly loopStates = new Map<
    string,
    {
      items: unknown[];
      index: number;
      results: unknown[];
    }
  >();

  // Cancellation
  cancel(reason = 'Execution cancelled'): void {
    this.cancelled = true;
    this.cancellationReason = reason;
  }

  isCancelled(): boolean {
    return this.cancelled;
  }

  throwIfCancelled(): void {
    if (this.cancelled) {
      throw new Error(this.cancellationReason ?? 'Execution cancelled');
    }
  }

  setLoopState(
    nodeId: string,
    state: {
      items: unknown[];
      index: number;
      results: unknown[];
    },
  ): void {
    this.loopStates.set(nodeId, state);
  }

  getLoopState(nodeId: string) {
    return this.loopStates.get(nodeId);
  }

  set(key: string, value: unknown): void {
    this.values.set(key, value);
  }

  get<T>(key: string): T | undefined {
    return this.values.get(key) as T | undefined;
  }

  setNodeOutput(nodeId: string, output: unknown): void {
    this.nodeOutputs.set(nodeId, output);
  }

  getNodeOutput<T>(nodeId: string): T | undefined {
    return this.nodeOutputs.get(nodeId) as T | undefined;
  }

  setPreviousNode(nodeId: string): void {
    this.previousNodeId = nodeId;
  }

  getPreviousNodeId(): string | null {
    return this.previousNodeId;
  }

  getPreviousNodeOutput<T>(): T | undefined {
    if (!this.previousNodeId) {
      return undefined;
    }

    return this.getNodeOutput<T>(this.previousNodeId);
  }

  registerNodeKey(key: string, nodeId: string): void {
    if (this.nodeKeys.has(key)) {
      throw new Error(`Duplicate node key: ${key}`);
    }

    this.nodeKeys.set(key, nodeId);
  }

  getNodeIdByKey(key: string): string | undefined {
    return this.nodeKeys.get(key);
  }

  setExecutionInput(input: unknown): void {
    this.executionInput = input;
  }

  getExecutionInput<T>(): T | undefined {
    return this.executionInput as T | undefined;
  }

  getNodeOutputs(): Record<string, unknown> {
    return Object.fromEntries(this.nodeOutputs);
  }

  getExecutionId(): string {
    return this.executionId;
  }

  setBranchDecision(nodeId: string, decision: boolean): void {
    this.branchDecisions.set(nodeId, decision);
  }

  getBranchDecision(nodeId: string): boolean | undefined {
    return this.branchDecisions.get(nodeId);
  }
}
