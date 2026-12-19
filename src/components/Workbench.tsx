import { useState } from "react";
import { ArrowRight, Check, GitBranch, Loader2 } from "lucide-react";

type ThreadState = "Running" | "In review" | "Queued" | "Done";

const threads: Array<{
  name: string;
  detail: string;
  state: ThreadState;
  checks: string;
  turns: string;
}> = [
  {
    name: "feat/webhook-retry",
    detail: "Retry webhooks · sender.ts",
    state: "Running",
    checks: "2 / 3",
    turns: "04",
  },
  {
    name: "fix/lsp-hover-crash",
    detail: "Hover crash · lsp client",
    state: "In review",
    checks: "3 / 3",
    turns: "07",
  },
  {
    name: "chore/release-smoke",
    detail: "Release smoke · packaging",
    state: "Queued",
    checks: "—",
    turns: "01",
  },
  {
    name: "feat/crew-rooms",
    detail: "Crew rooms · orchestrator",
    state: "Running",
    checks: "1 / 3",
    turns: "03",
  },
  {
    name: "fix/theme-flash",
    detail: "Theme flash · boot",
    state: "Done",
    checks: "3 / 3",
    turns: "02",
  },
];

const worktrees = [
  {
    branch: "feat/webhook-retry",
    state: "Active",
    detail: "your checkout is untouched",
    changes: "+60 −8",
  },
  {
    branch: "fix/lsp-hover-crash",
    state: "In review",
    detail: "diff ready for merge",
    changes: "+12 −3",
  },
  { branch: "chore/release-smoke", state: "Queued", detail: "created on send", changes: "—" },
  {
    branch: "feat/crew-rooms",
    state: "Active",
    detail: "2 workers on this checkout",
    changes: "+104 −21",
  },
  {
    branch: "fix/theme-flash",
    state: "Merged",
    detail: "cleaned up after merge",
    changes: "+4 −4",
  },
];

const checks = [
  { name: "typecheck", state: "pass", time: "4.2s" },
  { name: "unit tests", state: "run", time: "18.4s" },
  { name: "eslint", state: "queued", time: "—" },
  { name: "rust tests", state: "pass", time: "31.0s" },
  { name: "chunk graph", state: "pass", time: "1.8s" },
];

function StateDot({ state }: { state: string }) {
  if (state === "Running" || state === "run")
    return (
      <span className="relative flex size-1.5 shrink-0">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
      </span>
    );
  if (state === "In review" || state === "Active")
    return <span className="size-1.5 shrink-0 rounded-full bg-foreground/70" />;
  if (state === "Done" || state === "Merged" || state === "pass")
    return <Check size={11} strokeWidth={2.4} className="shrink-0 text-muted-foreground/60" />;
  return <span className="size-1.5 shrink-0 rounded-full bg-white/20" />;
}

const tabs = ["Threads", "Worktrees", "Checks"] as const;
type Tab = (typeof tabs)[number];

const links = [
  {
    label: "Agent window",
    title: "Start, steer, and review in one surface",
    body: "Sessions, steer, queue, approvals, and the diff live in the same window, so a run never loses its thread.",
    href: "#foundation",
  },
  {
    label: "Local worktrees",
    title: "One checkout per thread",
    body: "Parallel runs cannot overwrite your tree, another agent, or a review in progress.",
    href: "#operations",
  },
];

export function Workbench() {
  const [tab, setTab] = useState<Tab>("Threads");

  return (
    <section
      id="product"
      className="relative scroll-mt-24 border-t border-border py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            The best place to steer an agent.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            The agent gets its own window. Start a session, change direction mid-run, or queue the
            next request without opening another app.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group rounded-xl border border-border bg-white/[0.02] p-5 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                {link.label}
              </span>
              <h3 className="mt-2 text-[15.5px] font-medium tracking-[-0.015em] text-foreground">
                {link.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                {link.body}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-muted-foreground/70 transition-colors group-hover:text-foreground">
                Learn more
                <ArrowRight size={12} strokeWidth={1.6} />
              </span>
            </a>
          ))}
        </div>

        <div className="product-frame mt-12 rounded-2xl p-2 sm:p-3">
          <div className="overflow-hidden rounded-xl border border-border bg-[#08080c]">
            <div className="flex items-center gap-1 border-b border-border px-3 pt-2.5">
              {tabs.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={tab === item}
                  onClick={() => setTab(item)}
                  className={`rounded-t-md border-b-2 px-3 pb-2 text-[11px] transition-colors ${
                    tab === item
                      ? "border-foreground text-foreground"
                      : "border-transparent text-muted-foreground/60 hover:text-muted-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
              <span className="ml-auto pb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/40">
                5 threads
              </span>
            </div>

            {tab === "Threads" && (
              <div>
                <div className="hidden grid-cols-[1.5fr_0.8fr_0.5fr_0.6fr] gap-4 border-b border-border px-4 py-2.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground/40 sm:grid">
                  <span>Thread</span>
                  <span>Status</span>
                  <span>Checks</span>
                  <span>Turns</span>
                </div>
                {threads.map((thread, index) => (
                  <div
                    key={thread.name}
                    className={`grid grid-cols-1 gap-2 border-b border-white/[0.05] px-4 py-3.5 last:border-b-0 transition-colors hover:bg-white/[0.025] sm:grid-cols-[1.5fr_0.8fr_0.5fr_0.6fr] sm:items-center sm:gap-4 ${
                      index === 0 ? "bg-white/[0.02]" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[12px] text-foreground/85">
                        {thread.name}
                      </p>
                      <p className="mt-0.5 truncate text-[10.5px] text-muted-foreground/60">
                        {thread.detail}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
                      <StateDot state={thread.state} />
                      {thread.state}
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground/80">
                      {thread.checks === "3 / 3" ? (
                        <Check size={11} strokeWidth={2.4} className="text-muted-foreground/60" />
                      ) : null}
                      {thread.checks}
                    </div>
                    <div className="font-mono text-[10.5px] text-muted-foreground/45">
                      {thread.turns}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "Worktrees" && (
              <div>
                <div className="hidden grid-cols-[1.2fr_0.8fr_0.6fr] gap-4 border-b border-border px-4 py-2.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground/40 sm:grid">
                  <span>Branch</span>
                  <span>State</span>
                  <span>Changes</span>
                </div>
                {worktrees.map((item) => (
                  <div
                    key={item.branch}
                    className="grid grid-cols-1 gap-2 border-b border-white/[0.05] px-4 py-3.5 last:border-b-0 transition-colors hover:bg-white/[0.025] sm:grid-cols-[1.2fr_0.8fr_0.6fr] sm:items-center sm:gap-4"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <GitBranch
                        size={11}
                        strokeWidth={1.7}
                        className="shrink-0 text-muted-foreground/40"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-mono text-[12px] text-foreground/85">
                          {item.branch}
                        </p>
                        <p className="mt-0.5 truncate text-[10.5px] text-muted-foreground/60">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
                      <StateDot state={item.state} />
                      {item.state}
                    </div>
                    <div className="font-mono text-[10.5px] text-muted-foreground/45">
                      {item.changes}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "Checks" && (
              <div>
                <div className="hidden grid-cols-[1.4fr_0.8fr_0.4fr] gap-4 border-b border-border px-4 py-2.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground/40 sm:grid">
                  <span>Check</span>
                  <span>State</span>
                  <span>Time</span>
                </div>
                {checks.map((check) => (
                  <div
                    key={check.name}
                    className="grid grid-cols-1 gap-2 border-b border-white/[0.05] px-4 py-3.5 last:border-b-0 transition-colors hover:bg-white/[0.025] sm:grid-cols-[1.4fr_0.8fr_0.4fr] sm:items-center sm:gap-4"
                  >
                    <span className="font-mono text-[12px] text-foreground/85">{check.name}</span>
                    <span className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
                      <StateDot state={check.state} />
                      {check.state === "run"
                        ? "Running"
                        : check.state === "pass"
                          ? "Passed"
                          : "Queued"}
                      {check.state === "run" ? (
                        <Loader2
                          size={10}
                          strokeWidth={1.8}
                          className="animate-spin text-muted-foreground/50"
                        />
                      ) : null}
                    </span>
                    <span className="font-mono text-[10.5px] text-muted-foreground/45">
                      {check.time}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 bg-white/[0.02] px-4 py-3 text-[11px] text-muted-foreground/60">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Your checkout and branch are never touched
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
