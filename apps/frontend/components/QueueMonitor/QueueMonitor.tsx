'use client';

import { useEffect, useState } from 'react';
import { getQueueStats, QueueStats } from '@/features/execution/api';
import styles from './QueueMonitor.module.css';

const initialStats: QueueStats = {
  waiting: 0,
  active: 0,
  completed: 0,
  failed: 0,
  delayed: 0,
};

export function QueueMonitor() {
  const [stats, setStats] = useState<QueueStats>(initialStats);

  useEffect(() => {
    let active = true;

    async function fetchStats() {
      try {
        const response = await getQueueStats();

        if (active) {
          setStats(response.data);
        }
      } catch (error) {
        console.error('QUEUE STATS FAILED:', error);
      }
    }

    fetchStats();

    const interval = setInterval(fetchStats, 3000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const items = [
    { label: 'Waiting', value: stats.waiting, status: styles.waiting },
    { label: 'Active', value: stats.active, status: styles.active },
    { label: 'Completed', value: stats.completed, status: styles.completed },
    { label: 'Failed', value: stats.failed, status: styles.failed },
    { label: 'Delayed', value: stats.delayed, status: styles.delayed },
  ];

  return (
    <div className={styles.monitor}>
      <div className={styles.header}>
        <span className={styles.title}>QUEUE MONITOR</span>
        <span className={styles.indicator} />
      </div>

      <div className={styles.stats}>
        {items.map((item) => (
          <div className={styles.stat} key={item.label}>
            <p className={styles.label}>{item.label}</p>
            <p className={`${styles.value} ${item.status}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}