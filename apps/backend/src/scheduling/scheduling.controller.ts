import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
  NotFoundException,
  Patch
} from '@nestjs/common';

import { SchedulingService } from './scheduling.service';
import { WorkflowsService } from 'src/workflows/workflows.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('scheduling')
@UseGuards(JwtAuthGuard)
export class SchedulingController {
  constructor(
    private readonly schedulingService: SchedulingService,
    private readonly workflowsService: WorkflowsService,
    private readonly prisma: PrismaService,
  ) {}

  @Post(':workflowId')
  async create(
    @Param('workflowId') workflowId: string,
    @Body() body: {
      cronExpression: string;
      timezone?: string;
    },
    @Req() req: any,
  ) {
    await this.workflowsService.ensureOwnership(
      workflowId,
      req.user.userId,
    );

    return this.schedulingService.createSchedule(
      workflowId,
      body.cronExpression,
      body.timezone,
    );
  }

  @Get(':workflowId')
  async findAll(
    @Param('workflowId') workflowId: string,
    @Req() req: any,
  ) {
    await this.workflowsService.ensureOwnership(
      workflowId,
      req.user.userId,
    );

    return this.schedulingService.findAll(workflowId);
  }

  @Delete(':workflowId/:scheduleId')
  async delete(
    @Param('workflowId') workflowId: string,
    @Param('scheduleId') scheduleId: string,
    @Req() req: any,
  ) {
    await this.workflowsService.ensureOwnership(
      workflowId,
      req.user.userId,
    );

    const schedule = await this.prisma.workflowSchedule.findFirst({
      where: {
        id: scheduleId,
        workflowId,
      },
    });

    if (!schedule) {
      throw new NotFoundException('Schedule not found');
    }

    return this.schedulingService.deleteSchedule(scheduleId);
  }
  
  @Patch(':workflowId/:scheduleId')
async update(
  @Param('workflowId') workflowId: string,
  @Param('scheduleId') scheduleId: string,
  @Body() body: {
    cronExpression: string;
    timezone: string;
  },
  @Req() req: any,
) {
  await this.workflowsService.ensureOwnership(workflowId, req.user.userId);

  const schedule = await this.prisma.workflowSchedule.findFirst({
    where: { id: scheduleId, workflowId },
  });

  if (!schedule) throw new NotFoundException('Schedule not found');

  return this.schedulingService.updateSchedule(
    scheduleId,
    body.cronExpression,
    body.timezone,
  );
}

@Patch(':workflowId/:scheduleId/active')
async setActive(
  @Param('workflowId') workflowId: string,
  @Param('scheduleId') scheduleId: string,
  @Body() body: { active: boolean },
  @Req() req: any,
) {
  await this.workflowsService.ensureOwnership(workflowId, req.user.userId);

  const schedule = await this.prisma.workflowSchedule.findFirst({
    where: { id: scheduleId, workflowId },
  });

  if (!schedule) throw new NotFoundException('Schedule not found');

  return this.schedulingService.setActive(scheduleId, body.active);
}
}