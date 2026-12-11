import { ownGear, site } from "../site";
import type { Academy, Session } from "../types";

const batches: Session[] = [
  { label: "Batch 1", times: [{ report: "08:00", start: "09:00", end: "12:00" }] },
  { label: "Batch 2", times: [{ report: "12:00", start: "13:00", end: "16:00" }] },
];

const summary =
  "Flat track is a fun, accessible kind of motorcycling and one of the fastest-growing motorsports in the world. The session runs 3 hours: 120 minutes in the saddle, and 60 minutes for a classroom session, breakfast and gearing up.";

const learn = {
  title: "What you'll learn",
  items: [
    "Flat track riding technique",
    "Riding a customised TVS Ronin flat tracker",
  ],
};

const notIncluded = { title: "Not included", text: "Anything not listed above." };

export const driftr: Academy = {
  id: "driftr",
  name: "TVS Drift-R School",
  origin: "https://tvs-driftr.offroadacademies.com",
  discipline: "Flat track training",
  logo: "driftr-black",
  logoWhite: "driftr-white",
  // The blue of the number plates on the school's Ronin flat trackers.
  brand: { accent: "#1F56B3", onAccent: "#FFFFFF" },
  active: true,
  catalog: {
    title: "Flat track courses",
    intro:
      "TVS Motor Company's first flat track school, at ProDirt Adventure outside Pune. Learn to slide a customised TVS Ronin on a dirt oval, coached by skilled trainers.",
    highlights: ["Bike and fuel included", "120 minutes in the saddle", "Classroom and breakfast"],
  },
  photo: {
    name: "driftrbanner",
    alt: "Flat track rider number 04 leaning into a corner on the Drift-R oval",
  },
  about: [
    "Flat track is an accessible kind of motorcycle racing, and one of the fastest-growing motorsports in the world. Riders slide sideways through the corners of a dirt oval.",
    "TVS Motor Company set up its first Drift-R School at ProDirt Adventure so TVS Ronin owners and other riders can learn to drift with skilled trainers, in a safe and controlled setting.",
  ],
  onSite: site.facilities,
  address: {
    line: "TVS Drift-R School, ProDirt Adventure, Andra Dam Road, Rajpuri, Maharashtra 412106",
    streetAddress: "Andra Dam Road, Rajpuri",
    addressLocality: "Rajpuri",
    addressRegion: "Maharashtra",
    postalCode: "412106",
  },
  seo: {
    title: "Flat track training near Pune",
    description:
      "Learn to slide a customised TVS Ronin at the TVS Drift-R School, at ProDirt Adventure outside Pune. Half-day flat track sessions with a trainer. Book online.",
    keywords: [
      "Offroading courses in India",
      "Flat tracking courses Pune",
      "Motorcycle flat track training",
      "TVS Drift R School",
      "Flat tracking for beginners",
      "Motorcycle drifting training",
      "ProDirt Adventure Pune",
      "TVS Ronin flat track",
      "Learn motorcycle drifting India",
      "Motorcycling motorsport training",
      "Beginner flat track motorcycling course India",
      "Offroading and drifting motorcycle classes Pune",
      "Motorcycle drift school near me",
      "TVS Motor Company offroading school",
      "Safe motorcycling training in controlled environment",
      "Flat tracking course with TVS Ronin",
      "Drift motorcycle school India",
      "Offroad motorcycling Pune",
      "Motorsport training classes India",
      "Learn motorcycle drifting safely",
      "Guide to flat track motorcycling in India",
      "Motorcycle safety tips for beginners",
      "Offroad motorcycling school Pune",
      "Motorcycle training Pune",
      "Best offroading courses in Maharashtra",
      "Flat tracking courses near Pune",
      "Pune motorsport training school",
    ],
  },
  clinics: [
    {
      slug: "flat-track-level-1",
      legacyId: "1",
      title: "Flat Track Level 1, own gear",
      level: "Beginner",
      summary,
      photo: { name: "flattrack1", alt: "Riders 08 and 02 chasing each other down the straight" },
      payLink: "https://rzp.io/rzp/fQaTeet",
      bike: "Ronin flat tracker provided",
      gear: "Bring your own",
      sections: [
        learn,
        ownGear,
        {
          title: "Included",
          items: [
            "A trainer",
            "A 120-minute flat track training session",
            "A customised Ronin flat tracker, with fuel",
            "Access to all common areas",
          ],
        },
        notIncluded,
      ],
      sessions: batches,
      prices: [
        {
          title: "Standard",
          lines: [{ amount: 2500, duration: "Half day" }],
        },
      ],
    },
    {
      slug: "flat-track-level-1-with-gear",
      legacyId: "2",
      title: "Flat Track Level 1, gear included",
      level: "Intermediate",
      summary,
      photo: { name: "flattrack2", alt: "Two Ronin flat trackers turning into a corner" },
      payLink: "https://rzp.io/rzp/OmhBkQzm",
      bike: "Ronin flat tracker provided",
      gear: "Included",
      sections: [
        learn,
        ownGear,
        {
          title: "Included",
          items: [
            "A 120-minute flat track training session",
            "A customised Ronin flat tracker, with fuel",
            "Access to all common areas",
            "Safety gear",
          ],
        },
        notIncluded,
      ],
      sessions: batches,
      prices: [
        {
          title: "Standard",
          lines: [{ amount: 3000, duration: "Half day" }],
        },
      ],
    },
  ],
};
