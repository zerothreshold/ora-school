import { redirect, type LoaderFunctionArgs, type MetaFunction } from "@remix-run/node";
import { getAcademy } from "~/lib/academy.server";

// Any path no other route claims. Clinics used to live at /1, /2 and so on;
// those links still circulate, so they move permanently to the clinic's new
// address. Everything else is a 404, drawn by the root error boundary.
export const loader = ({ params }: LoaderFunctionArgs) => {
  const path = params["*"]?.replace(/\/$/, "");
  const clinic = getAcademy().clinics.find((c) => c.legacyId === path);
  if (clinic) throw redirect(`/clinics/${clinic.slug}`, 301);
  throw new Response("Not found", { status: 404 });
};

export const meta: MetaFunction = () => [
  { title: "Page not found" },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return null;
}
