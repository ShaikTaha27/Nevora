import { Handle, Position } from 'reactflow';

export function HttpNode({
  data,
}: {
  data: { label: string };
}) {
  return (
    <div className="group relative min-w-[220px] overflow-visible rounded-xl border border-sky-500/30 bg-[#151a22] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-200 hover:border-sky-400/70 hover:shadow-[0_0_25px_rgba(56,189,248,0.12)]">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/20 bg-sky-500/10 text-sky-400">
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
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18" />
            <path d="M12 3a15 15 0 0 1 0 18" />
            <path d="M12 3a15 15 0 0 0 0 18" />
          </svg>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[0.18em] text-sky-400">
            HTTP REQUEST
          </div>

          <div className="mt-0.5 text-[11px] text-slate-500">
            External connection
          </div>
        </div>

        <div className="ml-auto rounded-md border border-sky-500/20 bg-sky-500/10 px-2 py-1 text-[9px] font-bold tracking-wider text-sky-400">
          HTTP
        </div>

      </div>

      {/* Content */}
      <div className="px-4 py-4">

        <div className="text-sm font-semibold text-slate-100">
          {data.label}
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="rounded border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 text-[9px] font-bold text-emerald-400">
            REQUEST
          </span>

          <span className="text-[10px] text-slate-500">
            Sends data to an endpoint
          </span>
        </div>

      </div>

      {/* Input */}
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-[#151a22] !bg-sky-400"
      />

      {/* Output */}
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-[#151a22] !bg-sky-400"
      />

    </div>
  );
}