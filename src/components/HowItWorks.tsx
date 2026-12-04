const nodes = [
  {
    number: "01",
    tag: "intent",
    title: "Say what should be true",
    body: "Attach the error, the file, or the screenshot. State the outcome, not the steps.",
    position: "left-[1%] top-[26%]",
  },
  {
    number: "02",
    tag: "read",
    title: "The agent reads first",
    body: "It follows the failing path through the code and chooses a route before editing.",
    position: "left-[29%] top-[3%]",
  },
  {
    number: "03",
    tag: "isolate",
    title: "Work stays isolated",
    body: "The change lands in its own checkout, with a live diff and a checkpoint.",
    position: "left-[54%] top-[56%]",
  },
  {
    number: "04",
    tag: "prove",
    title: "Nothing merges unseen",
    body: "Review the diff, run the checks, then merge. The evidence ships with the answer.",
    position: "left-[78%] top-[19%]",
  },
];

const paths = [
  "M 284 236 C 338 236 352 122 406 122",
  "M 676 122 C 728 122 704 396 756 396",
  "M 1026 396 C 1080 396 1040 212 1092 212",
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 border-t border-border py-32 sm:py-44"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              How it works
            </p>
            <h2 className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-balance text-ink sm:text-5xl lg:text-6xl">
              From intent to
              <br />
              verified change.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground lg:ml-auto">
            Understand, isolate, change, prove. Four steps, and the diff is part of the answer.
          </p>
        </div>

        <div className="relative mt-20 hidden overflow-hidden rounded-[28px] border border-ink/10 bg-[#FAFAF6] lg:block">
          <div className="relative h-[520px]">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 top-1/3 size-[420px] rounded-full bg-cobalt/[0.06] blur-3xl"
            />

            <svg
              aria-hidden
              viewBox="0 0 1400 520"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <marker
                  id="haru-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#2447ff" />
                </marker>
              </defs>
              {paths.map((path, index) => (
                <g key={path}>
                  <path
                    d={path}
                    stroke="#2447ff"
                    strokeWidth="1.3"
                    opacity="0.32"
                    markerEnd="url(#haru-arrow)"
                  />
                  <circle r="3" fill="#2447ff" opacity="0.85">
                    <animateMotion
                      dur={`${6 + index * 1.1}s`}
                      begin={`${index * 0.7}s`}
                      repeatCount="indefinite"
                      path={path}
                    />
                  </circle>
                </g>
              ))}
            </svg>

            {nodes.map((node) => (
              <article
                key={node.number}
                className={`absolute w-[clamp(218px,20vw,268px)] rounded-[20px] border border-ink/10 bg-white p-5 shadow-[0_24px_60px_-40px_rgba(11,11,12,0.45)] ${node.position}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-cobalt">
                    {node.number}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/55">
                    {node.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                  {node.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                  {node.body}
                </p>
              </article>
            ))}

            <span className="absolute bottom-5 left-6 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/50">
              the loop
            </span>
            <span className="absolute bottom-5 right-6 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/50">
              local first
            </span>
          </div>
        </div>

        <div className="relative mt-10 lg:hidden">
          <span aria-hidden className="absolute bottom-6 left-[21px] top-6 w-px bg-cobalt/25" />
          <div className="flex flex-col gap-4">
            {nodes.map((node) => (
              <article
                key={node.number}
                className="relative ml-11 rounded-2xl border border-ink/10 bg-white p-5"
              >
                <span className="absolute -left-11 top-5 grid size-[22px] place-items-center rounded-full border border-cobalt/30 bg-paper font-mono text-[9px] text-cobalt">
                  {node.number}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/50">
                  {node.tag}
                </span>
                <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-ink">
                  {node.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {node.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-3xl text-center font-mono text-[10px] leading-relaxed tracking-[0.04em] text-muted-foreground/60">
          No silent edits. No unreviewed merges.
        </p>
      </div>
    </section>
  );
}
