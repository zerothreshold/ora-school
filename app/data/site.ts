import type { ClinicSection, LogoName } from "./types";

// Offroad Academies, the company behind every academy site. Matches
// src/data/site.ts in the main site (offroadacademies.com).
export const site = {
  name: "Offroad Academies",
  origin: "https://offroadacademies.com",
  email: "sales@offroadacademies.com",
  phone: { display: "+91 85500 11116", tel: "+918550011116" },
  office: {
    line: "#64, 9th Main, 14th Cross, Indiranagar 2nd Stage, Eshwara Layout, Bangalore 560038",
  },
  socials: [
    {
      name: "@offroadacademies",
      href: "https://www.instagram.com/offroadacademies/",
    },
  ],
  pages: [
    { name: "Our story", href: "https://offroadacademies.com/aboutus" },
    { name: "Events", href: "https://offroadacademies.com/events" },
    { name: "Contact", href: "https://offroadacademies.com/contact-us" },
  ],
  academies: [
    {
      name: "ProDirt Adventure",
      discipline: "Adventure off-road clinics",
      href: "https://prodirtadventure.offroadacademies.com/",
      logo: "prodirt-black" as LogoName,
    },
    {
      name: "TVS Drift-R School",
      discipline: "Flat track training",
      href: "https://tvs-driftr.offroadacademies.com/",
      logo: "driftr-black" as LogoName,
    },
  ],
  /** Payment providers link to these paths, so keep the URLs as they are. */
  legal: [
    { name: "Privacy policy", href: "/privacy" },
    { name: "Terms and conditions", href: "/term-conditions" },
    { name: "Shipping and returns", href: "/policy" },
  ],
  /** Both academies share one site on Andra Dam Road. */
  facilities: [
    "Tracks built for adventure, motocross, 4x4 and flat track riding",
    "Bike maintenance and secure storage",
    "Food and drink",
    "Camping, dorms and bio toilets",
  ],
} as const;

export const mapsHref = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// The gear list most clinics share. Kept here so a change reaches every
// clinic page at once.
export const ownGear: ClinicSection = {
  title: "What to bring",
  text: "Bring your own safety gear, whatever fits you best. All of it is compulsory.",
  items: [
    "Riding jacket and pants",
    "Helmet, gloves and boots",
    "Knee, elbow and chest guards",
    "A refillable water bottle or hydration bag",
  ],
};

export const adventureBikes: ClinicSection = {
  title: "Bikes that suit this clinic",
  style: "tags",
  items: [
    "KTM 250 / 390 Adventure",
    "BMW G 310 GS",
    "Royal Enfield Himalayan",
    "Hero Xpulse",
    "Yezdi and Jawa",
    "Triumph adventure bikes",
    "Honda Africa Twin",
    "BMW GS series",
    "Harley-Davidson Pan America",
  ],
};
