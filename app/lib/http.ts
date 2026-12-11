import type { HeadersFunction } from "@remix-run/node";

// Pages only change when the site is redeployed, and every Netlify deploy
// clears the CDN. So browsers revalidate each time, while the CDN keeps a
// copy for a day and serves it stale for a week while it refreshes. Most
// visits never wake the server function.
const cached = {
  "Cache-Control": "public, max-age=0, must-revalidate",
  "Netlify-CDN-Cache-Control":
    "public, durable, s-maxage=86400, stale-while-revalidate=604800",
};

/** Export as `headers` from a page route. Errors and 404s are never cached. */
export const pageHeaders: HeadersFunction = ({ errorHeaders }) =>
  errorHeaders ? { "Cache-Control": "no-store" } : cached;
