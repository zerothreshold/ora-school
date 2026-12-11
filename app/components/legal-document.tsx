import { Link } from "@remix-run/react";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "~/data/site";

export type LegalSection = {
  id: string;
  title: string;
  /** Set only when the document numbers its sections, so readers can cite them. */
  number?: number;
  content: ReactNode;
};

type Props = {
  path: string;
  title: string;
  lede: string;
  /** Shown above the text, for example "Last updated 4 May 2024". */
  meta?: string;
  sections: LegalSection[];
};

const linkClass = "transition-colors hover:text-ink";

function Contents({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="space-y-1 text-sm">
      {sections.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`} className={`${linkClass} flex gap-3 py-1 text-gravel`}>
            {section.number !== undefined && (
              <span className="w-5 shrink-0 tabular-nums text-dust">{section.number}</span>
            )}
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

// Layout for the privacy policy, terms and shipping pages: a plain document
// heading, then a contents list beside the text on wide screens and folded
// above it on phones. Each page
// passes its sections once and the contents list and headings both read them.
export default function LegalDocument({ path, title, lede, meta, sections }: Props) {
  const otherPages = site.legal.filter((page) => page.href !== path);

  return (
    <>
      <header className="wrap pb-10 pt-10 sm:pt-14 lg:pb-14">
        <h1 className="display-1 text-balance text-[clamp(2.5rem,6vw,4.5rem)]">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-gravel">{lede}</p>
      </header>

      <div className="wrap pb-20 lg:pb-28">
        <div className="border-t border-ink/10 pt-8 lg:grid lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16 lg:pt-12">
          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:self-start lg:overflow-y-auto">
            {meta && <p className="eyebrow">{meta}</p>}

            <details className="mt-5 rounded-xl bg-bone px-4 py-3 lg:hidden">
              <summary className="cursor-pointer list-none text-sm font-semibold">
                Contents
                <span className="text-gravel"> ({sections.length} sections)</span>
              </summary>
              <div className="mt-3 border-t border-ink/10 pt-3">
                <Contents sections={sections} />
              </div>
            </details>

            <nav aria-label="Contents" className="mt-6 hidden lg:block">
              <p className="eyebrow mb-3">Contents</p>
              <Contents sections={sections} />
            </nav>
          </aside>

          <div className="mt-10 lg:mt-0">
            <div className="max-w-2xl divide-y divide-ink/10">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-24 py-8 first:pt-0 last:pb-0 lg:py-10"
                >
                  {section.number !== undefined && (
                    <p className="eyebrow">Section {section.number}</p>
                  )}
                  <h2 id={`${section.id}-heading`} className="display-3 mt-2 text-balance">
                    {section.title}
                  </h2>
                  <div className="legal-prose mt-5">{section.content}</div>
                </section>
              ))}
            </div>

            <aside className="mt-14 max-w-2xl rounded-2xl bg-bone p-6 sm:p-8">
              <p className="display-3">Questions about this page?</p>
              <p className="mt-3 text-gravel">
                Email{" "}
                <a href={`mailto:${site.email}`} className="link text-ink">
                  {site.email}
                </a>{" "}
                and we will reply.
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/10 pt-5 text-sm font-semibold">
                {otherPages.map((page) => (
                  <li key={page.href}>
                    <Link to={page.href} className={`${linkClass} inline-flex items-center gap-1.5`}>
                      {page.name}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
