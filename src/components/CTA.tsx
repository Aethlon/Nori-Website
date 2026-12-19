import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AlephWordmark } from "./AlephLogo";
import { dashboardUrl } from "@/lib/dashboard";

type FooterLink = { label: string; href: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Agent window", href: "#product" },
      { label: "The loop", href: "#foundation" },
      { label: "Automations", href: "#operations" },
      { label: "Download", href: "/download" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Sign in", href: dashboardUrl("/login") },
      { label: "Dashboard", href: dashboardUrl("/dashboard") },
      { label: "Docs", href: "/docs" },
      { label: "Changelog", href: "/changelog" },
      { label: "Feedback", href: "/feedback" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "GitHub", href: "https://github.com/Aethlon", external: true },
      { label: "Email", href: "mailto:hello@aethlon.dev" },
    ],
  },
];

export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden border-t border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%]"
        style={{
          background: "radial-gradient(52% 64% at 50% 0%, rgba(255,255,255,0.05), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1240px] px-5 pt-24 text-center sm:px-8 sm:pt-32">
        <div className="flex items-center justify-center gap-2.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted-foreground/60">
            Developer preview
          </span>
        </div>
        <h2 className="mx-auto mt-7 max-w-3xl text-balance text-[clamp(2.8rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.06em] text-foreground">
          The next chapter <span className="text-muted-foreground/45">starts here.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          Aleph is in active development. Join the preview and we will tell you when the ADE is
          ready.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link to="/feedback" className="w-full sm:w-auto">
            <span className="pill-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors sm:w-auto">
              Join the preview <ArrowRight size={15} strokeWidth={1.8} />
            </span>
          </Link>
          <a href={dashboardUrl("/login")} className="w-full sm:w-auto">
            <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/[0.08] px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.13] sm:w-auto">
              Sign in
            </span>
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/45">
          <span>ADE in development</span>
          <span className="text-white/15">·</span>
          <span>CLI rolling out soon</span>
          <span className="hidden text-white/15 sm:inline">·</span>
          <span className="hidden sm:inline">Developer preview</span>
        </div>
      </div>

      <footer className="relative mt-24 border-t border-border">
        <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.6fr_0.8fr_0.8fr_0.8fr] lg:gap-16">
            <div>
              <AlephWordmark size={24} />
              <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-muted-foreground">
                The agentic coding studio. Local-first, built in Rust.
              </p>
              <a
                href="/changelog"
                className="group mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] py-1 pl-2.5 pr-1 transition-colors hover:border-border-strong hover:bg-white/[0.05]"
              >
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-foreground/70">
                  In active development
                </span>
                <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground/60 transition-colors group-hover:text-foreground">
                  Changelog →
                </span>
              </a>
              <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-muted-foreground/70">
                ALEPH is open source under MIT. The source goes live soon.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-3">
              {columns.map((column) => (
                <div key={column.title}>
                  <h3 className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted-foreground/50">
                    {column.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noreferrer" : undefined}
                          className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/40 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span>© 2026 Aethlon</span>
            <span>Windows · macOS · Linux</span>
            <span>Pure Rust · Local-first</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
