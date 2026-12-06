import { Check, Code2, Bot, ArrowRight } from "lucide-react";
import { AgentRunPreview } from "./AgentRunPreview";
import { IdePreview } from "./IdePreview";

const views = [
  {
    id: "ade",
    icon: Bot,
    label: "ADE",
    name: "Agent Development Environment",
    status: "Native Rust agent",
    copy: "The agent gets its own window. Start a session, steer it mid-run, or queue the next request without opening another app.",
    points: [
      "Sessions, steer, and queue",
      "One worktree per thread",
      "Review the diff before merge",
      "Optional local dictation",
    ],
    preview: <AgentRunPreview />,
  },
  {
    id: "ide",
    icon: Code2,
    label: "IDE",
    name: "Editor and workspace",
    status: "Same local workspace",
    copy: "The code stays in a real editor. Files, diffs, diagnostics, terminal, and Git sit beside the agent, not behind it.",
    points: [
      "Monaco files and diffs",
      "LSP diagnostics and symbols",
      "Local PTY and multiple shells",
      "Git status and worktrees",
    ],
    preview: <IdePreview />,
  },
];

export function TwoViews() {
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
              Two views.
            </h2>
          </div>
          <div className="lg:ml-auto lg:max-w-sm">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              The agent has a window. The code has an editor. Switch between them without changing
              projects, losing the thread, or opening a second workspace.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-cobalt/20 bg-cobalt/[0.055] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt">
              <span className="size-1.5 rounded-full bg-cobalt" />
              Shared shell + settings · in development
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 xl:grid-cols-2">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <article
                key={view.id}
                className="group relative overflow-hidden rounded-[28px] border border-ink/10 bg-white/65 p-5 transition-colors hover:border-cobalt/25 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-xl border border-ink/10 bg-paper text-cobalt">
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/60">
                        {view.label}
                      </p>
                      <h3 className="text-lg font-medium tracking-[-0.025em] text-ink">
                        {view.name}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full border border-ink/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground/65">
                    {view.status}
                  </span>
                </div>

                <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
                  {view.copy}
                </p>

                <div className="relative mt-5 overflow-hidden rounded-2xl border border-ink/10 bg-[#0B0B0E] p-2">
                  <div className="pointer-events-none">{view.preview}</div>
                </div>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {view.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-[12.5px] text-ink/70">
                      <Check className="size-3.5 shrink-0 text-cobalt" strokeWidth={2.2} />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 rounded-[24px] border border-ink/10 bg-paper/60 p-5 sm:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cobalt">
              The integration round
            </p>
            <h3 className="mt-3 max-w-xl text-2xl font-medium tracking-[-0.035em] text-ink">
              One switch, one shell, one settings surface.
            </h3>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
              The shared shell and shared settings are being integrated now. They are in
              development; this page does not call them shipped.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {["One switch", "Shared shell", "Shared settings"].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white/70 px-3 py-2.5"
              >
                <span className="text-[12.5px] text-ink/70">{item}</span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-cobalt">
                  In development
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#how-it-works"
            className="group inline-flex items-center gap-2 text-sm text-ink/70 transition-colors hover:text-cobalt"
          >
            Follow one change through both views
            <ArrowRight
              size={15}
              strokeWidth={1.4}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/50">
            One local workspace · two surfaces
          </p>
        </div>
      </div>
    </section>
  );
}
