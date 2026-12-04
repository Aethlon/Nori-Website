import { GitBranch, MessageSquare, Search, ShieldCheck } from "lucide-react";

const nodes = [
  {
    number: "01",
    icon: MessageSquare,
    title: "State the intent",
    body: "Say what should be true when the work is done. Attach the files, the error, or the screenshot.",
    tag: "request",
  },
  {
    number: "02",
    icon: Search,
    title: "The agent plans",
    body: "It reads the code, finds the failing path, and chooses a route. It asks before a decision.",
    tag: "plan",
  },
  {
    number: "03",
    icon: GitBranch,
    title: "Work in isolation",
    body: "Edits land in a per-thread worktree with a live diff, checkpoints, and no collision.",
    tag: "worktree",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Review and merge",
    body: "Inspect the change, run the checks, then merge back. Nothing lands unseen.",
    tag: "verified",
  },
];

const paths = [
  "M 240 250 C 320 250 380 120 476 120",
  "M 600 120 C 700 120 720 364 840 364",
  "M 960 364 C 1060 364 1100 208 1204 208",
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 border-t border-border py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              How it works
            </p>
            <h2 className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-balance text-foreground sm:text-5xl lg:text-6xl">
              From intent to
              <br />
              verified change.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground lg:ml-auto">
            The loop is deliberately boring: understand, isolate, change, prove. The interesting
            part is how much of it the agent can carry without losing you.
          </p>
        </div>

        <div className="relative mt-14 hidden h-[520px] overflow-hidden border border-border bg-card/50 lg:block">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(11,11,12,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,11,12,0.05) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          <svg
            aria-hidden
            viewBox="0 0 1400 520"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <marker
                id="haru-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#2447ff" />
              </marker>
            </defs>
            {paths.map((path, index) => (
              <g key={path}>
                <path
                  d={path}
                  stroke="#2447ff"
                  strokeWidth="1.4"
                  strokeDasharray="5 8"
                  opacity="0.45"
                  className="haru-flow-line"
                  markerEnd="url(#haru-arrow)"
                />
                <circle r="3.5" fill="#2447ff" opacity="0.8">
                  <animateMotion
                    dur={`${7 + index * 1.2}s`}
                    begin={`${index * 0.8}s`}
                    repeatCount="indefinite"
                    path={path}
                  />
                </circle>
              </g>
            ))}
          </svg>

          {nodes.map((node, index) => {
            const Icon = node.icon;
            const positions = [
              "left-[3%] top-[30%]",
              "left-[27%] top-[5%]",
              "left-[53%] top-[52%]",
              "left-[79%] top-[17%]",
            ];
            return (
              <article
                key={node.number}
                className={`absolute w-[clamp(200px,18vw,240px)] border border-border bg-white p-5 shadow-[6px_6px_0_0_rgba(36,71,255,0.1)] ${positions[index]}`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-8 place-items-center border border-border bg-paper">
                    <Icon className="size-4 text-cobalt" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cobalt">
                    {node.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                  {node.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                  {node.body}
                </p>
                <span className="mt-4 block font-mono text-[9px] tracking-[0.18em] text-muted-foreground/60">
                  {node.number}
                </span>
              </article>
            );
          })}

          <div className="absolute bottom-5 left-6 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/60">
            the loop · local first
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">
          {nodes.map((node) => {
            const Icon = node.icon;
            return (
              <article key={node.number} className="border border-border bg-card p-5">
                <div className="flex items-center justify-between">
                  <span className="grid size-8 place-items-center border border-border bg-paper">
                    <Icon className="size-4 text-cobalt" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cobalt">
                    {node.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink">
                  {node.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {node.body}
                </p>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-12 max-w-3xl border-t border-border pt-5 text-center font-mono text-[10px] leading-relaxed tracking-[0.04em] text-muted-foreground/70">
          No silent edits. No unreviewed merges. The diff and the checks are part of the answer.
        </p>
      </div>
    </section>
  );
}
