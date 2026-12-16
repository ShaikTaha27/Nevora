import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {PrismaModule} from "./prisma/prisma.module"
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { WorkflowsModule } from './workflows/workflows.module';
import { WorkflowNodesModule } from './workflow-nodes/workflow-nodes.module';
import { WorkflowEdgesModule } from './workflow-edges/workflow-edges.module';
import { ExecutionModule } from './execution/execution.module';
import { WebhookModule } from './webhooks/webhooks.module';
import {BullModule} from '@nestjs/bullmq'
import { SchedulingModule } from './scheduling/scheduling.module';
import {AiModule} from './ai/ai.module';

@Module({
  imports: [ConfigModule.forRoot({isGlobal:true}),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: Number(process.env.REDIS_PORT) || 6379,
        maxRetriesPerRequest: null,
      },
    }),
    
    PrismaModule, UsersModule, AuthModule, WorkflowsModule, WorkflowNodesModule, WorkflowEdgesModule, ExecutionModule, AiModule, WebhookModule, SchedulingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
