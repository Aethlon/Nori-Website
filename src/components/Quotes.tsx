const quotes = [
  {
    label: "The bet",
    body: "We are not building a faster autocomplete. We are building the place where the work happens.",
  },
  {
    label: "The standard",
    body: "A change is finished when the diff is reviewed and the checks pass, not when the model stops typing.",
  },
];

/**
 * Two quiet quote cards, in the place Linear puts customer quotes. They are
 * product principles rather than testimonials, so no invented people.
 */
export function Quotes() {
  return (
    <section id="quotes" className="relative border-t border-border py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] gap-4 px-5 sm:px-8 lg:grid-cols-2">
        {quotes.map((quote, index) => (
          <figure
            key={quote.label}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white/[0.02] p-7 transition-colors hover:border-white/15 hover:bg-white/[0.03] sm:p-9"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-20 size-44 rounded-full bg-white/[0.03] blur-2xl transition-opacity group-hover:opacity-80"
            />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-muted-foreground/40">
                  {quote.label}
                </span>
                <span className="font-mono text-[9px] tracking-[0.14em] text-muted-foreground/25">
                  {String(index + 1).padStart(2, "0")} / 02
                </span>
              </div>
              <blockquote className="mt-6 text-pretty text-[20px] font-medium leading-[1.36] tracking-[-0.025em] text-foreground/85 sm:text-[23px]">
                “{quote.body}”
              </blockquote>
            </div>
            <figcaption className="relative mt-9 flex items-center justify-between border-t border-border pt-5">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/60">
                Aleph
              </span>
              <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground/35">
                Product thesis
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
