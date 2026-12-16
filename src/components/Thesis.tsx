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

function Item({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <li
      className={`flex items-center gap-3 border-t py-3 text-[13.5px] ${
        dark ? "border-paper/12 text-paper/75" : "border-ink/10 text-ink/70"
      }`}
    >
      <span
        className={`size-1.5 shrink-0 ${dark ? "bg-cobalt-bright" : "bg-cobalt"}`}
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
      className="relative scroll-mt-24 overflow-hidden border-y border-border py-32 sm:py-44"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 size-[36rem] rounded-full opacity-[0.06]"
        style={{
          background: "radial-gradient(circle, rgba(36,71,255,0.9), transparent 65%)",
          filter: "blur(90px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
          The next chapter
        </p>

        <div className="mt-6 grid gap-10 border-b border-ink/10 pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
          <h2 className="max-w-4xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
            Nori proved the terminal could be better.
            <span className="text-cobalt"> Aleph launches in the UI first.</span>
          </h2>
          <div className="lg:ml-auto lg:max-w-sm">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Nori didn&apos;t disappear — it outgrew the name. Git, terminal, multiple shells,
              local-first speed, and SSH saved hosts are still here.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Aleph keeps that foundation and launches in the UI first — the ADE: a native Rust agent
              in its own window, with worktrees, checkpoints, and review. While the ADE is polished,
              the CLI is rolling out soon.
            </p>
          </div>
        </div>

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <article className="rounded-[26px] border border-ink/10 bg-white/60 p-7 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
                01 · Foundation
              </span>
              <span className="rounded-full border border-ink/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/60">
                Available now
              </span>
            </div>
            <h3 className="mt-10 text-3xl font-medium tracking-[-0.04em] text-ink">Nori</h3>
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
            <span className="grid size-12 place-items-center rounded-full border border-cobalt/30 bg-cobalt/[0.06] text-cobalt">
              <ArrowRight size={18} strokeWidth={1.6} className="rotate-90 lg:rotate-0" />
            </span>
          </div>

          <article className="relative overflow-hidden rounded-[26px] bg-ink p-7 text-paper sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-20 size-[320px] rounded-full bg-cobalt/25 blur-3xl"
            />
            <div className="relative flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40">
                02 · Launching first
              </span>
              <span className="rounded-full border border-paper/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt-bright">
                In development
              </span>
            </div>
            <h3 className="relative mt-10 text-3xl font-medium tracking-[-0.04em] text-paper">
              Aleph
            </h3>
            <p className="relative mt-3 max-w-sm text-[14px] leading-relaxed text-paper/50">
              Aleph launches in the UI first (ADE). While the ADE is polished, the CLI is rolling out
              soon.
            </p>
            <ul className="relative mt-8">
              {changes.map((item) => (
                <Item key={item} label={item} dark />
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[
            {
              label: "Remote today",
              body: "Saved hosts, transfers, and port forwarding work from the local workspace.",
              tone: "text-cobalt",
            },
            {
              label: "Not yet",
              body: "No full SSH-hosted agent workspace. The agent runs on this computer.",
              tone: "text-ink/60",
            },
            {
              label: "Pending verification",
              body: "A new SFTP surface is pending verification before it is claimed.",
              tone: "text-ink/60",
            },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-ink/10 bg-white/50 p-4">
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
            className="group inline-flex items-center gap-2 text-sm text-ink/70 transition-colors hover:text-cobalt"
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
