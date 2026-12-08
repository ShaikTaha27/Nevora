import { api } from '@/lib/api';

export interface Webhook {
  id: string;
  workflowId: string;
  active: boolean;
}

export function createWebhook(workflowId: string) {
  return api.post<Webhook>('/webhooks', { workflowId });
}

export function getWebhookUrl(webhookId: string) {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  return `${baseUrl}/webhooks/${webhookId}`;
}