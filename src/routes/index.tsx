import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Hero } from "@/components/Hero";
import { Thesis } from "@/components/Thesis";
import { Principles } from "@/components/Principles";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Vision } from "@/components/Vision";
import { Craftsmanship } from "@/components/Craftsmanship";
import { CTA } from "@/components/CTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Haru — The Agentic Coding Studio" },
      {
        name: "description",
        content:
          "Haru is a local-first agentic coding studio where a pure Rust harness plans, edits, tests, and reviews with you. Built on Nori's terminal, with the editor, git, and project memory in one workspace.",
      },
      { property: "og:title", content: "Haru — The Agentic Coding Studio" },
      {
        property: "og:description",
        content:
          "Nori is becoming Haru: a workspace where the agent can read, change, test, and prove the result. Built on a native Rust core, with isolated worktrees and review as a first-class step.",
      },
    ],
  }),
});

function Index() {
  return (
    <SiteLayout landingLight footer={false}>
      <Hero />
      <Thesis />
      <Principles />
      <Features />
      <HowItWorks />
      <Vision />
      <Craftsmanship />
      <CTA />
    </SiteLayout>
  );
}
