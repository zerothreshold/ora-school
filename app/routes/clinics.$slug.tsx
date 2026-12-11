import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { ArrowUpRight, ChevronRight, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import BuyBox, { BookButton } from "~/components/buy-box";
import DayChart from "~/components/day-chart";
import Emphasis from "~/components/emphasis";
import JsonLd from "~/components/json-ld";
import Photo from "~/components/photo";
import ProductCard, { PricePlate, priceSuffix } from "~/components/product-card";
import { mapsHref } from "~/data/site";
import type { ClinicSection, Photo as PhotoData } from "~/data/types";
import { getAcademy, getOrigin } from "~/lib/academy.server";
import { buyOptions, clinicCard, keyFacts, slots, startingPrice } from "~/lib/clinic";
import { pageHeaders } from "~/lib/http";
import { shareImage } from "~/lib/images";
import { seo, shellFrom } from "~/lib/seo";
import { clinicGraph } from "~/lib/structured-data";

export const headers = pageHeaders;

export const loader = ({ params, request }: LoaderFunctionArgs) => {
  const academy = getAcademy();
  const clinic = academy.clinics.find((c) => c.slug === params.slug);
  if (!clinic) throw new Response("Clinic not found", { status: 404 });

  return {
    address: academy.address,
    clinic,
    photos: [clinic.photo, clinic.cover].filter((p): p is PhotoData => Boolean(p)),
    price: startingPrice(clinic),
    facts: keyFacts(clinic),
    ...buyOptions(clinic),
    slots: slots(clinic),
    others: academy.clinics.filter((c) => c !== clinic).map(clinicCard),
    jsonLd: clinicGraph(academy, clinic, getOrigin(academy, request)),
  };
};

export const meta: MetaFunction<typeof loader> = ({ data, matches }) => {
  const shell = shellFrom(matches);
  if (!data || !shell) return [{ title: "Course not found" }, { name: "robots", content: "noindex" }];
  const { clinic } = data;
  return seo(shell, {
    title: clinic.title,
    description: clinic.summary,
    path: `/clinics/${clinic.slug}`,
    image: { ...shareImage(clinic.photo.name, shell.origin), alt: clinic.photo.alt },
  });
};

// True while the element is on screen. Starts true, so before the script runs
// the page shows only what the server rendered.
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, onScreen] as const;
}

function Gallery({ photos }: { photos: PhotoData[] }) {
  const [current, setCurrent] = useState(0);
  const photo = photos[current] ?? photos[0];
  return (
    <div>
      {/* Each photo at its own shape, so artwork with text is never cropped. */}
      <Photo
        key={photo.name}
        photo={photo}
        sizes="(min-width: 1024px) 55vw, 100vw"
        priority
        className="h-auto w-full rounded-2xl bg-bone"
      />
      {photos.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="Photos">
          {photos.map((thumb, index) => (
            <li key={thumb.name}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Show photo ${index + 1}: ${thumb.alt}`}
                aria-pressed={index === current}
                className="relative block h-16 w-24 overflow-hidden rounded-lg bg-bone ring-ink transition aria-pressed:ring-2 aria-pressed:ring-offset-2"
              >
                <Photo photo={{ ...thumb, alt: "" }} sizes="96px" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Section({ section }: { section: ClinicSection }) {
  return (
    <section className="border-t border-ink/10 py-8">
      <h2 className="display-3">{section.title}</h2>
      {section.text && <p className="mt-4 max-w-2xl leading-relaxed text-gravel">{section.text}</p>}
      {section.items && section.style === "tags" && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {section.items.map((item) => (
            <li key={item} className="rounded-full bg-bone px-3.5 py-1.5 text-sm font-medium">
              {item}
            </li>
          ))}
        </ul>
      )}
      {section.items && section.style !== "tags" && (
        <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
          {section.items.map((item) => (
            <li key={item} className="flex items-start gap-3 leading-snug">
              <span aria-hidden="true" className="dot mt-[0.45em]" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function CoursePage() {
  const { address, clinic, photos, price, facts, options, extras, slots, others, jsonLd } =
    useLoaderData<typeof loader>();
  const [lead, ...rest] = clinic.sections;
  const [buyRef, buyOnScreen] = useOnScreen<HTMLDivElement>();

  return (
    <article>
      <JsonLd data={jsonLd} />

      <div className="wrap pt-5 sm:pt-6">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap items-center gap-1 text-gravel">
            <li>
              <Link to="/" className="hover:text-ink">
                Courses
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="font-medium text-ink">
              {clinic.title}
            </li>
          </ol>
        </nav>

        <div className="mt-5 grid gap-10 pb-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-x-14 lg:gap-y-0 lg:pb-24">
          <div className="lg:col-start-1 lg:row-start-1">
            <Gallery photos={photos} />
          </div>

          {/* Only what it takes to buy, so the whole panel fits on screen and
              the button never scrolls out of reach while it is pinned. */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-24">
              <p className="eyebrow">{clinic.level}</p>
              <h1 className="display-1 mt-2 text-balance text-[clamp(2.25rem,4vw,3.25rem)]">
                {clinic.title}
              </h1>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <PricePlate price={price} className="text-[2.5rem]" />
                <span className="text-gravel">{priceSuffix(price)}</span>
              </p>

              {clinic.note && (
                <div className="mt-6 rounded-xl bg-bone p-4 text-sm leading-relaxed">
                  <p className="font-semibold">Before you book</p>
                  <p className="mt-1">
                    <Emphasis text={clinic.note} />
                  </p>
                </div>
              )}

              <div ref={buyRef} className="mt-8">
                <BuyBox options={options} extras={extras} payLink={clinic.payLink} />
              </div>
            </div>
          </div>

          <div className="lg:col-start-1 lg:row-start-2 lg:pt-10">
            <section className="pb-8">
              <h2 className="sr-only">At a glance</h2>
              <p className="text-lg leading-relaxed">{clinic.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 rounded-2xl bg-bone p-5 text-sm sm:grid-cols-3 sm:p-6">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gravel">{fact.label}</dt>
                    <dd className="mt-1 font-medium leading-snug">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {lead && <Section section={lead} />}
            {slots.length > 0 && (
              <section className="border-t border-ink/10 py-8">
                <h2 className="display-3">Schedule</h2>
                <p className="mt-3 text-gravel">Arrive by the report time, not the start time.</p>
                <div className="mt-6">
                  <DayChart slots={slots} />
                </div>
              </section>
            )}
            {rest.map((section) => (
              <Section key={section.title} section={section} />
            ))}
            <section className="border-t border-ink/10 py-8">
              <h2 className="display-3">Where it runs</h2>
              <address className="mt-4 flex max-w-md gap-3 not-italic leading-relaxed">
                <MapPin size={18} aria-hidden="true" className="mt-1 shrink-0 text-gravel" />
                {address.line}
              </address>
              <a href={mapsHref(address.line)} className="link mt-4 inline-flex items-center gap-1 text-sm">
                Get directions
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </section>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section aria-labelledby="more-heading" className="border-t border-ink/10 bg-bone/60">
          <div className="wrap py-14 lg:py-20">
            <h2 id="more-heading" className="display-2">
              More courses
            </h2>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
              {others.map((other) => (
                <ProductCard key={other.slug} clinic={other} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* On phones the price and the button stay in reach once the buy box
          scrolls away. Sticky rather than fixed, so the bar stops at the end
          of the course and never covers the footer. */}
      <div
        className={`sticky bottom-0 z-20 border-t border-ink/10 bg-white/95 backdrop-blur transition-[transform,visibility] duration-300 lg:hidden ${
          buyOnScreen ? "invisible translate-y-full" : ""
        }`}
      >
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <p className="flex min-w-0 items-baseline gap-2">
            <PricePlate price={price} className="text-2xl" />
            <span className="truncate text-sm text-gravel">{priceSuffix(price)}</span>
          </p>
          <BookButton payLink={clinic.payLink} className="h-11 shrink-0 px-5" />
        </div>
      </div>
    </article>
  );
}
