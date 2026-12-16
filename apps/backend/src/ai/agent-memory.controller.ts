import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';

import { AgentMemoryService } from './agent-memory.service';
import { AiService } from './ai.service';

import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CurrentUser } from 'src/auth/current-user.decorator';
import type { CurrentUserType } from 'src/auth/types/current-user.type';

@Controller('ai/memory')
@UseGuards(JwtAuthGuard)
export class AgentMemoryController {
  constructor(
    private readonly memory: AgentMemoryService,
    private readonly ai: AiService,
  ) {}

  @Post('sessions')
  createSession(@CurrentUser() user: CurrentUserType) {
    return this.memory.createSession(user.userId);
  }

  @Post('sessions/:id/messages')
  saveMessage(
    @Param('id') sessionId: string,
    @Body('message') message: any,
    @CurrentUser() user: CurrentUserType,
  ) {
    return this.memory.saveMessage(
      sessionId,
      user.userId,
      message,
    );
  }

  @Get('sessions/:id/messages')
  getHistory(
    @Param('id') sessionId: string,
    @CurrentUser() user: CurrentUserType,
  ) {
    return this.memory.getHistory(sessionId, user.userId);
  }

  @Delete('sessions/:id')
  clearSession(
    @Param('id') sessionId: string,
    @CurrentUser() user: CurrentUserType,
  ) {
    return this.memory.clearSession(sessionId, user.userId);
  }

  @Post('sessions/:id/run')
  runAgent(
    @Param('id') sessionId: string,
    @Body('task') task: string,
    @Body('instructions') instructions: string,
    @CurrentUser() user: CurrentUserType,
  ) {
    return this.ai.runAgent(
      user.userId,
      sessionId,
      task,
      instructions,
    );
  }
}