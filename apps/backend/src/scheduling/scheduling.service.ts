import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SchedulingService {
  constructor(
    private readonly prisma: PrismaService,

    @InjectQueue('workflow-schedules')
    private readonly scheduleQueue: Queue,
  ) {}

  async createSchedule(
    workflowId: string,
    cronExpression: string,
    timezone = 'UTC',
  ) {
    const schedule = await this.prisma.workflowSchedule.create({
      data: {
        workflowId,
        cronExpression,
        timezone,
      },
    });

    try {
      await this.scheduleQueue.upsertJobScheduler(
        schedule.id,
        {
          pattern: cronExpression,
          tz: timezone,
        },
        {
          name: 'scheduled-workflow',
          data: {
            workflowId,
            scheduleId: schedule.id,
          },
        },
      );

      return schedule;
    } catch (error) {
      await this.prisma.workflowSchedule.delete({
        where: { id: schedule.id },
      });

      throw error;
    }
  }

  async findAll(workflowId: string) {
    return this.prisma.workflowSchedule.findMany({
      where: { workflowId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deleteSchedule(scheduleId: string) {
    await this.scheduleQueue.removeJobScheduler(scheduleId);

    return this.prisma.workflowSchedule.delete({
      where: { id: scheduleId },
    });
  }

  async updateSchedule(
  scheduleId: string,
  cronExpression: string,
  timezone: string,
) {
  const schedule = await this.prisma.workflowSchedule.update({
    where: { id: scheduleId },
    data: { cronExpression, timezone },
  });

  if (schedule.active) {
    await this.scheduleQueue.upsertJobScheduler(
      schedule.id,
      {
        pattern: cronExpression,
        tz: timezone,
      },
      {
        name: 'scheduled-workflow',
        data: {
          workflowId: schedule.workflowId,
          scheduleId: schedule.id,
        },
      },
    );
  }

  return schedule;
}

async setActive(scheduleId: string, active: boolean) {
  const schedule = await this.prisma.workflowSchedule.findUnique({
    where: { id: scheduleId },
  });

  if (!schedule) {
    throw new Error('Schedule not found');
  }

  if (active) {
    await this.scheduleQueue.upsertJobScheduler(
      schedule.id,
      {
        pattern: schedule.cronExpression,
        tz: schedule.timezone,
      },
      {
        name: 'scheduled-workflow',
        data: {
          workflowId: schedule.workflowId,
          scheduleId: schedule.id,
        },
      },
    );
  } else {
    await this.scheduleQueue.removeJobScheduler(schedule.id);
  }

  return this.prisma.workflowSchedule.update({
    where: { id: scheduleId },
    data: { active },
  });
}
}