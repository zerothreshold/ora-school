import type { LinksFunction, LoaderFunctionArgs } from "@remix-run/node";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
  useRouteLoaderData,
} from "@remix-run/react";
import type { CSSProperties, ReactNode } from "react";
import SiteFooter from "~/components/site-footer";
import SiteHeader from "~/components/site-header";
import { getShell } from "~/lib/academy.server";
import { pageHeaders } from "~/lib/http";
import stylesheet from "~/tailwind.css?url";

export const links: LinksFunction = () => [
  // The display face for headings and price plates. It is the one font that
  // has to be ready on first paint; the body faces load with the stylesheet.
  {
    rel: "preload",
    href: "/fonts/barlow-condensed-800-italic.woff2",
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  { rel: "stylesheet", href: stylesheet },
];

// Error pages are drawn by the boundary here, so their headers come from here.
export const headers = pageHeaders;

export const loader = ({ request }: LoaderFunctionArgs) => getShell(request);

/** "#FF3131" -> "255 49 49", the form Tailwind's colour variables take. */
const channels = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

export function Layout({ children }: { children: ReactNode }) {
  // The school's colours and icons. Read here rather than in `links` so the
  // error page, which has no route data of its own, still gets them.
  const shell = useRouteLoaderData<typeof loader>("root");
  const brand = shell?.brand;
  return (
    <html
      lang="en-IN"
      style={
        brand
          ? ({
              "--accent": channels(brand.accent),
              "--on-accent": channels(brand.onAccent),
            } as CSSProperties)
          : undefined
      }
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        {shell && (
          <>
            <link rel="icon" href={`/favicons/${shell.id}-32.png`} sizes="32x32" type="image/png" />
            <link rel="apple-touch-icon" href={`/favicons/${shell.id}-180.png`} />
          </>
        )}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const shell = useRouteLoaderData<typeof loader>("root");
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <SiteHeader shell={shell} />
      <main id="main" className="min-h-[60svh]">
        {children}
      </main>
      <SiteFooter shell={shell} />
    </>
  );
}

export default function App() {
  return (
    <Frame>
      <Outlet />
    </Frame>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <Frame>
      <section className="wrap py-20 lg:py-32">
        <p className="eyebrow">{notFound ? "404" : "Error"}</p>
        <h1 className="display-1 mt-4 text-[clamp(3.5rem,10vw,8rem)]">
          {notFound ? "Off the map." : "Something broke."}
        </h1>
        <p className="lede mt-6 max-w-xl sm:text-xl">
          {notFound
            ? "There is no page at this address. The course may have moved, or the link has a typo."
            : "The page didn't load. Try again in a moment, or call us if it keeps happening."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/#courses" className="btn btn-accent">
            See the courses
          </Link>
          <Link to="/" className="btn btn-outline">
            Home
          </Link>
        </div>
      </section>
    </Frame>
  );
}
