import { site } from "~/data/site";
import type { Academy, Clinic } from "~/data/types";
import { startingPrice } from "./clinic";
import { shareImage } from "./images";

// schema.org data for search engines. Built on the server and printed as
// JSON-LD by <JsonLd>.

const organization = {
  "@type": "Organization",
  "@id": `${site.origin}/#organization`,
  name: site.name,
  url: site.origin,
};

const postalAddress = (academy: Academy) => ({
  "@type": "PostalAddress",
  streetAddress: academy.address.streetAddress,
  addressLocality: academy.address.addressLocality,
  addressRegion: academy.address.addressRegion,
  postalCode: academy.address.postalCode,
  addressCountry: "IN",
});

const academyId = (origin: string) => `${origin}/#academy`;
const clinicUrl = (origin: string, clinic: Clinic) => `${origin}/clinics/${clinic.slug}`;

export function academyGraph(academy: Academy, origin: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SportsActivityLocation",
        "@id": academyId(origin),
        name: academy.name,
        description: academy.seo.description,
        url: origin,
        image: shareImage(academy.photo.name, origin).url,
        telephone: site.phone.tel,
        email: site.email,
        address: postalAddress(academy),
        parentOrganization: organization,
        sameAs: academy.instagram ? [academy.instagram.href] : undefined,
      },
      {
        "@type": "ItemList",
        name: `Clinics at ${academy.name}`,
        itemListElement: academy.clinics.map((clinic, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: clinicUrl(origin, clinic),
          name: clinic.title,
        })),
      },
    ],
  };
}

export function clinicGraph(academy: Academy, clinic: Clinic, origin: string) {
  const from = startingPrice(clinic);
  const offers = clinic.prices
    .filter((group) => !group.addOn)
    .flatMap((group) =>
      group.lines
        .filter((line) => line.amount > 0)
        .map((line) => ({
          "@type": "Offer",
          name: [group.title, line.duration].filter(Boolean).join(", "),
          price: line.amount,
          priceCurrency: "INR",
          category: "Paid",
          availability: "https://schema.org/InStock",
          url: clinicUrl(origin, clinic),
        })),
    );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: clinic.title,
        description: clinic.summary,
        url: clinicUrl(origin, clinic),
        image: shareImage(clinic.photo.name, origin).url,
        educationalLevel: clinic.level,
        inLanguage: "en-IN",
        provider: {
          "@type": "SportsActivityLocation",
          "@id": academyId(origin),
          name: academy.name,
          url: origin,
        },
        offers: offers.length ? offers : undefined,
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Onsite",
          location: {
            "@type": "Place",
            name: academy.name,
            address: postalAddress(academy),
          },
          offers: from
            ? { "@type": "Offer", price: from.amount, priceCurrency: "INR", category: "Paid" }
            : undefined,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: academy.name, item: origin },
          { "@type": "ListItem", position: 2, name: "Clinics", item: `${origin}/#clinics` },
          { "@type": "ListItem", position: 3, name: clinic.title },
        ],
      },
    ],
  };
}
