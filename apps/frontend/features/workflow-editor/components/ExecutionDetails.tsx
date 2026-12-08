'use client';

import { useEffect, useState } from 'react';
import { getExecution } from '@/features/execution/api';
import { Execution } from '@/types/execution';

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

export function ExecutionDetail({
  workflowId,
  executionId,
  onClose,
}: ExecutionDetailProps) {
  const [execution, setExecution] =
    useState<Execution | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [expandedNodes, setExpandedNodes] =
    useState<Set<string>>(new Set());

  async function loadExecution() {
    setLoading(true);

    try {
      const response = await getExecution(
        workflowId,
        executionId,
      );

      setExecution(response.data);
    } catch (error) {
      console.error('Failed to load execution:', error);
      setExecution(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  let active = true;

  async function fetchExecution() {
    try {
      const response = await getExecution(
        workflowId,
        executionId,
      );

      if (active) {
        setExecution(response.data);
        setLoading(false);
      }
    } catch (error) {
      console.error('Failed to load execution:', error);

      if (active) setLoading(false);
    }
  }

  fetchExecution();

  const interval = setInterval(() => {
    fetchExecution();
  }, 2000);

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

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case 'success':
      case 'completed':
        return {
          text: 'text-emerald-400',
          background: 'bg-emerald-400/10',
          border: 'border-emerald-400/20',
          dot: 'bg-emerald-400',
        };

      case 'failed':
      case 'error':
        return {
          text: 'text-rose-400',
          background: 'bg-rose-400/10',
          border: 'border-rose-400/20',
          dot: 'bg-rose-400',
        };

      case 'running':
      case 'pending':
        return {
          text: 'text-amber-400',
          background: 'bg-amber-400/10',
          border: 'border-amber-400/20',
          dot: 'bg-amber-400',
        };

      default:
        return {
          text: 'text-slate-400',
          background: 'bg-slate-400/10',
          border: 'border-slate-400/20',
          dot: 'bg-slate-400',
        };
    }
  };

  const panel =
    'absolute top-20 right-[350px] z-20 w-[370px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11161e]/95 text-white shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl';

  if (loading) {
    return (
      <div className={panel}>
        <div className="flex items-center gap-3 px-5 py-8 text-xs text-slate-400">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-600 border-t-sky-400" />
          Loading execution details...
        </div>
      </div>
    );
  }

  if (!execution) {
    return (
      <div className={panel}>
        <div className="flex items-center justify-between border-b border-white/[0.07] p-4">
          <span className="text-sm font-semibold text-slate-200">
            Execution Details
          </span>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-slate-500 transition hover:bg-white/[0.06] hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="p-6 text-center">
          <p className="text-sm text-rose-400">
            Failed to load execution.
          </p>
        </div>
      </div>
    );
  }

  const executionStatus = getStatusStyle(execution.status);

  return (
    <div className={panel}>

      {/* Header */}
      <div className="flex items-start justify-between border-b border-white/[0.07] px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-400">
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
              <h2 className="text-sm font-semibold text-slate-100">
                Execution Details
              </h2>

              <p className="mt-0.5 text-[10px] text-slate-500">
                Execution inspection
              </p>
            </div>
          </div>

          <p className="mt-3 break-all font-mono text-[10px] text-slate-500">
            {execution.id}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5 text-sm text-slate-400 transition hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
        >
          ✕
        </button>
      </div>

      <div className="max-h-[calc(70vh-80px)] space-y-5 overflow-y-auto p-4">

        {/* Execution summary */}
        <div className="grid grid-cols-2 gap-2">

          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Status
            </p>

            <div className={`mt-2 inline-flex items-center gap-2 rounded-md border px-2 py-1 ${executionStatus.background} ${executionStatus.border}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${executionStatus.dot}`} />

              <span className={`text-[10px] font-bold uppercase ${executionStatus.text}`}>
                {execution.status}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Duration
            </p>

            <p className="mt-2 text-sm font-semibold text-slate-200">
              {execution.durationMs ?? 0}
              <span className="ml-1 text-[10px] font-normal text-slate-500">
                ms
              </span>
            </p>
          </div>

        </div>

        {/* Started */}
        <div>
          <h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
            Started
          </h3>

          <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-slate-500"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>

            <span className="text-xs text-slate-300">
              {new Date(execution.startedAt).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Execution error */}
        {execution.error && (
          <div>
            <h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-rose-400">
              Execution Error
            </h3>

            <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.06] p-3">
              <p className="break-words text-xs leading-relaxed text-rose-300">
                {execution.error}
              </p>
            </div>
          </div>
        )}

        {/* Node executions */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
              Node Executions
            </h3>

            <span className="rounded-md border border-white/[0.07] bg-white/[0.04] px-2 py-1 text-[10px] text-slate-400">
              {execution.nodeExecutions.length} nodes
            </span>
          </div>

          <div className="space-y-2">

            {execution.nodeExecutions.map((nodeExecution, index) => {
              const expanded = expandedNodes.has(nodeExecution.id);
              const nodeStatus = getStatusStyle(nodeExecution.status);

              return (
                <div
                  key={nodeExecution.id}
                  className="overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025] transition hover:border-white/[0.12]"
                >

                  <button
                    type="button"
                    onClick={() => toggleNode(nodeExecution.id)}
                    className="w-full p-3.5 text-left transition hover:bg-white/[0.035]"
                  >
                    <div className="flex items-center justify-between gap-2">

                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/[0.07] bg-white/[0.04] text-[10px] font-bold text-slate-400">
                          {index + 1}
                        </span>

                        <span className="truncate text-xs font-semibold text-slate-200">
                          {nodeExecution.nodeType}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className={`flex items-center gap-1.5 text-[9px] font-bold uppercase ${nodeStatus.text}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${nodeStatus.dot}`} />
                          {nodeExecution.status}
                        </span>

                        <span className="text-[10px] text-slate-500">
                          {expanded ? '−' : '+'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[10px] text-slate-600">
                        {nodeExecution.nodeId}
                      </span>

                      <span className="shrink-0 text-[10px] text-slate-500">
                        {nodeExecution.durationMs ?? 0} ms
                      </span>
                    </div>
                  </button>

                  {expanded && (
                    <div className="space-y-3 border-t border-white/[0.06] bg-black/10 p-3">

                      {/* Input */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Input
                          </span>

                          <span className="text-[9px] text-slate-600">
                            JSON / DATA
                          </span>
                        </div>

                        <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-white/[0.06] bg-[#0b0e13] p-3 font-mono text-[10px] leading-relaxed text-slate-300">
                          {formatData(nodeExecution.input)}
                        </pre>
                      </div>

                      {/* Output */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Output
                          </span>

                          <span className="text-[9px] text-slate-600">
                            JSON / DATA
                          </span>
                        </div>

                        <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-white/[0.06] bg-[#0b0e13] p-3 font-mono text-[10px] leading-relaxed text-slate-300">
                          {formatData(nodeExecution.output)}
                        </pre>
                      </div>

                      {/* Node error */}
                      {nodeExecution.error && (
                        <div>
                          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-400">
                            Node Error
                          </div>

                          <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-rose-500/20 bg-rose-500/[0.05] p-3 font-mono text-[10px] leading-relaxed text-rose-300">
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
      <div className="flex items-center justify-between border-t border-white/[0.06] px-5 py-3">
        <span className="text-[9px] font-semibold tracking-[0.15em] text-slate-600">
          NEVORA EXECUTION INSPECTOR
        </span>

        <span className="text-[10px] text-slate-500">
          {execution.nodeExecutions.length} records
        </span>
      </div>

    </div>
  );
}