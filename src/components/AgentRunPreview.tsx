import {
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  FileCode2,
  GitBranch,
  Loader2,
  Search,
  Send,
  ShieldCheck,
  SquarePen,
  Terminal,
} from "lucide-react";

const threads = [
  { title: "Webhook retry", active: true },
  { title: "LSP hover crash" },
  { title: "Release smoke" },
];

const activity = [
  {
    icon: Search,
    label: "Planned",
    detail: "Read 3 files · found the send path and its tests",
    meta: "4.2s",
  },
  {
    icon: FileCode2,
    label: "Read",
    detail: "src/webhooks/sender.ts",
  },
  {
    icon: GitBranch,
    label: "Edited",
    detail: "src/webhooks/sender.ts",
    meta: "+42 −8",
  },
];

const checks = [
  { label: "typecheck", state: "pass" },
  { label: "unit tests", state: "running" },
  { label: "eslint", state: "queued" },
];

const diff = [
  { n: "41", kind: "ctx", text: "  await sendOnce(event)" },
  { n: "42", kind: "del", text: "- await sendOnce(event)" },
  { n: "42", kind: "add", text: "+ await withRetry(sendOnce, {" },
  { n: "43", kind: "add", text: "+   attempts: 3, backoff: 'exp'" },
  { n: "44", kind: "add", text: "+ })" },
  { n: "45", kind: "ctx", text: "  )" },
];

export function AgentRunPreview() {
  return (
    <div className="relative min-w-0">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(circle_at_70%_20%,rgba(91,118,255,0.16),transparent_58%)] blur-2xl"
      />

      <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/12 bg-[#0B0B0E] shadow-[0_36px_90px_-40px_rgba(11,11,12,0.65)]">
        {/* title bar */}
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-[7px] rounded-full bg-white/12 ring-1 ring-white/10" />
            <span className="size-[7px] rounded-full bg-white/12 ring-1 ring-white/10" />
            <span className="size-[7px] rounded-full bg-white/12 ring-1 ring-white/10" />
          </div>
          <span className="ml-1 flex items-center gap-1.5 text-[11.5px]">
            <span className="font-medium text-white/80">aleph</span>
            <ChevronRight size={10} strokeWidth={1.8} className="text-white/20" />
            <span className="truncate text-white/40">Retry webhooks</span>
          </span>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 px-2.5 py-1 text-[9px] font-medium text-white/45 sm:flex">
              <span className="size-1.5 rounded-full bg-white/40" />
              sonnet 4.5
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/[0.07] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-white/60">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
              running
            </span>
          </div>
        </div>

        {/* view tabs */}
        <div className="flex items-center gap-4 border-b border-white/[0.07] px-4">
          {["Chat", "Diff", "Terminal"].map((tab, index) => (
            <span
              key={tab}
              className={`border-b py-2 text-[10.5px] ${
                index === 0 ? "border-foreground text-white/85" : "border-transparent text-white/30"
              }`}
            >
              {tab}
            </span>
          ))}
          <span className="ml-auto flex items-center gap-1 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[8.5px] text-white/25">
            ⌘K
          </span>
        </div>

        <div className="grid min-h-[420px] grid-cols-1 xl:grid-cols-[140px_1fr_196px]">
          {/* thread rail */}
          <aside className="hidden border-r border-white/[0.07] p-3 xl:block">
            <div className="flex items-center justify-between px-1">
              <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-white/30">
                Threads
              </span>
              <SquarePen className="size-3 text-white/30" strokeWidth={1.6} />
            </div>
            <div className="mt-3 space-y-0.5">
              {threads.map((thread) => (
                <div
                  key={thread.title}
                  className={`flex items-center gap-2 rounded-sm px-2 py-1.5 text-[10.5px] ${
                    thread.active ? "bg-white/[0.06] text-white/85" : "text-white/40"
                  }`}
                >
                  <span
                    className={`size-1 shrink-0 rounded-full ${
                      thread.active ? "bg-foreground/70" : "bg-white/20"
                    }`}
                  />
                  <span className="truncate">{thread.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-white/[0.07] pt-3">
              <div className="flex items-center justify-between px-1 text-[9px] text-white/25">
                <span>Worktree</span>
                <span className="text-foreground/60/80">isolated</span>
              </div>
              <div className="mt-2 truncate rounded-sm bg-white/[0.03] px-2 py-1.5 font-mono text-[9px] text-white/40">
                feat/webhook-retry
              </div>
            </div>

            <div className="mt-5 border-t border-white/[0.07] pt-3">
              <div className="flex items-center justify-between px-1 text-[9px] text-white/25">
                <span>Checks</span>
                <span className="text-white/45">1 / 3</span>
              </div>
              <div className="mt-2 space-y-1.5 px-1">
                {checks.map((check) => (
                  <div key={check.label} className="flex items-center gap-1.5 text-[9px]">
                    {check.state === "pass" ? (
                      <Check className="size-2.5 text-foreground/60/80" strokeWidth={2.2} />
                    ) : check.state === "running" ? (
                      <Loader2 className="size-2.5 animate-spin text-white/35" strokeWidth={1.8} />
                    ) : (
                      <Circle className="size-2 text-white/15" strokeWidth={1.8} />
                    )}
                    <span className="truncate text-white/35">{check.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-white/[0.07] p-2">
              <div className="flex items-center justify-between text-[9px] text-white/30">
                <span>Context</span>
                <span className="text-white/55">38%</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full w-[38%] bg-foreground/50" />
              </div>
            </div>
          </aside>

          {/* conversation */}
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2 xl:hidden">
              <span className="text-[10px] text-white/40">Retry webhooks</span>
              <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.1em] text-foreground/60">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
                running
              </span>
            </div>

            <div className="flex-1 space-y-4 px-4 py-4">
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-md rounded-br-none border border-white/10 bg-white/[0.08] px-3 py-2 text-[11px] leading-relaxed text-white/85">
                  Add retry with backoff to the webhook sender. Keep the existing signature.
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[10px] text-white/35">
                  <span className="grid size-4 place-items-center bg-white/10">
                    <span className="size-1 bg-foreground/70" />
                  </span>
                  aleph
                  <span className="text-white/15">·</span>
                  <span className="text-white/25">2m ago</span>
                </div>

                <div className="rounded-md border border-white/[0.08] bg-white/[0.02]">
                  {activity.map((step) => {
                    const Icon = step.icon;
                    return (
                      <div
                        key={step.label}
                        className="flex items-start gap-2.5 border-b border-white/[0.05] px-3 py-2 transition-colors last:border-b-0 hover:bg-white/[0.02]"
                      >
                        <Icon className="mt-0.5 size-3 shrink-0 text-white/35" strokeWidth={1.6} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-medium text-white/65">
                              {step.label}
                            </span>
                            {step.meta && (
                              <span className="ml-auto font-mono text-[9px] text-foreground/60/80">
                                {step.meta}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate font-mono text-[9.5px] text-white/30">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  <div className="flex items-center gap-2.5 px-3 py-2">
                    <Loader2
                      className="size-3 shrink-0 animate-spin text-foreground/60"
                      strokeWidth={1.8}
                    />
                    <span className="text-[10px] font-medium text-white/65">Running tests</span>
                    <span className="ml-auto font-mono text-[9px] text-white/30">
                      pnpm test webhooks
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.04] px-3 py-2">
                  <ShieldCheck className="size-3 shrink-0 text-foreground/60" strokeWidth={1.8} />
                  <span className="min-w-0 truncate text-[10px] text-white/60">
                    Run <span className="font-mono text-white/80">pnpm test webhooks</span>?
                  </span>
                  <span className="ml-auto flex shrink-0 items-center gap-1">
                    <span className="rounded bg-foreground px-2 py-0.5 text-[9px] font-medium text-background">
                      Approve
                    </span>
                    <span className="rounded border border-white/10 px-2 py-0.5 text-[9px] text-white/40">
                      Deny
                    </span>
                  </span>
                </div>

                <p className="text-[10.5px] leading-relaxed text-white/45">
                  Added exponential backoff with jitter and capped it at three attempts. The
                  existing signature is untouched.
                </p>
              </div>
            </div>

            <div className="mx-4 mb-3 rounded-md border border-white/[0.1] bg-white/[0.03] px-3 py-2">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[10.5px] text-white/30">
                  Steer the run, or ask a question…
                  <span className="ml-0.5 inline-block h-2.5 w-px animate-pulse bg-foreground/70 align-middle" />
                </span>
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-foreground">
                  <Send className="size-3 text-background" strokeWidth={1.8} />
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-3 text-[8.5px] uppercase tracking-[0.1em] text-white/20">
                <span>plan mode</span>
                <span>approve edits</span>
                <span className="ml-auto">14k / 200k</span>
              </div>
            </div>
          </div>

          {/* review panel */}
          <aside className="hidden border-l border-white/[0.07] p-3 xl:block">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-white/30">
                Review
              </span>
              <span className="rounded-sm bg-white/[0.05] px-1.5 py-0.5 font-mono text-[9px] text-white/40">
                2 files
              </span>
            </div>

            <div className="mt-3 overflow-hidden rounded-lg border border-white/[0.07]">
              <div className="flex items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
                <FileCode2 className="size-2.5 text-white/35" strokeWidth={1.6} />
                <span className="truncate font-mono text-[8.5px] text-white/45">sender.ts</span>
                <span className="ml-auto font-mono text-[8.5px] text-foreground/60/80">+42</span>
              </div>
              <div className="bg-[#08080B] py-2 font-mono text-[8.5px] leading-[1.7]">
                {diff.map((line, index) => (
                  <div
                    key={`${line.n}-${index}`}
                    className={`flex gap-2 px-2 ${
                      line.kind === "add"
                        ? "bg-emerald-400/[0.10] text-emerald-300/85"
                        : line.kind === "del"
                          ? "bg-rose-400/[0.07] text-rose-300/70"
                          : "text-white/25"
                    }`}
                  >
                    <span className="w-3 shrink-0 select-none text-right text-white/15">
                      {line.n}
                    </span>
                    <span className="truncate">{line.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 space-y-1.5">
              {checks.map((check) => (
                <div key={check.label} className="flex items-center gap-2 px-0.5">
                  {check.state === "pass" ? (
                    <Check className="size-3 text-foreground/70" strokeWidth={2} />
                  ) : check.state === "running" ? (
                    <Loader2 className="size-3 animate-spin text-white/40" strokeWidth={1.8} />
                  ) : (
                    <Circle className="size-2.5 text-white/15" strokeWidth={1.8} />
                  )}
                  <span
                    className={`text-[9.5px] ${
                      check.state === "pass" || check.state === "running"
                        ? "text-white/55"
                        : "text-white/25"
                    }`}
                  >
                    {check.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-white/[0.07] px-2 py-1.5 text-[9px] text-white/30">
              <ShieldCheck className="size-3 text-foreground/50" strokeWidth={1.6} />
              review before merge
              <ChevronDown className="ml-auto size-2.5 text-white/20" />
            </div>

            <div className="mt-3 rounded-lg border border-white/[0.07] p-2">
              <div className="flex items-center gap-1.5 text-[9px] text-white/30">
                <Terminal className="size-2.5" strokeWidth={1.6} />
                last command
              </div>
              <p className="mt-1.5 truncate font-mono text-[8.5px] text-white/45">
                $ pnpm test webhooks
              </p>
              <p className="mt-0.5 font-mono text-[8.5px] text-emerald-400/80">18 passed</p>
            </div>
          </aside>
        </div>

        {/* status bar */}
        <div className="flex items-center gap-3 border-t border-white/[0.07] px-4 py-2 text-[8.5px] uppercase tracking-[0.1em] text-white/25">
          <span className="flex items-center gap-1.5">
            <GitBranch className="size-2.5" strokeWidth={1.6} />
            feat/webhook-retry
          </span>
          <span className="text-white/10">·</span>
          <span className="hidden sm:inline">2 files changed</span>
          <span className="hidden sm:inline">· 1 check running</span>
          <span className="ml-auto flex items-center gap-1.5">
            checkpoint saved
            <Check className="size-2.5 text-foreground/60" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </div>
  );
}
