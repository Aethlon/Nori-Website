import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useReveal } from "@/hooks/use-reveal";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/docs")({
  component: DocsPage,
  head: () => ({
    meta: [
      { title: "Docs — Aleph" },
      {
        name: "description",
        content:
          "Answers about Aleph: the agent runtime, worktrees, model providers, project memory, and the Nori foundation.",
      },
      { property: "og:title", content: "Docs — Aleph" },
      {
        property: "og:description",
        content:
          "Answers about Aleph: the agent runtime, worktrees, model providers, project memory, and the Nori foundation.",
      },
    ],
  }),
});

const faqGroups = [
  {
    category: "General",
    items: [
      {
        q: "What is Aleph?",
        a: "Aleph is a local-first coding workspace with a native Rust agent at its centre. The agent plans, edits, runs commands, and reviews the change in the same place as your editor, terminal, git, and project memory.",
      },
      {
        q: "Is Aleph available yet?",
        a: "Aleph is in active development. Nori, the terminal it grew out of, is available now. The preview list gets the next surface first, and this page is updated when a build is ready.",
      },
      {
        q: "Which platforms will it support?",
        a: "Windows 10+, macOS 11+, and Ubuntu 22.04+. The desktop app is Tauri with a WebView2 or WebKit shell; the harness underneath is pure Rust.",
      },
      {
        q: "Is Aleph open source?",
        a: "ALEPH is open source under MIT. The source goes live soon: the repository is being restructured to welcome contributions, and we will link the public repository here when it opens — no date is promised. Nori builds are available under Aethlon on GitHub in the meantime.",
      },
    ],
  },
  {
    category: "Install",
    items: [
      {
        q: "How do I install it?",
        a: "Download Nori today for the terminal. Aleph builds go to preview members first; the install flow will be published here when it opens. There is no account requirement.",
      },
      {
        q: "The build isn't signed — how do I run it?",
        a: "Nori ships unsigned for now, so the OS may warn you. On macOS, right-click the app, choose Open, then confirm. On Windows, use More info → Run anyway. On Linux, chmod +x the AppImage before launching.",
      },
    ],
  },
  {
    category: "How it works",
    items: [
      {
        q: "Does the agent use my editor?",
        a: "It shares the project, not your cursor. The agent reads files, edits through the same host boundary, and uses the same LSP servers for diagnostics and navigation. Your open editor stays yours.",
      },
      {
        q: "What are worktrees for?",
        a: "Each thread gets its own git checkout, so parallel work cannot collide with your branch or another agent. Review the diff, run the checks, then merge or rebase back when it is ready.",
      },
      {
        q: "Which models can I use?",
        a: "OpenCode Go and OpenAI-compatible API keys today. ChatGPT integration is coming soon. We deliberately do not wrap Claude Code, Codex, or similar CLIs: they are agent harnesses with their own loops, and Aleph runs its own Rust harness. A model API is all it needs.",
      },
      {
        q: "What is Vanta?",
        a: "Vanta is Aleph's project memory: scoped notes and code knowledge attached to the repository, with provenance and file links. The next thread starts with the context the last one left.",
      },
    ],
  },
  {
    category: "Support",
    items: [
      {
        q: "How do I report a bug or give feedback?",
        a: "Use the feedback page. Include your OS, the provider and model, and the steps that reproduce the issue. Notes reach the team directly.",
      },
    ],
  },
];

function DocsPage() {
  useReveal();
  const [openFaq, setOpenFaq] = useState<string | null>("0-0");

  return (
    <SiteLayout landingLight>
      <div className="pt-32 sm:pt-40">
        <section className="relative pb-16 sm:pb-20">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-8 border-b border-ink/10 pb-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  Docs
                </p>
                <h1 className="mt-4 text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl">
                  Questions,
                  <br />
                  answered.
                </h1>
              </div>
              <div className="lg:ml-auto lg:max-w-md">
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  The full documentation is being rebuilt. Until then, these are the answers that
                  come up most often.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="https://github.com/Aethlon/Nori"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[13px] text-ink transition-colors hover:border-ink/35"
                  >
                    GitHub <ArrowUpRight size={13} strokeWidth={1.6} />
                  </a>
                  <Link
                    to="/feedback"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] text-paper transition-colors hover:bg-ink/85"
                  >
                    Ask a question
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="pb-28 sm:pb-32">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
                  {String(faqGroups.length).padStart(2, "0")} sections
                </p>
                <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
                  Still stuck? Send the exact error and what you expected to happen.
                </p>
                <Link
                  to="/feedback"
                  className="mt-5 inline-flex items-center gap-1.5 text-[13px] text-cobalt hover:underline"
                >
                  Send a note <ArrowUpRight size={13} strokeWidth={1.6} />
                </Link>
              </div>

              <div className="space-y-12">
                {faqGroups.map((group, gIdx) => (
                  <div key={group.category}>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-cobalt">
                        {String(gIdx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {group.category}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {group.items.map((faq, idx) => {
                        const id = `${gIdx}-${idx}`;
                        const isOpen = openFaq === id;
                        return (
                          <div
                            key={id}
                            className={`overflow-hidden rounded-2xl border transition-colors ${
                              isOpen
                                ? "border-ink/20 bg-white"
                                : "border-ink/10 bg-white/50 hover:bg-white"
                            }`}
                          >
                            <button
                              onClick={() => setOpenFaq(isOpen ? null : id)}
                              className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                              aria-expanded={isOpen}
                            >
                              <span className="flex-1 text-[15px] font-medium text-ink/85">
                                {faq.q}
                              </span>
                              <ChevronDown
                                size={15}
                                className={`shrink-0 text-muted-foreground/50 transition-transform duration-300 ${
                                  isOpen ? "rotate-180 text-ink" : ""
                                }`}
                              />
                            </button>
                            <motion.div
                              initial={false}
                              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="px-5 pb-5 text-[14px] leading-relaxed text-muted-foreground sm:px-6 sm:pb-6">
                                {faq.a}
                              </p>
                            </motion.div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
