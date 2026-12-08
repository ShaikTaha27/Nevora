import { Module } from '@nestjs/common';
import { WorkflowNodesService } from './workflow-nodes.service';
import { WorkflowNodesController } from './workflow-nodes.controller';

@Module({
  controllers: [WorkflowNodesController],
  providers: [WorkflowNodesService],
})
export class WorkflowNodesModule {}
