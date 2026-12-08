export interface WorkflowGraphNode {
    id: string;
    type: string;
    data: Record<string, unknown>
}

export interface WorkflowGraphEdge {
    source: string;
    target: string;
    sourceHandle?: string; 
}

export interface WorkflowGraph{
    nodes: WorkflowGraphNode[]
    edges: WorkflowGraphEdge[]
}