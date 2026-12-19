import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Where does my code go?",
    a: "Nowhere by default. Files, worktrees, checkpoints and credentials stay on this machine. Only the model requests leave, through the provider connection you configure.",
  },
  {
    q: "Is this a cloud agent?",
    a: "Not today: the agent runs locally in the agent window. Cloud agents are coming on a paid plan.",
  },
  {
    q: "Which providers can I connect?",
    a: "OpenCode / OpenCode Go, Command Code through its browser-assisted Provider API with plan credits, and OpenAI-compatible endpoints. ChatGPT OAuth and external agent harnesses are not part of Aleph.",
  },
  {
    q: "What happens to a change before it merges?",
    a: "It lands in an isolated worktree with a checkpoint. The repo checks run there, you review the diff, and then you merge, rebase or abort. Conflicts stay in front of you.",
  },
  {
    q: "Can I connect to remote servers?",
    a: "Yes. Saved hosts, file transfers and port forwarding work from the local workspace. The agent itself still runs on this computer.",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function FAQ() {
  // One answer at a time: opening a row closes the previous one.
  const [open, setOpen] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="relative border-t border-border py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
              The short answers.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              What runs where, what leaves the machine, and what has to be true before a change
              merges.
            </p>
            <a
              href="/docs"
              className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Read the docs →
            </a>
          </div>

          <div className="border-t border-border">
            {faqs.map((item, index) => {
              const isOpen = open === index;
              return (
                <div key={item.q} className="border-b border-border">
                  <button
                    type="button"
                    id={`faq-trigger-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] font-medium tracking-[-0.01em] text-foreground/90 transition-colors hover:text-foreground"
                  >
                    {item.q}
                    <Plus
                      size={14}
                      strokeWidth={1.6}
                      aria-hidden
                      className={`shrink-0 transition-all duration-300 ${
                        isOpen ? "rotate-45 text-foreground" : "rotate-0 text-muted-foreground"
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease }}
                        className="overflow-hidden"
                      >
                        <motion.p
                          initial={reduceMotion ? false : { y: 6, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.28, delay: 0.05, ease }}
                          className="max-w-2xl pb-5 pr-6 text-[13.5px] leading-relaxed text-muted-foreground"
                        >
                          {item.a}
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
