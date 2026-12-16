import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Hero } from "@/components/Hero";
import { Thesis } from "@/components/Thesis";
import { AgentWindow } from "@/components/AgentWindow";
import { Architecture } from "@/components/Architecture";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Providers } from "@/components/Providers";
import { Vision } from "@/components/Vision";
import { Craftsmanship } from "@/components/Craftsmanship";
import { CTA } from "@/components/CTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aleph — The Agentic Coding Studio" },
      {
        name: "description",
        content:
          "Aleph is a local-first agent window: a native Rust agent runs the session in its own window, edits in an isolated worktree, and proves the change with checks. Built on Nori's Rust core.",
      },
      { property: "og:title", content: "Aleph — The Agentic Coding Studio" },
      {
        property: "og:description",
        content:
          "The ADE is its own agent window: a native Rust agent runs the session, with worktrees, checkpoints, and review. Local-first, built on Nori, with official provider APIs and clear development status.",
      },
    ],
  }),
});

function Index() {
  return (
    <SiteLayout landingLight footer={false}>
      <Hero />
      <Thesis />
      <AgentWindow />
      <Architecture />
      <Features />
      <HowItWorks />
      <Providers />
      <Vision />
      <Craftsmanship />
      <CTA />
    </SiteLayout>
  );
}
