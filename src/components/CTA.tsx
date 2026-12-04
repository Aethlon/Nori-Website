import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const springStiff = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: springStiff },
};

export function CTA() {
  return (
    <section className="relative py-32 sm:py-48 border-t border-ink bg-ink text-paper flex justify-center overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        className="relative mx-auto max-w-3xl px-5 sm:px-8 lg:px-12 text-center z-10"
      >
        <motion.p
          variants={fadeUp}
          className="mb-6 font-mono text-xs uppercase tracking-widest text-paper/50"
        >
          Launching soon
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="mb-8 text-4xl font-medium tracking-tight text-paper md:text-5xl lg:text-6xl"
        >
          The next chapter
          <br />
          is almost here.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mb-12 mt-4 max-w-lg text-lg font-normal leading-relaxed text-paper/60 sm:text-xl"
        >
          Haru is in active development. Join the preview and we will tell you when the next surface
          is ready.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/feedback">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={springStiff}
              className="flex items-center gap-2 rounded-none bg-cobalt px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1738e8]"
            >
              Join the preview <ArrowRight size={16} strokeWidth={2} />
            </motion.button>
          </Link>

          <Link to="/download">
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgba(243,243,238,0.10)" }}
              whileTap={{ scale: 0.98 }}
              transition={springStiff}
              className="rounded-none border border-paper/25 bg-transparent px-8 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-paper/10"
            >
              Download Nori
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
