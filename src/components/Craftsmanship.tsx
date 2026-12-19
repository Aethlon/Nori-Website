import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    metric: "Rust",
    title: "A native Rust harness",
    explanation:
      "The agent loop, tools, terminal, and indexing path are compiled Rust. There is no external agent runtime and no wrapper process deciding how a turn should work.",
  },
  {
    metric: "Local",
    title: "Local-first by default",
    explanation:
      "Your files, worktrees, project memory, credentials, and checkpoints stay on your machine. Model requests are the only workspace data that leaves by default.",
  },
  {
    metric: "APIs",
    title: "Official provider connections",
    explanation:
      "OpenCode / OpenCode Go, Command Code through its browser-assisted Provider API with plan credits, and compatible keys. No external harness, no ChatGPT OAuth, and no cloud-agent promise.",
  },
  {
    metric: "Remote",
    title: "SSH, with clear edges",
    explanation:
      "Saved hosts, transfers, and port forwarding are supported. There is no full SSH-hosted agent workspace yet, and the new SFTP surface is pending verification.",
  },
];

export function Craftsmanship() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll(".craft-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="foundation"
      className="relative scroll-mt-24 border-t border-border py-32 sm:py-44"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-2xl select-none sm:mb-20">
          <p className="reveal mb-4 font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Built on Aleph
          </p>
          <h2 className="reveal mt-4 text-3xl font-medium leading-[1.05] tracking-[-0.035em] text-balance text-foreground md:text-5xl">
            The foundation under the agent window.
          </h2>
          <p className="reveal mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
            Aleph&apos;s engineering is the base Aleph runs on: a native core, local-first defaults,
            and honest edges around providers and remote work.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {principles.map((principle, index) => (
            <PrincipleCard key={principle.title} principle={principle} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PrincipleCard({ principle, index }: { principle: (typeof principles)[0]; index: number }) {
  return (
    <article className="craft-card group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-border hover:bg-muted hover:shadow-[0_24px_60px_-40px_rgba(36,71,255,0.35)] sm:p-8">
      <span aria-hidden className="craft-card-pixels" />
      <div className="relative z-10 flex items-center justify-between mb-8">
        <span className="text-xs font-mono uppercase tracking-[0.22em] text-muted-foreground/70">
          0{index + 1}
        </span>
        <span className="font-mono text-base tracking-tight text-cobalt">{principle.metric}</span>
      </div>

      <h3 className="relative z-10 mb-3 text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-foreground sm:text-xl">
        {principle.title}
      </h3>

      <p className="relative z-10 text-[15px] leading-[1.7] text-muted-foreground">
        {principle.explanation}
      </p>
    </article>
  );
}
