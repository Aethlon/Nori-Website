const beats = [
  {
    n: "01",
    title: "You describe the outcome",
    body: "In plain language, with the error, the file or a screenshot. You say what should be true, not which commands to run.",
  },
  {
    n: "02",
    title: "The agent does the work",
    body: "It plans, reads, edits and runs the checks in its own copy of the repository, so your branch and uncommitted work never move.",
  },
  {
    n: "03",
    title: "You review before it ships",
    body: "The diff and the check results come back attached to the thread. Merge when it is proven, or send it back with a note.",
  },
];

/**
 * The plain-language explanation of the product: what it is, who does what,
 * and why the loop ends in review. Deliberately not a feature list.
 */
export function ProductIntro() {
  return (
    <section className="relative border-t border-border py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2.1rem,4.2vw,3.3rem)] font-medium leading-[1.03] tracking-[-0.05em] text-foreground">
            An agent that does the work, in a place where you can check it.
          </h2>
          <p className="mt-6 max-w-2xl text-justify text-[16px] leading-relaxed text-muted-foreground">
            Aleph is a coding studio built around one loop: you describe the change, a local agent
            makes it, and you decide whether it ships. The agent is not a chat box beside your
            editor — it has your repository, your tools, and somewhere safe to work.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
          {beats.map((beat) => (
            <div key={beat.n} className="border-t border-border pt-5">
              <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground/40">
                {beat.n}
              </span>
              <h3 className="mt-3 text-[17px] font-medium tracking-[-0.02em] text-foreground">
                {beat.title}
              </h3>
              <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
                {beat.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13.5px] text-muted-foreground/80">
            That is the whole product: one window from intent to verified change.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/40">
            Nothing merges unseen
          </p>
        </div>
      </div>
    </section>
  );
}
