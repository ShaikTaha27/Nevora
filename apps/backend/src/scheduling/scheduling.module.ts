import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';

import { SchedulingService } from './scheduling.service';
import { SchedulingController } from './scheduling.controller';
import { ScheduleProcessor } from './schedule.processor';

import { PrismaService } from 'src/prisma/prisma.service';
import { ExecutionModule } from 'src/execution/execution.module';
import { WorkflowsModule } from 'src/workflows/workflows.module';

@Module({
  imports: [
    ExecutionModule,
    WorkflowsModule,
    BullModule.registerQueue({
      name: 'workflow-schedules',
    }),
  ],
  providers: [
    SchedulingService,
    ScheduleProcessor,
    PrismaService,
  ],
  controllers: [SchedulingController],
})
export class SchedulingModule {}