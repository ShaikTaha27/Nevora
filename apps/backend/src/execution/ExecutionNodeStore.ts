import { ExecutionStatus } from "./types/execution-status";
import { WorkflowGraphNode } from "./types/workflow-graph";

export interface ExecutionNodeStore {
  startNode(
    executionId: string,
    node: WorkflowGraphNode,
    input?: unknown,
  ): Promise<string>;

  completeNode(
    executionNodeId: string,
    status: ExecutionStatus,
    output?: unknown,
    error?: string,
    durationMs?: number,
  ): Promise<void>;
}