import { ArrowUpRight, Check, Minus, Plug, ShieldAlert } from "lucide-react";

const connections = [
  {
    name: "OpenCode / OpenCode Go",
    detail: "Official API connection for model access.",
    status: "Official API",
  },
  {
    name: "Command Code",
    detail: "Browser-assisted Provider API with plan credits.",
    status: "Provider API",
  },
  {
    name: "OpenAI-compatible keys",
    detail: "Bring a compatible endpoint and key.",
    status: "Compatible",
  },
];

const notOffered = [
  {
    name: "ChatGPT OAuth",
    detail: "No ChatGPT sign-in flow is offered.",
    status: "Not offered",
  },
  {
    name: "External agent harnesses",
    detail: "Claude Code, Codex, and similar CLIs are not the runtime.",
    status: "Not used",
  },
  {
    name: "Cloud agents",
    detail: "No hosted cloud-agent promise in this round.",
    status: "Not promised",
  },
];

export function Providers() {
  return (
    <section id="providers" className="relative scroll-mt-24 border-t border-border py-28 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-ink/10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Model access
            </p>
            <h2 className="mt-5 max-w-3xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
              Connections,
              <br />
              not another harness.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground lg:ml-auto">
            Aleph runs its own Rust agent loop. Providers supply model access through official or
            compatible APIs; they do not bring a second agent runtime.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[26px] border border-ink/10 bg-white/65 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl border border-cobalt/20 bg-cobalt/[0.055] text-cobalt">
                <Plug size={16} strokeWidth={1.7} />
              </span>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cobalt">
                  Official connections
                </p>
                <h3 className="mt-1 text-xl font-medium tracking-[-0.03em] text-ink">
                  Model access you bring
                </h3>
              </div>
            </div>

            <ul className="mt-6">
              {connections.map((item) => (
                <li
                  key={item.name}
                  className="grid gap-2 border-t border-ink/10 py-4 sm:grid-cols-[1fr_auto] sm:items-center"
                >
                  <div>
                    <p className="text-[14px] font-medium text-ink">{item.name}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 justify-self-start rounded-full border border-cobalt/20 bg-cobalt/[0.045] px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.11em] text-cobalt sm:justify-self-end">
                    <Check size={10} strokeWidth={2.2} />
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-t border-ink/10 pt-3 text-[11.5px] leading-relaxed text-muted-foreground/65">
              Aleph runs its own loop. A provider supplies model access; it does not replace the
              harness, the worktree, or the review step.
            </p>
          </div>

          <div className="rounded-[26px] border border-ink/10 bg-paper/55 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl border border-ink/10 bg-white text-muted-foreground">
                <ShieldAlert size={16} strokeWidth={1.7} />
              </span>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/65">
                  Not part of Aleph
                </p>
                <h3 className="mt-1 text-xl font-medium tracking-[-0.03em] text-ink">
                  What this is not
                </h3>
              </div>
            </div>

            <ul className="mt-6">
              {notOffered.map((item) => (
                <li key={item.name} className="border-t border-ink/10 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[14px] font-medium text-ink/75">{item.name}</p>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.11em] text-muted-foreground/60">
                      <Minus size={10} strokeWidth={2.2} />
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>

            <a
              href="/docs"
              className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] text-ink/65 transition-colors hover:text-cobalt"
            >
              Read the provider notes
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
