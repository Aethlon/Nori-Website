import { ArrowRight } from "lucide-react";

const stays = [
  "Native Rust core",
  "Local-first by default",
  "Keyboard-first speed",
  "The terminal",
];
const changes = [
  "An agent that can act",
  "Isolated worktrees",
  "Project memory",
  "Review as a first-class step",
];

export function Thesis() {
  return (
    <section
      id="thesis"
      className="relative scroll-mt-24 overflow-hidden border-y border-border bg-background py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 size-[32rem] rounded-full opacity-[0.06]"
        style={{
          background: "radial-gradient(circle, rgba(16,185,129,0.9), transparent 65%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
          The next chapter
        </p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 className="max-w-3xl text-3xl font-medium leading-[1.06] tracking-[-0.04em] text-balance text-foreground sm:text-4xl lg:text-5xl">
              Nori proved the terminal could be better. Haru asks what happens when the agent lives
              there.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Nori didn't disappear — it outgrew the name. The terminal, git, SSH, multiple shells,
              and local-first speed are still here. Haru keeps that foundation and adds the part
              Nori was missing: an agent that can read, change, test, and prove the result.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Same foundation. A much larger surface.
            </p>
            <a
              href="#how-it-works"
              className="group mt-8 inline-flex items-center gap-2 text-sm text-foreground/85 transition-colors hover:text-white"
            >
              See the loop
              <ArrowRight
                size={15}
                strokeWidth={1.4}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                What stays
              </h3>
              <ul className="mt-4 space-y-2.5">
                {stays.map((item) => (
                  <li
                    key={item}
                    className="border-b border-border pb-2.5 text-[13px] text-muted-foreground last:border-b-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                What changes
              </h3>
              <ul className="mt-4 space-y-2.5">
                {changes.map((item) => (
                  <li
                    key={item}
                    className="border-b border-border pb-2.5 text-[13px] text-foreground/85 last:border-b-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
