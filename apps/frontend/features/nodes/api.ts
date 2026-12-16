import {api} from '@/lib/api'

export function getWorkflowNodes(workflowId:string){
    return api.get(`/workflow-nodes/workflow/${workflowId}`)
}

export function createNode(workflowId:string, type: string, label:string) {
    return api.post('/workflow-nodes', {workflowId,
        type,

        positionX: 100,
        positionY: 100,

        data:{
            label,
        }
    })
}

export function updateNodePosition(
  nodeId: string,
  positionX: number,
  positionY: number,
    ) {
        return api.patch(
            `/workflow-nodes/${nodeId}/position`,
            {
            positionX,
            positionY,
            },
        );
        }

export function updateNodeData(nodeId: string, data:{
    label?: string,
    url?: string
    key?: string
    expression?: string
    method?: string,
    equals?: unknown;
    prompt?: string;
    systemPrompt?: string;
    temperature?: number;
    maxTokens?: number;
    cases?: { value: unknown; handle: string }[];defaultHandle?: string;
}){
    return api.patch(`/workflow-nodes/${nodeId}/data`,
        data
            
        
    )
}

export function deleteNode(nodeId: string) {
    return api.delete(`/workflow-nodes/${nodeId}`);
}

export function deleteEdge(edgeId: string) {
  return api.delete(`/workflow-edges/${edgeId}`);
}
