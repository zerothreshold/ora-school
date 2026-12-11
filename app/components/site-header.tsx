import { Link } from "@remix-run/react";
import { Phone } from "lucide-react";
import { site } from "~/data/site";
import type { Shell } from "~/lib/academy.server";
import { logoSource } from "~/lib/images";
import Logo, { OraMark } from "./logo";

const navLink =
  "inline-flex h-10 items-center rounded-full px-3.5 text-[15px] font-medium transition-colors hover:bg-bone";

// The school is the brand here. Its logo leads, and Offroad Academies, the
// company that runs it, sits underneath as a small endorsement.
export function Lockup({ shell, tone = "dark" }: { shell: Shell; tone?: "dark" | "light" }) {
  // Boxy logos get more height than wide ones, so both read at the same weight.
  const { width, height } = logoSource(shell.logo);
  const size =
    width / height < 2.2
      ? "h-11 max-w-[6.5rem] sm:h-12 sm:max-w-[7rem]"
      : "h-9 max-w-[8.5rem] sm:h-10 sm:max-w-[9.5rem]";
  return (
    <span className="inline-flex flex-col items-start gap-1.5">
      <Logo
        name={tone === "dark" ? shell.logo : shell.logoWhite}
        alt={shell.name}
        priority={tone === "dark"}
        className={`w-auto ${size}`}
      />
      <span
        className={`inline-flex items-center gap-1.5 text-[0.625rem] font-semibold uppercase leading-none tracking-[0.16em] ${
          tone === "dark" ? "text-gravel" : "text-dust"
        }`}
      >
        by
        <OraMark className="h-2.5 w-auto" />
        {site.name}
      </span>
    </span>
  );
}

export default function SiteHeader({ shell }: { shell?: Shell }) {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-white/95 backdrop-blur">
      <nav aria-label="Main" className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        {shell ? (
          <Link to="/" className="shrink-0 rounded-sm">
            <Lockup shell={shell} />
          </Link>
        ) : (
          <a href={site.origin} className="shrink-0">
            <Logo name="main-black" alt={site.name} className="h-5 w-auto" />
          </a>
        )}

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-0.5 md:flex">
            <li>
              <Link to="/#courses" className={navLink}>
                Courses
              </Link>
            </li>
            <li>
              <Link to="/#location" className={navLink}>
                Location
              </Link>
            </li>
            <li>
              <Link to="/policy#courses" className={navLink}>
                Refunds
              </Link>
            </li>
          </ul>
          <a
            href={`tel:${site.phone.tel}`}
            aria-label={`Call ${site.phone.display}`}
            className="btn btn-outline h-10 px-3 sm:px-4"
          >
            <Phone size={16} aria-hidden="true" />
            <span className="hidden lg:inline">{site.phone.display}</span>
          </a>
          <Link to="/#courses" className="btn btn-ink h-10 px-4 md:hidden">
            Courses
          </Link>
        </div>
      </nav>
    </header>
  );
}
