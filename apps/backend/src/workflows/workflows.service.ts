import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class WorkflowsService {
  constructor (private prisma: PrismaService) {}

  create(userId: string, name: string, description?: string) {
    return this.prisma.workflow.create({
      data:{
        name,
        description,
        userId
         }
    })
  }

  findAll(userId: string) {
    return this.prisma.workflow.findMany({
      where: {userId},
      orderBy: {createdAt: 'desc'}
    })
  }

  findOne(id: string, userId: string) {
    return this.prisma.workflow.findFirst({
      where: {
        id,
        userId,
      }
    });
  }

  update(id: string, userId: string, name?: string, description?: string) {
    return this.prisma.workflow.updateMany({
      where: {id,userId},

      data:{
        name,
        description
      }
    })
  }

  delete(id: string, userId: string) {
    return this.prisma.workflow.deleteMany({
      where: {
        id,
        userId
      }
    })
  }

async ensureOwnership(
  workflowId: string,
  userId: string,
) {
  const workflow =
    await this.prisma.workflow.findFirst({
      where: {
        id: workflowId,
        userId,
      },
    });

  if (!workflow) {
    throw new NotFoundException(
      'Workflow not found',
    );
  }

  return workflow;
}
}