import { driftr } from "~/data/academies/driftr";
import { mototrip } from "~/data/academies/mototrip";
import { prodirt } from "~/data/academies/prodirt";
import { site } from "~/data/site";
import type { Academy } from "~/data/types";

// Each deploy renders one academy, picked by the SCHOOL_VALUE environment
// variable. The keys are what Netlify already has configured, so keep them.
const academies = {
  prodirtadventure: prodirt,
  driftr_pune: driftr,
  mototrip_goa: mototrip,
} satisfies Record<string, Academy>;

export function getAcademy(): Academy {
  const key = process.env.SCHOOL_VALUE;
  if (key && key in academies) return academies[key as keyof typeof academies];
  throw new Error(
    `SCHOOL_VALUE must be one of ${Object.keys(academies).join(", ")}, got ${JSON.stringify(key)}. Set it in .env or the Netlify site settings.`,
  );
}

/**
 * The origin used in canonical links, share cards and the sitemap. The academy
 * data pins it for live sites; otherwise the request decides, which suits
 * local runs and deploy previews.
 */
export function getOrigin(academy: Academy, request: Request): string {
  return academy.origin ?? new URL(request.url).origin;
}

/** What every page needs: the header, footer and site-wide metadata. */
export function getShell(request: Request) {
  const academy = getAcademy();
  return {
    id: academy.id,
    name: academy.name,
    discipline: academy.discipline,
    logo: academy.logo,
    logoWhite: academy.logoWhite,
    brand: academy.brand,
    about: academy.about[0],
    address: academy.address,
    instagram: academy.instagram,
    origin: getOrigin(academy, request),
    clinics: academy.clinics.map(({ slug, title }) => ({ slug, title })),
    siblings: site.academies.filter((other) => other.name !== academy.name),
  };
}

export type Shell = ReturnType<typeof getShell>;
