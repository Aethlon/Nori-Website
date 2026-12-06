import { ArrowRight, Check, GitBranch, Layers, Send, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    tag: "intent",
    title: "Say what should be true",
    copy: "Attach the error, file, or screenshot. State the outcome, not the steps.",
    surface: (
      <div className="rounded-xl border border-ink/10 bg-white p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground/55">
            new session
          </span>
          <span className="flex items-center gap-1 rounded-full bg-cobalt/[0.07] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-cobalt">
            <span className="size-1 rounded-full bg-cobalt" />
            preview
          </span>
        </div>
        <p className="mt-3 text-[11.5px] leading-relaxed text-ink/75">
          Add retry with backoff to the webhook sender. Keep the existing signature.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["@ sender.ts", "# issue", "screenshot"].map((chip) => (
            <span
              key={chip}
              className="rounded-md border border-ink/10 bg-paper/70 px-1.5 py-1 font-mono text-[8px] text-muted-foreground/70"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-2">
          <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground/45">
            plan · work
          </span>
          <span className="grid size-5 place-items-center rounded bg-cobalt text-white">
            <Send size={9} strokeWidth={1.8} />
          </span>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    tag: "run",
    title: "The agent works the turn",
    copy: "It reads the failing path, chooses a route, edits, and runs the checks. You can steer or queue the next request.",
    surface: (
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#08080B]">
        {[
          ["Planned", "read sender.ts and its tests"],
          ["Read", "src/webhooks/sender.ts"],
          ["Edited", "src/webhooks/sender.ts"],
        ].map(([label, detail]) => (
          <div
            key={label}
            className="flex items-start gap-2 border-b border-white/[0.06] px-2.5 py-2 last:border-b-0"
          >
            <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-cobalt-bright/80" />
            <div className="min-w-0">
              <p className="text-[9.5px] text-white/65">{label}</p>
              <p className="mt-0.5 truncate font-mono text-[8px] text-white/30">{detail}</p>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 px-2.5 py-2 text-[8.5px] uppercase tracking-[0.1em] text-white/30">
          <span className="text-cobalt-bright/80">steer</span>
          <span>queue</span>
          <span className="ml-auto">14k / 200k</span>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    tag: "isolate",
    title: "Work stays in its own checkout",
    copy: "The change lands in a worktree with a live diff and a checkpoint. Your checkout and branch stay untouched.",
    surface: (
      <div className="rounded-xl border border-ink/10 bg-white p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground/55">
            <GitBranch size={10} strokeWidth={1.8} />
            worktree
          </span>
          <span className="rounded-full bg-cobalt/[0.07] px-2 py-0.5 font-mono text-[8px] text-cobalt">
            isolated
          </span>
        </div>
        <p className="mt-2 font-mono text-[10px] text-ink/75">feat/webhook-retry</p>
        <div className="mt-3 space-y-1.5 border-t border-ink/10 pt-2">
          <div className="flex items-center justify-between font-mono text-[8.5px] text-muted-foreground/60">
            <span>checkpoint</span>
            <span className="text-ink/55">before edit</span>
          </div>
          <div className="flex items-center justify-between font-mono text-[8.5px] text-muted-foreground/60">
            <span>diff</span>
            <span className="text-cobalt">2 files · +60 −8</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: "04",
    tag: "review",
    title: "Nothing merges unseen",
    copy: "Review the diff, run the checks, then merge. The evidence ships with the answer.",
    surface: (
      <div className="rounded-xl border border-white/10 bg-[#08080B] p-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/40">
            <ShieldCheck size={10} strokeWidth={1.8} />
            review
          </span>
          <span className="font-mono text-[8px] text-cobalt-bright/80">2 files</span>
        </div>
        <div className="mt-2 rounded-md border border-white/[0.07] bg-[#060609] px-2 py-1.5 font-mono text-[8px] leading-relaxed">
          <p className="text-rose-300/60">- await sendOnce(event)</p>
          <p className="text-cobalt-bright/85">+ await withRetry(sendOnce, {"{"}</p>
          <p className="text-cobalt-bright/85">+ attempts: 3, backoff: 'exp'</p>
          <p className="text-cobalt-bright/85">{"+ })"}</p>
        </div>
        <div className="mt-2 flex items-center gap-3 font-mono text-[8px] text-white/40">
          <span className="flex items-center gap-1 text-cobalt-bright/80">
            <Check size={9} strokeWidth={2.2} /> typecheck
          </span>
          <span className="flex items-center gap-1 text-cobalt-bright/80">
            <Check size={9} strokeWidth={2.2} /> tests
          </span>
        </div>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 border-t border-border py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-ink/10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              How it works
            </p>
            <h2 className="mt-4 max-w-2xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
              From intent to
              <br />
              verified change.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground lg:ml-auto">
            Understand, isolate, change, prove. Four steps, and the diff is part of the answer.
          </p>
        </div>

        <div className="mt-10 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/50">
          <Layers size={12} strokeWidth={1.7} className="text-cobalt" />
          one change · four surfaces
          <span className="ml-auto hidden items-center gap-1.5 sm:flex">
            ADE <ArrowRight size={10} /> IDE
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="group relative flex flex-col rounded-[22px] border border-ink/10 bg-white/55 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt/25 hover:bg-white sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] tracking-[0.12em] text-cobalt">
                  {step.number}
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground/55">
                  {step.tag}
                </span>
              </div>

              <div className="mt-4">{step.surface}</div>

              <h3 className="mt-5 text-[17px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                {step.copy}
              </p>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center font-mono text-[9.5px] leading-relaxed tracking-[0.04em] text-muted-foreground/55">
          No silent edits. No unreviewed merges. The worktree, the checks, and the diff stay
          attached to the answer.
        </p>
      </div>
    </section>
  );
}
