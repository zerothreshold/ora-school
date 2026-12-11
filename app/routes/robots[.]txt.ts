import type { LoaderFunctionArgs } from "@remix-run/node";
import { getAcademy, getOrigin } from "~/lib/academy.server";

export const loader = ({ request }: LoaderFunctionArgs) => {
  const academy = getAcademy();
  const origin = getOrigin(academy, request);
  // An academy that is not live yet stays out of search results.
  const rules = academy.active ? "Allow: /" : "Disallow: /";

  return new Response(`User-agent: *\n${rules}\n\nSitemap: ${origin}/sitemap.xml\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
