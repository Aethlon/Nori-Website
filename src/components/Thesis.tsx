import { ArrowRight } from "lucide-react";

const stays = [
  "Git, terminal, multiple shells",
  "Local-first by default",
  "SSH saved hosts",
  "Keyboard-first speed",
];
const changes = [
  "Native Rust agent",
  "Agent window (ADE)",
  "Worktrees and safe review",
  "Official provider APIs",
];

function Item({ label, bright = false }: { label: string; bright?: boolean }) {
  return (
    <li className="flex items-center gap-3 border-t border-border py-3 text-[13.5px] text-muted-foreground">
      <span
        className={`size-1.5 shrink-0 ${bright ? "bg-cobalt-bright" : "bg-cobalt"}`}
        aria-hidden
      />
      {label}
    </li>
  );
}

export function Thesis() {
  return (
    <section
      id="thesis"
      className="relative scroll-mt-24 overflow-hidden border-t border-border py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 size-[36rem] rounded-full opacity-[0.09]"
        style={{
          background: "radial-gradient(circle, rgba(91,118,255,0.9), transparent 65%)",
          filter: "blur(90px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="eyebrow">The next chapter</p>

        <div className="mt-6 grid gap-10 border-b border-border pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
          <h2 className="max-w-4xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.4rem]">
            The terminal proved the core could be better.
            <span className="text-cobalt-bright"> Aleph launches in the UI first.</span>
          </h2>
          <div className="lg:ml-auto lg:max-w-sm">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              The terminal didn&apos;t disappear — it became the foundation. Git, terminal, multiple
              shells, local-first speed, and SSH saved hosts are still here.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Aleph keeps that foundation and launches in the UI first — the ADE: a native Rust
              agent in its own window, with worktrees, checkpoints, and review. While the ADE is
              polished, the CLI is rolling out soon.
            </p>
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <article className="rounded-[26px] border border-border bg-card p-7 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
                01 · Foundation
              </span>
              <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/60">
                Available now
              </span>
            </div>
            <h3 className="mt-10 text-3xl font-medium tracking-[-0.04em] text-foreground">Aleph</h3>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              The studio-grade terminal that proved the core: fast, local, and built in Rust.
            </p>
            <ul className="mt-8">
              {stays.map((item) => (
                <Item key={item} label={item} />
              ))}
            </ul>
          </article>

          <div className="flex items-center justify-center py-2 lg:py-0">
            <span className="grid size-12 place-items-center rounded-full border border-cobalt/30 bg-cobalt/[0.08] text-cobalt-bright">
              <ArrowRight size={18} strokeWidth={1.6} className="rotate-90 lg:rotate-0" />
            </span>
          </div>

          <article className="relative overflow-hidden rounded-[26px] border border-cobalt/25 bg-[#0b0b12] p-7 sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-20 size-[320px] rounded-full bg-cobalt/20 blur-3xl"
            />
            <div className="relative flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/50">
                02 · Launching first
              </span>
              <span className="rounded-full border border-cobalt/30 bg-cobalt/[0.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt-bright">
                In development
              </span>
            </div>
            <h3 className="relative mt-10 text-3xl font-medium tracking-[-0.04em] text-foreground">
              Aleph
            </h3>
            <p className="relative mt-3 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              Aleph launches in the UI first (ADE). While the ADE is polished, the CLI is rolling
              out soon.
            </p>
            <ul className="relative mt-8">
              {changes.map((item) => (
                <Item key={item} label={item} bright />
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[
            {
              label: "Remote today",
              body: "Saved hosts, transfers, and port forwarding work from the local workspace.",
              tone: "text-cobalt-bright",
            },
            {
              label: "Not yet",
              body: "No full SSH-hosted agent workspace. The agent runs on this computer.",
              tone: "text-muted-foreground/70",
            },
            {
              label: "Pending verification",
              body: "A new SFTP surface is pending verification before it is claimed.",
              tone: "text-muted-foreground/70",
            },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-border bg-white/[0.02] p-4">
              <p className={`font-mono text-[8.5px] uppercase tracking-[0.14em] ${item.tone}`}>
                {item.label}
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#how-it-works"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            See the loop
            <ArrowRight
              size={15}
              strokeWidth={1.4}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/50">
            UI first. CLI rolling out soon.
          </p>
        </div>
      </div>
    </section>
  );
}
