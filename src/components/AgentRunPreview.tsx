import {
  Check,
  ChevronRight,
  Circle,
  FileCode2,
  GitBranch,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const steps = [
  {
    icon: Circle,
    label: "Plan",
    detail: "Read the webhook sender, its tests, and the retry policy",
    status: "done",
  },
  {
    icon: FileCode2,
    label: "Read",
    detail: "src/webhooks/sender.ts",
    status: "done",
  },
  {
    icon: GitBranch,
    label: "Edit",
    detail: "src/webhooks/sender.ts",
    meta: "+42 −8",
    status: "done",
  },
  {
    icon: Terminal,
    label: "Verify",
    detail: "pnpm test webhooks",
    status: "running",
  },
];

export function AgentRunPreview() {
  return (
    <div className="relative min-w-0">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-none bg-[radial-gradient(circle_at_70%_20%,rgba(16,185,129,0.12),transparent_55%)] blur-2xl"
      />

      <div className="relative min-w-0 overflow-hidden rounded-none border border-white/15 bg-[#0A0A0C] shadow-[8px_8px_0_0_rgba(11,11,12,0.18)]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded-none border border-white/10 bg-white/[0.04] font-mono text-[9px] text-white/80">
              H
            </span>
            <span className="font-mono text-[11px] text-neutral-400">haru — agent</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt-bright">
            <span className="size-1.5 animate-pulse rounded-full bg-cobalt-bright" />
            running
          </div>
        </div>

        <div className="border-b border-white/10 px-5 py-4">
          <p className="text-[12px] text-neutral-500">
            Add retry with backoff to the webhook sender
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-neutral-600">
            <span className="flex items-center gap-1.5">
              <GitBranch className="size-3" /> feat/webhook-retry
            </span>
            <span className="text-neutral-800">/</span>
            <span>worktree · isolated</span>
            <span className="text-neutral-800">/</span>
            <span>2 files changed</span>
          </div>
        </div>

        <div className="px-5 py-2">
          {steps.map((step, index) => (
            <div
              key={step.label}
              className="flex items-start gap-3 border-b border-white/[0.07] py-2.5 last:border-b-0"
            >
              <div className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-none border border-white/10 bg-white/[0.02]">
                <step.icon className="size-3 text-neutral-500" strokeWidth={1.6} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                    {step.label}
                  </span>
                  {step.meta && (
                    <span className="font-mono text-[9px] text-cobalt-bright">{step.meta}</span>
                  )}
                  {step.status === "done" ? (
                    <Check className="size-3 text-cobalt-bright" strokeWidth={2} />
                  ) : (
                    <span className="size-2 animate-pulse rounded-full bg-amber-300/80" />
                  )}
                </div>
                <p className="mt-0.5 truncate font-mono text-[10px] text-neutral-600">
                  {step.detail}
                </p>
              </div>
              {index === steps.length - 1 && (
                <ChevronRight className="mt-1 size-3 text-neutral-700" strokeWidth={1.5} />
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 bg-[#080809] px-5 py-3">
          <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-600">
            diff · src/webhooks/sender.ts
          </div>
          <div className="mt-2 space-y-0.5 overflow-hidden font-mono text-[10px] leading-relaxed">
            <div className="break-all text-rose-300/60">- await sendOnce(event)</div>
            <div className="break-all text-cobalt-bright">
              + await retry(sendOnce, {`{`} attempts: 3, backoff: "exponential" {`}`})
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-5 py-2.5 font-mono text-[9px] text-neutral-600">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="size-3 text-cobalt-bright" /> review before merge
          </span>
          <span>checks · running</span>
        </div>
      </div>
    </div>
  );
}
