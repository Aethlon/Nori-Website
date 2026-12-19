import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AgentRunPreview } from "./AgentRunPreview";

/**
 * The hero marries Linear's type-led opening with ServerOS's product-first
 * proof: one headline, two pills, one line of news, then the agent window.
 *
 * The entrance is pure CSS (`.hero-rise`) rather than JS-driven, so the copy
 * is visible even if animation frames are throttled or JS is slow to hydrate.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-28 sm:pt-36">
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <h1 className="hero-rise max-w-[17ch] text-balance text-[clamp(3.1rem,6.6vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.055em] text-foreground">
          The agentic coding studio.
        </h1>

        <p className="hero-rise hero-rise-1 mt-7 max-w-xl text-pretty text-[16.5px] leading-relaxed text-muted-foreground sm:text-[17.5px]">
          A local-first agent window: a native Rust agent runs the session, edits in an isolated
          worktree, and proves the change before it merges.
        </p>

        <div className="hero-rise hero-rise-2 mt-8 flex flex-wrap items-center gap-3">
          <Link to="/feedback">
            <span className="pill-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors">
              Join the preview <ArrowRight size={15} strokeWidth={1.8} />
            </span>
          </Link>
          <Link to="/docs">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.13]">
              Read the docs
            </span>
          </Link>
        </div>

        <div className="hero-rise hero-rise-3 mt-7 flex items-center gap-2.5 text-[13.5px]">
          <span className="rounded-full border border-white/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground/70">
            New
          </span>
          <a
            href="#product"
            className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            Agent window
            <ArrowRight
              size={13}
              strokeWidth={1.6}
              className="text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
            />
          </a>
        </div>

        <div className="hero-rise hero-rise-4 mt-10 text-left sm:mt-14">
          <div className="product-frame rounded-xl p-1.5 sm:p-2">
            <div className="overflow-hidden rounded-lg">
              <AgentRunPreview />
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/55">
              <span className="size-1.5 bg-foreground/60" aria-hidden />
              The agent window · ADE
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/35">
              Isolated worktree · reviewed diff
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
