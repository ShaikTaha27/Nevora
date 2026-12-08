import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  Delete,
  Put
} from '@nestjs/common';

import { WorkflowEdgesService } from './workflow-edges.service';
import { CreateWorkflowEdgeDto } from './dto/create-workflow-edge.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('workflow-edges')
@UseGuards(JwtAuthGuard)
export class WorkflowEdgesController {
  constructor(
    private workflowEdgesService: WorkflowEdgesService,
  ) {}

  @Post()
  create(
    @Body() dto: CreateWorkflowEdgeDto,
  ) {
    return this.workflowEdgesService.create(dto);
  }

  @Get('workflow/:workflowId')
  findByWorkflow(
    @Param('workflowId') workflowId: string,
  ) {
    return this.workflowEdgesService.findByWorkflow(
      workflowId,
    );
  }

  @Delete(':edgeId')
  delete(
  @Param('edgeId') edgeId: string,
  ) {
  return this.workflowEdgesService.delete(edgeId);
  }

  @Put(':edgeId')
update(
  @Param('edgeId') edgeId: string,
  @Body() dto: {
    sourceNodeId: string;
    targetNodeId: string;
    sourceHandle?: string | null;
  },
) {
  return this.workflowEdgesService.update(edgeId, dto);
}
}
