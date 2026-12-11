'use client';

import { useEffect, useState } from 'react';
import { getExecution } from '@/features/execution/api';
import { Execution } from '@/types/execution';
import styles from './ExecutionDetails.module.css';

interface ExecutionDetailProps {
  workflowId: string;
  executionId: string;
  onClose: () => void;
}

function formatData(value: unknown): string {
  if (value === undefined) return 'No data';
  if (value === null) return 'null';
  if (typeof value === 'string') return value;

  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

function getStatusStyle(status: string) {
  switch (status.toLowerCase()) {
    case 'success':
    case 'completed':
      return styles.statusSuccess;

    case 'failed':
    case 'error':
      return styles.statusFailed;

    case 'running':
    case 'pending':
      return styles.statusRunning;

    default:
      return styles.statusDefault;
  }
}

export function ExecutionDetail({
  workflowId,
  executionId,
  onClose,
}: ExecutionDetailProps) {
  const [execution, setExecution] = useState<Execution | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(
    new Set(),
  );

  useEffect(() => {
    let active = true;

    async function fetchExecution() {
      try {
        const response = await getExecution(workflowId, executionId);

        if (active) {
          setExecution(response.data);
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to load execution:', error);

        if (active) {
          setLoading(false);
        }
      }
    }

    fetchExecution();

    const interval = setInterval(fetchExecution, 2000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [workflowId, executionId]);

  function toggleNode(nodeExecutionId: string) {
    setExpandedNodes((current) => {
      const next = new Set(current);

      if (next.has(nodeExecutionId)) {
        next.delete(nodeExecutionId);
      } else {
        next.add(nodeExecutionId);
      }

      return next;
    });
  }

  if (loading) {
    return (
      <div className={styles.panel}>
        <div className={styles.loading}>
          <div className={styles.spinner} />
          Loading execution details...
        </div>
      </div>
    );
  }

  if (!execution) {
    return (
      <div className={styles.panel}>
        <div className={styles.errorHeader}>
          <span className={styles.errorTitle}>Execution Details</span>

          <button
            type="button"
            onClick={onClose}
            className={styles.closeButton}
          >
            ✕
          </button>
        </div>

        <div className={styles.loadError}>
          Failed to load execution.
        </div>
      </div>
    );
  }

  const executionStatus = getStatusStyle(execution.status);

  return (
    <div className={styles.panel}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.heading}>
            <div className={styles.icon}>
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h4l3-8 4 16 3-8h4" />
              </svg>
            </div>

            <div>
              <h2 className={styles.title}>Execution Details</h2>
              <p className={styles.subtitle}>Execution inspection</p>
            </div>
          </div>

          <p className={styles.executionId}>{execution.id}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className={styles.headerClose}
        >
          ✕
        </button>
      </div>

      <div className={styles.body}>
        {/* Execution Summary */}
        <div className={styles.summary}>
          <div className={styles.summaryCard}>
            <p className={styles.sectionLabel}>Status</p>

            <div className={`${styles.statusBadge} ${executionStatus}`}>
              <span className={styles.statusDot} />
              <span>{execution.status}</span>
            </div>
          </div>

          <div className={styles.summaryCard}>
            <p className={styles.sectionLabel}>Duration</p>

            <p className={styles.duration}>
              {execution.durationMs ?? 0}
              <span>ms</span>
            </p>
          </div>
        </div>

        {/* Started */}
        <div>
          <h3 className={styles.sectionHeading}>Started</h3>

          <div className={styles.startedAt}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.mutedIcon}
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>

            <span>
              {new Date(execution.startedAt).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Execution Error */}
        {execution.error && (
          <div>
            <h3 className={styles.errorHeading}>Execution Error</h3>

            <div className={styles.executionError}>
              <p>{execution.error}</p>
            </div>
          </div>
        )}

        {/* Node Executions */}
        <div>
          <div className={styles.nodesHeader}>
            <h3 className={styles.sectionHeading}>Node Executions</h3>

            <span className={styles.nodeCount}>
              {execution.nodeExecutions.length} nodes
            </span>
          </div>

          <div className={styles.nodeList}>
            {execution.nodeExecutions.map((nodeExecution, index) => {
              const expanded = expandedNodes.has(nodeExecution.id);
              const nodeStatus = getStatusStyle(nodeExecution.status);

              return (
                <div className={styles.nodeCard} key={nodeExecution.id}>
                  <button
                    type="button"
                    onClick={() => toggleNode(nodeExecution.id)}
                    className={styles.nodeButton}
                  >
                    <div className={styles.nodeTopRow}>
                      <div className={styles.nodeIdentity}>
                        <span className={styles.nodeIndex}>
                          {index + 1}
                        </span>

                        <span className={styles.nodeType}>
                          {nodeExecution.nodeType}
                        </span>
                      </div>

                      <div className={styles.nodeStatusGroup}>
                        <span className={`${styles.nodeStatus} ${nodeStatus}`}>
                          <span className={styles.statusDot} />
                          {nodeExecution.status}
                        </span>

                        <span className={styles.expandIcon}>
                          {expanded ? '−' : '+'}
                        </span>
                      </div>
                    </div>

                    <div className={styles.nodeMeta}>
                      <span className={styles.nodeId}>
                        {nodeExecution.nodeId}
                      </span>

                      <span className={styles.nodeDuration}>
                        {nodeExecution.durationMs ?? 0} ms
                      </span>
                    </div>
                  </button>

                  {expanded && (
                    <div className={styles.nodeDetails}>
                      {/* Input */}
                      <div>
                        <div className={styles.dataHeader}>
                          <span>Input</span>
                          <span>JSON / DATA</span>
                        </div>

                        <pre className={styles.dataBlock}>
                          {formatData(nodeExecution.input)}
                        </pre>
                      </div>

                      {/* Output */}
                      <div>
                        <div className={styles.dataHeader}>
                          <span>Output</span>
                          <span>JSON / DATA</span>
                        </div>

                        <pre className={styles.dataBlock}>
                          {formatData(nodeExecution.output)}
                        </pre>
                      </div>

                      {/* Node Error */}
                      {nodeExecution.error && (
                        <div>
                          <div className={styles.nodeErrorHeading}>
                            Node Error
                          </div>

                          <pre className={styles.nodeError}>
                            {nodeExecution.error}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <span className={styles.footerBrand}>
          NEVORA EXECUTION INSPECTOR
        </span>

        <span className={styles.footerCount}>
          {execution.nodeExecutions.length} records
        </span>
      </div>
    </div>
  );
}
