import { ArrowRight, Bot, Check, GitBranch } from "lucide-react";

const points = [
  {
    label: "Sessions, steer, and queue",
    gloss: "Change direction mid-run, without restarting",
  },
  {
    label: "One worktree per thread",
    gloss: "Parallel runs cannot overwrite your tree",
  },
  {
    label: "Review the diff before merge",
    gloss: "Diff and repo checks stay with the thread",
  },
  {
    label: "Checkpoints pinned as git trees",
    gloss: "Restore without touching HEAD",
  },
];

const threads = [
  {
    name: "feat/webhook-retry",
    detail: "Retry webhooks · sender.ts",
    status: "Running",
    checks: "2 / 3",
    tone: "run",
  },
  {
    name: "fix/lsp-hover-crash",
    detail: "Hover crash · lsp client",
    status: "In review",
    checks: "3 / 3",
    tone: "review",
  },
  {
    name: "chore/release-smoke",
    detail: "Release smoke · packaging",
    status: "Queued",
    checks: "—",
    tone: "queued",
  },
] as const;

function StatusDot({ tone }: { tone: (typeof threads)[number]["tone"] }) {
  if (tone === "queued") return <span className="size-1.5 rounded-full bg-white/25" />;
  if (tone === "review") return <span className="size-1.5 rounded-full bg-cobalt-bright" />;
  return (
    <span className="relative flex size-1.5">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
      <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
    </span>
  );
}

export function AgentWindow() {
  return (
    <section id="product" className="relative scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow">The product</p>
            <h2 className="mt-5 max-w-3xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.4rem]">
              One product.
              <br />
              One agent window.
            </h2>
          </div>
          <div className="lg:ml-auto lg:max-w-sm">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              The agent gets its own window — the first surface ALEPH opens. Start a session, steer
              it mid-run, or queue the next request without opening another app.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-cobalt/25 bg-cobalt/[0.07] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt-bright">
              <span className="size-1.5 rounded-full bg-cobalt" />
              Agent window · opens at startup
            </span>
          </div>
        </div>

        <article className="group relative mt-12 overflow-hidden rounded-[28px] border border-border bg-card p-5 transition-colors hover:border-white/15 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl border border-border bg-white/[0.03] text-cobalt-bright">
                <Bot size={17} strokeWidth={1.7} />
              </span>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/60">
                  ADE
                </p>
                <h3 className="text-lg font-medium tracking-[-0.025em] text-foreground">
                  Agent Development Environment
                </h3>
              </div>
            </div>
            <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground/65">
              Native Rust agent
            </span>
          </div>

          <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
            Sessions, steer, queue, worktrees, checkpoints, and review live in the agent window, so
            a run keeps its thread, its diff, and its checks together.
          </p>

          {/* Thread table: the ServerOS service-list register, for agent work. */}
          <div className="mt-5 overflow-hidden rounded-xl border border-border bg-[#08080c]">
            <div className="flex items-center gap-1 border-b border-border px-3 pt-2.5">
              {["Threads", "Worktrees", "Checks"].map((tab, index) => (
                <span
                  key={tab}
                  className={`rounded-t-md border-b-2 px-3 pb-2 text-[11px] ${
                    index === 0
                      ? "border-cobalt text-foreground"
                      : "border-transparent text-muted-foreground/60"
                  }`}
                >
                  {tab}
                </span>
              ))}
              <span className="ml-auto pb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/40">
                3 threads
              </span>
            </div>

            <div className="hidden grid-cols-[1.4fr_0.9fr_0.5fr_0.7fr] gap-4 border-b border-border px-4 py-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground/40 sm:grid">
              <span>Thread</span>
              <span>Status</span>
              <span>Checks</span>
              <span>Worktree</span>
            </div>

            {threads.map((thread) => (
              <div
                key={thread.name}
                className="grid grid-cols-1 gap-2 border-b border-white/[0.05] px-4 py-3 last:border-b-0 hover:bg-white/[0.02] sm:grid-cols-[1.4fr_0.9fr_0.5fr_0.7fr] sm:items-center sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-[11.5px] text-foreground/85">
                    {thread.name}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] text-muted-foreground/60">
                    {thread.detail}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                  <StatusDot tone={thread.tone} />
                  {thread.status}
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-muted-foreground/80">
                  {thread.checks === "3 / 3" ? (
                    <Check size={11} strokeWidth={2.4} className="text-emerald-400/80" />
                  ) : null}
                  {thread.checks}
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[9.5px] text-muted-foreground/45">
                  <GitBranch size={10} strokeWidth={1.7} />
                  <span className="truncate">{thread.name.split("/").slice(-1)[0]}</span>
                </div>
              </div>
            ))}

            <div className="flex items-center gap-2 bg-white/[0.02] px-4 py-2.5 text-[10.5px] text-muted-foreground/60">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Your checkout and branch are never touched
            </div>
          </div>

          <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {points.map((point, index) => (
              <li key={point.label} className="border-t border-border pt-3">
                <span className="font-mono text-[10px] tracking-[0.14em] text-cobalt-bright">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-1.5 text-[13px] font-medium leading-snug text-foreground/85">
                  {point.label}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                  {point.gloss}
                </p>
              </li>
            ))}
          </ul>
        </article>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#how-it-works"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Follow one change from intent to verified
            <ArrowRight
              size={15}
              strokeWidth={1.4}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/50">
            Agent window · local workspace
          </p>
        </div>
      </div>
    </section>
  );
}
