import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ThemeToggle } from "./ThemeToggle";
import { PixelWordmark } from "./PixelWordmark";
import { dashboardUrl } from "@/lib/dashboard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const navItems = [
  { href: "/#product", label: "Product" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#vision", label: "Vision" },
  { href: "/docs", label: "Docs" },
] as const;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Nav({ showThemeToggle = true }: { showThemeToggle?: boolean }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: "top top",
        end: 99999,
        onUpdate: (self) => {
          setScrolled(self.scroll() > 20);
          if (self.direction === 1 && self.scroll() > 60) {
            setVisible(false); // scrolling down
          } else {
            setVisible(true); // scrolling up
          }
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // The mobile sheet is a real dialog: lock the page, move focus into the
  // sheet, keep Tab inside it, close on Escape, and restore focus on exit.
  useEffect(() => {
    if (!open || typeof window === "undefined") return;

    restoreFocusRef.current = triggerRef.current;
    const root = document.documentElement;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const menu = menuRef.current;
      if (!menu) return;
      const focusable = Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.getClientRects().length > 0,
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const outside = !menu.contains(active);

      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      root.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Subtle blend hide background */}
        <div
          className={`absolute inset-0 -z-10 bg-gradient-to-b from-background to-transparent transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="flex h-[64px] items-center justify-between">
            {/* Brand */}
            <Link to="/" aria-label="ALEPH" className="nav-brand">
              <PixelWordmark size={18} className="text-cobalt" />
            </Link>

            {/* Center nav */}
            <nav className="hidden items-center gap-2 md:flex">
              {navItems.map((item) => {
                const active =
                  item.href.startsWith("/") &&
                  !item.href.includes("#") &&
                  pathname.startsWith(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-4 py-1.5 text-sm font-normal transition-colors duration-200 ${
                      active
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right */}
            <div className="flex items-center gap-3">
              {showThemeToggle && (
                <div className="hidden md:block">
                  <ThemeToggle />
                </div>
              )}
              <a
                href={dashboardUrl("/login")}
                className="hidden items-center justify-center rounded-full border border-ink/20 px-4 py-1.5 text-xs font-normal text-ink transition-colors hover:border-ink/40 hover:bg-white/50 md:inline-flex"
              >
                Sign in
              </a>
              <Link to="/feedback">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="hidden items-center justify-center rounded-full bg-foreground px-4 py-1.5 text-xs font-normal text-background transition-transform hover:bg-foreground/90 md:inline-flex"
                >
                  Join preview
                </motion.button>
              </Link>

              <button
                ref={triggerRef}
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls="aleph-mobile-menu"
                onClick={() => setOpen((value) => !value)}
                className="grid size-10 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-ink/[0.05] hover:text-foreground md:hidden"
              >
                {open ? <X size={17} strokeWidth={1.3} /> : <Menu size={17} strokeWidth={1.3} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu — a viewport sheet outside the transformed header so it
          covers the real viewport, not the 64px header box. */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="aleph-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[80] flex h-[100dvh] min-h-[100svh] w-full flex-col overflow-hidden bg-background md:hidden"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
              <Link to="/" aria-label="ALEPH" className="nav-brand" onClick={() => setOpen(false)}>
                <PixelWordmark size={18} className="text-cobalt" />
              </Link>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid size-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink/35"
              >
                <X size={18} strokeWidth={1.4} />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pt-6"
              style={{ touchAction: "pan-y" }}
            >
              {navItems.map((item, index) => {
                const active =
                  item.href.startsWith("/") &&
                  !item.href.includes("#") &&
                  pathname.startsWith(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 border-b border-border py-5 text-[2rem] font-medium leading-none tracking-[-0.045em] transition-colors sm:text-4xl ${
                      active ? "text-cobalt" : "text-ink hover:text-cobalt"
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                );
              })}

              <div className="mt-auto flex flex-col gap-3 pb-8 pt-10">
                <a
                  href={dashboardUrl("/login")}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-cobalt text-sm font-medium text-white"
                >
                  Sign in to dashboard
                </a>
                <Link to="/feedback" onClick={() => setOpen(false)}>
                  <button
                    type="button"
                    className="flex min-h-[52px] w-full items-center justify-center rounded-full border border-ink/20 text-sm font-medium text-ink"
                  >
                    Join the preview
                  </button>
                </Link>
                <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/50">
                  Nori → Aleph · Developer preview
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
