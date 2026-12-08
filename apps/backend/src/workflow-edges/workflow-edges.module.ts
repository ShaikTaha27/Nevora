import { Module } from '@nestjs/common';
import { WorkflowEdgesService } from './workflow-edges.service';
import { WorkflowEdgesController } from './workflow-edges.controller';

@Module({
  controllers: [WorkflowEdgesController],
  providers: [WorkflowEdgesService],
})
export class WorkflowEdgesModule {}
