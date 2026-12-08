import {Injectable, NotFoundException} from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'

@Injectable()
export class WebhookService {
    constructor(private readonly prisma: PrismaService,) {}

    async findActiveWebhook(
        webhookId: string,
    ){
        const webhook = await this.prisma.webhook.findUnique({
            where: {
                id: webhookId,
            }
        }) 

        if (
            !webhook ||
            !webhook.active
        ) {
            throw new NotFoundException(
                'Webhook not found'
            )
        }

        return webhook;
    }

    async create(
        workflowId: string,
    ){
        return this.prisma.webhook.create({
            data: {
                workflowId,
            }
        })
    }
} 