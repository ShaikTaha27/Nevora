export interface ExecutionNode {
  id: string;
  nodeId: string;
  nodeType: string;
  status: string;

  input?: unknown;
  output?: unknown;
  error?: string;

  startedAt: string;
  finishedAt?: string;
  durationMs?: number;
}

export interface Execution {
  id: string;
  workflowId: string;
  status: string;

  input?: unknown;
  output?: unknown;
  error?: string;

  startedAt: string;
  finishedAt?: string;
  durationMs?: number;

  nodeExecutions: ExecutionNode[];
}