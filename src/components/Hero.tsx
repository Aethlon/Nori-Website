import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { AgentRunPreview } from "./AgentRunPreview";
import { PixelDivider, PixelMark } from "./PixelMark";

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

const proof = ["Pure Rust harness", "Isolated worktrees", "Bring your own model"];

export function Hero() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      className="relative min-h-screen overflow-hidden bg-background pb-24 pt-32 sm:pb-32 sm:pt-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-24 hidden h-[520px] w-[360px] bg-cobalt/10 xl:block"
      />

      <PixelDivider className="absolute inset-x-0 bottom-0 z-[1] h-8 justify-center opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid items-center gap-16 xl:grid-cols-[1.05fr_0.95fr] xl:gap-14">
          <div className="min-w-0 text-center xl:text-left">
            <motion.div variants={fadeUp} className="mb-8 flex justify-center xl:justify-start">
              <a
                href="#thesis"
                className="group inline-flex items-center gap-2 rounded-full border border-cobalt/30 bg-cobalt/[0.06] px-3 py-1.5 transition-colors hover:border-cobalt/60 hover:bg-cobalt/[0.1]"
              >
                <PixelMark size={10} className="text-cobalt" />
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
              className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl xl:mx-0"
            >
              Haru is a local-first workspace where a native coding agent plans, edits, tests, and
              reviews with you.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground xl:mx-0"
            >
              Built on Nori's Rust core: a pure Rust harness, with the editor, terminal, git,
              browser, and project memory in the same workspace as the agent.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center justify-center gap-3 xl:justify-start"
            >
              <Link to="/feedback">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springStiff}
                  className="flex items-center gap-2 rounded-none bg-cobalt px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1738e8]"
                >
                  Join the preview <ArrowRight size={15} strokeWidth={1.6} />
                </motion.button>
              </Link>
              <a href="#how-it-works">
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "#e8e8e1" }}
                  whileTap={{ scale: 0.98 }}
                  transition={springStiff}
                  className="rounded-none border border-ink/25 bg-transparent px-6 py-3.5 text-sm font-medium text-ink"
                >
                  See how it works
                </motion.button>
              </a>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 xl:justify-start"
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
            className="relative mx-auto w-full min-w-0 max-w-[520px] xl:max-w-none"
          >
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 bg-cobalt" />
            <div className="relative">
              <AgentRunPreview />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
