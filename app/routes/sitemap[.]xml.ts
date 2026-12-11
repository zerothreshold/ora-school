import type { LoaderFunctionArgs } from "@remix-run/node";
import { site } from "~/data/site";
import { getAcademy, getOrigin } from "~/lib/academy.server";

export const loader = ({ request }: LoaderFunctionArgs) => {
  const academy = getAcademy();
  const origin = getOrigin(academy, request);
  const paths = [
    "/",
    ...academy.clinics.map((clinic) => `/clinics/${clinic.slug}`),
    ...site.legal.map((page) => page.href),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${new URL(path, origin)}</loc></url>`).join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
