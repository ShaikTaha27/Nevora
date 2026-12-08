'use client';

import { useEffect, useState } from 'react';
import { Node } from 'reactflow';
import { updateNodeData } from '@/features/nodes/api';

interface PropertiesPanelProps {
  selectedNode: Node | null;
  onLabelChange: (newLabel: string) => void;
  onDelete: () => void;
}

const inputClass =
  'mt-1.5 w-full rounded-lg border border-white/[0.08] bg-[#0b1018] px-3 py-2.5 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-600 focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/10';

const labelClass =
  'text-[10px] font-semibold tracking-wide text-slate-400';

export function PropertiesPanel({
  selectedNode,
  onLabelChange,
  onDelete,
}: PropertiesPanelProps) {
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [key, setKey] = useState('');
  const [expression, setExpression] = useState('');
  const [method, setMethod] = useState('GET');
  const [equals, setEquals] = useState('');

  useEffect(() => {
    setLabel(selectedNode?.data.label ?? '');
    setEquals(selectedNode?.data.equals ?? '');
    setUrl(selectedNode?.data.url ?? '');
    setExpression(selectedNode?.data.expression ?? '');
    setMethod(selectedNode?.data.method ?? 'GET');
    setKey(selectedNode?.data.key ?? '');
  }, [selectedNode]);

  const nodeStyles: Record<
    string,
    {
      color: string;
      background: string;
      border: string;
      description: string;
      icon: string;
    }
  > = {
    trigger: {
      color: 'text-emerald-400',
      background: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      description: 'Workflow entry point',
      icon: '⚡',
    },
    http: {
      color: 'text-sky-400',
      background: 'bg-sky-500/10',
      border: 'border-sky-500/20',
      description: 'External API connection',
      icon: '↗',
    },
    debug: {
      color: 'text-amber-400',
      background: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      description: 'Execution inspection',
      icon: '</>',
    },
    if: {
      color: 'text-violet-400',
      background: 'bg-violet-500/10',
      border: 'border-violet-500/20',
      description: 'Conditional branching',
      icon: '⑂',
    },
  };

  const style =
    nodeStyles[selectedNode?.type ?? ''] ?? nodeStyles.trigger;

  return (
    <aside className="group absolute bottom-5 right-4 z-50 flex items-end gap-2">

      {/* Always-visible inspector button */}
      <button
        type="button"
        aria-label="Open node inspector"
        title="Node Inspector"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#151b25]/95 text-slate-300 shadow-xl backdrop-blur-xl transition-all duration-200 hover:border-sky-400/40 hover:bg-[#202b3a] hover:text-sky-300"
      >
        <svg
          className="transition-transform duration-500 group-hover:rotate-90"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 1.7-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L8 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H6.7v-2.4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L8 8.6l1.7-1.7.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.7 1.7-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z" />
        </svg>
      </button>

      {/* Hover inspector panel */}
      <div className="invisible w-[290px] translate-x-2 overflow-hidden rounded-xl border border-white/[0.09] bg-[#11151d]/[97] text-white opacity-0 shadow-2xl shadow-black/50 backdrop-blur-2xl transition-all duration-300 ease-out group-hover:visible group-hover:translate-x-0 group-hover:opacity-100">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
          <div>
            <div className="text-[9px] font-bold tracking-[0.2em] text-sky-400">
              NEVORA
            </div>

            <h2 className="mt-0.5 text-sm font-semibold text-slate-100">
              Node Inspector
            </h2>
          </div>

          <span className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-400">
            ⚙
          </span>
        </div>

        {!selectedNode ? (
          /* Empty state */
          <div className="px-5 py-8 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-500">
              ⚙
            </div>

            <p className="mt-3 text-xs font-semibold text-slate-300">
              Nothing selected
            </p>

            <p className="mt-1 text-[10px] leading-relaxed text-slate-500">
              Select a node on the canvas to configure its properties.
            </p>
          </div>
        ) : (
          <>
            {/* Selected node */}
            <div className="border-b border-white/[0.07] p-3">
              <div
                className={`flex items-center gap-3 rounded-lg border p-2.5 ${style.background} ${style.border}`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border ${style.border} ${style.color}`}
                >
                  <span className="text-sm font-bold">
                    {style.icon}
                  </span>
                </div>

                <div className="min-w-0">
                  <p className={`text-[9px] font-bold tracking-widest ${style.color}`}>
                    {selectedNode.type?.toUpperCase()}
                  </p>

                  <p className="mt-0.5 truncate text-[10px] text-slate-400">
                    {style.description}
                  </p>
                </div>

                <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              </div>
            </div>

            {/* Configuration fields */}
            <div className="max-h-[55vh] space-y-5 overflow-y-auto p-4">

              {/* General */}
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[9px] font-bold tracking-[0.18em] text-slate-500">
                    GENERAL
                  </h3>

                  <span className="text-[9px] text-slate-600">
                    Basic settings
                  </span>
                </div>

                <label className={labelClass}>
                  NODE LABEL
                </label>

                <input
                  value={label}
                  onChange={(e) => {
                    setLabel(e.target.value);
                    onLabelChange(e.target.value);
                  }}
                  className={inputClass}
                  placeholder="Enter node name"
                />

                <div className="mt-3">
                  <label className={labelClass}>
                    NODE TYPE
                  </label>

                  <div className="mt-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-xs text-slate-400">
                    {selectedNode.type}
                  </div>
                </div>
              </section>

              {/* HTTP */}
              {selectedNode.type === 'http' && (
                <section className="border-t border-white/[0.07] pt-4">
                  <h3 className="mb-3 text-[9px] font-bold tracking-[0.18em] text-slate-500">
                    REQUEST CONFIGURATION
                  </h3>

                  <label className={labelClass}>
                    HTTP METHOD
                  </label>

                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, { method });
                    }}
                    className={inputClass}
                  >
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="PATCH">PATCH</option>
                    <option value="DELETE">DELETE</option>
                  </select>

                  <div className="mt-3">
                    <label className={labelClass}>
                      REQUEST URL
                    </label>

                    <input
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { url });
                      }}
                      placeholder="https://example.com"
                      className={inputClass}
                    />
                  </div>

                  <div className="mt-3">
                    <label className={labelClass}>
                      NODE KEY
                    </label>

                    <input
                      type="text"
                      value={key}
                      onChange={(e) => setKey(e.target.value)}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { key });
                      }}
                      placeholder="http"
                      className={inputClass}
                    />

                    <p className="mt-1.5 text-[9px] leading-relaxed text-slate-600">
                      Used to reference this node's output in expressions.
                    </p>
                  </div>
                </section>
              )}

              {/* Debug */}
              {selectedNode.type === 'debug' && (
                <section className="border-t border-white/[0.07] pt-4">
                  <h3 className="mb-3 text-[9px] font-bold tracking-[0.18em] text-slate-500">
                    DEBUG CONFIGURATION
                  </h3>

                  <label className={labelClass}>
                    EXPRESSION
                  </label>

                  <input
                    type="text"
                    value={expression}
                    onChange={(e) => setExpression(e.target.value)}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, { expression });
                    }}
                    placeholder="{{http.data.url}}"
                    className={inputClass}
                  />

                  <p className="mt-1.5 text-[9px] leading-relaxed text-slate-600">
                    Expression to inspect during workflow execution.
                  </p>
                </section>
              )}

              {/* IF */}
              {selectedNode.type === 'if' && (
                <section className="border-t border-white/[0.07] pt-4">
                  <h3 className="mb-3 text-[9px] font-bold tracking-[0.18em] text-slate-500">
                    CONDITION CONFIGURATION
                  </h3>

                  <label className={labelClass}>
                    EXPRESSION
                  </label>

                  <input
                    type="text"
                    value={expression}
                    onChange={(e) => setExpression(e.target.value)}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, { expression });
                    }}
                    placeholder="{{trigger.input.body.name}}"
                    className={inputClass}
                  />

                  <div className="mt-3">
                    <label className={labelClass}>
                      EQUALS
                    </label>

                    <input
                      type="text"
                      value={equals}
                      onChange={(e) => setEquals(e.target.value)}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { equals });
                      }}
                      placeholder="Expected value"
                      className={inputClass}
                    />
                  </div>

                  <div className="mt-4 rounded-lg border border-violet-500/15 bg-violet-500/[0.05] p-3">
                    <p className="text-[9px] font-bold tracking-wider text-violet-400">
                      BRANCH OUTPUTS
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[10px] text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        TRUE
                      </span>

                      <span className="flex items-center gap-2 text-[10px] text-rose-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                        FALSE
                      </span>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-white/[0.07] p-3">
              <button
                type="button"
                onClick={onDelete}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-rose-500/20 bg-rose-500/[0.06] px-3 py-2.5 text-[11px] font-semibold text-rose-400 transition-all hover:border-rose-500/40 hover:bg-rose-500/15 active:scale-[0.98]"
              >
                <span>⌫</span>
                Delete Node
              </button>

              <p className="mt-2 text-center text-[9px] text-slate-600">
                Changes save when you leave a field.
              </p>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}