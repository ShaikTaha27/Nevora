import { Handle, Position } from 'reactflow';

export function DebugNode({
  data,
}: {
  data: { label: string };
}) {
  return (
    <div className="group relative min-w-[220px] overflow-visible rounded-xl border border-amber-500/30 bg-[#1b1916] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-200 hover:border-amber-400/70 hover:shadow-[0_0_25px_rgba(245,158,11,0.12)]">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-400">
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
            <path d="M8 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" />
            <path d="M16 5h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3" />
            <path d="m10 9-2 3 2 3" />
            <path d="m14 9 2 3-2 3" />
          </svg>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[0.18em] text-amber-400">
            DEBUG OUTPUT
          </div>

          <div className="mt-0.5 text-[11px] text-slate-500">
            Inspect execution data
          </div>
        </div>

        <div className="ml-auto rounded-md border border-amber-500/20 bg-amber-500/10 px-2 py-1 text-[9px] font-bold tracking-wider text-amber-400">
          LOG
        </div>

      </div>

      {/* Content */}
      <div className="px-4 py-4">

        <div className="text-sm font-semibold text-slate-100">
          {data.label}
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="rounded border border-amber-500/20 bg-amber-500/10 px-2 py-1 text-[9px] font-bold text-amber-400">
            INSPECT
          </span>

          <span className="text-[10px] text-slate-500">
            View node input and output
          </span>
        </div>

      </div>

      {/* Input */}
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-[#1b1916] !bg-amber-400"
      />

      {/* Output */}
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-[#1b1916] !bg-amber-400"
      />

    </div>
  );
}