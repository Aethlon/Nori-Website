import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { AgentRunPreview } from "./AgentRunPreview";
import { PixelDivider } from "./PixelMark";

const springStiff = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: springStiff },
};

const proof = ["Pure Rust harness", "Isolated worktrees", "OpenCode Go + OpenAI"];

export function Hero() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      className="relative min-h-screen overflow-hidden pb-28 pt-32 sm:pb-40 sm:pt-40"
    >
      {/* Hero atmosphere: a cobalt wash, a faint pixel field, and one clipped
          pixel stage behind the app window. The clusters stay inside the stage
          so they frame the mockup instead of crossing the headline. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(58% 48% at 76% 18%, rgba(36,71,255,0.15), transparent 68%), linear-gradient(to bottom, transparent 56%, rgba(36,71,255,0.055))",
          }}
        />
        <div className="hero-pixel-field hidden lg:block" />
        <div className="hero-stage hidden lg:block">
          <img
            src="/Electric%20Blue%20Pixel%20Cluster.png"
            alt=""
            className="hero-stage-cluster hero-stage-cluster-a"
          />
          <img
            src="/Electric%20Blue%20Pixel%20Cluster.png"
            alt=""
            className="hero-stage-cluster hero-stage-cluster-b -scale-x-100"
          />
        </div>
      </div>

      <PixelDivider className="absolute inset-x-0 bottom-0 z-[1] h-8 justify-center opacity-50" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-14">
          <div className="min-w-0 text-center lg:text-left">
            <motion.div variants={fadeUp} className="mb-8 flex justify-center lg:justify-start">
              <a
                href="#thesis"
                className="group inline-flex items-center gap-2 rounded-full border border-cobalt/30 bg-cobalt/[0.06] px-3 py-1.5 transition-colors hover:border-cobalt/60 hover:bg-cobalt/[0.1]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt">
                  Nori → Haru
                </span>
                <span className="h-3 w-px bg-cobalt/25" aria-hidden />
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt/70">
                  Developer preview
                </span>
                <ArrowRight
                  size={12}
                  strokeWidth={1.4}
                  className="text-cobalt/50 transition-transform group-hover:translate-x-0.5 group-hover:text-cobalt"
                />
              </a>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-balance text-5xl font-medium leading-[0.98] tracking-[-0.06em] text-ink sm:text-6xl lg:text-[4.5rem] xl:text-[5.5rem]"
            >
              The agentic
              <br />
              coding <span className="text-cobalt">studio.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl lg:mx-0"
            >
              Haru is a local-first workspace where a native coding agent plans, edits, tests, and
              reviews with you.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground lg:mx-0"
            >
              Built on Nori's Rust core: a pure Rust harness, with the editor, terminal, git,
              browser, and project memory in the same workspace as the agent.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <Link to="/feedback">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springStiff}
                  className="flex items-center gap-2 rounded-full bg-cobalt px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1738e8]"
                >
                  Join the preview <ArrowRight size={15} strokeWidth={1.6} />
                </motion.button>
              </Link>
              <a href="#how-it-works">
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "#e8e8e1" }}
                  whileTap={{ scale: 0.98 }}
                  transition={springStiff}
                  className="rounded-full border border-ink/25 bg-transparent px-6 py-3.5 text-sm font-medium text-ink"
                >
                  See how it works
                </motion.button>
              </a>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start"
            >
              {proof.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[12px] text-muted-foreground"
                >
                  <Check className="size-3.5 text-cobalt" strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </motion.ul>

            <motion.p
              variants={fadeUp}
              className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70"
            >
              Built on the terminal that was finally fast.
            </motion.p>
          </div>

          <motion.div
            variants={fadeUp}
            className="relative mx-auto w-full min-w-0 max-w-[520px] lg:max-w-none"
          >
            <div className="relative">
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 bg-cobalt" />
              <div className="relative">
                <AgentRunPreview />
              </div>
            </div>
            <div className="relative mt-5 flex items-center justify-between gap-4 border-t border-ink/12 pt-3">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/70">
                <span className="size-1.5 bg-cobalt" aria-hidden />
                Live agent window
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/50">
                Local worktree · review before merge
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
