import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Brain,
  Code2,
  GitPullRequest,
  PanelsTopLeft,
  Plug,
  Server,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
  details: string[];
  comingSoon?: boolean;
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

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof features)[0] | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const ctx = gsap.context(() => {
      const items = listRef.current?.querySelectorAll(".feat-row");
      if (items) {
        gsap.fromTo(
          items,
          { y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: "expo.out",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-28 sm:py-36 border-t border-border"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="max-w-2xl select-none mb-16 sm:mb-24">
          <p className="reveal text-xs font-mono uppercase tracking-[0.22em] text-muted-foreground mb-4">
            Features
          </p>
          <h2 className="reveal text-3xl md:text-5xl font-medium tracking-[-0.035em] text-balance text-foreground leading-[1.05]">
            One workspace. The whole loop.
          </h2>
          <p className="reveal mt-5 text-muted-foreground leading-relaxed max-w-lg text-base">
            Haru connects every surface a change passes through, so context doesn't get lost between
            them.
          </p>
        </div>

        <div ref={listRef} className="flex flex-col">
          {features.map((feature, index) => (
            <FeatureRow
              key={feature.title}
              feature={feature}
              index={index}
              onSelect={() => setSelected(feature)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto"
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setSelected(null)}
            />

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl mx-auto mt-24 mb-24 px-6"
            >
              <button
                onClick={() => setSelected(null)}
                className="fixed top-6 right-6 size-10 rounded-full border border-border bg-background/80 backdrop-blur grid place-items-center text-muted-foreground hover:text-foreground hover:border-border-strong transition-colors z-10"
              >
                <X size={16} strokeWidth={1.5} />
              </button>

              <div className="flex items-center gap-4 mb-8">
                <div className="size-12 rounded-none border border-border bg-muted grid place-items-center shrink-0">
                  <selected.icon className="size-6 text-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-foreground">
                      {selected.title}
                    </h2>
                    {selected.comingSoon && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-cobalt bg-cobalt/10 border border-cobalt/20">
                        Coming soon
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-xl">
                {selected.desc}
              </p>

              <div className="space-y-0 border-t border-border">
                {selected.details.map((detail, i) => (
                  <div key={i} className="py-5 border-b border-border flex items-start gap-4">
                    <span className="text-sm text-muted-foreground/40 font-mono w-6 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base text-foreground/85 leading-relaxed">{detail}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function FeatureRow({
  feature,
  index,
  onSelect,
}: {
  feature: (typeof features)[0];
  index: number;
  onSelect: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const row = rowRef.current!;
    const glow = glowRef.current!;
    const rect = row.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    gsap.to(row, {
      rotateX: (y - 0.5) * -4,
      rotateY: (x - 0.5) * 4,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 800,
    });

    gsap.to(glow, {
      background: `radial-gradient(400px circle at ${x * 100}% ${y * 100}%, rgba(36, 71, 255, 0.08), transparent 60%)`,
      duration: 0.3,
    });
  };

  const onMouseLeave = () => {
    setFocused(false);
    gsap.to(rowRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
    gsap.to(glowRef.current, { background: "none", duration: 0.5 });
  };
  const Icon = feature.icon;

  return (
    <div
      ref={rowRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseEnter={() => setFocused(true)}
      onClick={onSelect}
      className={`feat-row group relative py-8 sm:py-10 border-b border-border first:border-t cursor-pointer transition-all duration-500 will-change-transform ${
        focused ? "bg-muted/30" : ""
      }`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div ref={glowRef} aria-hidden className="absolute inset-0 pointer-events-none" />

      <div className="flex items-start gap-5 sm:gap-8 relative">
        <span className="hidden w-8 shrink-0 pt-1 font-mono text-xs text-foreground/30 sm:block">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div
          className={`p-2.5 rounded-none border transition-all duration-300 shrink-0 ${
            focused
              ? "border-border-strong bg-muted text-foreground"
              : "border-border bg-muted/50 text-foreground/60"
          }`}
        >
          <Icon size={20} strokeWidth={1.5} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-cobalt sm:text-2xl">
              {feature.title}
            </h3>
            {feature.comingSoon && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-cobalt bg-cobalt/10 border border-cobalt/20">
                Coming soon
              </span>
            )}
            <span className="ml-auto font-mono text-[11px] text-foreground/30 transition-colors group-hover:text-cobalt">
              View details &rarr;
            </span>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-foreground/65">{feature.desc}</p>
        </div>
      </div>
    </div>
  );
}
