'use client';

import { useEffect, useState, useRef } from 'react';
import { getExecutions } from '@/features/execution/api';
import { Execution } from '@/types/execution';

import styles from './ExecutionHistory.module.css';

interface ExecutionHistoryProps {
  workflowId: string;
  onSelect: (execution: Execution) => void;
  refreshKey: number;
}

export function ExecutionHistory({
  workflowId,
  onSelect,
  refreshKey,
}: ExecutionHistoryProps) {
  const [executions, setExecutions] = useState<Execution[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

const handleMouseEnter = () => {
  if (hoverTimer.current) clearTimeout(hoverTimer.current);

  hoverTimer.current = setTimeout(() => {
    setIsOpen(true);
  }, 300);
};

const handleMouseLeave = () => {
  if (hoverTimer.current) clearTimeout(hoverTimer.current);

  hoverTimer.current = setTimeout(() => {
    setIsOpen(false);
  }, 400);
};

  useEffect(() => {
    let active = true;

    async function fetchExecutions() {
      try {
        const response = await getExecutions(workflowId);

        if (active) {
          setExecutions(response.data);
        }
      } catch (error) {
        console.error('Failed to load executions:', error);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchExecutions();

    const interval = setInterval(fetchExecutions, 2000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [workflowId, refreshKey]);

  const getStatusClass = (status: string) => {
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
  };

  return (
    <aside className={styles.historyContainer}>
      <div
        className={styles.hoverTrigger}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
      {/* Always-visible history button */}
      <button
        type="button"
        aria-label="Open execution history"
        title="Execution History"
        className={styles.historyToggle}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12h4l3-8 4 16 3-8h4" />
        </svg>
      </button>

      {/* Hover panel */}
      <div
        className={`${styles.historyPanel} ${
          isOpen ? styles.panelOpen : styles.panelClosed
        }`}
      >
        {/* Header */}
        <div className={styles.panelHeader}>
          <div>
            <div className={styles.heading}>
              <span className={styles.headingDot} />

              <h2 className={styles.panelTitle}>
                Execution History
              </h2>
            </div>

            <p className={styles.panelSubtitle}>
              Recent workflow runs
            </p>
          </div>

          <span className={styles.executionCount}>
            {executions.length.toString().padStart(2, '0')}
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className={styles.loadingState}>
            <div className={styles.loadingSpinner} />
            Loading executions...
          </div>
        )}

        {/* Empty state */}
        {!loading && executions.length === 0 && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </div>

            <p className={styles.emptyTitle}>
              No executions yet
            </p>

            <p className={styles.emptyDescription}>
              Run your workflow to see records here.
            </p>
          </div>
        )}

        {/* Execution list */}
        {!loading && executions.length > 0 && (
          <div className={styles.executionList}>
            {executions.map((execution) => (
              <button
                key={execution.id}
                type="button"
                onClick={() => onSelect(execution)}
                className={styles.executionItem}
              >
                <div className={styles.executionTopRow}>
                  <span
                    className={`${styles.statusBadge} ${getStatusClass(execution.status)}`}
                  >
                    <span className={styles.statusDot} />

                    <span className={styles.statusLabel}>
                      {execution.status}
                    </span>
                  </span>

                  <span className={styles.executionDuration}>
                    {execution.durationMs ?? 0} ms
                  </span>
                </div>

                <div className={styles.executionIdRow}>
                  <span className={styles.executionId}>
                    {execution.id}
                  </span>

                  <svg
                    className={styles.executionArrow}
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>

                <div className={styles.executionDate}>
                  {new Date(execution.startedAt).toLocaleString()}
                </div>

                {execution.error && (
                  <div className={styles.executionError}>
                    <p>{execution.error}</p>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className={styles.panelFooter}>
          <span className={styles.footerBrand}>
            NEVORA ENGINE
          </span>

          <span className={styles.footerRecords}>
            <span className={styles.footerDot} />
            Records
          </span>
        </div>
      </div>
      </div>
    </aside>
  );
}