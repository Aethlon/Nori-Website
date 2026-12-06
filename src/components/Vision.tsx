import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const horizons = [
  {
    label: "Now",
    title: "ADE + IDE",
    body: "A native Rust agent in its own window, a Monaco editor, local terminal, Git, and worktrees. One product, two views, one local workspace.",
  },
  {
    label: "Next",
    title: "Shared shell + settings",
    body: "One switch, one shell, one settings surface across the ADE and IDE. This is the integration round; it is in development, not shipped.",
  },
  {
    label: "The goal",
    title: "Intent to verified change",
    body: "One surface from request to merge: describe the outcome, watch it happen, review the evidence, and move on.",
  },
];

export function Vision() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const ctx = gsap.context(() => {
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

    const targets = gsap.utils.toArray<HTMLElement>(".vision-copy, .vision-card", section);
    gsap.set(targets, { opacity: 0, y: 26 });
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: "expo.out",
        });
      },
      { threshold: 0.12 },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vision"
      className="relative scroll-mt-24 overflow-hidden border-t border-border py-32 sm:py-44"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 size-[36rem] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, rgba(36,71,255,0.9), transparent 65%)",
          filter: "blur(90px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="vision-copy lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              What we&apos;re building toward
            </p>
            <h2 className="mt-5 max-w-xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
              Software work should move at the speed of intent.
            </h2>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Today, intent is copied from your head into an editor, a terminal, a browser, a
              ticket, and a review. Each tool keeps its own context. Haru&apos;s bet is that one
              local workspace should carry the intent, execute it, and prove the result.
            </p>
            <blockquote className="mt-10 max-w-sm border-l-2 border-cobalt/40 pl-5 text-[15px] leading-relaxed text-ink/70">
              We are not building a faster autocomplete. We are building the place where the work
              happens.
            </blockquote>
            <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/50">
              2026 → the next surface
            </p>
          </div>

          <div ref={listRef} className="relative">
            <span aria-hidden className="absolute bottom-8 left-[11px] top-8 w-px bg-ink/10">
              <span className="vision-line-fill block h-full w-px bg-cobalt" />
            </span>

            <div className="flex flex-col gap-4">
              {horizons.map((horizon, index) => (
                <article
                  key={horizon.label}
                  className={`vision-card group relative ml-8 rounded-[24px] border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt/30 hover:bg-white sm:p-8 ${
                    index === 0
                      ? "border-cobalt/20 bg-white shadow-[0_30px_70px_-55px_rgba(36,71,255,0.45)]"
                      : "border-ink/10 bg-white/55"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute -left-8 top-7 grid size-[22px] place-items-center rounded-full border font-mono text-[9px] ${
                      index === 0
                        ? "border-cobalt bg-cobalt text-white"
                        : "border-ink/20 bg-paper text-muted-foreground"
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
                  <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-ink">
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

        <p className="mt-20 max-w-2xl border-t border-ink/10 pt-5 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-muted-foreground/60">
          Haru is in active development. Nori&apos;s terminal is available now. The shared shell and
          settings are being integrated; no cloud-agent promise is attached to this round.
        </p>
      </div>
    </section>
  );
}
