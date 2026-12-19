import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Check, GitBranch, MemoryStick, ShieldCheck, Terminal } from "lucide-react";

type Layer = {
  id: string;
  label: string;
  status: string;
  copy: string;
  points: string[];
};

const layers: Layer[] = [
  {
    id: "harness",
    label: "Native Rust harness",
    status: "Core",
    copy: "The agent loop is Rust, start to finish. It plans, calls tools, checks the result, and stops when the work is proven.",
    points: ["Sessions and turn loop", "Steer, approve, cancel", "Budgets and tool boundaries"],
  },
  {
    id: "workspace",
    label: "Local workspace",
    status: "Local",
    copy: "Files, worktrees, checkpoints, terminal, Git, and project memory stay on the machine. Only model requests leave by default.",
    points: ["One worktree per thread", "Git-tree checkpoints", "Terminal, Git, and memory"],
  },
  {
    id: "ade",
    label: "The agent window",
    status: "ADE",
    copy: "ALEPH opens the agent window first. Threads, steer, queue, worktrees, and review live there, so a run keeps its diff and its checks in one place.",
    points: ["Own window at startup", "Threads, steer, and queue", "Review and checkpoints"],
  },
];

function HarnessPanel() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#08080B]">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-3 py-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
          turn 04
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/55">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          running
        </span>
      </div>
      <div className="space-y-2 p-3 font-mono text-[10px]">
        {[
          ["01", "Plan", "read sender.ts and its tests"],
          ["02", "Edit", "add retry with backoff"],
          ["03", "Run", "pnpm test webhooks"],
          ["04", "Verify", "18 passed · diff ready"],
        ].map(([n, label, detail]) => (
          <div
            key={n}
            className="flex items-start gap-2.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
          >
            <span className="text-white/45">{n}</span>
            <div className="min-w-0">
              <span className="text-white/75">{label}</span>
              <p className="mt-0.5 truncate text-[9px] text-white/30">{detail}</p>
            </div>
            {n === "04" ? (
              <Check className="ml-auto size-3 text-foreground/70" strokeWidth={2.2} />
            ) : null}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 border-t border-white/[0.07] px-3 py-2 text-[8.5px] uppercase tracking-[0.1em] text-white/30">
        <span>steer</span>
        <span>approve</span>
        <span className="ml-auto">queue · 1</span>
      </div>
    </div>
  );
}

function WorkspacePanel() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <div className="rounded-xl border border-border bg-white/[0.03] p-3">
        <GitBranch className="size-3.5 text-muted-foreground" strokeWidth={1.7} />
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground/60">
          Worktree
        </p>
        <p className="mt-1 font-mono text-[10.5px] text-foreground">feat/webhook-retry</p>
        <p className="mt-1 text-[10.5px] text-muted-foreground">isolated from your checkout</p>
      </div>
      <div className="rounded-xl border border-border bg-white/[0.03] p-3">
        <ShieldCheck className="size-3.5 text-muted-foreground" strokeWidth={1.7} />
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground/60">
          Checkpoint
        </p>
        <p className="mt-1 font-mono text-[10.5px] text-foreground">before edit</p>
        <p className="mt-1 text-[10.5px] text-muted-foreground">pinned without touching HEAD</p>
      </div>
      <div className="rounded-xl border border-border bg-white/[0.03] p-3">
        <MemoryStick className="size-3.5 text-muted-foreground" strokeWidth={1.7} />
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground/60">
          Project memory
        </p>
        <p className="mt-1 text-[10.5px] text-foreground">decisions stay with the repo</p>
      </div>
      <div className="rounded-xl border border-border bg-[#08080B] p-3 font-mono text-[9.5px] text-white/45">
        <span className="flex items-center gap-1.5 text-white/65">
          <Terminal className="size-3 text-white/50" strokeWidth={1.7} />
          terminal
        </span>
        <p className="mt-2 truncate">$ pnpm test webhooks</p>
        <p className="mt-1 text-emerald-400/80">18 passed</p>
      </div>
    </div>
  );
}

function AdePanel() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-foreground/70">
            <Bot className="size-3" strokeWidth={1.7} />
            ADE
          </span>
          <span className="font-mono text-[8.5px] text-muted-foreground/50">agent window</span>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-foreground/70">
          Sessions, steer, queue, and approvals in their own window.
        </p>
      </div>
      <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-foreground/70">
            <ShieldCheck className="size-3" strokeWidth={1.7} />
            Review
          </span>
          <span className="font-mono text-[8.5px] text-muted-foreground/50">diff + checks</span>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-foreground/70">
          The diff and the repo checks stay with the thread that made them.
        </p>
      </div>
      <div className="rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-3 sm:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-foreground/60">
            <GitBranch className="size-3" strokeWidth={1.7} />
            One worktree per thread · checkpoints as git trees
          </span>
          <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground/60">
            Local
          </span>
        </div>
      </div>
    </div>
  );
}

export function Architecture() {
  const [active, setActive] = useState(0);
  const layer = layers[active];

  return (
    <section
      id="architecture"
      className="relative scroll-mt-24 border-t border-border py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">How it fits together</p>
          <h2 className="mt-5 text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            A native loop. A local workspace.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            Pick a layer. The agent, the workspace and the agent window are one system, not a stack
            of wrappers.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <div className="flex flex-col border-t border-border">
            {layers.map((item, index) => {
              const isActive = active === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(index)}
                  className={`group relative border-b border-border py-5 pl-4 pr-2 text-left transition-colors ${
                    isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute bottom-0 left-0 top-0 w-px transition-colors ${
                      isActive ? "bg-foreground" : "bg-transparent"
                    }`}
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground/40">
                      {item.status}
                    </span>
                  </div>
                  <h3
                    className={`mt-2.5 text-[17px] font-medium tracking-[-0.02em] transition-colors ${
                      isActive ? "text-foreground" : "text-foreground/60"
                    }`}
                  >
                    {item.label}
                  </h3>
                  <p className="mt-1.5 max-w-md text-[12.5px] leading-relaxed text-muted-foreground/80">
                    {item.copy}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-white/[0.02] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                {layer.label}
              </span>
              <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground/45">
                {layer.status}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 flex min-h-[240px] flex-col justify-center"
              >
                {layer.id === "harness" ? (
                  <HarnessPanel />
                ) : layer.id === "workspace" ? (
                  <WorkspacePanel />
                ) : (
                  <AdePanel />
                )}
              </motion.div>
            </AnimatePresence>

            <ul className="mt-4 grid gap-2 border-t border-border pt-3 sm:grid-cols-3">
              {layer.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-[11.5px] text-foreground/65">
                  <Check className="mt-0.5 size-3 shrink-0 text-foreground/50" strokeWidth={2.2} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
