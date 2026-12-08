import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

import { PrismaService } from 'src/prisma/prisma.service';
import { ExecutionResultDto } from './dto/execution-results.dto';
import { ExecutionStatus } from './types/execution-status';

@Injectable()
export class ExecutionService {
  constructor(
    private readonly prisma: PrismaService,
    @InjectQueue('workflow-execution')
    private readonly executionQueue: Queue,
  ) {}

  async run(
    workflowId: string,
    input?: unknown,
  ): Promise<ExecutionResultDto> {
    const execution = await this.prisma.execution.create({
      data: {
        workflowId,
        status: ExecutionStatus.PENDING,
        input: input ?? {},
      },
    });

    console.log(`Execution queued: ${execution.id}`);

    try {
      await this.executionQueue.add(
        'execute-workflow',
        {
          workflowId,
          executionId: execution.id,
          input: input ?? {},
        },
        {
          jobId: execution.id,
          attempts: 3,
          backoff: {
            type: 'exponential',
            delay: 2000,
          },
          removeOnComplete: 100,
          removeOnFail: 500,
        },
      );

      return {
        executionId: execution.id,
        status: ExecutionStatus.PENDING,
      };

    } catch (error) {
      const finishedAt = new Date();

      const errorMessage =
        error instanceof Error
          ? error.message
          : String(error);

      const durationMs =
        finishedAt.getTime() -
        execution.startedAt.getTime();

      await this.prisma.execution.update({
        where: { id: execution.id },
        data: {
          status: ExecutionStatus.FAILED,
          error: errorMessage,
          finishedAt,
          durationMs,
        },
      });

      return {
        executionId: execution.id,
        status: ExecutionStatus.FAILED,
        error: errorMessage,
        durationMs,
      };
    }
  }

  async getQueueStats() {
  return this.executionQueue.getJobCounts(
    'waiting',
    'active',
    'completed',
    'failed',
    'delayed',
    'delayed',
  );
  }

  async findAll(workflowId: string) {
    return this.prisma.execution.findMany({
      where: { workflowId },
      include: {
        nodeExecutions: {
          orderBy: { startedAt: 'desc' },
        },
      },
      orderBy: { startedAt: 'desc' },
    });
  }

  async findOne(
    workflowId: string,
    executionId: string,
  ) {
    return this.prisma.execution.findFirst({
      where: {
        id: executionId,
        workflowId,
      },
      include: {
        nodeExecutions: {
          orderBy: { startedAt: 'asc' },
        },
      },
    });
  }
}