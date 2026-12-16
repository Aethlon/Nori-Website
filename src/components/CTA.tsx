import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PixelWordmark } from "./PixelWordmark";
import { dashboardUrl } from "@/lib/dashboard";

const status = [
  { label: "Nori terminal", value: "Available now" },
  { label: "Aleph ADE (agent window)", value: "In development" },
  { label: "Aleph CLI", value: "Rolling out soon" },
  { label: "Source (MIT)", value: "Going live soon" },
  { label: "Official provider APIs", value: "Preview" },
  { label: "ChatGPT OAuth", value: "Not offered" },
  { label: "Cloud agents", value: "Not promised" },
];

type FooterLink = { label: string; href: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Agent window", href: "/#product" },
      { label: "Architecture", href: "/#architecture" },
      { label: "Capabilities", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Providers", href: "/#providers" },
      { label: "Vision", href: "/#vision" },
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
      { label: "GitHub", href: "https://github.com/Aethlon/Nori", external: true },
      { label: "Email", href: "mailto:hello@aethlon.dev" },
      { label: "Nori", href: "/download" },
    ],
  },
];

export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden pt-32 sm:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
        style={{
          background: "radial-gradient(52% 64% at 50% 110%, rgba(36,71,255,0.12), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 rounded-full bg-cobalt" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Launching soon
          </span>
        </div>

        <div className="mt-10 grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-24">
          <div>
            <h2 className="max-w-3xl text-balance text-5xl font-medium leading-[0.97] tracking-[-0.055em] text-ink sm:text-6xl lg:text-[5.5rem]">
              The next chapter
              <br />
              starts <span className="text-cobalt">here.</span>
            </h2>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Aleph is in active development. Join the preview and we will tell you when the ADE is
              ready.
            </p>
          </div>

          <div className="lg:pb-2">
            <dl className="border-t border-ink/15">
              {status.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/10 py-3.5"
                >
                  <dt className="text-[13px] text-muted-foreground">{row.label}</dt>
                  <dd className="text-right font-mono text-[10px] uppercase tracking-[0.12em] text-ink/70">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={dashboardUrl("/login")} className="sm:flex-1">
                <button className="group flex w-full items-center justify-center gap-2 rounded-full bg-cobalt px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1738e8]">
                  Sign in to dashboard
                  <ArrowRight
                    size={15}
                    strokeWidth={1.6}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              </a>
              <Link to="/feedback" className="sm:flex-1">
                <button className="w-full rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-white/50">
                  Join the preview
                </button>
              </Link>
              <Link to="/download" className="sm:flex-1">
                <button className="w-full rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-white/50">
                  Download Nori
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Closing footer — the CTA and the site footer are one surface. */}
        <footer className="mt-28 border-t border-ink/10 pt-14 sm:mt-40">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr] lg:gap-16">
            <div>
              <PixelWordmark size={30} className="text-cobalt" />
              <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-muted-foreground">
                The agentic coding studio. Local-first, built on Nori&apos;s Rust core.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5">
                <span className="size-1.5 rounded-full bg-cobalt" />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                  In active development
                </span>
              </div>
              <p className="mt-5 max-w-xs text-[12.5px] leading-relaxed text-muted-foreground/85">
                ALEPH is open source under MIT. The source goes live soon. The repository is being
                restructured to welcome contributions —{" "}
                <a
                  href="https://github.com/Aethlon"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cobalt underline-offset-2 transition-colors hover:underline"
                >
                  follow Aethlon on GitHub
                </a>
                .
              </p>
            </div>

            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                        className="text-[13.5px] text-ink/70 transition-colors hover:text-cobalt"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-ink/10 py-6 text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground/50 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Aethlon</span>
            <span>Windows · macOS · Linux</span>
            <span>Pure Rust · Local-first</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
