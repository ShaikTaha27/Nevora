'use client';

import { useState } from 'react';
import {
  createWebhook,
  getWebhookUrl,
  Webhook,
} from '@/features/execution/webhook-api';

interface Props {
  workflowId: string;
}

export function WebhookManager({ workflowId }: Props) {
  const [webhook, setWebhook] = useState<Webhook | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const webhookUrl = webhook ? getWebhookUrl(webhook.id) : '';

  async function handleCreate() {
    setLoading(true);
    setError('');

    try {
      const response = await createWebhook(workflowId);
      setWebhook(response.data);
    } catch (err) {
      console.error('WEBHOOK CREATION FAILED:', err);
      setError('Failed to create webhook.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(webhookUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="fixed left-[300px] top-20 z-50 w-80 rounded-xl border border-white/[0.08] bg-[#11161e]/95 p-4 shadow-2xl backdrop-blur-xl">
      <h3 className="mb-4 text-xs font-bold tracking-wider text-slate-200">
        WEBHOOK TRIGGER
      </h3>

      {!webhook ? (
        <button
          onClick={handleCreate}
          disabled={loading}
          className="w-full rounded-lg bg-sky-500/15 px-3 py-2 text-xs font-bold text-sky-400 hover:bg-sky-500/25 disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Webhook'}
        </button>
      ) : (
        <div className="space-y-3">
          <div className="rounded-lg border border-white/10 bg-[#0b0e13] p-3">
            <p className="mb-2 text-[10px] text-slate-500">
              WEBHOOK URL
            </p>

            <p className="break-all font-mono text-xs text-slate-300">
              {webhookUrl}
            </p>
          </div>

          <button
            onClick={handleCopy}
            className="w-full rounded-lg bg-sky-500/15 px-3 py-2 text-xs font-bold text-sky-400 hover:bg-sky-500/25"
          >
            {copied ? 'Copied!' : 'Copy URL'}
          </button>

          <p className="text-[10px] text-emerald-400">
            Webhook created successfully.
          </p>
        </div>
      )}

      {error && (
        <p className="mt-3 text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}