import { WorkflowGraphNode } from "../types/workflow-graph";
import { ExecutionContext } from "./ExecutionContext";

export interface NodeExecutor {
  execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void>;
}