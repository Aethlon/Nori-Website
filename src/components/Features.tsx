import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Brain,
  Code2,
  GitPullRequest,
  PanelsTopLeft,
  Plug,
  Server,
  Terminal,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
  details: string[];
};

const features: Feature[] = [
  {
    icon: Bot,
    title: "Agent runtime",
    desc: "A pure Rust harness owns the turn: it plans, calls tools, checks its own work, and stops with evidence instead of a guess.",
    details: [
      "A pure Rust harness with no external agent runtime underneath",
      "Steering, approvals, and cancellation while a turn is in flight",
      "Token, time, and tool budgets that fail visibly instead of silently",
      "Every run leaves a durable thread, run, and checkpoint trail",
    ],
  },
  {
    icon: PanelsTopLeft,
    title: "Agent window",
    desc: "The agent is the primary surface. Start a thread, watch the run, and keep the whole task in one place.",
    details: [
      "Threads group follow-up runs without losing the original context",
      "A live queue for fresh tasks, steers, and background continuations",
      "Run status, changed files, checkpoints, and review in the same window",
      "Open the IDE when you need it, not because the agent needs a sidebar",
    ],
  },
  {
    icon: Code2,
    title: "Editor and language intelligence",
    desc: "Monaco, LSP diagnostics, definitions, references, and refactors share the same project as the agent.",
    details: [
      "Diagnostics after edits, not just in the editor you happen to have open",
      "TypeScript, Rust, Python, Go, Java, and more through managed LSP servers",
      "Hover, go-to-definition, find references, and document symbols",
      "The agent uses the same language intelligence you do",
    ],
  },
  {
    icon: Terminal,
    title: "Terminal",
    desc: "A native terminal with real PTY sessions, multiple shells, and background jobs that keep running.",
    details: [
      "bash, zsh, fish, PowerShell, and custom shells",
      "Foreground commands yield to a steer instead of blocking the run",
      "Background jobs stream to a log and wake the agent when they finish",
      "The terminal Nori built, now one pane of a larger workspace",
    ],
  },
  {
    icon: GitPullRequest,
    title: "Review and worktrees",
    desc: "Work happens in an isolated checkout, with checkpoints, diffs, and a merge path back to your branch.",
    details: [
      "One worktree per thread, so parallel work cannot collide",
      "Pre-edit checkpoints built from git trees, not stash entries",
      "Review the full diff, run the checks, then merge or rebase back",
      "PR descriptions and review notes built from the actual change",
    ],
  },
  {
    icon: Brain,
    title: "Project memory",
    desc: "Vanta keeps code-aware memory and notes attached to the repository, so the next run starts with context.",
    details: [
      "Scoped memory with provenance, file links, and soft retraction",
      "Notes that live in the database and export to .vanta/notes",
      "Lexical recall over decisions, plans, and code knowledge",
      "Memory stays with the project, not inside one conversation",
    ],
  },
  {
    icon: Plug,
    title: "Model providers",
    desc: "Bring the model you trust. Haru connects to the provider and model that fit the task, not the other way around.",
    details: [
      "OpenAI, Anthropic, Google, DeepSeek, OpenCode Go, and custom endpoints",
      "Per-thread provider and model, with encrypted credentials",
      "Fallbacks and retries that are typed, visible, and cancelable",
      "Switch models without changing the workspace or losing the thread",
    ],
  },
  {
    icon: Server,
    title: "Remote and CLI",
    desc: "The same harness runs beyond the desktop: over an authenticated loopback API, SSH, or a headless server.",
    details: [
      "Remote console and PWA for a run you started on the desktop",
      "SSH profiles with pinned host keys and encrypted credentials",
      "A terminal CLI that drives the same loop, not a second runtime",
      "A headless deployment path for PR and bug agents",
    ],
  },
];

const swap = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] as const },
};

export function Features() {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const total = track.offsetHeight - window.innerHeight;
      const top = track.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top + ((index + 0.08) / features.length) * total,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion],
  );

  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const next = Math.min(features.length - 1, Math.floor(progress * features.length));
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const selected = features[active];
  const SelectedIcon = selected.icon;

  return (
    <section id="features" className="relative scroll-mt-24 border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Capabilities
            </p>
            <h2 className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-balance text-foreground sm:text-5xl lg:text-6xl">
              One workspace.
              <br />
              The whole loop.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground lg:ml-auto">
            Haru connects every surface a change passes through, so context doesn&apos;t get lost
            between them. Scroll to move through the loop.
          </p>
        </div>
      </div>

      {/* Pinned walkthrough: the left title and right explanation swap as the
          reader scrolls through the track. */}
      <div
        ref={trackRef}
        className="relative mt-2 hidden lg:block"
        style={{ height: `${features.length * 72}vh` }}
      >
        <div className="sticky top-0 flex h-screen items-center">
          <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-[0.92fr_1.08fr] items-center gap-16 xl:gap-24">
              <div className="min-w-0">
                <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-cobalt">{String(active + 1).padStart(2, "0")}</span>
                  <span className="h-px w-10 bg-ink/15" />
                  <span>08</span>
                </div>

                <div className="relative mt-6 min-h-[3.2em]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.h3
                      key={selected.title}
                      {...swap}
                      className="max-w-xl text-[clamp(2.6rem,4.4vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.05em] text-ink"
                    >
                      {selected.title}
                    </motion.h3>
                  </AnimatePresence>
                </div>

                <nav className="mt-10 max-w-md border-t border-ink/10">
                  {features.map((feature, index) => (
                    <button
                      key={feature.title}
                      type="button"
                      onClick={() => goTo(index)}
                      className={`group flex w-full items-center gap-4 border-b border-ink/10 py-2.5 text-left transition-colors ${
                        index === active ? "text-cobalt" : "text-muted-foreground hover:text-ink"
                      }`}
                    >
                      <span className="w-5 font-mono text-[9px] tracking-[0.1em] opacity-60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[12.5px] leading-none">{feature.title}</span>
                      <span
                        className={`ml-auto h-px transition-all duration-300 ${
                          index === active ? "w-10 bg-cobalt" : "w-3 bg-ink/15 group-hover:w-6"
                        }`}
                      />
                    </button>
                  ))}
                </nav>
              </div>

              <div className="relative isolate min-w-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={selected.title} {...swap}>
                    <div className="flex items-center justify-between border-b border-ink/10 pb-5">
                      <span className="grid size-12 place-items-center border border-ink/15 bg-white">
                        <SelectedIcon className="size-5 text-ink" strokeWidth={1.4} />
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-cobalt">
                        capability {String(active + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-8 max-w-2xl text-[clamp(1.1rem,1.6vw,1.45rem)] font-normal leading-[1.5] tracking-[-0.01em] text-ink/80">
                      {selected.desc}
                    </p>

                    <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                      {selected.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex gap-3 border-t border-ink/10 pt-3 text-[13px] leading-relaxed text-ink/65"
                        >
                          <span className="mt-[7px] size-1 shrink-0 bg-cobalt" aria-hidden />
                          {detail}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-12 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/50">
                      <span className="h-px flex-1 bg-ink/10" />
                      scroll to continue
                    </div>
                  </motion.div>
                </AnimatePresence>

                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-6 -top-16 -z-10 select-none text-[10rem] font-semibold leading-none tracking-[-0.06em] text-ink/[0.03] xl:text-[12rem]"
                >
                  {String(active + 1).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stacked fallback below the pinned breakpoint. */}
      <div className="mx-auto mt-12 max-w-[1600px] px-5 sm:px-8 lg:hidden">
        <div className="flex flex-col">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="border-b border-border py-10 last:border-b-0">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-11 place-items-center border border-border bg-card">
                    <Icon className="size-5 text-ink" strokeWidth={1.4} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")} / 08
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-ink">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                  {feature.desc}
                </p>
                <ul className="mt-6 grid gap-3">
                  {feature.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-2.5 border-t border-border pt-2.5 text-[13px] leading-relaxed text-ink/70"
                    >
                      <span className="mt-2 size-1 shrink-0 bg-cobalt" aria-hidden />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
