import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ThemeToggle } from "./ThemeToggle";
import { AlephWordmark } from "./AlephLogo";
import { dashboardUrl } from "@/lib/dashboard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const productMenu = [
  {
    label: "Agent window",
    desc: "One surface for the run",
    href: "/#product",
  },
  {
    label: "The loop",
    desc: "Intent, plan, worktree, review",
    href: "/#foundation",
  },
  {
    label: "Automations",
    desc: "The routine work, handled",
    href: "/#operations",
  },
];

const navItems = [
  { href: "/#foundation", label: "The loop" },
  { href: "/#operations", label: "Automations" },
  { href: "/docs", label: "Docs" },
] as const;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Nav({
  showThemeToggle = true,
  announcement = false,
}: {
  showThemeToggle?: boolean;
  announcement?: boolean;
}) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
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
    setProductOpen(false);
  }, [pathname]);

  // Close the product menu on outside click or Escape.
  useEffect(() => {
    if (!productOpen) return;
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !document.getElementById("aleph-product-menu")?.contains(target) &&
        !(target as HTMLElement).closest?.("[data-product-trigger]")
      ) {
        setProductOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProductOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [productOpen]);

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
        } ${scrolled ? "nav-shell" : ""}`}
      >
        {announcement && (
          <div
            className={`overflow-hidden border-b transition-all duration-300 ${
              scrolled
                ? "max-h-0 border-transparent opacity-0"
                : "max-h-10 border-white/[0.06] opacity-100"
            }`}
          >
            <div className="mx-auto flex h-9 max-w-[1240px] items-center gap-3 px-5 text-[11px] sm:px-8">
              <span className="flex size-1.5 shrink-0">
                <span className="size-1.5 rounded-full bg-foreground/70" />
              </span>
              <span className="font-medium text-foreground/85">Introducing the new Aleph</span>
              <span className="hidden h-3 w-px bg-white/10 md:block" aria-hidden />
              <span className="hidden truncate text-muted-foreground/55 md:inline">
                The agentic coding studio is in developer preview.
              </span>
              <a
                href="#product"
                className="group ml-auto inline-flex shrink-0 items-center gap-1.5 text-muted-foreground/70 transition-colors hover:text-foreground"
              >
                See announcement
                <ArrowRight
                  size={11}
                  strokeWidth={1.6}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        )}

        {/* Subtle blend hide background */}
        <div
          className={`absolute inset-0 -z-10 bg-gradient-to-b from-background to-transparent transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex h-14 items-center justify-between">
            {/* Brand */}
            <Link to="/" aria-label="ALEPH" className="nav-brand">
              <AlephWordmark size={19} />
            </Link>

            {/* Center nav */}
            <nav className="hidden items-center gap-1 md:flex">
              <div
                className="relative"
                onMouseEnter={() => setProductOpen(true)}
                onMouseLeave={() => setProductOpen(false)}
              >
                <button
                  type="button"
                  data-product-trigger
                  aria-haspopup="menu"
                  aria-expanded={productOpen}
                  onClick={() => setProductOpen((value) => !value)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] transition-colors ${
                    productOpen ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Product
                  <ChevronDown
                    size={11}
                    strokeWidth={1.8}
                    className={`transition-transform duration-200 ${
                      productOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {productOpen && (
                    <motion.div
                      id="aleph-product-menu"
                      role="menu"
                      aria-label="Product"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 2 }}
                      transition={{ duration: 0.14, ease: "easeOut" }}
                      className="absolute left-0 top-full w-64 pt-2"
                    >
                      <div className="rounded-xl border border-border bg-[#0a0a0e]/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                        {productMenu.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setProductOpen(false)}
                            className="block rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.05]"
                          >
                            <span className="block text-[13px] text-foreground/90">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-muted-foreground/60">
                              {item.desc}
                            </span>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navItems.map((item) => {
                const active =
                  item.href.startsWith("/") &&
                  !item.href.includes("#") &&
                  pathname.startsWith(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`rounded-md px-3 py-1.5 text-[13px] transition-colors duration-200 ${
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right */}
            <div className="flex items-center gap-2.5">
              {showThemeToggle && (
                <div className="hidden md:block">
                  <ThemeToggle />
                </div>
              )}
              <a
                href={dashboardUrl("/login")}
                className="hidden px-2 text-[13px] text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
              >
                Sign in
              </a>
              <Link to="/feedback">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="hidden items-center justify-center rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background transition-colors hover:bg-foreground/90 md:inline-flex"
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
                className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground md:hidden"
              >
                {open ? <X size={17} strokeWidth={1.3} /> : <Menu size={17} strokeWidth={1.3} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu — a viewport sheet outside the transformed header so it
          covers the real viewport, not the header box. */}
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
                <AlephWordmark size={19} />
              </Link>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid size-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-border-strong"
              >
                <X size={18} strokeWidth={1.4} />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pt-6"
              style={{ touchAction: "pan-y" }}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground/40">
                Product
              </p>
              <div className="mt-2 flex flex-col">
                {productMenu.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-border py-4 text-[1.6rem] font-medium leading-none tracking-[-0.04em] text-foreground transition-colors hover:text-muted-foreground sm:text-3xl"
                  >
                    <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                    <span className="ml-auto hidden font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted-foreground/35 sm:inline">
                      {item.desc}
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2">
                {[
                  { href: "/docs", label: "Docs" },
                  { href: "/changelog", label: "Changelog" },
                  { href: "/feedback", label: "Feedback" },
                  { href: "/download", label: "Download" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg border border-border px-3 py-2.5 text-[13px] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-3 pb-8 pt-10">
                <a
                  href={dashboardUrl("/login")}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background"
                >
                  Sign in to dashboard
                </a>
                <Link to="/feedback" onClick={() => setOpen(false)}>
                  <button
                    type="button"
                    className="flex min-h-[52px] w-full items-center justify-center rounded-full border border-border text-sm font-medium text-foreground"
                  >
                    Join the preview
                  </button>
                </Link>
                <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/50">
                  Aleph · Developer preview
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
