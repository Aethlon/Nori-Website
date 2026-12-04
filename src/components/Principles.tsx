import { useEffect, useRef, useState } from "react";

const principles = [
  {
    label: "Hands",
    title: "It can act.",
    body: "Reads the repo, edits files, runs commands, and verifies the result through the same tools you use. Not a suggestion box.",
  },
  {
    label: "Place",
    title: "It has somewhere to work.",
    body: "Every thread gets an isolated worktree, so an experiment never collides with your checkout or another agent.",
  },
  {
    label: "Memory",
    title: "It remembers the project.",
    body: "Decisions, notes, and code knowledge stay attached to the repository — not to a chat that disappears when the window closes.",
  },
  {
    label: "Finish",
    title: "It knows when it's done.",
    body: "A change is finished when the diff is reviewed and the checks pass, not when the model stops typing.",
  },
];

export function Principles() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const center = window.innerHeight / 2;
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      items.current.forEach((item, index) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });
      setActive((current) => (current === best ? current : best));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="product" className="relative scroll-mt-24 py-32 sm:py-44">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              The product bet
            </p>
            <h2 className="mt-5 text-3xl font-medium leading-[1.06] tracking-[-0.04em] text-balance text-foreground sm:text-4xl lg:text-5xl">
              A workspace, not a chat window.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Most AI coding tools add a conversation beside your editor. Haru puts the agent inside
              the work: it has the repository, the tools, the checkpoints, and the review loop.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {principles.map((principle, index) => (
              <article
                key={principle.label}
                ref={(node) => {
                  items.current[index] = node;
                }}
                className={`grid gap-3 rounded-2xl border px-5 py-6 transition-colors duration-500 sm:grid-cols-[110px_1fr] sm:gap-6 ${
                  index === active
                    ? "border-cobalt/30 bg-cobalt/[0.07]"
                    : "border-border bg-white/60 hover:bg-white"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                  {principle.label}
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
                    {principle.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
