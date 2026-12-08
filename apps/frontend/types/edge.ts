export interface WorkflowEdge {
  id: string;

  workflowId: string;

  sourceNodeId: string;

  targetNodeId: string;

  sourceHandle?: string | null;
}