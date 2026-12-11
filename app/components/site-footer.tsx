import { Link } from "@remix-run/react";
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { mapsHref, site } from "~/data/site";
import type { Shell } from "~/lib/academy.server";
import { OraMark } from "./logo";
import { Lockup } from "./site-header";

const linkClass = "transition-colors hover:text-white";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-dust">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

// The only dark block on the page. Everything in it belongs to the school;
// the company that runs it closes the page in one line.
export default function SiteFooter({ shell }: { shell?: Shell }) {
  return (
    <footer className="bg-ink text-bone/80">
      <div className="wrap py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr] lg:gap-10">
          <div className="max-w-sm">
            {shell && <Lockup shell={shell} tone="light" />}
            {shell?.about && <p className="mt-6 text-sm leading-relaxed text-dust">{shell.about}</p>}
          </div>

          {shell && shell.clinics.length > 0 && (
            <Column title="Courses">
              {shell.clinics.map((clinic) => (
                <li key={clinic.slug}>
                  <Link to={`/clinics/${clinic.slug}`} prefetch="intent" className={linkClass}>
                    {clinic.title}
                  </Link>
                </li>
              ))}
            </Column>
          )}

          <Column title="Help">
            <li>
              <Link to="/policy#courses" className={linkClass}>
                Cancellations and refunds
              </Link>
            </li>
            {site.legal.map((page) => (
              <li key={page.href}>
                <Link to={page.href} className={linkClass}>
                  {page.name}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Contact">
            <li>
              <a href={`tel:${site.phone.tel}`} className={`${linkClass} inline-flex items-center gap-2 font-semibold text-white`}>
                <Phone size={15} aria-hidden="true" />
                {site.phone.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${linkClass} inline-flex items-center gap-2`}>
                <Mail size={15} aria-hidden="true" />
                {site.email}
              </a>
            </li>
            {shell?.instagram && (
              <li>
                <a href={shell.instagram.href} className={`${linkClass} inline-flex items-center gap-2`}>
                  <Instagram size={15} aria-hidden="true" />
                  {shell.instagram.handle}
                </a>
              </li>
            )}
            {shell && (
              <li>
                <a href={mapsHref(shell.address.line)} className={`${linkClass} flex gap-2 leading-relaxed`}>
                  <MapPin size={15} aria-hidden="true" className="mt-1 shrink-0" />
                  {shell.address.line}
                </a>
              </li>
            )}
          </Column>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-xs text-dust sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <OraMark className="h-3 w-auto text-bone" />
            <span>
              {shell ? `${shell.name} is run by ` : ""}
              <a href={site.origin} className={`${linkClass} font-semibold text-bone`}>
                {site.name}
              </a>
              .
            </span>
            {shell?.siblings.map((academy) => (
              <a key={academy.href} href={academy.href} className={`${linkClass} inline-flex items-center gap-1`}>
                Also from us: {academy.name}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </p>
          <p>&copy; {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
