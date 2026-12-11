import { adventureBikes, ownGear } from "../site";
import type { Academy, Session } from "../types";

// Not live. Clinics have no payment links yet, so their pages ask riders to
// call instead.

const halfAndFull: Session[] = [
  {
    label: "Half day",
    times: [
      { report: "08:00", start: "09:00", end: "12:00" },
      { report: "13:00", start: "14:00", end: "17:00" },
    ],
  },
  { label: "Full day", times: [{ report: "08:00", start: "09:00", end: "17:00" }] },
];

const photo = { name: "trials", alt: "A BMW GS in the air over a log on the training track" } as const;

const intermediateItems = [
  "A recap of the introduction clinic",
  "Exercises for control and balance",
  "Brake, throttle and clutch control",
  "Intermediate trail riding drills",
  "Using your bike's electronic aids",
  "Level 2 obstacles",
  "Riding inclines and declines",
  "Hill recovery",
  "Lifting a fallen bike",
  "Braking drills",
  "Trail ride",
  "Power sliding, if your coach thinks you're ready",
];

const included = {
  title: "Included",
  items: ["Free run of the track", "Help with any riding question"],
};

const notIncluded = { title: "Not included", text: "Anything not listed above." };

export const mototrip: Academy = {
  id: "mototrip",
  name: "MotoTrip.in",
  discipline: "Adventure tours",
  logo: "mototrip-black",
  logoWhite: "mototrip-white",
  brand: { accent: "#0D0C0B", onAccent: "#FFFFFF" },
  active: false,
  catalog: {
    title: "Off-road motorcycle courses",
    intro: "Adventure riding courses from MotoTrip, ahead of tours on back roads and trails across India.",
  },
  photo: { name: "para1", alt: "BMW GS bikes lined up before a ride" },
  about: [
    "MotoTrip runs adventure tours across India, riding back roads and trails to lesser-known places.",
    "We have on-road and off-road packages, especially in and around Goa, and in selected places across India.",
  ],
  address: {
    line: "Pro Dirt Adventure, Andra Dam Road, Rajpuri, Maharashtra 412106",
    streetAddress: "Andra Dam Road, Rajpuri",
    addressLocality: "Rajpuri",
    addressRegion: "Maharashtra",
    postalCode: "412106",
  },
  seo: {
    title: "Adventure motorcycle tours in India",
    description:
      "Adventure motorcycle tours across India from MotoTrip, on back roads and trails, with on-road and off-road packages around Goa.",
    keywords: [],
  },
  clinics: [
    {
      slug: "off-road-introduction-clinic",
      legacyId: "1",
      title: "Off-Road Introduction Clinic",
      level: "Beginner",
      summary:
        "For beginners. Covers body position, throttle control, braking and getting over obstacles, so you know how to take your bike off-road. A self-paced program for riding gravel roads and trails safely.",
      photo,
      bike: "Your own adventure bike",
      gear: "Bring your own",
      sections: [
        { title: "What you'll learn", items: intermediateItems },
        ownGear,
        adventureBikes,
        included,
        notIncluded,
      ],
      sessions: halfAndFull,
      prices: [
        {
          title: "Private",
          riders: { max: 4 },
          lines: [
            { amount: 12500, duration: "Full day" },
            { amount: 10000, duration: "Half day" },
          ],
        },
        {
          title: "Group",
          riders: { min: 5 },
          lines: [{ amount: 7500, duration: "Half day" }],
        },
      ],
    },
    {
      slug: "intermediate-off-road-clinic",
      legacyId: "2",
      title: "Intermediate Off-Road Clinic, Level 1",
      level: "Intermediate",
      summary:
        "Builds on the basics with harder terrain, inclines, declines and technical moves. A full day of riding to build confidence on gravel roads and trails.",
      photo,
      bike: "Your own adventure bike",
      gear: "Bring your own",
      sections: [
        { title: "What you'll learn", items: intermediateItems },
        ownGear,
        adventureBikes,
        included,
        notIncluded,
      ],
      sessions: [
        { label: "Full day", times: [{ report: "08:00", start: "09:00", end: "17:00" }] },
      ],
      prices: [
        {
          title: "Private",
          riders: { max: 4 },
          lines: [{ amount: 15000, duration: "Full day" }],
        },
        {
          title: "Group",
          riders: { min: 5 },
          lines: [{ amount: 12500, duration: "Full day" }],
        },
      ],
    },
    {
      slug: "open-practice-session",
      legacyId: "3",
      title: "Open Practice Session",
      level: "Intermediate",
      summary:
        "Track time for members, athletes and riders who have done an introductory course with us anywhere in India. Practise at your own pace to sharpen a skill, prepare for an event or just enjoy the track.",
      photo,
      sections: [
        {
          title: "Who can book",
          text: "Members, athletes and riders who have completed at least an introductory course with us. Ride at your own pace and work on what you want to improve.",
        },
        ownGear,
      ],
      sessions: halfAndFull,
      prices: [
        {
          title: "Single session pass",
          lines: [{ amount: 3500, duration: "Half or full day" }],
        },
      ],
    },
  ],
};
