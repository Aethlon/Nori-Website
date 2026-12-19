const groups = [
  { label: "The foundation", names: ["Rust core", "Local-first"] },
  { label: "Model access", names: ["OpenCode", "Command Code", "OpenAI-compatible"] },
  { label: "The crew", names: ["Crew bots", "Cloud workers", "Automations"] },
];

/**
 * The wordmark row under the hero: what the studio is built on, how it reaches
 * models, and who does the work. Facts only - no invented logos.
 */
export function LogoBand() {
  return (
    <section id="logos" className="relative border-t border-border py-4 sm:py-8">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid divide-y divide-border sm:grid-cols-[0.85fr_1.15fr_0.85fr] sm:divide-x sm:divide-y-0">
          {groups.map((group, index) => (
            <div
              key={group.label}
              className={`py-5 sm:py-2 ${
                index === 0 ? "sm:pr-8" : index === 1 ? "sm:px-8" : "sm:pl-8"
              }`}
            >
              <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-muted-foreground/35">
                {group.label}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-2">
                {group.names.map((name, nameIndex) => (
                  <span key={name} className="flex items-center gap-2.5">
                    <span className="text-[13.5px] font-medium tracking-[-0.015em] text-muted-foreground/70 transition-colors hover:text-foreground">
                      {name}
                    </span>
                    {nameIndex < group.names.length - 1 ? (
                      <span aria-hidden className="size-0.5 rounded-full bg-white/20" />
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
