import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Code2 } from "lucide-react";
import { AgentRunPreview } from "./AgentRunPreview";
import { IdePreview } from "./IdePreview";

type View = "ade" | "ide";

const views: { id: View; label: string; icon: typeof Bot }[] = [
  { id: "ade", label: "ADE", icon: Bot },
  { id: "ide", label: "IDE", icon: Code2 },
];

export function TwoViewPreview({ initialView = "ade" }: { initialView?: View }) {
  const [view, setView] = useState<View>(initialView);

  return (
    <div className="relative min-w-0">
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/60">
          One product · two views
        </span>
        <div
          role="tablist"
          aria-label="Product view"
          className="inline-flex rounded-full border border-ink/12 bg-white/70 p-1"
        >
          {views.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`view-${item.id}`}
                onClick={() => setView(item.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-medium transition-colors ${
                  active
                    ? "bg-ink text-paper shadow-[0_8px_20px_-14px_rgba(11,11,12,0.8)]"
                    : "text-muted-foreground hover:text-ink"
                }`}
              >
                <Icon size={11} strokeWidth={1.8} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative">
        <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 bg-cobalt" />
        <div className="relative min-h-[460px] rounded-2xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              id={`view-${view}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {view === "ade" ? <AgentRunPreview /> : <IdePreview />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative mt-5 flex flex-col gap-2 border-t border-ink/12 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/70">
          <span className="size-1.5 bg-cobalt" aria-hidden />
          {view === "ade" ? "ADE · native Rust agent" : "IDE · Monaco + LSP"}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/50">
          {view === "ade" ? "Sessions · steer · queue" : "Files · diffs · terminal · Git"}
        </span>
      </div>
    </div>
  );
}
