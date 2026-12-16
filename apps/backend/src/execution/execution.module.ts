import { Module } from '@nestjs/common';
import { ExecutionService } from './execution.service';
import { ExecutionController } from './execution.controller';
import { WorkflowGraphLoader } from './graph/WorkflowGraphLoader';
import { PrismaService } from 'src/prisma/prisma.service';
import { PrismaExecutionNodeStore } from './engine/PrismaExecutionNodeStore';
import { WorkflowsModule } from 'src/workflows/workflows.module';
import { BullModule } from '@nestjs/bullmq';
import { ExecutionProcessor } from './execution.processor';
import { AiModule } from 'src/ai/ai.module';

@Module({
  imports: [WorkflowsModule, 
    BullModule.registerQueue({
      name: 'workflow-execution',
    }),
    AiModule
  ],
  controllers: [ExecutionController],
  providers: [ExecutionService, WorkflowGraphLoader, PrismaService,PrismaExecutionNodeStore, ExecutionProcessor],
  exports: [ExecutionService]
})
export class ExecutionModule {}
