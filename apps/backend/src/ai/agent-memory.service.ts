import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AgentMemoryService {
  constructor(private readonly prisma: PrismaService) {}

  async createSession(userId: string) {
    return this.prisma.agentSession.create({
      data: { userId },
    });
  }

  private async verifyOwnership(sessionId: string, userId: string) {
    const session = await this.prisma.agentSession.findFirst({
      where: { id: sessionId, userId },
    });

    if (!session) {
      throw new NotFoundException('Agent session not found');
    }
  }

  async saveMessage(sessionId: string, userId: string, message: any) {
    await this.verifyOwnership(sessionId, userId);

    return this.prisma.agentMessage.create({
      data: { sessionId, message },
    });
  }

  async getHistory(
    sessionId: string,
    userId: string,
    limit = 50,
  ) {
    await this.verifyOwnership(sessionId, userId);

    const messages = await this.prisma.agentMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });

    return messages
      .reverse()
      .map((item) => item.message);
  }

  async clearSession(sessionId: string, userId: string) {
    await this.verifyOwnership(sessionId, userId);

    return this.prisma.agentSession.delete({
      where: { id: sessionId },
    });
  }
}