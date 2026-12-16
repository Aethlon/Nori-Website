import { useEffect } from "react";
import { dashboardUrl } from "@/lib/dashboard";

/**
 * Static-safe redirect to the dashboard app. The inline script runs immediately
 * and preserves query params (e.g. ?next=/link?code=...), while the React
 * effect is a fallback. No anchor is rendered so prerender crawling does not
 * follow into the dashboard app's routes.
 */
export function DashboardRedirect({ path }: { path: string }) {
  const target = dashboardUrl(path);

  useEffect(() => {
    window.location.replace(`${target}${window.location.search}`);
  }, [target]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-sm text-muted-foreground">
      <p>
        Redirecting to the Aleph dashboard…{" "}
        <span className="font-mono text-foreground">{target}</span>
      </p>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(target)} + window.location.search);`,
        }}
      />
    </main>
  );
}
