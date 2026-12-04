import { Link } from "@tanstack/react-router";
import { PixelWordmark } from "./PixelWordmark";

export function Footer() {
  return (
    <footer className="relative bg-background py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <PixelWordmark size={13} className="text-cobalt" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              studio
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <a href="/#product" className="transition-colors hover:text-foreground">
              Product
            </a>
            <a href="/#how-it-works" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <a href="/#vision" className="transition-colors hover:text-foreground">
              Vision
            </a>
            <Link to="/docs" className="transition-colors hover:text-foreground">
              Docs
            </Link>
            <Link to="/download" className="transition-colors hover:text-foreground">
              Download
            </Link>
            <Link to="/feedback" className="transition-colors hover:text-foreground">
              Feedback
            </Link>
          </div>

          <div className="text-[10px] font-mono tracking-widest text-muted-foreground/60 uppercase">
            AETHLON SYSTEM 02 © 2026
          </div>
        </div>
      </div>
    </footer>
  );
}
