import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

import { PrismaService } from 'src/prisma/prisma.service';
import { ExecutionService } from 'src/execution/execution.service';

interface ScheduleJob {
  workflowId: string;
  scheduleId: string;
}

@Processor('workflow-schedules')
export class ScheduleProcessor extends WorkerHost {
  constructor(
    private readonly prisma: PrismaService,
    private readonly executionService: ExecutionService,
  ) {
    super();
  }

  async process(job: Job<ScheduleJob>) {
    const { workflowId, scheduleId } = job.data;

    const schedule = await this.prisma.workflowSchedule.findUnique({
      where: { id: scheduleId },
    });

    if (!schedule || !schedule.active) {
      return;
    }

    await this.executionService.run(workflowId);
  }
}