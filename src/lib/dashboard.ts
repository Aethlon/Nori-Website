const DEFAULT_DASHBOARD_URL = "http://localhost:3000";

/**
 * Base URL of the Aleph dashboard app.
 * Configure VITE_DASHBOARD_URL in production (e.g. https://app.aleph.aethlon.xyz).
 */
export function dashboardUrl(path = ""): string {
  const configured = import.meta.env.VITE_DASHBOARD_URL?.trim();
  const base = (configured || DEFAULT_DASHBOARD_URL).replace(/\/+$/, "");
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function dashboardLoginUrl(next?: string): string {
  const url = new URL("/login", `${dashboardUrl()}/`);
  if (next) url.searchParams.set("next", next);
  return url.toString();
}
