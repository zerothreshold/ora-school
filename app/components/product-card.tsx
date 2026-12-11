import { Link } from "@remix-run/react";
import { Bike, Clock, Tag } from "lucide-react";
import type { CSSProperties } from "react";
import type { ClinicCard, StartingPrice } from "~/lib/clinic";
import Photo from "./photo";
import Rupees from "./rupees";

/** A price on a race plate. "From" shows when the clinic has cheaper and dearer options. */
export function PricePlate({
  price,
  className = "",
}: {
  price?: StartingPrice;
  className?: string;
}) {
  if (!price) return null;
  return (
    <span className={`plate ${className}`}>
      {!price.only && <span className="plate-label">From</span>}
      <Rupees amount={price.amount} />
    </span>
  );
}

/** "per rider", "+ 18% GST per rider", or nothing. */
export const priceSuffix = (price?: StartingPrice) =>
  [price?.note, price?.unit].filter(Boolean).join(" ");

// One course in the catalogue. The price plate sits across the bottom edge of
// the photo, so the number a rider compares first is the one they see first.
export default function ProductCard({
  clinic,
  index = 0,
  load = "lazy",
  headingLevel: Heading = "h3",
}: {
  clinic: ClinicCard;
  index?: number;
  /** How soon to fetch the photo. Cards on screen at load should not wait. */
  load?: "priority" | "eager" | "lazy";
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article
      className="enter-rise group relative flex flex-col"
      style={{ "--i": index } as CSSProperties}
    >
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-bone">
          <Photo
            photo={clinic.photo}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            priority={load === "priority"}
            eager={load === "eager"}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink">
            {clinic.level}
          </span>
        </div>
        <PricePlate
          price={clinic.price}
          className="absolute bottom-0 left-4 translate-y-1/2 text-[2rem]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-10">
        <Heading className="font-display text-[1.625rem] font-bold uppercase leading-[0.95] tracking-tight">
          <Link
            to={`/clinics/${clinic.slug}`}
            prefetch="intent"
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
          >
            {clinic.title}
          </Link>
        </Heading>
        <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-4 text-sm">
          {priceSuffix(clinic.price) && (
            <li className="flex items-center gap-2">
              <Tag size={15} aria-hidden="true" className="shrink-0 text-gravel" />
              Price {priceSuffix(clinic.price)}
            </li>
          )}
          {clinic.duration && (
            <li className="flex items-center gap-2">
              <Clock size={15} aria-hidden="true" className="shrink-0 text-gravel" />
              {clinic.duration}
            </li>
          )}
          {clinic.bike && (
            <li className="flex items-center gap-2">
              <Bike size={15} aria-hidden="true" className="shrink-0 text-gravel" />
              {clinic.bike}
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}
