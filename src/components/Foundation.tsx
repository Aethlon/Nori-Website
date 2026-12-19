import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, GitBranch, Send, ShieldCheck } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    tag: "Intake",
    title: "Say what should be true",
    copy: "Attach the error, file, or screenshot. State the outcome, not the steps.",
    surface: (
      <div className="rounded-xl border border-border bg-[#08080c] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/55">
            new session
          </span>
          <span className="flex items-center gap-1 rounded-full bg-white/[0.07] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-foreground/60">
            <span className="size-1 rounded-full bg-foreground/60" />
            preview
          </span>
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-foreground/75">
          Add retry with backoff to the webhook sender. Keep the existing signature.
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["@ sender.ts", "# issue", "screenshot"].map((chip) => (
            <span
              key={chip}
              className="rounded-md border border-border bg-white/[0.03] px-1.5 py-1 font-mono text-[9px] text-muted-foreground/70"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground/45">
            plan · work
          </span>
          <span className="grid size-6 place-items-center rounded bg-foreground text-background">
            <Send size={10} strokeWidth={1.8} />
          </span>
        </div>
      </div>
    ),
  },
  {
    tag: "Plan",
    title: "The agent works the turn",
    copy: "It reads the failing path, chooses a route, edits, and runs the checks. You can steer or queue the next request.",
    surface: (
      <div className="overflow-hidden rounded-xl border border-border bg-[#08080c]">
        {[
          ["Planned", "read sender.ts and its tests"],
          ["Read", "src/webhooks/sender.ts"],
          ["Edited", "src/webhooks/sender.ts"],
          ["Checked", "pnpm test webhooks · 18 passed"],
        ].map(([label, detail]) => (
          <div
            key={label}
            className="flex items-start gap-2.5 border-b border-white/[0.06] px-4 py-3 last:border-b-0"
          >
            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-foreground/50" />
            <div className="min-w-0">
              <p className="text-[11px] text-foreground/65">{label}</p>
              <p className="mt-0.5 truncate font-mono text-[9.5px] text-muted-foreground/60">
                {detail}
              </p>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-3 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground/40">
          <span className="text-foreground/60">steer</span>
          <span>queue</span>
          <span className="ml-auto">14k / 200k</span>
        </div>
      </div>
    ),
  },
  {
    tag: "Build",
    title: "Work stays in its own checkout",
    copy: "The change lands in a worktree with a live diff and a checkpoint. Your checkout and branch stay untouched.",
    surface: (
      <div className="rounded-xl border border-border bg-[#08080c] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground/55">
            <GitBranch size={11} strokeWidth={1.8} />
            worktree
          </span>
          <span className="rounded-full bg-white/[0.07] px-2 py-0.5 font-mono text-[8.5px] text-foreground/60">
            isolated
          </span>
        </div>
        <p className="mt-3 font-mono text-[11.5px] text-foreground/75">feat/webhook-retry</p>
        <div className="mt-4 space-y-2 border-t border-border pt-3">
          <div className="flex items-center justify-between font-mono text-[9.5px] text-muted-foreground/60">
            <span>checkpoint</span>
            <span className="text-foreground/55">before edit</span>
          </div>
          <div className="flex items-center justify-between font-mono text-[9.5px] text-muted-foreground/60">
            <span>diff</span>
            <span className="text-foreground/60">2 files · +60 −8</span>
          </div>
          <div className="flex items-center justify-between font-mono text-[9.5px] text-muted-foreground/60">
            <span>your checkout</span>
            <span className="text-foreground/55">untouched</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    tag: "Review",
    title: "Nothing merges unseen",
    copy: "Review the diff, run the checks, then merge. The evidence ships with the answer.",
    surface: (
      <div className="rounded-xl border border-border bg-[#08080c] p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground/55">
            <ShieldCheck size={11} strokeWidth={1.8} />
            review
          </span>
          <span className="font-mono text-[9px] text-muted-foreground/60">2 files</span>
        </div>
        <div className="mt-3 rounded-md border border-white/[0.07] bg-[#060609] px-3 py-2 font-mono text-[9px] leading-relaxed">
          <p className="text-rose-300/60">- await sendOnce(event)</p>
          <p className="text-emerald-300/85">+ await withRetry(sendOnce, {"{"}</p>
          <p className="text-emerald-300/85">+ attempts: 3, backoff: &apos;exp&apos;</p>
          <p className="text-emerald-300/85">{"+ })"}</p>
        </div>
        <div className="mt-3 flex items-center gap-4 font-mono text-[9px] text-muted-foreground/50">
          <span className="flex items-center gap-1 text-foreground/60">
            <Check size={10} strokeWidth={2.2} /> typecheck
          </span>
          <span className="flex items-center gap-1 text-foreground/60">
            <Check size={10} strokeWidth={2.2} /> tests
          </span>
          <span className="ml-auto">merge ready</span>
        </div>
      </div>
    ),
  },
];

export function Foundation() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section
      id="foundation"
      className="relative scroll-mt-24 border-t border-border py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            Build on a shared foundation.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            Structured context for your agent: the intent, the plan, the worktree, and the review
            all stay attached to one thread.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <div
              role="tablist"
              aria-label="The loop"
              aria-orientation="vertical"
              className="flex flex-col border-t border-border"
            >
              {steps.map((item, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={item.tag}
                    id={`foundation-tab-${index}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={`foundation-panel-${index}`}
                    onClick={() => setActive(index)}
                    className={`relative border-b border-border py-5 pl-4 pr-2 text-left transition-colors ${
                      isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute bottom-0 left-0 top-0 w-px transition-colors ${
                        isActive ? "bg-foreground" : "bg-transparent"
                      }`}
                    />
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/45">
                        {item.tag}
                      </span>
                      {isActive ? (
                        <span className="ml-auto rounded-full border border-border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground/50">
                          Now
                        </span>
                      ) : null}
                    </div>
                    <h3
                      className={`mt-2.5 text-[18px] font-medium tracking-[-0.02em] transition-colors ${
                        isActive ? "text-foreground" : "text-foreground/60"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-muted-foreground/80">
                      {item.copy}
                    </p>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-3 pt-4">
              <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground/40">
                one change · four steps
              </span>
              <div aria-hidden className="flex flex-1 items-center gap-1">
                {steps.map((item, index) => (
                  <span
                    key={item.tag}
                    className={`h-px flex-1 transition-colors ${
                      index <= active ? "bg-foreground/40" : "bg-border"
                    }`}
                  />
                ))}
              </div>
              <a
                href="#product"
                className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground/50 transition-colors hover:text-foreground"
              >
                See it →
              </a>
            </div>
          </div>

          <div
            id={`foundation-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`foundation-tab-${active}`}
            className="rounded-2xl border border-border bg-white/[0.015] p-3 sm:p-5"
          >
            <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground/45">
              <span>{step.tag}</span>
              <span>{String(active + 1).padStart(2, "0")} / 04</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step.tag}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease }}
                className="mt-4 flex flex-col justify-center sm:min-h-[320px]"
              >
                {step.surface}
              </motion.div>
            </AnimatePresence>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground/40">
              <span>the agent window</span>
              <span>nothing merges unseen</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
