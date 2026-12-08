import { Handle, Position } from 'reactflow';

export function IfNode() {
  return (
    <div className="group relative min-w-[230px] overflow-visible rounded-xl border border-violet-500/30 bg-[#191722] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-200 hover:border-violet-400/70 hover:shadow-[0_0_25px_rgba(139,92,246,0.12)]">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-400">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v6" />
            <path d="M12 9 6 15" />
            <path d="M12 9 18 15" />
            <path d="M6 15v5" />
            <path d="M18 15v5" />
          </svg>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[0.18em] text-violet-400">
            CONDITION
          </div>

          <div className="mt-0.5 text-[11px] text-slate-500">
            Conditional branching
          </div>
        </div>

        <div className="ml-auto rounded-md border border-violet-500/20 bg-violet-500/10 px-2 py-1 text-[9px] font-bold tracking-wider text-violet-400">
          IF
        </div>

      </div>

      {/* Content */}
      <div className="px-4 py-4">

        <div className="text-sm font-semibold text-slate-100">
          IF Condition
        </div>

        <div className="mt-1 text-xs text-slate-500">
          Evaluate an expression and choose a path.
        </div>

      </div>

      {/* Branch outputs */}
      <div className="border-t border-white/[0.06] px-4 py-3">

        <div className="flex items-center justify-between text-[10px] font-bold tracking-wider">

          <span className="text-emerald-400">
            TRUE
          </span>

          <span className="text-rose-400">
            FALSE
          </span>

        </div>

        <div className="mt-2 flex items-center justify-between">

          <div className="h-1.5 w-8 rounded-full bg-emerald-400/60" />

          <div className="h-1.5 w-8 rounded-full bg-rose-400/60" />

        </div>

      </div>

      {/* Input */}
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-[#191722] !bg-violet-400"
      />

      {/* TRUE output */}
      <Handle
        type="source"
        position={Position.Right}
        id="true"
        style={{ top: '65%' }}
        className="!h-3 !w-3 !border-2 !border-[#191722] !bg-emerald-400"
      />

      {/* FALSE output */}
      <Handle
        type="source"
        position={Position.Right}
        id="false"
        style={{ top: '85%' }}
        className="!h-3 !w-3 !border-2 !border-[#191722] !bg-rose-400"
      />

    </div>
  );
}