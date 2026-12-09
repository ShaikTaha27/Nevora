'use client';

import { useState } from 'react';
import {
  createWebhook,
  getWebhookUrl,
  Webhook,
} from '@/features/execution/webhook-api';

import styles from './WebhookManager.module.css';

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
    <div className={styles.panel}>
      <h3 className={styles.heading}>WEBHOOK TRIGGER</h3>

      {!webhook ? (
        <button
          onClick={handleCreate}
          disabled={loading}
          className={styles.createButton}
        >
          {loading ? 'Creating...' : 'Create Webhook'}
        </button>
      ) : (
        <div className={styles.webhookContent}>
          <div className={styles.urlContainer}>
            <p className={styles.urlLabel}>WEBHOOK URL</p>

            <p className={styles.url}>{webhookUrl}</p>
          </div>

          <button
            onClick={handleCopy}
            className={styles.copyButton}
          >
            {copied ? 'Copied!' : 'Copy URL'}
          </button>

          <p className={styles.successMessage}>
            Webhook created successfully.
          </p>
        </div>
      )}

      {error && (
        <p className={styles.errorMessage}>{error}</p>
      )}
    </div>
  );
}