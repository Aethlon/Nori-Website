const steps = [
  {
    number: "01",
    title: "Describe the outcome",
    body: "Point Haru at the repository and say what should be true when the work is done. Attach the files, errors, or screenshots that matter.",
  },
  {
    number: "02",
    title: "The agent plans",
    body: "It reads the code, finds the failing path, and chooses a route. It asks before a decision that changes the shape of the work.",
  },
  {
    number: "03",
    title: "The work happens in isolation",
    body: "Edits land in a per-thread worktree with a running diff and checkpoints. Your checkout stays yours.",
  },
  {
    number: "04",
    title: "Review, verify, merge",
    body: "Inspect the full change, run the checks, then merge back. Nothing lands unseen, and every step leaves evidence.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 border-t border-border bg-background py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            How it works
          </p>
          <h2 className="mt-5 text-3xl font-medium leading-[1.06] tracking-[-0.04em] text-balance text-foreground sm:text-4xl lg:text-5xl">
            From intent to verified change.
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
            The loop is deliberately boring: understand, isolate, change, prove. The interesting
            part is how much of it the agent can carry without losing you.
          </p>
        </div>

        <div className="relative mt-16 grid gap-8 sm:mt-20 lg:grid-cols-4 lg:gap-6">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[13px] hidden h-px bg-gradient-to-r from-ink/20 via-ink/10 to-transparent lg:block"
          />

          {steps.map((step) => (
            <article key={step.number} className="relative pl-10 lg:pl-0">
              <div
                aria-hidden
                className="absolute bottom-0 left-[13px] top-8 w-px bg-ink/10 lg:hidden"
              />
              <div className="absolute left-0 top-0 grid size-7 place-items-center rounded-full border border-border bg-card font-mono text-[9px] text-muted-foreground lg:relative lg:mb-7">
                {step.number}
              </div>
              <h3 className="text-lg font-medium tracking-[-0.02em] text-foreground">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-xs text-[13.5px] leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-14 max-w-2xl border-t border-border pt-5 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-muted-foreground/70">
          No silent edits. No unreviewed merges. The diff and the checks are part of the answer.
        </p>
      </div>
    </section>
  );
}
