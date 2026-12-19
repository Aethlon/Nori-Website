import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus, Search } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/docs")({
  component: DocsPage,
  head: () => ({
    meta: [
      { title: "Docs — Aleph" },
      {
        name: "description",
        content:
          "Answers about Aleph: the agent runtime, worktrees, model providers, project memory, cloud workers, and the Rust core.",
      },
      { property: "og:title", content: "Docs — Aleph" },
      {
        property: "og:description",
        content:
          "Answers about Aleph: the agent runtime, worktrees, model providers, project memory, cloud workers, and the Rust core.",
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
        a: "Aleph is in active development. The terminal it grew out of is available now. The preview list gets the next surface first, and this page is updated when a build is ready.",
      },
      {
        q: "Which platforms will it support?",
        a: "Windows 10+, macOS 11+, and Ubuntu 22.04+. The desktop app is Tauri with a WebView2 or WebKit shell; the harness underneath is pure Rust.",
      },
      {
        q: "Is Aleph open source?",
        a: "ALEPH is open source under MIT. The source goes live soon: the repository is being restructured to welcome contributions, and we will link the public repository here when it opens — no date is promised. Earlier builds are available under Aethlon on GitHub in the meantime.",
      },
    ],
  },
  {
    category: "Install",
    items: [
      {
        q: "How do I install it?",
        a: "Download the terminal today. Aleph builds go to preview members first; the install flow will be published here when it opens. There is no account requirement.",
      },
      {
        q: "The build isn't signed — how do I run it?",
        a: "The terminal ships unsigned for now, so the OS may warn you. On macOS, right-click the app, choose Open, then confirm. On Windows, use More info → Run anyway. On Linux, chmod +x the AppImage before launching.",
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
        a: "OpenCode / OpenCode Go, Command Code through its Provider API, and OpenAI-compatible API keys. ChatGPT OAuth is not offered. We deliberately do not wrap Claude Code, Codex, or similar CLIs: they are agent harnesses with their own loops, and Aleph runs its own Rust harness. A model API is all it needs.",
      },
      {
        q: "What are Crew bots and cloud workers?",
        a: "Crew bots are persistent agent identities, each with its own thread, model pin and permission level. Cloud workers are remote endpoints (crew, server, SSH or custom) that a bot profile can be deployed to and dispatched from on a paid plan.",
      },
      {
        q: "Are there cloud agents?",
        a: "Cloud agents are planned on a paid plan. Today the agent runs locally in the agent window, on your machine.",
      },
      {
        q: "What is Vanta?",
        a: "Vanta is Aleph's project memory: scoped notes and code knowledge attached to the repository, with provenance and file links. The next thread starts with the context the last one left.",
      },
      {
        q: "What leaves my machine?",
        a: "Only the model requests, through the provider you configure. Files, worktrees, checkpoints, credentials and project memory stay local.",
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

const ease = [0.16, 1, 0.3, 1] as const;

function DocsPage() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(`0-${faqGroups[0].items[0].q}`);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return faqGroups;
    return faqGroups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) => item.q.toLowerCase().includes(needle) || item.a.toLowerCase().includes(needle),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  return (
    <SiteLayout forceDark>
      <div className="pt-28 sm:pt-36">
        <section className="relative pb-14 sm:pb-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="hero-rise grid gap-8 border-b border-border pb-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
              <div>
                <p className="eyebrow">Docs</p>
                <h1 className="mt-5 text-balance text-[clamp(2.8rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.055em] text-foreground">
                  Questions, answered.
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
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] text-foreground transition-colors hover:border-border-strong"
                  >
                    GitHub <ArrowUpRight size={13} strokeWidth={1.6} />
                  </a>
                  <Link
                    to="/feedback"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-background transition-colors hover:bg-foreground/90"
                  >
                    Ask a question
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24 sm:pb-32">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
              <aside className="lg:sticky lg:top-28 lg:self-start">
                <div className="flex items-center gap-2 rounded-lg border border-border bg-white/[0.02] px-3 py-2">
                  <Search size={13} strokeWidth={1.7} className="text-muted-foreground/50" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search the docs"
                    aria-label="Search the docs"
                    className="w-full bg-transparent text-[13px] text-foreground outline-none placeholder:text-muted-foreground/40"
                  />
                </div>

                <nav aria-label="Docs sections" className="mt-6">
                  {faqGroups.map((group, index) => (
                    <a
                      key={group.category}
                      href={`#docs-${index}`}
                      className="flex items-baseline gap-3 border-b border-border py-2.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="font-mono text-[9px] tracking-[0.12em] text-muted-foreground/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {group.category}
                      <span className="ml-auto font-mono text-[9px] text-muted-foreground/30">
                        {group.items.length}
                      </span>
                    </a>
                  ))}
                </nav>

                <div className="hidden lg:block">
                  <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-muted-foreground/70">
                    Still stuck? Send the exact error and what you expected to happen.
                  </p>
                  <Link
                    to="/feedback"
                    className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-foreground transition-colors hover:text-muted-foreground"
                  >
                    Send a note <ArrowUpRight size={13} strokeWidth={1.6} />
                  </Link>
                </div>
              </aside>

              <div className="space-y-12">
                {filtered.length === 0 ? (
                  <p className="border-t border-border pt-6 text-[14px] text-muted-foreground">
                    Nothing matches “{query}”. Try a shorter word, or{" "}
                    <Link to="/feedback" className="text-foreground underline underline-offset-4">
                      ask us directly
                    </Link>
                    .
                  </p>
                ) : null}

                {filtered.map((group) => {
                  const groupIndex = faqGroups.findIndex((g) => g.category === group.category);
                  return (
                    <div key={group.category} id={`docs-${groupIndex}`} className="scroll-mt-28">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground/40">
                          {String(groupIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                          {group.category}
                        </span>
                        <span aria-hidden className="h-px flex-1 bg-border" />
                      </div>

                      <div className="border-t border-border">
                        {group.items.map((faq) => {
                          const id = `${groupIndex}-${faq.q}`;
                          const isOpen = openId === id;
                          return (
                            <div key={id} className="border-b border-border">
                              <button
                                type="button"
                                onClick={() => setOpenId(isOpen ? null : id)}
                                aria-expanded={isOpen}
                                className="flex w-full items-center gap-4 py-4 text-left"
                              >
                                <span className="flex-1 text-[14.5px] font-medium tracking-[-0.01em] text-foreground/90">
                                  {faq.q}
                                </span>
                                <Plus
                                  size={14}
                                  strokeWidth={1.6}
                                  className={`shrink-0 transition-all duration-300 ${
                                    isOpen
                                      ? "rotate-45 text-foreground"
                                      : "text-muted-foreground/50"
                                  }`}
                                />
                              </button>
                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    initial={
                                      reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                                    }
                                    animate={
                                      reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }
                                    }
                                    exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease }}
                                    className="overflow-hidden"
                                  >
                                    <p className="max-w-2xl pb-5 pr-6 text-[13.5px] leading-relaxed text-muted-foreground">
                                      {faq.a}
                                    </p>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
