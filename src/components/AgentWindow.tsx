import { ArrowRight, Bot } from "lucide-react";
import { AgentRunPreview } from "./AgentRunPreview";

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

export function AgentWindow() {
  return (
    <section id="product" className="relative scroll-mt-24 border-t border-border py-28 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-ink/10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              The product
            </p>
            <h2 className="mt-5 max-w-3xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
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
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-cobalt/20 bg-cobalt/[0.055] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt">
              <span className="size-1.5 rounded-full bg-cobalt" />
              Agent window · opens at startup
            </span>
          </div>
        </div>

        <article className="group relative mt-12 overflow-hidden rounded-[28px] border border-ink/10 bg-white/65 p-5 transition-colors hover:border-cobalt/25 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl border border-ink/10 bg-paper text-cobalt">
                <Bot size={17} strokeWidth={1.7} />
              </span>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/60">
                  ADE
                </p>
                <h3 className="text-lg font-medium tracking-[-0.025em] text-ink">
                  Agent Development Environment
                </h3>
              </div>
            </div>
            <span className="rounded-full border border-ink/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground/65">
              Native Rust agent
            </span>
          </div>

          <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
            Sessions, steer, queue, worktrees, checkpoints, and review live in the agent window, so
            a run keeps its thread, its diff, and its checks together.
          </p>

          <div className="relative mt-5 overflow-hidden rounded-2xl border border-ink/10 bg-[#0B0B0E] p-2">
            <div className="pointer-events-none">
              <AgentRunPreview />
            </div>
          </div>

          <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {points.map((point, index) => (
              <li key={point.label} className="border-t border-ink/10 pt-3">
                <span className="font-mono text-[10px] tracking-[0.14em] text-cobalt">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-1.5 text-[13px] font-medium leading-snug text-ink/85">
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
            className="group inline-flex items-center gap-2 text-sm text-ink/70 transition-colors hover:text-cobalt"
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
