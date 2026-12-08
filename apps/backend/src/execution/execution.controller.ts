import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards } from '@nestjs/common';
import { ExecutionService } from './execution.service';
import { CreateExecutionDto } from './dto/create-execution.dto';
import { UpdateExecutionDto } from './dto/update-execution.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { WorkflowsService } from 'src/workflows/workflows.service';

@Controller('execution')
@UseGuards(JwtAuthGuard)
export class ExecutionController {
  constructor(private readonly executionService: ExecutionService,
    private readonly workflowsService: WorkflowsService,
  ) {}

  @Post(':workflowId/run')
  async run(
    @Param('workflowId') workflowId: string,
    @Body() input: unknown,
    @Req() req: any,
  ) {
    await this.workflowsService.ensureOwnership(
      workflowId,
      req.user.userId,
    );

  return this.executionService.run(
    workflowId,
    input,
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

  return this.executionService.findAll(
    workflowId,
  );
}

@Get('queue/stats')
async getQueueStats() {
  return this.executionService.getQueueStats();
}



@Get(':workflowId/:executionId')
async findOne(
  @Param('workflowId') workflowId: string,
  @Param('executionId') executionId: string,
  @Req() req: any,
) {
  await this.workflowsService.ensureOwnership(
    workflowId,
    req.user.userId,
  );

  return this.executionService.findOne(
    workflowId,
    executionId,
  );
}
}
