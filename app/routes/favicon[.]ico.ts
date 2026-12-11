import { redirect } from "@remix-run/node";
import { getAcademy } from "~/lib/academy.server";

// Browsers ask for /favicon.ico on their own. Every school shares one build,
// so a single static file can't serve them all; send each to its own icon.
export const loader = () =>
  redirect(`/favicons/${getAcademy().id}.ico`, {
    status: 302,
    headers: { "Cache-Control": "public, max-age=86400" },
  });
