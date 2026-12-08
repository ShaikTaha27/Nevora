'use client';

import { useEffect, useState } from 'react';
import { getQueueStats, QueueStats } from '@/features/execution/api';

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
    { label: 'Waiting', value: stats.waiting, color: 'text-amber-400' },
    { label: 'Active', value: stats.active, color: 'text-sky-400' },
    { label: 'Completed', value: stats.completed, color: 'text-emerald-400' },
    { label: 'Failed', value: stats.failed, color: 'text-red-400' },
    { label: 'Delayed', value: stats.delayed, color: 'text-purple-400' },
  ];

  return (
    <div className="absolute bottom-4 right-4 z-30 rounded-xl border border-white/[0.08] bg-[#11161e]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between gap-8">
        <span className="text-[10px] font-bold tracking-wider text-slate-300">
          QUEUE MONITOR
        </span>

        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
      </div>

      <div className="flex gap-5">
        {items.map((item) => (
          <div key={item.label}>
            <p className="text-[9px] text-slate-500">
              {item.label}
            </p>

            <p className={`mt-1 text-lg font-bold ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}