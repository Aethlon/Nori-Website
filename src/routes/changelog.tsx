import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Download,
  ExternalLink,
  GitCommitHorizontal,
  Wrench,
} from "lucide-react";

export const Route = createFileRoute("/changelog")({
  component: ChangelogPage,
  head: () => ({
    meta: [
      { title: "Changelog — Aleph" },
      {
        name: "description",
        content:
          "Released Nori builds and the current Aleph development log. Development entries are not downloadable releases.",
      },
      { property: "og:title", content: "Changelog — Aleph" },
      {
        property: "og:description",
        content:
          "Released Nori builds and the current Aleph development log. Development entries are clearly marked and not downloadable releases.",
      },
    ],
  }),
});

type Kind = "released" | "development";

type Group = {
  title: string;
  items: { text: string; status?: string }[];
};

type Entry = {
  id: string;
  kind: Kind;
  date: string;
  dateISO: string;
  title: string;
  version?: string;
  summary: string;
  categories: string[];
  groups: Group[];
  assets?: { name: string; label: string; url: string; size: string }[];
  htmlUrl?: string;
};

const released: Entry[] = [
  {
    id: "nori-v1-0-1",
    kind: "released",
    date: "July 7, 2026",
    dateISO: "2026-07-07",
    title: "Nori terminal",
    version: "1.0.1",
    summary:
      "The first public Nori build: a studio-grade terminal in Rust + Tauri for Windows, macOS, and Linux.",
    categories: ["Nori", "Terminal", "Released"],
    htmlUrl: "https://github.com/Aethlon/Nori/releases/tag/v1.0.1",
    groups: [
      {
        title: "Initial public release",
        items: [
          { text: "Studio-grade terminal emulator built with Rust + Tauri" },
          { text: "Cross-platform support: Windows, macOS, and Linux" },
          { text: "Native performance with minimal memory footprint" },
          { text: "GPU-accelerated rendering for smooth scrolling" },
          { text: "Configurable themes and fonts" },
          { text: "Tabbed interface with split panes" },
          { text: "Integrated command palette" },
          { text: "Automatic updates built-in" },
        ],
      },
    ],
    assets: [
      {
        name: "nori_1.0.1_universal.dmg",
        label: "macOS DMG",
        url: "https://github.com/Aethlon/Nori/releases/download/v1.0.1/nori_1.0.1_universal.dmg",
        size: "40.3 MB",
      },
      {
        name: "nori_1.0.1_x64-setup.exe",
        label: "Windows EXE",
        url: "https://github.com/Aethlon/Nori/releases/download/v1.0.1/nori_1.0.1_x64-setup.exe",
        size: "15.8 MB",
      },
      {
        name: "nori_1.0.1_x64_en-US.msi",
        label: "Windows MSI",
        url: "https://github.com/Aethlon/Nori/releases/download/v1.0.1/nori_1.0.1_x64_en-US.msi",
        size: "18.0 MB",
      },
      {
        name: "nori_1.0.1_amd64.AppImage",
        label: "Linux AppImage",
        url: "https://github.com/Aethlon/Nori/releases/download/v1.0.1/nori_1.0.1_amd64.AppImage",
        size: "104.9 MB",
      },
      {
        name: "nori_1.0.1_amd64.deb",
        label: "Linux DEB",
        url: "https://github.com/Aethlon/Nori/releases/download/v1.0.1/nori_1.0.1_amd64.deb",
        size: "21.3 MB",
      },
    ],
  },
];

const development: Entry[] = [
  {
    id: "aleph-mit-2026-12-11",
    kind: "development",
    date: "December 11, 2026",
    dateISO: "2026-12-11",
    title: "Open source under MIT",
    summary:
      "ALEPH is open source under MIT. The source goes live soon; the repository is being restructured to welcome contributions. This is not a downloadable release.",
    categories: ["Open source", "MIT"],
    groups: [
      {
        title: "Open source",
        items: [
          {
            text: "ALEPH will be published under the MIT license.",
            status: "Going live soon",
          },
          {
            text: "The repository is being restructured to welcome contributions. Until it opens, there is nothing to clone and no date is promised.",
            status: "In restructuring",
          },
        ],
      },
    ],
  },
  {
    id: "aleph-2026-12-06",
    kind: "development",
    date: "December 6, 2026",
    dateISO: "2026-12-06",
    title: "Aleph ADE development round",
    summary:
      "The current development log for the Aleph agent window. This is not a downloadable release.",
    categories: ["ADE", "Providers", "Remote"],
    groups: [
      {
        title: "ADE",
        items: [
          {
            text: "Native Rust agent sessions with steer and queue.",
            status: "In development",
          },
          {
            text: "Worktree isolation and safe review in the agent window.",
            status: "In development",
          },
          {
            text: "Optional local Whisper dictation for prompts and notes.",
            status: "Optional",
          },
        ],
      },
      {
        title: "Providers and remote",
        items: [
          {
            text: "OpenCode / OpenCode Go, Command Code through its browser-assisted Provider API with plan credits, and compatible keys.",
            status: "Official APIs",
          },
          {
            text: "No external harness, ChatGPT OAuth, or cloud-agent promise.",
            status: "Not offered",
          },
          {
            text: "SSH saved hosts, transfers, and port forwarding; no full SSH-hosted agent workspace; new SFTP surface pending verification.",
            status: "Supported / pending",
          },
        ],
      },
    ],
  },
];

function StatusPill({ kind }: { kind: Kind }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] ${
        kind === "released"
          ? "border-cobalt/20 bg-cobalt/[0.055] text-cobalt"
          : "border-ink/12 bg-white/60 text-muted-foreground/70"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${kind === "released" ? "bg-cobalt" : "bg-ink/25"}`}
      />
      {kind === "released" ? "Released" : "In development"}
    </span>
  );
}

function EntryCard({ entry }: { entry: Entry }) {
  return (
    <article
      id={entry.id}
      className="scroll-mt-28 rounded-[28px] border border-ink/10 bg-white/60 p-5 sm:p-7"
    >
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill kind={entry.kind} />
            {entry.version ? (
              <span className="rounded-full border border-ink/10 bg-paper/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.08em] text-ink/65">
                v{entry.version}
              </span>
            ) : null}
          </div>
          <h2 className="mt-4 text-2xl font-medium tracking-[-0.035em] text-ink sm:text-3xl">
            {entry.title}
          </h2>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            {entry.summary}
          </p>
        </div>
        <time
          dateTime={entry.dateISO}
          className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/55"
        >
          <Clock3 size={12} strokeWidth={1.7} />
          {entry.date}
        </time>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {entry.categories.map((category) => (
          <span
            key={category}
            className="rounded-full border border-ink/10 bg-paper/60 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted-foreground/65"
          >
            {category}
          </span>
        ))}
      </div>

      <div className={`mt-6 grid gap-6 ${entry.groups.length > 1 ? "lg:grid-cols-2" : ""}`}>
        {entry.groups.map((group) => (
          <div key={group.title}>
            <h3 className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground/60">
              {group.title}
            </h3>
            <ul
              className={`mt-3 ${entry.groups.length === 1 ? "grid gap-x-8 sm:grid-cols-2" : ""}`}
            >
              {group.items.map((item) => (
                <li
                  key={item.text}
                  className="flex items-start gap-3 border-t border-ink/10 py-3 text-[13.5px] leading-relaxed text-ink/70"
                >
                  <span className="mt-1 grid size-4 shrink-0 place-items-center rounded-full border border-cobalt/20 bg-cobalt/[0.04] text-cobalt">
                    <Check size={9} strokeWidth={2.2} />
                  </span>
                  <span className="min-w-0">
                    {item.text}
                    {item.status ? (
                      <span className="ml-2 inline-flex translate-y-[-1px] rounded-full border border-ink/10 bg-paper/70 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted-foreground/60">
                        {item.status}
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {entry.assets ? (
        <div className="mt-6 border-t border-ink/10 pt-4">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/55">
              Release assets
            </p>
            {entry.htmlUrl ? (
              <a
                href={entry.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground/60 transition-colors hover:text-cobalt"
              >
                View on GitHub
                <ExternalLink size={11} strokeWidth={1.7} />
              </a>
            ) : null}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {entry.assets.map((asset) => (
              <a
                key={asset.name}
                href={asset.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-ink/10 bg-paper/55 px-3 py-2 text-[11px] text-ink/65 transition-colors hover:border-cobalt/25 hover:bg-white hover:text-cobalt"
              >
                <Download size={12} strokeWidth={1.8} />
                <span>{asset.label}</span>
                <span className="font-mono text-[9px] text-muted-foreground/45">{asset.size}</span>
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 flex items-start gap-2 rounded-xl border border-dashed border-ink/12 bg-paper/45 px-3 py-2.5 text-[11.5px] leading-relaxed text-muted-foreground/65">
          <Wrench size={13} className="mt-0.5 shrink-0 text-cobalt" strokeWidth={1.7} />
          Development entry. No downloadable Aleph build is attached to this log yet.
        </div>
      )}
    </article>
  );
}

function ChangelogPage() {
  return (
    <SiteLayout landingLight>
      <div className="relative z-10">
        <section className="relative pb-14 pt-36 sm:pb-16 sm:pt-44">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/65">
                <GitCommitHorizontal size={12} className="text-cobalt" strokeWidth={1.7} />
                Release notes + development log
              </div>
              <h1 className="mt-6 max-w-3xl text-balance text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl">
                Changelog
              </h1>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                Released Nori builds and the current Aleph development log. Development entries are
                clearly marked; they are not downloadable releases.
              </p>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <a
                href="#released"
                className="group rounded-2xl border border-ink/10 bg-white/55 p-4 transition-colors hover:border-cobalt/25 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cobalt">
                    Released
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-muted-foreground/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt"
                  />
                </div>
                <p className="mt-2 text-[14px] text-ink/75">Nori v1.0.1 · July 7, 2026</p>
                <p className="mt-1 text-[11.5px] text-muted-foreground/60">
                  Downloadable terminal build
                </p>
              </a>
              <a
                href="#development"
                className="group rounded-2xl border border-ink/10 bg-white/55 p-4 transition-colors hover:border-cobalt/25 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/65">
                    In development
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-muted-foreground/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt"
                  />
                </div>
                <p className="mt-2 text-[14px] text-ink/75">Aleph ADE · December 6, 2026</p>
                <p className="mt-1 text-[11.5px] text-muted-foreground/60">
                  Development notes, not a release
                </p>
              </a>
            </div>
          </div>
        </section>

        <section id="released" className="scroll-mt-28 border-t border-ink/10 py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cobalt">
                  Released builds
                </p>
                <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-ink sm:text-4xl">
                  Downloadable today
                </h2>
              </div>
              <p className="max-w-sm text-[12.5px] leading-relaxed text-muted-foreground/70">
                Only released Nori builds appear here. Aleph preview notes live in the development
                section.
              </p>
            </div>

            <div className="mt-8 grid gap-4">
              {released.map((entry) => (
                <EntryCard key={entry.id} entry={entry} />
              ))}
            </div>
          </div>
        </section>

        <section id="development" className="scroll-mt-28 border-t border-ink/10 py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/65">
                  Development log
                </p>
                <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-ink sm:text-4xl">
                  Being integrated
                </h2>
              </div>
              <p className="max-w-sm text-[12.5px] leading-relaxed text-muted-foreground/70">
                Current Aleph work, dated and marked. Nothing here is a downloadable release.
              </p>
            </div>

            <div className="mt-8 grid gap-4">
              {development.map((entry) => (
                <EntryCard key={entry.id} entry={entry} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-ink/10 py-10">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="max-w-xl font-mono text-[9.5px] leading-relaxed tracking-[0.04em] text-muted-foreground/55">
              Nori v1.0.1 is the released build in this log. Aleph development entries are notes on
              work in progress, not downloads.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/download"
                className="group inline-flex items-center gap-1.5 text-[12px] text-muted-foreground transition-colors hover:text-cobalt"
              >
                Download Nori
                <ArrowUpRight
                  size={12}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                to="/feedback"
                className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground transition-colors hover:text-cobalt"
              >
                Join the preview
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
