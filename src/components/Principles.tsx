const principles = [
  {
    label: "Hands",
    title: "It can act.",
    body: "Reads the repo, edits files, runs commands, and verifies the result through the same tools you use. Not a suggestion box.",
  },
  {
    label: "Place",
    title: "It has somewhere to work.",
    body: "Every thread gets an isolated worktree, so an experiment never collides with your checkout or another agent.",
  },
  {
    label: "Memory",
    title: "It remembers the project.",
    body: "Decisions, notes, and code knowledge stay attached to the repository — not to a chat that disappears when the window closes.",
  },
  {
    label: "Finish",
    title: "It knows when it's done.",
    body: "A change is finished when the diff is reviewed and the checks pass, not when the model stops typing.",
  },
];

export function Principles() {
  return (
    <section id="product" className="relative scroll-mt-24 py-32 sm:py-44">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-ink/10 pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              The product bet
            </p>
            <h2 className="mt-5 max-w-2xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
              A workspace,
              <br />
              not a chat window.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground lg:ml-auto">
            Most AI coding tools add a conversation beside your editor. Aleph puts the agent inside
            the work: it has the repository, the tools, the checkpoints, and the review loop.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {principles.map((principle, index) => (
            <article
              key={principle.label}
              className="craft-card group relative overflow-hidden rounded-[26px] border border-ink/10 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/25 hover:bg-white hover:shadow-[0_30px_70px_-48px_rgba(36,71,255,0.4)] sm:p-9"
            >
              <span aria-hidden className="craft-card-pixels" />
              <div className="relative z-10 flex items-baseline justify-between gap-6">
                <span className="font-mono text-[clamp(2.7rem,4vw,4rem)] font-light leading-none tracking-[-0.06em] text-cobalt tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/50">
                  {principle.label}
                </span>
              </div>
              <h3 className="relative z-10 mt-9 flex min-h-[2.5rem] max-w-sm items-end text-2xl font-medium leading-[1.1] tracking-[-0.03em] text-ink sm:min-h-[3.4rem] sm:text-[1.7rem]">
                {principle.title}
              </h3>
              <p className="relative z-10 mt-3 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
                {principle.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
