'use client';

import { useState, useRef } from 'react';

interface NodePaletteProps {
  onAddTrigger: () => void;
  onAddHttp: () => void;
  onAddDebug: () => void;
  onAddIf: () => void;
}

export function NodePalette({
  onAddTrigger,
  onAddHttp,
  onAddDebug,
  onAddIf,
}: NodePaletteProps) {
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

  const nodes = [
    {
      name: 'Trigger',
      description: 'Workflow entry point',
      icon: '⚡',
      color: 'emerald',
      action: onAddTrigger,
    },
    {
      name: 'HTTP Request',
      description: 'External API call',
      icon: '↗',
      color: 'sky',
      action: onAddHttp,
    },
    {
      name: 'Debug Output',
      description: 'Inspect workflow data',
      icon: '</>',
      color: 'amber',
      action: onAddDebug,
    },
    {
      name: 'IF Condition',
      description: 'Conditional branching',
      icon: '⑂',
      color: 'violet',
      action: onAddIf,
    },
  ];

  const colors: Record<string, string> = {
    emerald:
      'bg-emerald-400/10 text-emerald-400 border-emerald-400/20 group-hover:bg-emerald-400/20',
    sky:
      'bg-sky-400/10 text-sky-400 border-sky-400/20 group-hover:bg-sky-400/20',
    amber:
      'bg-amber-400/10 text-amber-400 border-amber-400/20 group-hover:bg-amber-400/20',
    violet:
      'bg-violet-400/10 text-violet-400 border-violet-400/20 group-hover:bg-violet-400/20',
  };

  return (
    <aside
      className="group absolute left-4 top-20 z-50 flex items-start gap-2"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Always-visible toggle */}
      <button
        type="button"
        aria-label="Open node library"
        title="Node Library"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#151b25]/95 text-lg text-slate-300 shadow-xl backdrop-blur-xl transition-all duration-200 hover:border-sky-400/40 hover:bg-[#202b3a] hover:text-sky-300"
      >
        <span className="transition-transform duration-300 group-hover:rotate-45">
          +
        </span>
      </button>

      {/* Hover panel */}
      <div
        className={`w-[225px] rounded-xl border border-white/[0.09] bg-[#11151d]/95 text-white shadow-2xl shadow-black/40 backdrop-blur-2xl transition-all duration-200 ease-out ${
          isOpen
            ? 'translate-x-0 opacity-100'
            : 'pointer-events-none translate-x-2 opacity-0'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
          <div>
            <div className="text-[9px] font-bold tracking-[0.2em] text-sky-400">
              NEVORA
            </div>

            <h2 className="mt-0.5 text-sm font-semibold text-slate-100">
              Node Library
            </h2>
          </div>

          <span className="text-xs text-slate-500">04</span>
        </div>

        {/* Nodes */}
        <div className="p-2.5">
          <div className="mb-2 px-1 text-[9px] font-bold tracking-[0.16em] text-slate-500">
            COMPONENTS
          </div>

          <div className="space-y-1">
            {nodes.map((node) => (
              <button
                key={node.name}
                type="button"
                onClick={()=>{
                  console.log('PALETTE CLICK:', node.name)
                  node.action();
                }}
                className="group/item flex w-full items-center gap-3 rounded-lg border border-transparent px-2.5 py-2 text-left transition-all duration-200 hover:border-white/[0.07] hover:bg-white/[0.045] active:scale-[0.98]"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-sm font-bold transition-colors ${colors[node.color]}`}
                >
                  {node.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold text-slate-200 group-hover/item:text-white">
                    {node.name}
                  </div>

                  <div className="mt-0.5 text-[9px] text-slate-500">
                    {node.description}
                  </div>
                </div>

                <span className="text-xs text-slate-500 opacity-0 transition-all group-hover/item:translate-x-0.5 group-hover/item:opacity-100">
                  +
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/[0.07] px-4 py-2.5">
          <span className="text-[9px] text-slate-500">
            Workflow components
          </span>
        </div>
      </div>
    </aside>
  );
}