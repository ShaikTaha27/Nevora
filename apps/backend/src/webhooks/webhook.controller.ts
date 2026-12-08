import {
  Controller,
  Post,
  Param,
  Body,
  Query,
  Headers,
  Req,
  UseGuards,
} from '@nestjs/common';

import { WebhookService } from './webhook.service';
import { ExecutionService } from 'src/execution/execution.service';
import { WorkflowsService } from 'src/workflows/workflows.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('webhooks')
export class WebhookController {
  constructor(
    private readonly webhookService: WebhookService,
    private readonly executionService: ExecutionService,
    private readonly workflowsService: WorkflowsService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async createWebhook(
    @Body() body: { workflowId: string },
    @Req() req: any,
  ) {
    await this.workflowsService.ensureOwnership(
      body.workflowId,
      req.user.userId,
    );

    return this.webhookService.create(body.workflowId);
  }

  @Post(':webhookId')
  async handleWebhook(
    @Param('webhookId') webhookId: string,
    @Body() body: unknown,
    @Query() query: Record<string, unknown>,
    @Headers() headers: Record<string, string>,
    @Req() req: any,
  ) {
    const webhook =
      await this.webhookService.findActiveWebhook(webhookId);

    const input = {
      body,
      query,
      headers,
      method: req.method,
    };

    return this.executionService.run(
      webhook.workflowId,
      input,
    );
  }
}