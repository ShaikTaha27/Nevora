import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

import { 
    WorkflowGraph,
    WorkflowGraphEdge,
    WorkflowGraphNode
 } from "../types/workflow-graph";

@Injectable()
export class WorkflowGraphLoader {
    constructor(private readonly prisma:PrismaService) {}

    async load(workflowId:string,): Promise<WorkflowGraph> {
        const workflow = await this.prisma.workflow.findUnique({
            where: {
                id: workflowId,
            },
            include: {
                nodes: true,
                edges: true
            }
        })

        if (!workflow) {
            throw new Error(`Workflow not found: ${workflowId}`,)
        }

        const nodes: WorkflowGraphNode[] = workflow.nodes.map((node)=>({
            id: node.id,
            type: node.type,
            data: node.data as Record<string, unknown>,
        }))

        const edges: WorkflowGraphEdge[] = workflow.edges.map((edge)=>({
            source: edge.sourceNodeId,
            target: edge.targetNodeId,
            sourceHandle: edge.sourceHandle ?? undefined,
        }))

        return {
            nodes,
            edges
        }
    }
} 