import {
  ArrowUpRight,
  Bug,
  GitPullRequest,
  Layers,
  Repeat,
  ShieldCheck,
  Timer,
} from "lucide-react";

const cases = [
  {
    icon: Bug,
    title: "Fix a failing test",
    body: "Paste the failure. The agent finds the path, edits it, and reruns the suite in its worktree.",
  },
  {
    icon: Layers,
    title: "Build a feature end to end",
    body: "From intent to a reviewed diff: files, checks and notes stay in one thread.",
  },
  {
    icon: GitPullRequest,
    title: "Review before you merge",
    body: "Read the diff with the checks attached, then merge or send it back with a note.",
  },
  {
    icon: Repeat,
    title: "Migrate a module",
    body: "A big mechanical change runs in an isolated checkout while you keep working.",
  },
  {
    icon: ShieldCheck,
    title: "Chase a flaky bug",
    body: "Steer mid-run as new evidence arrives, and restore a checkpoint when a route is wrong.",
  },
  {
    icon: Timer,
    title: "Keep the chores moving",
    body: "Automations run the routine work on a schedule and report back to the same board.",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="relative border-t border-border py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            What you can do with it.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            The same loop, on the work you already have.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group bg-background p-6 transition-colors hover:bg-white/[0.025] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    size={15}
                    strokeWidth={1.6}
                    className="text-muted-foreground/60 transition-colors group-hover:text-foreground"
                  />
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.6}
                    className="text-transparent transition-all group-hover:translate-x-0.5 group-hover:text-muted-foreground/60"
                  />
                </div>
                <h3 className="mt-5 text-[15.5px] font-medium tracking-[-0.015em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
