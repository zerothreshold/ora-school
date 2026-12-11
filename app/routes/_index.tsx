import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { Link, useLoaderData, useNavigation } from "@remix-run/react";
import { ArrowUpRight, MapPin, Phone, RotateCcw, ShieldCheck, UserCheck } from "lucide-react";
import JsonLd from "~/components/json-ld";
import Photo from "~/components/photo";
import ProductCard from "~/components/product-card";
import Rupees from "~/components/rupees";
import { mapsHref, site } from "~/data/site";
import { getAcademy, getOrigin } from "~/lib/academy.server";
import { clinicCard, levelCounts, levelSlug } from "~/lib/clinic";
import { pageHeaders } from "~/lib/http";
import { shareImage } from "~/lib/images";
import { seo, shellFrom } from "~/lib/seo";
import { academyGraph } from "~/lib/structured-data";

export const headers = pageHeaders;

type Sort = "featured" | "price";

export const loader = ({ request }: LoaderFunctionArgs) => {
  const academy = getAcademy();
  const params = new URL(request.url).searchParams;
  const all = academy.clinics.map(clinicCard);
  const levels = levelCounts(academy.clinics);
  const level = levels.find((l) => l.slug === params.get("level"))?.slug;
  const sort: Sort = params.get("sort") === "price" ? "price" : "featured";

  let clinics = level ? all.filter((c) => levelSlug(c.level) === level) : all;
  if (sort === "price") {
    clinics = [...clinics].sort(
      (a, b) => (a.price?.amount ?? Infinity) - (b.price?.amount ?? Infinity),
    );
  }
  const prices = all.flatMap((c) => (c.price ? [c.price.amount] : []));

  return {
    name: academy.name,
    catalog: academy.catalog,
    photo: academy.photo,
    total: all.length,
    lowestPrice: prices.length ? Math.min(...prices) : undefined,
    levels,
    level,
    sort,
    clinics,
    about: academy.about,
    onSite: academy.onSite ?? [],
    address: academy.address,
    seo: academy.seo,
    jsonLd: academyGraph(academy, getOrigin(academy, request)),
  };
};

export const meta: MetaFunction<typeof loader> = ({ data, matches }) => {
  const shell = shellFrom(matches);
  if (!data || !shell) return [];
  // Filtered and sorted views share the catalogue's canonical address.
  return seo(shell, {
    title: data.seo.title,
    description: data.seo.description,
    path: "/",
    keywords: data.seo.keywords,
    image: { ...shareImage(data.photo.name, shell.origin), alt: data.photo.alt },
  });
};

/** A catalogue address that keeps the other setting as it is. */
function catalogHref(level: string | undefined, sort: Sort) {
  const params = new URLSearchParams();
  if (level) params.set("level", level);
  if (sort !== "featured") params.set("sort", sort);
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

const trust = [
  { icon: ShieldCheck, title: "Secure payment", text: "Pay online with Razorpay" },
  { icon: RotateCcw, title: "Refund if you cancel", text: "At least 48 hours before the start" },
  { icon: UserCheck, title: "Coached, not open riding", text: "A trainer watches every rider" },
  { icon: Phone, title: "Questions?", text: `Call ${site.phone.display}` },
];

export default function Catalog() {
  const data = useLoaderData<typeof loader>();
  const navigation = useNavigation();
  const filtering = navigation.state === "loading" && navigation.location.pathname === "/";
  const levelName = data.levels.find((l) => l.slug === data.level)?.level;

  return (
    <>
      <JsonLd data={data.jsonLd} />

      {/* A short word about the school, kept low enough that the first row of
          courses still shows on the opening screen. */}
      <div className="wrap grid gap-5 pt-4 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] lg:items-center lg:gap-14 lg:pt-10">
        <div>
          <h1 className="display-1 text-balance text-[clamp(2.25rem,4.6vw,3.75rem)]">{data.name}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-gravel sm:text-lg">{data.catalog.intro}</p>
          {data.catalog.highlights && (
            // Three narrow columns on a phone, so the facts take two lines, not three.
            <ul className="mt-4 grid grid-cols-3 gap-3 text-[0.8125rem] font-semibold leading-snug sm:mt-5 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:text-sm">
              {data.catalog.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="dot mt-[0.45em]" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative order-first aspect-[3/1] overflow-hidden rounded-2xl bg-bone lg:order-none lg:aspect-[5/2]">
          <Photo
            photo={data.photo}
            sizes="(min-width: 1024px) 33rem, 100vw"
            priority
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>

      <section id="courses" aria-labelledby="courses-heading" className="wrap scroll-mt-20 pt-8 sm:pt-12">
        <p className="eyebrow">
          {data.total} courses
          {data.lowestPrice && (
            <>
              {" "}· from <Rupees amount={data.lowestPrice} />
            </>
          )}
        </p>
        <h2 id="courses-heading" className="display-1 mt-2 text-balance text-[clamp(1.75rem,3.4vw,2.75rem)]">
          {data.catalog.title}
        </h2>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-ink/10 py-3 sm:mt-5">
          <nav aria-label="Filter by level" className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
            <Link
              to={catalogHref(undefined, data.sort)}
              preventScrollReset
              aria-current={!data.level}
              className="chip"
            >
              All <span className="opacity-60">{data.total}</span>
            </Link>
            {data.levels.map((level) => (
              <Link
                key={level.slug}
                to={catalogHref(level.slug, data.sort)}
                preventScrollReset
                aria-current={data.level === level.slug}
                className="chip"
              >
                {level.level} <span className="opacity-60">{level.count}</span>
              </Link>
            ))}
          </nav>
          <nav aria-label="Sort" className="flex items-center gap-1 text-sm">
            <span className="mr-1 text-gravel">Sort</span>
            {(["featured", "price"] as const).map((sort) => (
              <Link
                key={sort}
                to={catalogHref(data.level, sort)}
                preventScrollReset
                aria-current={data.sort === sort}
                className="rounded-full px-3 py-1.5 font-semibold transition-colors hover:bg-bone aria-[current=true]:bg-bone"
              >
                {sort === "featured" ? "Featured" : "Price, low to high"}
              </Link>
            ))}
          </nav>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {data.clinics.length} {levelName ? `${levelName.toLowerCase()} ` : ""}courses
        </p>
        <div
          // Sized to the whole catalogue, not the filtered view, so the grid
          // keeps its shape while you filter.
          className={`grid gap-x-6 gap-y-12 pb-16 pt-8 transition-opacity sm:pt-10 sm:grid-cols-2 lg:gap-x-8 ${
            data.total > 2 ? "lg:grid-cols-3" : ""
          } ${filtering ? "opacity-50" : ""}`}
        >
          {data.clinics.map((clinic, index) => (
            <ProductCard
              key={clinic.slug}
              clinic={clinic}
              index={index}
              // The first row is on screen when the catalogue opens. The school
              // photo above it gets the head start.
              load={index < 3 ? "eager" : "lazy"}
              headingLevel="h2"
            />
          ))}
        </div>
      </section>

      <section aria-label="Booking with us" className="wrap">
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3 bg-bone px-5 py-5">
              <Icon size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="block text-sm text-gravel">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="location" aria-labelledby="location-heading" className="wrap scroll-mt-20 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Location</p>
            <h2 id="location-heading" className="display-2 mt-3">
              Where you ride
            </h2>
            <address className="mt-6 flex max-w-md gap-3 text-lg not-italic leading-snug">
              <MapPin size={20} aria-hidden="true" className="mt-1 shrink-0 text-gravel" />
              {data.address.line}
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={mapsHref(data.address.line)} className="btn btn-ink">
                Get directions
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={`tel:${site.phone.tel}`} className="btn btn-outline">
                <Phone size={16} aria-hidden="true" />
                {site.phone.display}
              </a>
            </div>
          </div>

          <div>
            <h3 className="eyebrow">About {data.name}</h3>
            <div className="mt-3 space-y-4 leading-relaxed">
              {data.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {data.onSite.length > 0 && (
              <>
                <h3 className="eyebrow mt-10">On site</h3>
                <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
                  {data.onSite.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-3">
                      <span aria-hidden="true" className="dot" />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
