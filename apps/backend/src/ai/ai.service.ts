import {
  Injectable,
  InternalServerErrorException,
  BadGatewayException,
  HttpException,
} from '@nestjs/common';

import { AgentMemoryService } from './agent-memory.service';
import { AgentToolsService } from './agent-tools.service';

@Injectable()
export class AiService {
  private readonly aiServiceUrl =
    process.env.AI_SERVICE_URL || 'http://localhost:8000';

  constructor(
    private readonly memory: AgentMemoryService,
    private readonly agentTools: AgentToolsService,
  ) {}

  private async callAiService(
    endpoint: string,
    body: any,
  ): Promise<any> {
    try {
      const response = await fetch(`${this.aiServiceUrl}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new BadGatewayException(
          `AI service returned ${response.status}: ${errorBody}`,
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof HttpException) throw error;

      const message =
        error instanceof Error ? error.message : 'Unknown error';

      throw new BadGatewayException(
        `AI service communication failed: ${message}`,
      );
    }
  }

  async generate(messages: any[], config?: any) {
    return this.callAiService('/api/v1/llm/generate', {
      messages,
      ...(config ? { config } : {}),
    });
  }

  async executeTool(
    userId: string,
    name: string,
    args: Record<string, any>,
  ) {
    return this.agentTools.execute(name, userId, args);
  }

  async runAgent(
    userId: string,
    sessionId: string,
    task: string,
    instructions?: string,
  ) {
    try {
      const history = await this.memory.getHistory(sessionId, userId);

      const userMessage = {
        role: 'user',
        content: task,
      };

      await this.memory.saveMessage(sessionId, userId, userMessage);

      const result = await this.callAiService(
        '/api/v1/llm/agents/run',
        {
          messages: [...history, userMessage],
          user_id: userId,
          instructions,
        },
      );

      if (!Array.isArray(result.messages)) {
        throw new InternalServerErrorException(
          'Invalid agent response from AI service',
        );
      }

      for (const message of result.messages) {
        await this.memory.saveMessage(sessionId, userId, message);
      }

      return { response: result.response };
    } catch (error) {
      if (error instanceof HttpException) throw error;

      const message =
        error instanceof Error ? error.message : 'Unknown error';

      throw new InternalServerErrorException(
        `Agent execution failed: ${message}`,
      );
    }
  }
}