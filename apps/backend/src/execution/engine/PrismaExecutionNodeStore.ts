import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';

import { ExecutionStatus } from '../types/execution-status';
import { WorkflowGraphNode } from '../types/workflow-graph';
import { ExecutionNodeStore } from '../ExecutionNodeStore';

@Injectable()
export class PrismaExecutionNodeStore
  implements ExecutionNodeStore
{
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async startNode(
    executionId: string,
    node: WorkflowGraphNode,
    input?: unknown,
  ): Promise<string> {
    const executionNode =
      await this.prisma.executionNode.create({
        data: {
          executionId,
          nodeId: node.id,
          nodeType: node.type,
          status: ExecutionStatus.RUNNING,
          input:
            input === undefined
                ?undefined
                :(input as any)
          
        },
      });

    return executionNode.id;
  }

  async completeNode(
    executionNodeId: string,
    status: ExecutionStatus,
    output?: unknown,
    error?: string,
    durationMs?: number,
  ): Promise<void> {
    await this.prisma.executionNode.update({
      where: {
        id: executionNodeId,
      },
      data: {
        status,
        output:
          output === undefined
            ? undefined
            : (output as any),
        error,
        finishedAt: new Date(),
        durationMs,
      },
    });
  }
}