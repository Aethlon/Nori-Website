import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ThemeToggle } from "./ThemeToggle";
import { PixelWordmark } from "./PixelWordmark";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const navItems = [
  { href: "/#product", label: "Product" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#vision", label: "Vision" },
  { href: "/docs", label: "Docs" },
] as const;

export function Nav({ showThemeToggle = true }: { showThemeToggle?: boolean }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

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

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Subtle blend hide background */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 -z-10 bg-gradient-to-b from-background to-transparent ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-[64px]">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5">
            <PixelWordmark size={16} className="text-cobalt" />
          </Link>

          {/* Center nav */}
          <nav className="hidden md:flex items-center gap-2">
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
                      ? "text-foreground bg-muted"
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
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-ink/[0.05] hover:text-foreground md:hidden"
            >
              {open ? <X size={16} strokeWidth={1.2} /> : <Menu size={16} strokeWidth={1.2} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="mx-4 mt-2 rounded-2xl border border-border bg-background shadow-[0_24px_60px_-30px_rgba(11,11,12,0.35)] md:hidden"
          >
            <nav className="mx-auto max-w-[1600px] px-5 py-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const active =
                  item.href.startsWith("/") &&
                  !item.href.includes("#") &&
                  pathname.startsWith(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-normal transition-all ${
                      active ? "text-foreground bg-muted" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <Link to="/feedback" onClick={() => setOpen(false)} className="mt-2">
                <button className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-foreground py-2.5 text-sm font-normal text-background">
                  Join preview
                </button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
