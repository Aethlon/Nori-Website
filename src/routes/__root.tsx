import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import { ThemeProvider } from "@/hooks/use-theme";
import appCss from "../styles.css?url";

const SITE_URL = "https://nori-terminal.pages.dev";

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Aleph",
  operatingSystem: "Windows, macOS, Linux",
  applicationCategory: "DeveloperApplication",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "Aleph is a local-first agentic coding studio built in Rust: a native agent window with isolated worktrees, checkpoints, review, and a terminal-grade workspace.",
  url: SITE_URL,
  applicationSubCategory: "Developer Tools",
  downloadUrl: `${SITE_URL}/download`,
  featureList:
    "Agent window, isolated worktrees, checkpoints, code review, language intelligence, terminal and Git",
  screenshot: `${SITE_URL}/preview.png`,
});

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Aleph — The Agentic Coding Studio" },
      {
        name: "description",
        content:
          "Aleph is a local-first agentic coding studio built in Rust. The agent runs the session in its own window, edits in an isolated worktree, and proves the change with checks. Developer preview for Windows, macOS, and Linux.",
      },
      {
        name: "keywords",
        content:
          "aleph, agentic coding, ai coding agent, agent window, rust, developer tools, worktree, code review, terminal, developer preview",
      },
      { name: "author", content: "Aleph" },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#0A0A0A" },
      // Open Graph
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "Aleph" },
      { property: "og:title", content: "Aleph — The Agentic Coding Studio" },
      {
        property: "og:description",
        content:
          "A local-first agent window: a native Rust agent runs the session, edits in an isolated worktree, and proves the change before it merges.",
      },
      { property: "og:image", content: `${SITE_URL}/preview.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Aleph agentic coding studio — the agent window",
      },
      { property: "og:locale", content: "en_US" },
      // Twitter / X
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aleph — The Agentic Coding Studio" },
      {
        name: "twitter:description",
        content:
          "A local-first agent window: a native Rust agent runs the session, edits in an isolated worktree, and proves the change before it merges.",
      },
      { name: "twitter:image", content: `${SITE_URL}/preview.png` },
      { name: "twitter:image:alt", content: "Aleph agent window" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/aleph-icon.svg" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/aleph-icon-192.png" },
      { rel: "apple-touch-icon", href: "/aleph-icon-192.png" },
      { rel: "canonical", href: SITE_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON_LD,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const THEME_INIT_SCRIPT = `
  (function() {
    try {
      var stored = localStorage.getItem('nori-theme');
      var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
      document.documentElement.classList.add(theme);
    } catch (e) {}
  })();
`;

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Outlet />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
