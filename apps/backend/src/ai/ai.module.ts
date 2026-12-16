import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AgentMemoryService } from './agent-memory.service';
import { AgentMemoryController } from './agent-memory.controller';
import { InternalToolsController } from './internal-tools.controller';
import { AgentToolsService } from './agent-tools.service';
import { WorkflowsModule } from '../workflows/workflows.module';

@Module({
  imports: [WorkflowsModule],
  controllers: [
    AgentMemoryController,
    InternalToolsController,
  ],
  providers: [
    AiService,
    AgentMemoryService,
    AgentToolsService,
  ],
  exports: [
    AiService,
    AgentMemoryService,
    AgentToolsService,
  ],
})
export class AiModule {}