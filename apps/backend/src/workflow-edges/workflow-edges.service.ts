import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WorkflowEdgesService {
  constructor(
    private prisma: PrismaService,
  ) {}

  create(dto: {
    workflowId: string;
    sourceNodeId: string;
    targetNodeId: string;
    sourceHandle?: string,
  }) {
    return this.prisma.workflowEdge.create({
      data: dto,
    });
  }

  findByWorkflow(workflowId: string) {
    return this.prisma.workflowEdge.findMany({
      where: {
        workflowId,
      },
    });
  }

  delete(edgeId: string) {
  return this.prisma.workflowEdge.delete({
    where: {
      id: edgeId,
    },
  });
}

update(
  edgeId: string,
  dto: {
    sourceNodeId: string;
    targetNodeId: string;
    sourceHandle?: string | null;
  },
) {
  return this.prisma.workflowEdge.update({
    where: {
      id: edgeId,
    },
    data: dto,
  });
}

}