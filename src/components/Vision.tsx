const horizons = [
  {
    label: "Now",
    title: "The loop",
    body: "A pure Rust harness, a real agent window, isolated worktrees, review, and provider choice. The foundation is already running.",
  },
  {
    label: "Next",
    title: "Cloud agents + SCM",
    body: "Vanta Origin is coming: hosted runs that keep going after the laptop closes, with source control that understands the agent's work.",
  },
  {
    label: "The goal",
    title: "Intent to verified change",
    body: "One surface from request to merge: describe the outcome, watch it happen, review the evidence, and move on.",
  },
];

export function Vision() {
  return (
    <section
      id="vision"
      className="relative scroll-mt-24 overflow-hidden border-t border-border py-32 sm:py-44"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 size-[36rem] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, rgba(36,71,255,0.5), transparent 65%)",
          filter: "blur(90px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              What we're building toward
            </p>
            <h2 className="mt-5 text-3xl font-medium leading-[1.06] tracking-[-0.04em] text-balance text-foreground sm:text-4xl lg:text-5xl">
              Software work should move at the speed of intent.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Today, intent is copied from your head into an editor, a terminal, a browser, a
              ticket, and a review. Each tool keeps its own context. Haru's bet is that the
              workspace itself should carry the intent, execute it, and prove the result.
            </p>
            <blockquote className="mt-8 border-l border-cobalt/40 pl-4 text-[15px] leading-relaxed text-muted-foreground">
              We are not building a faster autocomplete. We are building the place where the work
              happens.
            </blockquote>
          </div>

          <div className="flex flex-col gap-3">
            {horizons.map((horizon) => (
              <article
                key={horizon.label}
                className="grid gap-3 rounded-2xl border border-border bg-white/60 px-5 py-6 sm:grid-cols-[90px_1fr] sm:gap-6"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                  {horizon.label}
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">
                    {horizon.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
                    {horizon.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-16 max-w-2xl border-t border-border pt-5 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-muted-foreground/70">
          Haru is in active development. Nori's preview remains available while the next surface
          takes shape.
        </p>
      </div>
    </section>
  );
}
