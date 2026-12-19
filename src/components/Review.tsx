import { ArrowRight, Check } from "lucide-react";

const links = [
  {
    label: "Diff with context",
    body: "The change, the files it touched, and the thread behind it stay together.",
  },
  {
    label: "Checks in the worktree",
    body: "Repo checks run where the change was made, and the result ships with the answer.",
  },
];

export function Review() {
  return (
    <section id="review" className="relative border-t border-border py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground">
            Review more than just the diff.
          </h2>
          <p className="mt-4 text-justify text-[15.5px] leading-relaxed text-muted-foreground">
            Understand what changed and why. The evidence stays attached to the answer instead of
            being reassembled by hand.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
          {links.map((link) => (
            <div key={link.label} className="rounded-xl border border-border bg-white/[0.02] p-5">
              <h3 className="text-[15px] font-medium tracking-[-0.015em] text-foreground">
                {link.label}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                {link.body}
              </p>
            </div>
          ))}
        </div>

        <div className="product-frame mx-auto mt-10 max-w-4xl rounded-2xl p-2 sm:p-3">
          <div className="overflow-hidden rounded-xl border border-border bg-[#08080c]">
            <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/45">
                Review
              </span>
              <span className="rounded-sm bg-white/[0.05] px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground/60">
                2 files
              </span>
              <span className="ml-auto font-mono text-[9px] text-foreground/60/80">
                feat/webhook-retry
              </span>
            </div>

            <div className="grid gap-0 md:grid-cols-[1.25fr_0.75fr]">
              <div className="border-b border-border p-4 md:border-b-0 md:border-r">
                <div className="flex items-center gap-2 border-b border-border pb-2 font-mono text-[10px] text-muted-foreground/60">
                  sender.ts
                  <span className="ml-auto text-foreground/60/80">+42</span>
                </div>
                <div className="mt-2 space-y-0.5 font-mono text-[10px] leading-[1.9]">
                  <p className="text-muted-foreground/45"> await sendOnce(event)</p>
                  <p className="bg-rose-400/[0.07] text-rose-300/70">- await sendOnce(event)</p>
                  <p className="bg-emerald-400/[0.10] text-emerald-300/85">
                    {"+ await withRetry(sendOnce, {"}
                  </p>
                  <p className="bg-emerald-400/[0.10] text-emerald-300/85">
                    {"+   attempts: 3, backoff: 'exp'"}
                  </p>
                  <p className="bg-emerald-400/[0.10] text-emerald-300/85">{"+ })"}</p>
                  <p className="text-muted-foreground/45"> )</p>
                </div>
              </div>

              <div className="p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/45">
                  Checks
                </p>
                <div className="mt-3 space-y-2">
                  {["typecheck", "unit tests", "eslint"].map((check) => (
                    <div
                      key={check}
                      className="flex items-center gap-2 text-[11px] text-muted-foreground/75"
                    >
                      <Check size={12} strokeWidth={2.4} className="text-foreground/60" />
                      {check}
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-t border-border pt-3 text-[11px] leading-relaxed text-muted-foreground/55">
                  Reviewed in the worktree before merge. Nothing merges unseen.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-border px-4 py-2.5 text-[10px] text-muted-foreground/50">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              All checks passed
              <span className="ml-auto inline-flex items-center gap-1 text-foreground/60/80">
                Open review <ArrowRight size={11} strokeWidth={1.8} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
