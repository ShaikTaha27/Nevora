
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

import { PrismaService } from 'src/prisma/prisma.service';
import { WorkflowGraphLoader } from './graph/WorkflowGraphLoader';
import { WorkflowEngine } from './engine/WorkflowEngine';
import { PrismaExecutionNodeStore } from './engine/PrismaExecutionNodeStore';
import { ExecutionStatus } from './types/execution-status';
import { serializeExecutionValue } from './utils/serialize-execution-value';
import { AiService } from 'src/ai/ai.service';
import { executorRegistry } from './registry/executor-registry';

interface ExecutionJob {
  workflowId: string;
  executionId: string;
  input?: unknown;
}

@Processor('workflow-execution')
export class ExecutionProcessor extends WorkerHost {
  constructor(
    private readonly prisma: PrismaService,
    private readonly graphLoader: WorkflowGraphLoader,
    private readonly nodeStore: PrismaExecutionNodeStore,
    private readonly aiService: AiService,
  ) {
    super();
  }

  async process(job: Job<ExecutionJob>) {
    const { workflowId, executionId, input } = job.data;

    console.log(`Processing execution: ${executionId}`);

    const execution = await this.prisma.execution.findUnique({
      where: { id: executionId },
    });

    if (!execution) {
      throw new Error(`Execution ${executionId} not found`);
    }

    await this.prisma.execution.update({
      where: { id: executionId },
      data: {
        status: ExecutionStatus.RUNNING,
        finishedAt: null,
        error: null,
      },
    });

    try {
      const graph = await this.graphLoader.load(workflowId);

      const engine = new WorkflowEngine(
        graph,
        this.nodeStore,
        executionId,
        executorRegistry(this.aiService)
      );

      const context = await engine.execute(input);

      const output = serializeExecutionValue(
        context.getNodeOutputs(),
      );

      const finishedAt = new Date();

      await this.prisma.execution.update({
        where: { id: executionId },
        data: {
          status: ExecutionStatus.SUCCESS,
          output: output as any,
          error: null,
          finishedAt,
          durationMs:
            finishedAt.getTime() -
            execution.startedAt.getTime(),
        },
      });

      return output;
    } catch (error) {
      const finishedAt = new Date();

      const errorMessage =
        error instanceof Error
          ? error.message
          : String(error);

      const maxAttempts = job.opts.attempts ?? 1;

      const isFinalAttempt =
        job.attemptsMade + 1 >= maxAttempts;

      await this.prisma.execution.update({
        where: { id: executionId },
        data: {
          status: isFinalAttempt
            ? ExecutionStatus.FAILED
            : ExecutionStatus.PENDING,

          error: errorMessage,

          finishedAt: isFinalAttempt
            ? finishedAt
            : null,

          durationMs: isFinalAttempt
            ? finishedAt.getTime() -
              execution.startedAt.getTime()
            : null,
        },
      });

      throw error;
    }
  }
}
