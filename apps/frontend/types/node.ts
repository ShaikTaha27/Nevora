export interface WorkflowNode {
  id: string;

  workflowId: string;

  type: string;

  positionX: number;
  positionY: number;

  data: {
    label: string;
    url?: string
  };
}