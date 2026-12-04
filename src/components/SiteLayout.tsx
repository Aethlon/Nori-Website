import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { useReveal } from "@/hooks/use-reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function SiteLayout({
  children,
  forceDark = false,
  landingLight = false,
  footer = true,
}: {
  children: React.ReactNode;
  forceDark?: boolean;
  landingLight?: boolean;
  footer?: boolean;
}) {
  const mainRef = useRef<HTMLDivElement>(null);
  useReveal();

  // The landing is a light surface end to end. Painting the document itself
  // (not only the wrapper) keeps overscroll, pull-to-refresh and screenshots
  // on paper instead of flashing the app's dark default.
  useEffect(() => {
    if (!landingLight || typeof document === "undefined") return;
    const root = document.documentElement;
    root.classList.add("landing-light-page");
    return () => root.classList.remove("landing-light-page");
  }, [landingLight]);

  // Page entrance animation
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Subtle page fade-in
      gsap.fromTo(
        mainRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power2.out" },
      );
    });

    return () => ctx.revert();
  }, []);

  // Refresh ScrollTrigger after Lenis warms up
  useEffect(() => {
    const t = setTimeout(() => {
      if (typeof window !== "undefined") {
        ScrollTrigger.refresh();
      }
    }, 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      ref={mainRef}
      className={`relative min-h-screen overflow-x-clip bg-background text-foreground antialiased selection:bg-muted-foreground/30 selection:text-background ${forceDark ? "force-dark" : ""} ${landingLight ? "landing-light" : ""}`}
    >
      {/* The app and docs keep the grid backdrop; the light landing page is
          intentionally paper-clean. */}
      {!landingLight && (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 opacity-[0.4]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      )}
      {landingLight ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(58% 42% at 12% 0%, rgba(36,71,255,0.06), transparent 64%), radial-gradient(54% 42% at 50% 100%, rgba(36,71,255,0.05), transparent 68%)",
            }}
          />
        </div>
      ) : null}

      {!landingLight ? (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[80vh]"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, rgba(255, 255, 255, 0.03), transparent 70%)",
          }}
        />
      ) : null}

      <SmoothScroll />
      <Nav showThemeToggle={!forceDark && !landingLight} />
      <main className="relative z-10">{children}</main>
      {footer && <Footer />}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative pt-40 pb-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {eyebrow && (
          <p className="reveal text-[10.5px] font-mono uppercase tracking-[0.28em] text-muted-foreground flex items-center gap-2">
            <span className="size-[5px] rounded-full bg-white/80" />
            {eyebrow}
          </p>
        )}
        <h1 className="reveal mt-5 text-5xl md:text-6xl lg:text-7xl font-medium tracking-[-0.045em] leading-[0.98] text-balance text-gradient-soft">
          {title}
        </h1>
        {description && (
          <p className="reveal mt-6 text-muted-foreground max-w-xl leading-relaxed text-[15px]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
