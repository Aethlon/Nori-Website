const rows = [
  {
    cmd: "git worktree add ../feat-x",
    title: "Isolate the change",
    body: "Each thread gets its own checkout, created on send. Parallel runs cannot overwrite your tree, another agent, or a review in progress.",
  },
  {
    cmd: "git stash && git checkout main",
    title: "Keep your checkout still",
    body: "Your branch, index and uncommitted work never move while an agent runs. The work happens next to you, not on top of you.",
  },
  {
    cmd: "pnpm test",
    title: "Prove it, not just claim it",
    body: "Checks run inside the worktree and the result ships with the answer. A change is finished when the evidence is in.",
  },
  {
    cmd: "git rebase main",
    title: "Merge with conflicts in front of you",
    body: "Merge, rebase or abort. Conflicts are reported, never silently dropped, and cleanup only happens on success.",
  },
];

export function RoutineWork() {
  return (
    <section
      id="operations"
      className="relative scroll-mt-24 border-t border-border py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-foreground">
            Automations
          </span>
          <h2 className="mt-5 text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            Self-driving agent operations.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            Each line below is a command you would run by hand, one at a time, hoping nothing
            collides. In Aleph it is one thread with its own checkout.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl border-t border-border">
          {rows.map((row, index) => (
            <div
              key={row.cmd}
              className="group grid gap-3 border-b border-border py-6 transition-colors hover:bg-white/[0.015] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-baseline md:gap-12 md:px-2"
            >
              <div className="flex items-baseline gap-4">
                <span className="hidden w-6 shrink-0 font-mono text-[10px] tracking-[0.12em] text-muted-foreground/35 sm:block">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <code className="min-w-0 truncate font-mono text-[12px] text-muted-foreground/75 transition-colors group-hover:text-foreground sm:text-[12.5px]">
                  <span className="mr-1.5 text-muted-foreground/50">$</span>
                  {row.cmd}
                </code>
              </div>
              <div>
                <h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground/90">
                  {row.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
                  {row.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-4xl font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground/40">
          One thread · one worktree · one reviewed diff
        </p>
      </div>
    </section>
  );
}
