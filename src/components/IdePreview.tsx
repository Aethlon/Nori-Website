import {
  AlertCircle,
  Check,
  ChevronDown,
  FileCode2,
  GitBranch,
  Search,
  Terminal as TerminalIcon,
} from "lucide-react";

const files = [
  { name: "src", kind: "folder", depth: 0 },
  { name: "webhooks", kind: "folder", depth: 1 },
  { name: "sender.ts", kind: "file", depth: 2, active: true },
  { name: "retry.ts", kind: "file", depth: 2 },
  { name: "tests", kind: "folder", depth: 1 },
  { name: "sender.spec.ts", kind: "file", depth: 2 },
  { name: "package.json", kind: "file", depth: 0 },
];

const code = [
  { n: 1, text: "import { withRetry } from './retry';", tone: "muted" },
  { n: 2, text: "", tone: "muted" },
  { n: 3, text: "export async function send(event: Event) {", tone: "plain" },
  { n: 4, text: "  const payload = await sign(event);", tone: "plain" },
  { n: 5, text: "", tone: "muted" },
  { n: 6, text: "  return withRetry(", tone: "accent" },
  { n: 7, text: "    () => deliver(payload),", tone: "accent" },
  { n: 8, text: "    { attempts: 3, backoff: 'exp' },", tone: "accent" },
  { n: 9, text: "  );", tone: "accent" },
  { n: 10, text: "}", tone: "plain" },
  { n: 11, text: "", tone: "muted" },
  { n: 12, text: "// signature stays untouched", tone: "comment" },
];

export function IdePreview() {
  return (
    <div className="relative min-w-0">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(circle_at_30%_20%,rgba(36,71,255,0.13),transparent_58%)] blur-2xl"
      />

      <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/12 bg-[#0B0B0E] shadow-[0_36px_90px_-40px_rgba(11,11,12,0.65)]">
        {/* title bar */}
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
          </div>
          <span className="ml-1 grid size-5 place-items-center bg-cobalt font-mono text-[10px] font-bold text-white">
            H
          </span>
          <span className="text-[11.5px] font-medium text-white/80">haru</span>
          <span className="text-white/20">/</span>
          <span className="truncate text-[11.5px] text-white/40">ide</span>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 px-2.5 py-1 text-[9px] font-medium text-white/45 sm:flex">
              Monaco
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-cobalt/15 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-cobalt-bright">
              <span className="size-1.5 rounded-full bg-cobalt-bright" />
              LSP ready
            </span>
          </div>
        </div>

        <div className="grid min-h-[380px] grid-cols-1 sm:grid-cols-[118px_1fr] xl:grid-cols-[118px_1fr_156px]">
          {/* file rail */}
          <aside className="hidden border-r border-white/[0.07] p-2.5 sm:block">
            <div className="flex items-center justify-between px-1">
              <span className="text-[8.5px] font-medium uppercase tracking-[0.14em] text-white/30">
                Explorer
              </span>
              <Search className="size-3 text-white/25" strokeWidth={1.6} />
            </div>
            <div className="mt-2.5 space-y-0.5">
              {files.map((file) => (
                <div
                  key={file.name}
                  className={`flex items-center gap-1.5 rounded-sm px-1.5 py-1 font-mono text-[9.5px] ${
                    file.active ? "bg-white/[0.07] text-white/85" : "text-white/40"
                  }`}
                  style={{ paddingLeft: 6 + file.depth * 8 }}
                >
                  {file.kind === "folder" ? (
                    <ChevronDown className="size-2.5 shrink-0 text-white/25" strokeWidth={1.6} />
                  ) : (
                    <FileCode2 className="size-2.5 shrink-0 text-white/25" strokeWidth={1.6} />
                  )}
                  <span className="truncate">{file.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-md border border-white/[0.07] p-2">
              <div className="flex items-center justify-between text-[8.5px] text-white/30">
                <span>Git</span>
                <span className="text-cobalt-bright/80">2 files</span>
              </div>
              <div className="mt-2 flex items-center gap-1.5 font-mono text-[8.5px] text-white/40">
                <GitBranch className="size-2.5" strokeWidth={1.6} />
                feat/webhook-retry
              </div>
            </div>
          </aside>

          {/* editor */}
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center border-b border-white/[0.06]">
              <div className="flex min-w-0 items-center gap-2 border-r border-white/[0.08] bg-white/[0.04] px-3 py-2 text-[10px] text-white/70">
                <FileCode2 className="size-3 text-cobalt-bright/80" strokeWidth={1.6} />
                <span className="truncate font-mono">sender.ts</span>
                <span className="size-1 rounded-full bg-cobalt-bright/80" />
              </div>
              <div className="hidden items-center gap-2 px-3 py-2 font-mono text-[10px] text-white/30 sm:flex">
                retry.ts
              </div>
              <div className="hidden items-center gap-2 px-3 py-2 font-mono text-[10px] text-white/30 md:flex">
                sender.spec.ts
              </div>
              <span className="ml-auto hidden px-3 font-mono text-[9px] text-white/20 sm:block">
                TypeScript
              </span>
            </div>

            <div className="flex-1 bg-[#08080B] px-2 py-3 font-mono text-[10.5px] leading-[1.85] sm:text-[11px]">
              {code.map((line) => (
                <div key={line.n} className="flex gap-3">
                  <span className="w-5 shrink-0 select-none text-right text-white/15">
                    {line.n}
                  </span>
                  <span
                    className={
                      line.tone === "accent"
                        ? "text-cobalt-bright/90"
                        : line.tone === "comment"
                          ? "text-white/25 italic"
                          : line.tone === "muted"
                            ? "text-white/25"
                            : "text-white/65"
                    }
                  >
                    {line.text || "\u00a0"}
                  </span>
                </div>
              ))}
              <div className="mt-2 flex items-start gap-3">
                <span className="w-5 shrink-0 select-none text-right text-white/15">8</span>
                <span className="flex items-center gap-1.5 text-[9.5px] text-amber-300/70">
                  <AlertCircle className="size-3" strokeWidth={1.8} />
                  backoff is capped at three attempts
                </span>
              </div>
            </div>

            <div className="border-t border-white/[0.07] px-3 py-2">
              <div className="flex items-center gap-2 font-mono text-[9px] text-white/35">
                <TerminalIcon className="size-3" strokeWidth={1.6} />
                <span className="text-white/55">pnpm test webhooks</span>
                <span className="ml-auto flex items-center gap-1.5 text-cobalt-bright/80">
                  <Check className="size-2.5" strokeWidth={2.2} />
                  18 passed
                </span>
              </div>
            </div>
          </div>

          {/* problems + git */}
          <aside className="hidden border-l border-white/[0.07] p-3 xl:block">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-white/30">
                Problems
              </span>
              <span className="rounded-sm bg-amber-300/10 px-1.5 py-0.5 font-mono text-[9px] text-amber-200/70">
                1
              </span>
            </div>
            <div className="mt-3 rounded-md border border-amber-300/10 bg-amber-300/[0.03] p-2 text-[9.5px] leading-relaxed text-amber-100/60">
              Retry backoff is capped at three attempts. Confirm the fallback path.
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-white/30">
                Git
              </span>
              <span className="font-mono text-[9px] text-white/30">2 changed</span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-white/45">
                <span className="truncate">sender.ts</span>
                <span className="text-cobalt-bright/80">+42</span>
              </div>
              <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-white/45">
                <span className="truncate">sender.spec.ts</span>
                <span className="text-cobalt-bright/80">+18</span>
              </div>
            </div>

            <div className="mt-4 rounded-md border border-white/[0.07] px-2 py-1.5 text-[9px] text-white/30">
              <span className="flex items-center gap-1.5">
                <Check className="size-3 text-cobalt-bright/80" strokeWidth={2} />
                worktree isolated
              </span>
            </div>
          </aside>
        </div>

        <div className="flex items-center gap-3 border-t border-white/[0.07] px-4 py-2 text-[8.5px] uppercase tracking-[0.1em] text-white/25">
          <span className="flex items-center gap-1.5">
            <GitBranch className="size-2.5" strokeWidth={1.6} />
            feat/webhook-retry
          </span>
          <span className="text-white/10">·</span>
          <span>Monaco 0.52</span>
          <span className="ml-auto flex items-center gap-1.5">
            local workspace
            <Check className="size-2.5 text-cobalt-bright/70" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </div>
  );
}
