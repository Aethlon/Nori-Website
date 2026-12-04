import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PixelWordmark } from "./PixelWordmark";

const status = [
  { label: "Haru preview", value: "In development" },
  { label: "Nori terminal", value: "Available now" },
  { label: "Platforms", value: "Windows · macOS · Linux" },
];

export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden py-32 sm:py-48">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[80%]"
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
              Haru is in active development. Join the preview and we will tell you when the next
              surface is ready.
            </p>
          </div>

          <div className="lg:pb-2">
            <dl className="border-t border-ink/15">
              {status.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/10 py-4"
                >
                  <dt className="text-[13px] text-muted-foreground">{row.label}</dt>
                  <dd className="text-right font-mono text-[10px] uppercase tracking-[0.14em] text-ink/70">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/feedback" className="sm:flex-1">
                <button className="group flex w-full items-center justify-center gap-2 rounded-full bg-cobalt px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1738e8]">
                  Join the preview
                  <ArrowRight
                    size={15}
                    strokeWidth={1.6}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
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

        <div className="mt-24 flex flex-col gap-8 border-t border-ink/10 pt-10 sm:mt-32 sm:flex-row sm:items-end sm:justify-between">
          <PixelWordmark size={104} className="text-cobalt" />
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70 sm:text-right">
            Aethlon · built on Nori
          </p>
        </div>
      </div>
    </section>
  );
}
