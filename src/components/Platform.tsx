import { ArrowRight, Boxes, Check, Cloud, Cpu, Minus, Plug } from "lucide-react";

const columns = [
  {
    icon: Plug,
    title: "Providers",
    body: "Connect model access through official APIs: OpenCode / OpenCode Go, Command Code, and OpenAI-compatible endpoints.",
    href: "/docs",
    link: "Provider notes",
  },
  {
    icon: Cpu,
    title: "Local tools",
    body: "The agent uses the same tools you do: files, terminal, language servers, Git, worktrees, and checkpoints.",
    href: "#foundation",
    link: "See the loop",
  },
  {
    icon: Boxes,
    title: "Developer platform",
    body: "Built on a native Rust core. ALEPH is open source under MIT; the source goes live soon.",
    href: "https://github.com/Aethlon",
    link: "Follow on GitHub",
    external: true,
  },
];

const steps = [
  {
    n: "01",
    title: "Add the key",
    body: "In Settings → Providers, connect OpenCode / OpenCode Go, Command Code, or an OpenAI-compatible endpoint.",
  },
  {
    n: "02",
    title: "Pick the model",
    body: "Choose the connection for the thread. The provider supplies model access; it does not replace the harness.",
  },
  {
    n: "03",
    title: "Know what leaves",
    body: "Only the model request leaves this machine. Files, worktrees, checkpoints and credentials stay local.",
  },
];

const connections: Array<{ name: string; status: string; tone: "yes" | "no" | "soon" }> = [
  { name: "OpenCode / OpenCode Go", status: "Official API", tone: "yes" },
  { name: "Command Code", status: "Provider API", tone: "yes" },
  { name: "OpenAI-compatible keys", status: "Compatible", tone: "yes" },
  { name: "ChatGPT OAuth", status: "Not offered", tone: "no" },
  { name: "External agent harnesses", status: "Not used", tone: "no" },
  { name: "Cloud agents", status: "Paid plan", tone: "soon" },
];

function StatusIcon({ tone }: { tone: "yes" | "no" | "soon" }) {
  if (tone === "yes") return <Check size={11} strokeWidth={2.4} className="text-foreground/60" />;
  if (tone === "no")
    return <Minus size={11} strokeWidth={2.2} className="text-muted-foreground/40" />;
  return <Cloud size={11} strokeWidth={1.8} className="text-muted-foreground/50" />;
}

export function Platform() {
  return (
    <section id="platform" className="relative border-t border-border py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            A platform you can build on.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            Your files, your providers, your machine. Aleph runs the loop; everything around it
            stays yours.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {columns.map((column) => {
            const Icon = column.icon;
            return (
              <div key={column.title} className="border-t border-border pt-6">
                <Icon size={18} strokeWidth={1.6} className="text-muted-foreground" />
                <h3 className="mt-4 text-[16px] font-medium tracking-[-0.015em] text-foreground">
                  {column.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  {column.body}
                </p>
                <a
                  href={column.href}
                  target={column.external ? "_blank" : undefined}
                  rel={column.external ? "noreferrer" : undefined}
                  className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground/70 transition-colors hover:text-foreground"
                >
                  {column.link}
                  <ArrowRight size={12} strokeWidth={1.6} />
                </a>
              </div>
            );
          })}
        </div>

        {/* Providers: how to connect on the left, what is (and is not) offered on the right. */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-white/[0.015]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-8">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/60">
              Connecting a provider
            </span>
            <a
              href="/docs"
              className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              Provider docs
              <ArrowRight size={12} strokeWidth={1.6} />
            </a>
          </div>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="grid gap-6 p-5 sm:grid-cols-3 sm:p-8 lg:grid-cols-1">
              {steps.map((step) => (
                <div key={step.n}>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground/40">
                    {step.n}
                  </span>
                  <h4 className="mt-2 text-[14px] font-medium text-foreground/90">{step.title}</h4>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-5 sm:p-8 lg:border-l lg:border-t-0">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground/40">
                What is offered
              </p>
              <ul className="mt-3">
                {connections.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2.5 border-b border-border py-2.5 last:border-b-0"
                  >
                    <StatusIcon tone={item.tone} />
                    <span className="min-w-0 truncate text-[12.5px] text-foreground/75">
                      {item.name}
                    </span>
                    <span className="ml-auto shrink-0 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground/45">
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground/60">
                Aleph runs its own loop. A provider supplies model access; it does not replace the
                harness, the worktree, or the review step.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
