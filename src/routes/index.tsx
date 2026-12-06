import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Hero } from "@/components/Hero";
import { Thesis } from "@/components/Thesis";
import { TwoViews } from "@/components/TwoViews";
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
      { title: "Haru — The Agentic Coding Studio" },
      {
        name: "description",
        content:
          "Haru is one local-first product with two views: an ADE where a native Rust agent runs the session, and an IDE with Monaco, LSP, terminal, and Git. Built on Nori's Rust core.",
      },
      { property: "og:title", content: "Haru — The Agentic Coding Studio" },
      {
        property: "og:description",
        content:
          "One product, two views: the ADE runs a native Rust agent; the IDE carries Monaco, LSP, terminal, and Git. Local-first, built on Nori, with official provider APIs and clear development status.",
      },
    ],
  }),
});

function Index() {
  return (
    <SiteLayout landingLight footer={false}>
      <Hero />
      <Thesis />
      <TwoViews />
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
