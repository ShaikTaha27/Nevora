import {
  Controller,
  Post,
  Body,
  Headers,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';

import { AiService } from './ai.service';

@Controller('internal/ai-tools')
export class InternalToolsController {
  constructor(private readonly ai: AiService) {}

  @Post('execute')
  async execute(
    @Headers('x-internal-api-key') apiKey: string,
    @Body() body: {
      user_id: string;
      name: string;
      arguments: Record<string, any>;
    },
  ) {
    const internalKey = process.env.NEVORA_INTERNAL_API_KEY;

    if (!internalKey || apiKey !== internalKey) {
      throw new UnauthorizedException('Invalid internal API key');
    }

    if (
      !body.user_id ||
      !body.name ||
      typeof body.arguments !== 'object' ||
      body.arguments === null ||
      Array.isArray(body.arguments)
    ) {
      throw new BadRequestException('Invalid tool execution payload');
    }

    return this.ai.executeTool(
      body.user_id,
      body.name,
      body.arguments,
    );
  }
}