'use client';

import { useEffect, useState } from 'react';
import { getExecutions } from '@/features/execution/api';
import { Execution } from '@/types/execution';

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

  async function loadExecutions() {
    try {
      const response = await getExecutions(workflowId);
      setExecutions(response.data);
    } catch (error) {
      console.error('Failed to load executions:', error);
    } finally {
      setLoading(false);
    }
  }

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

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case 'success':
      case 'completed':
        return {
          color: 'text-emerald-400',
          background: 'bg-emerald-400/10',
          border: 'border-emerald-400/20',
          dot: 'bg-emerald-400',
        };

      case 'failed':
      case 'error':
        return {
          color: 'text-rose-400',
          background: 'bg-rose-400/10',
          border: 'border-rose-400/20',
          dot: 'bg-rose-400',
        };

      case 'running':
      case 'pending':
        return {
          color: 'text-amber-400',
          background: 'bg-amber-400/10',
          border: 'border-amber-400/20',
          dot: 'bg-amber-400',
        };

      default:
        return {
          color: 'text-slate-400',
          background: 'bg-slate-400/10',
          border: 'border-slate-400/20',
          dot: 'bg-slate-400',
        };
    }
  };

  return (
    <aside className="group absolute right-4 top-20 z-40 flex items-start gap-2">

      {/* Always-visible history button */}
      <button
        type="button"
        aria-label="Open execution history"
        title="Execution History"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#151b25]/95 text-slate-300 shadow-xl backdrop-blur-xl transition-all duration-200 hover:border-sky-400/40 hover:bg-[#202b3a] hover:text-sky-300"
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
      <div className="w-[285px] translate-x-2 overflow-hidden rounded-xl border border-white/[0.09] bg-[#11151d]/95 text-white opacity-0 shadow-2xl shadow-black/40 backdrop-blur-2xl transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />

              <h2 className="text-sm font-semibold text-slate-100">
                Execution History
              </h2>
            </div>

            <p className="mt-1 text-[10px] text-slate-500">
              Recent workflow runs
            </p>
          </div>

          <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[10px] font-semibold text-slate-300">
            {executions.length.toString().padStart(2, '0')}
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center gap-3 px-4 py-7 text-xs text-slate-400">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-600 border-t-sky-400" />
            Loading executions...
          </div>
        )}

        {/* Empty state */}
        {!loading && executions.length === 0 && (
          <div className="px-4 py-8 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-slate-500">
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

            <p className="mt-3 text-xs font-semibold text-slate-300">
              No executions yet
            </p>

            <p className="mt-1 text-[10px] text-slate-500">
              Run your workflow to see records here.
            </p>
          </div>
        )}

        {/* Execution list */}
        {!loading && executions.length > 0 && (
          <div className="max-h-[55vh] space-y-1.5 overflow-y-auto p-2.5">

            {executions.map((execution) => {
              const status = getStatusStyle(execution.status);

              return (
                <button
                  key={execution.id}
                  type="button"
                  onClick={() => onSelect(execution)}
                  className="group/item w-full rounded-lg border border-white/[0.06] bg-white/[0.025] p-3 text-left transition-all duration-200 hover:border-sky-400/25 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between gap-2">

                    <span
                      className={`flex items-center gap-1.5 rounded-md border px-2 py-1 ${status.background} ${status.border}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />

                      <span className={`text-[9px] font-bold uppercase tracking-wider ${status.color}`}>
                        {execution.status}
                      </span>
                    </span>

                    <span className="text-[10px] text-slate-500">
                      {execution.durationMs ?? 0} ms
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[9px] text-slate-500">
                      {execution.id}
                    </span>

                    <svg
                      className="shrink-0 text-slate-600 transition-all group-hover/item:translate-x-0.5 group-hover/item:text-sky-400"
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

                  <div className="mt-2 text-[10px] text-slate-500">
                    {new Date(execution.startedAt).toLocaleString()}
                  </div>

                  {execution.error && (
                    <div className="mt-2 rounded-md border border-rose-500/15 bg-rose-500/[0.06] px-2.5 py-2">
                      <p className="break-words text-[9px] leading-relaxed text-rose-300">
                        {execution.error}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}

          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5">
          <span className="text-[9px] font-medium tracking-wider text-slate-600">
            NEVORA ENGINE
          </span>

          <span className="flex items-center gap-1.5 text-[9px] text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Records
          </span>
        </div>
      </div>
    </aside>
  );
}