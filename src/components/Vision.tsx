import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const horizons = [
  {
    label: "Now",
    title: "The agent window",
    body: "A native Rust agent in its own window: sessions, steer, queue, worktrees, checkpoints, and review — all on this machine.",
  },
  {
    label: "Always",
    title: "Still local-first",
    body: "Files, worktrees, checkpoints, and credentials stay on this machine. Only model requests leave by default, through official provider APIs.",
  },
  {
    label: "The goal",
    title: "Intent to verified change",
    body: "One window from request to merge: describe the outcome, watch it happen, review the evidence, and move on.",
  },
];

export function Vision() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;
      gsap.fromTo(
        ".vision-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: list,
            start: "top 68%",
            end: "bottom 58%",
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vision"
      className="relative scroll-mt-24 overflow-hidden border-t border-border py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 size-[36rem] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, rgba(36,71,255,0.9), transparent 65%)",
          filter: "blur(90px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="reveal vision-copy lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">What we&apos;re building toward</p>
            <h2 className="mt-5 max-w-xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.4rem]">
              Software work should move at the speed of intent.
            </h2>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Today, intent is copied from your head into a terminal, a browser, a ticket, and a
              review. Each tool keeps its own context. Aleph&apos;s bet is that one local agent
              window should carry the intent, execute it, and prove the result.
            </p>
            <blockquote className="mt-10 max-w-sm border-l-2 border-cobalt/40 pl-5 text-[15px] leading-relaxed text-foreground/70">
              We are not building a faster autocomplete. We are building the place where the work
              happens.
            </blockquote>
            <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/50">
              2026 â†’ the next surface
            </p>
          </div>

          <div ref={listRef} className="relative">
            <span aria-hidden className="absolute bottom-8 left-[11px] top-8 w-px bg-border">
              <span className="vision-line-fill block h-full w-px bg-cobalt" />
            </span>

            <div className="flex flex-col gap-4">
              {horizons.map((horizon, index) => (
                <article
                  key={horizon.label}
                  className={`reveal vision-card group relative ml-8 rounded-[24px] border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt/30 hover:bg-white/[0.06] sm:p-8 ${
                    index === 0
                      ? "border-cobalt/20 bg-white/[0.04] shadow-[0_30px_70px_-55px_rgba(36,71,255,0.45)]"
                      : "border-border bg-white/[0.03]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute -left-8 top-7 grid size-[22px] place-items-center rounded-full border font-mono text-[9px] ${
                      index === 0
                        ? "border-cobalt bg-cobalt text-white"
                        : "border-border bg-white/[0.02] text-muted-foreground"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-cobalt">
                      {horizon.label}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/40">
                      {String(index + 1).padStart(2, "0")} / 03
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-foreground">
                    {horizon.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
                    {horizon.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-20 max-w-2xl border-t border-border pt-5 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-muted-foreground/60">
          Aleph is in active development. The terminal is available now. The ADE runs locally; cloud
          agents are coming on a paid plan.
        </p>
      </div>
    </section>
  );
}
