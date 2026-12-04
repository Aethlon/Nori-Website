import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Feature = {
  title: string;
  desc: string;
  details: string[];
};

const features: Feature[] = [
  {
    title: "Agent runtime",
    desc: "The turn loop is Rust, start to finish. It plans, calls tools, checks the result, and stops when the work is proven.",
    details: [
      "No external agent runtime underneath. The loop is ours.",
      "Steer, approve, or cancel while it is still running.",
      "Budgets stop a runaway turn instead of hiding it.",
    ],
  },
  {
    title: "Agent window",
    desc: "The agent gets its own window. Threads, runs, diffs, and review live there, not in a sidebar bolted onto an editor.",
    details: [
      "Follow-ups stay in the same thread with the same context.",
      "A queue holds new work while the current run finishes.",
      "The IDE is one click away when you want it.",
    ],
  },
  {
    title: "Editor and language intelligence",
    desc: "The same Monaco and LSP servers serve you and the agent. Diagnostics do not stop at the file you happen to have open.",
    details: [
      "Managed servers for TypeScript, Rust, Python, Go, and Java.",
      "Diagnostics land after edits, in every file the run touched.",
      "Definitions, references, and symbols feed the agent too.",
    ],
  },
  {
    title: "Terminal",
    desc: "A real PTY, several shells, and jobs that survive the turn. The terminal Nori built, now one pane among others.",
    details: [
      "bash, zsh, fish, PowerShell, or your own shell.",
      "A steer moves a running command to the background.",
      "Finished jobs wake the agent with their output.",
    ],
  },
  {
    title: "Review and worktrees",
    desc: "Each thread gets its own checkout. Review the diff, run the checks, merge back when it is actually ready.",
    details: [
      "One worktree per thread, so parallel work cannot collide.",
      "Checkpoints are git trees, pinned without touching HEAD.",
      "Merge, rebase, or abort with the conflicts still in front of you.",
    ],
  },
  {
    title: "Project memory",
    desc: "Vanta keeps decisions and code knowledge with the repository. The next thread starts informed.",
    details: [
      "Scoped memory with provenance and file links.",
      "Notes export to .vanta/notes and sync back.",
      "Old facts can be retracted without deleting history.",
    ],
  },
  {
    title: "Model providers",
    desc: "OpenCode Go and OpenAI-compatible API keys today. More direct integrations are on the way, and ChatGPT is next.",
    details: [
      "OpenCode Go and OpenAI-compatible keys, chosen per thread.",
      "ChatGPT integration is coming soon.",
      "No Claude Code, Codex, or other CLIs: they are agent harnesses, not model providers. Haru runs its own Rust loop and only needs model access.",
    ],
  },
  {
    title: "Remote and CLI",
    desc: "The harness is not tied to the desktop window. Drive it from a terminal, a remote console, or a headless box.",
    details: [
      "A CLI that streams the same loop over the local API.",
      "SSH profiles with pinned keys and encrypted credentials.",
      "A headless deployment path for PR and bug agents.",
    ],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Features() {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const index = Math.min(features.length - 1, Math.floor(progress * features.length));
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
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

  return (
    <section id="features" className="relative scroll-mt-24 border-t border-border py-32 sm:py-44">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Capabilities
            </p>
            <h2 className="mt-5 text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-balance text-ink sm:text-5xl lg:text-6xl">
              One workspace.
              <br />
              The whole loop.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground lg:ml-auto">
            Every surface a change passes through, in one place. Scroll to move through the loop.
          </p>
        </div>
      </div>

      <div
        ref={trackRef}
        className="relative hidden lg:block"
        style={{ height: `${features.length * 82}vh` }}
      >
        <div className="sticky top-0 flex h-screen items-center">
          <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-[76px_minmax(0,1.12fr)_minmax(0,0.88fr)] gap-10 xl:gap-20">
              <div aria-hidden className="self-start pt-2">
                <div className="font-mono text-[clamp(2.2rem,3vw,3.1rem)] font-light leading-none tracking-[-0.06em] text-cobalt tabular-nums">
                  {String(active + 1).padStart(2, "0")}
                </div>
                <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/50">
                  / 08
                </div>
              </div>

              <div className="min-w-0">
                <div className="relative flex min-h-[8.5rem] items-start overflow-hidden">
                  <AnimatePresence initial={false} mode="sync">
                    <motion.h3
                      key={selected.title}
                      initial={reducedMotion ? { opacity: 0 } : { y: "110%", opacity: 0.4 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { y: "-110%", opacity: 0.4 }}
                      transition={{ duration: 0.55, ease }}
                      className="absolute inset-x-0 top-0 w-full text-[clamp(2.6rem,4.2vw,4rem)] font-medium leading-[0.98] tracking-[-0.055em] text-ink"
                    >
                      {selected.title}
                    </motion.h3>
                  </AnimatePresence>
                </div>
              </div>

              <div className="min-w-0 max-w-lg">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selected.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <p className="text-[clamp(1.15rem,1.6vw,1.45rem)] leading-[1.55] text-ink/70">
                      {selected.desc}
                    </p>

                    <ul className="mt-14">
                      {selected.details.map((detail, index) => (
                        <li
                          key={detail}
                          className="flex gap-4 border-t border-ink/10 py-5 text-[14.5px] leading-relaxed text-ink/65"
                        >
                          <span className="mt-0.5 font-mono text-[10px] tracking-[0.1em] text-cobalt">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1600px] px-5 sm:px-8 lg:hidden">
        <div className="flex flex-col gap-5">
          {features.map((feature, index) => (
            <article key={feature.title} className="rounded-2xl border border-ink/10 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.14em] text-cobalt">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/50">
                  / 08
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                {feature.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                {feature.desc}
              </p>
              <ul className="mt-6">
                {feature.details.map((detail) => (
                  <li
                    key={detail}
                    className="border-t border-ink/10 py-2.5 text-[13px] leading-relaxed text-ink/65"
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
