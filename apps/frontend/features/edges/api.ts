import { api } from '@/lib/api';

export function getWorkflowEdges(
  workflowId: string,
) {
  return api.get(
    `/workflow-edges/workflow/${workflowId}`,
  );
}

export function createEdge(
  workflowId: string,
  sourceNodeId: string,
  targetNodeId: string,
  sourceHandle?: string | null,
) {
  return api.post('/workflow-edges', {
    workflowId,
    sourceNodeId,
    targetNodeId,
    sourceHandle,
  });
  
}

export function deleteEdge(edgeId: string) {
  return api.delete(`/workflow-edges/${edgeId}`);
}

export function updateEdge(
  edgeId: string,
  sourceNodeId: string,
  targetNodeId: string,
  sourceHandle?: string | null,
) {
  return api.put(`/workflow-edges/${edgeId}`, {
    sourceNodeId,
    targetNodeId,
    sourceHandle,
  });
}