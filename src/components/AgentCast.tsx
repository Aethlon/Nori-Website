import { Bot, Cloud, GitBranch, LayoutDashboard, MessagesSquare, Timer } from "lucide-react";

const cast = [
  {
    icon: Bot,
    label: "The agent",
    title: "It does the turn",
    body: "Plans, calls tools, edits files and runs the checks inside its worktree. It stops when the work is proven, not when it runs out of words.",
    chip: "Runs the loop",
  },
  {
    icon: MessagesSquare,
    label: "Crew bots",
    title: "Persistent identities",
    body: "A Crew member survives across runs: its own thread, its own model pin, its own permission level. It is available from every project on the device.",
    chip: "Aleph Crew",
  },
  {
    icon: GitBranch,
    label: "Crew rooms",
    title: "A room plans the work",
    body: "Rooms for features, repairs, research or automation. The planner splits the goal into tasks, runs up to two at a time, and keeps verifications and artifacts.",
    chip: "Plan → run → verify",
  },
  {
    icon: Cloud,
    label: "Cloud workers",
    title: "The crew beyond this machine",
    body: "Register remote crew, server, SSH or custom endpoints. Deploy a bot profile and dispatch tasks; bearer tokens stay in the encrypted vault.",
    chip: "Paid plan",
  },
  {
    icon: Timer,
    label: "Git triggers",
    title: "Work that starts itself",
    body: "A push, pull request, branch or tag can fire a Crew bot or a harness session in the repository, with duplicate events suppressed.",
    chip: "Automations",
  },
  {
    icon: LayoutDashboard,
    label: "The supervisor",
    title: "One board for every worker",
    body: "Tasks, dispatches, messages and gates land on one board. Pause, resume, approve or cancel a worker without losing its transcript.",
    chip: "Visible control",
  },
];

const usage = [
  {
    step: "Describe",
    body: "Attach the error, file or screenshot. State the outcome, not the steps.",
  },
  {
    step: "Steer",
    body: "Change direction mid-run, or queue the next request behind the current turn.",
  },
  {
    step: "Review",
    body: "The diff and the checks stay attached to the thread that made them.",
  },
  {
    step: "Merge",
    body: "Merge, rebase or abort. Conflicts stay in front of you; cleanup only on success.",
  },
];

export function AgentCast() {
  return (
    <section id="cast" className="relative border-t border-border py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            Meet the crew.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            One agent runs the turn, Crew bots carry identities across runs, rooms plan the work,
            and cloud workers extend the same crew past this machine. Every worker stays on one
            board.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cast.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.label}
                className="group relative overflow-hidden rounded-2xl border border-border bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.035]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-white/[0.04] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2.5">
                    <Icon
                      size={16}
                      strokeWidth={1.6}
                      className="text-muted-foreground transition-colors group-hover:text-foreground"
                    />
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/60">
                      {item.label}
                    </span>
                  </span>
                  <span className="whitespace-nowrap rounded-full border border-border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground/50 transition-colors group-hover:border-white/15 group-hover:text-muted-foreground/70">
                    {item.chip}
                  </span>
                </div>
                <h3 className="relative mt-6 text-[17px] font-medium tracking-[-0.02em] text-foreground">
                  {item.title}
                </h3>
                <p className="relative mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-14">
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground/45">
            Working with it
          </p>
          <div className="mt-4 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {usage.map((item, index) => (
              <div key={item.step} className="bg-background p-5">
                <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-2 text-[14px] font-medium text-foreground/90">{item.step}</h4>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
