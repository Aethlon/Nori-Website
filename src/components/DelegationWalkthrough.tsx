import { ArrowRight, Check, Cloud } from "lucide-react";

const steps = [
  {
    title: "You ask once",
    body: "One request in the thread: split the refactor across the parser, the tests and the docs.",
  },
  {
    title: "The agent splits it",
    body: "It becomes a room with a plan: tasks with a goal, target files and a budget each.",
  },
  {
    title: "The crew fans out",
    body: "Crew bots pick up tasks in their own worktrees. Long jobs can continue on a cloud worker.",
  },
  {
    title: "The board keeps up",
    body: "Tasks, dispatches, messages and gates stay visible while the workers run.",
  },
  {
    title: "You decide",
    body: "Approve a gate, pause a worker or read a transcript. Results come back to one thread.",
  },
];

const workers = [
  { name: "parser", detail: "read → edit · 2 files", state: "running" },
  { name: "tests", detail: "pnpm test parser", state: "running" },
  { name: "docs", detail: "waiting for the parser", state: "queued" },
  { name: "cloud", detail: "continues off-device · paid", state: "cloud" },
];

const legend = [
  { label: "Local worker", tone: "bg-white/30" },
  { label: "Running", tone: "bg-emerald-400" },
  { label: "Cloud worker", tone: "border border-dashed border-white/40" },
  { label: "Gate", tone: "bg-white/60" },
];

function WorkerDot({ state }: { state: string }) {
  if (state === "running")
    return <span className="size-1.5 shrink-0 rounded-full bg-emerald-400" />;
  if (state === "cloud")
    return <span className="size-1.5 shrink-0 rounded-full border border-dashed border-white/40" />;
  return <span className="size-1.5 shrink-0 rounded-full bg-white/20" />;
}

export function DelegationWalkthrough() {
  return (
    <section id="delegation" className="relative border-t border-border py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            Inside a delegation.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            What happens when the agent decides one worker is not enough: a room, a plan, a crew of
            bots, and a gate you have to pass before anything merges.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <ol className="border-t border-border">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5 border-b border-border py-4">
                <span className="w-6 shrink-0 font-mono text-[10px] tracking-[0.12em] text-muted-foreground/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[14.5px] font-medium text-foreground/90">{step.title}</h3>
                  <p className="mt-1 max-w-md text-[13px] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="overflow-hidden rounded-2xl border border-border bg-[#08080c]">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/50">
                Delegation
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground/40">
                <Cloud size={10} strokeWidth={1.7} />3 workers + cloud
              </span>
            </div>

            <div className="px-4 py-4 sm:px-5">
              <div className="flex items-center gap-2 text-[11.5px] text-foreground/80">
                thread
                <span className="text-muted-foreground/40">·</span>
                <span className="truncate">Refactor the parser</span>
                <span className="ml-auto shrink-0 rounded-full border border-border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground/50">
                  delegated
                </span>
              </div>

              <div className="relative mt-3 border-l border-border pl-4">
                {workers.map((worker) => (
                  <div
                    key={worker.name}
                    className="relative flex items-center gap-3 border-b border-white/[0.05] py-2.5 last:border-b-0"
                  >
                    <span aria-hidden className="absolute -left-4 top-1/2 h-px w-3 bg-border" />
                    <WorkerDot state={worker.state} />
                    <span className="w-10 shrink-0 font-mono text-[9.5px] text-muted-foreground/45">
                      {worker.name}
                    </span>
                    <span className="min-w-0 truncate font-mono text-[9.5px] text-muted-foreground/55">
                      {worker.detail}
                    </span>
                    <span className="ml-auto shrink-0 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground/40">
                      {worker.state}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2">
                <span className="min-w-0 truncate text-[10.5px] text-foreground/60">
                  Gate: merge parser + tests
                </span>
                <span className="ml-auto flex shrink-0 items-center gap-1">
                  <span className="rounded bg-foreground px-2 py-0.5 text-[9px] font-medium text-background">
                    Approve
                  </span>
                  <span className="rounded border border-border px-2 py-0.5 text-[9px] text-muted-foreground/60">
                    Review diff
                  </span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border px-4 py-3">
              {legend.map((item) => (
                <span
                  key={item.label}
                  className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground/45"
                >
                  <span className={`size-1.5 rounded-full ${item.tone}`} />
                  {item.label}
                </span>
              ))}
              <span className="ml-auto flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground/35">
                <Check size={9} strokeWidth={2.2} />
                transcripts kept
                <ArrowRight size={9} strokeWidth={1.8} />
                thread
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
