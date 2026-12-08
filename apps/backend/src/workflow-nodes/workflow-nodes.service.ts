import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class WorkflowNodesService {
  constructor (private prisma:PrismaService,) {}

  create(dto:{
    workflowId: string;
    type: string;
    positionX: number;
    positionY: number;
    data: any;
  }){
    return this.prisma.workflowNode.create({data:dto})
  }

  async deleteNode(nodeId: string) {
    const node = await this.prisma.workflowNode.findUnique({
      where: {id:nodeId},
    });

    if(!node) {
      throw new NotFoundException('Workflow node not found')
    }

    return this.prisma.$transaction([
      this.prisma.workflowEdge.deleteMany({
        where: {
          OR: [
            {sourceNodeId: nodeId},
            {targetNodeId: nodeId},
          ],
        }
      }),
      this.prisma.workflowNode.delete({
        where: {id:nodeId},
      })
    ])
  }

  findWorkflow(workflowId: string) {
    return this.prisma.workflowNode.findMany({
      where:{
        workflowId
      }
    })
  }
  

  updatePosition(
  nodeId: string,
  positionX: number,
  positionY: number,
) {
  return this.prisma.workflowNode.update({
    where: {
      id: nodeId,
    },
    data: {
      positionX,
      positionY,
    },
  });
}
  async updateData(
  nodeId: string,
  data: { 
    label?: string ;
    url?: string
    Key?: string;
    expression?: string,
    method?: string,
  },
) {
  const node =
    await this.prisma.workflowNode.findUnique({
      where: {
        id: nodeId,
      }
    });

    if (!node) {
      throw new Error(
        `Workflow node not found ${nodeId}`,
      )
    }

    const currentData = typeof node.data === 'object' &&
      node.data !== null
        ? node.data
        :{};



  return this.prisma.workflowNode.update({
    where: {
      id: nodeId,
    },
    data: {
      data: {
        ...currentData,
        ...data,
      },
    },
  });
}



}