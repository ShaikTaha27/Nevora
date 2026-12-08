import { Module } from "@nestjs/common";
import { WebhookController } from "./webhook.controller";
import { ExecutionModule } from "src/execution/execution.module";
import { PrismaService } from "src/prisma/prisma.service";
import { WebhookService } from "./webhook.service";
import { WorkflowsModule } from "src/workflows/workflows.module";

@Module({
    imports: [ExecutionModule, WorkflowsModule],
    controllers: [WebhookController],
    providers: [WebhookService, PrismaService], 
})
export class WebhookModule {}