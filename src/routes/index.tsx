import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Hero } from "@/components/Hero";
import { LogoBand } from "@/components/LogoBand";
import { ProductIntro } from "@/components/ProductIntro";
import { Foundation } from "@/components/Foundation";
import { Architecture } from "@/components/Architecture";
import { Workbench } from "@/components/Workbench";
import { AgentCast } from "@/components/AgentCast";
import { DelegationWalkthrough } from "@/components/DelegationWalkthrough";
import { Quotes } from "@/components/Quotes";
import { Review } from "@/components/Review";
import { RoutineWork } from "@/components/RoutineWork";
import { Platform } from "@/components/Platform";
import { UseCases } from "@/components/UseCases";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aleph — The Agentic Coding Studio" },
      {
        name: "description",
        content:
          "Aleph is a local-first agent window: a native Rust agent runs the session in its own window, edits in an isolated worktree, and proves the change with checks. Built in Rust.",
      },
      { property: "og:title", content: "Aleph — The Agentic Coding Studio" },
      {
        property: "og:description",
        content:
          "The ADE is its own agent window: a native Rust agent runs the session, with worktrees, checkpoints, and review. Local-first, with official provider APIs and clear development status.",
      },
    ],
  }),
});

function Index() {
  return (
    <SiteLayout landingDark footer={false}>
      <Hero />
      <LogoBand />
      <ProductIntro />
      <Foundation />
      <Architecture />
      <Workbench />
      <AgentCast />
      <DelegationWalkthrough />
      <Quotes />
      <Review />
      <RoutineWork />
      <Platform />
      <UseCases />
      <FAQ />
      <CTA />
    </SiteLayout>
  );
}
