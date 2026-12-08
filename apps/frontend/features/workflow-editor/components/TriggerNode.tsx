import { Handle, Position } from 'reactflow';

export function TriggerNode({
  data,
}: {
  data: { label: string };
}) {
  return (
    <div className="group relative min-w-[220px] overflow-visible rounded-xl border border-emerald-500/30 bg-[#151c20] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-200 hover:border-emerald-400/70 hover:shadow-[0_0_25px_rgba(16,185,129,0.12)]">

      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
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
            <path d="M13 2 4 14h7l-1 8 10-12h-7l1-8Z" />
          </svg>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-[0.18em] text-emerald-400">
            TRIGGER
          </div>

          <div className="mt-0.5 text-[11px] text-slate-500">
            Workflow entry point
          </div>
        </div>

        <div className="ml-auto h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />

      </div>

      <div className="px-4 py-4">
        <div className="text-sm font-semibold text-slate-100">
          {data.label}
        </div>

        <div className="mt-1 text-xs text-slate-500">
          Starts workflow execution
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-[#151c20] !bg-emerald-400"
      />

    </div>
  );
}