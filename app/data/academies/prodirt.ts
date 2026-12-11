import { adventureBikes, ownGear, site } from "../site";
import type { Academy } from "../types";

const halfDays = {
  label: "Half day",
  times: [
    { report: "08:00", start: "09:00", end: "12:00" },
    { report: "13:00", start: "14:00", end: "17:00" },
  ],
};

const notIncluded = { title: "Not included", text: "Anything not listed above." };

export const prodirt: Academy = {
  id: "prodirt",
  name: "ProDirt Adventure",
  origin: "https://prodirtadventure.offroadacademies.com",
  discipline: "Adventure off-road clinics",
  logo: "prodirt-black",
  logoWhite: "prodirt-white",
  // The red of ProDirt's own membership artwork, with the logo's black on it.
  brand: { accent: "#FF3131", onAccent: "#0D0C0B" },
  active: true,
  catalog: {
    title: "Off-road motorcycle courses",
    intro:
      "An off-road riding school at Rajpuri, near Andra Dam, outside Pune. We teach riders across Maharashtra the skills and confidence for any terrain.",
    highlights: ["Our own tracks and trails", "Beginner to pro, and kids", "Camping and dorms on site"],
  },
  photo: {
    name: "offroad",
    alt: "Two riders kicking up dust on a trail beside the Andra reservoir",
    position: "50% 72%",
  },
  about: [
    "ProDirt Adventure is an off-road training ground at Rajpuri, near Andra Dam, outside Pune. We teach riders across Maharashtra to handle loose, steep and broken ground, on two wheels and four.",
    "Clinics are structured rather than open riding, so skills come in an order that sticks, and a trainer watches every rider.",
  ],
  onSite: site.facilities,
  address: {
    line: "Pro Dirt Adventure, Rajpuri, near Andra Dam, MIDC Road, Talegaon Dabhade, Pune, Maharashtra 412106",
    streetAddress: "MIDC Road, Rajpuri, near Andra Dam",
    addressLocality: "Talegaon Dabhade",
    addressRegion: "Maharashtra",
    postalCode: "412106",
  },
  instagram: {
    handle: "@prodirt_adventure",
    href: "https://www.instagram.com/prodirt_adventure",
  },
  seo: {
    title: "Off-road motorcycle clinics near Pune",
    description:
      "Off-road motorcycle clinics near Pune for beginners, intermediate riders and kids, plus flat track sliding and a Kawasaki KLX 230 RS program. Book online.",
    keywords: [
      "ProDirt Adventure Maharashtra",
      "off-road training in Pune",
      "best off-road courses in Mumbai",
      "off-road biking Maharashtra",
      "two-wheeler off-road training Mumbai",
      "four-wheeler adventure courses Pune",
      "off-road riding school Nashik",
      "beginner off-road lessons Maharashtra",
      "self-paced off-road courses India",
      "intermediate off-road training Pune",
      "gravel road riding skills Mumbai",
      "motorcycle obstacle negotiation India",
      "kids motorbike training Maharashtra",
      "flat track sliding Pune",
      "adventure membership Mumbai",
      "off-road riding events Pune",
      "practice track sessions Maharashtra",
      "controlled environment riding Pune",
      "off-road biking membership Mumbai",
      "off-road confidence coaching Nashik",
      "motorcycle adventure Nashik",
      "best off-road tracks Maharashtra",
      "off-road motorcycle sliding India",
      "off-road skill building Pune",
      "dirt biking near Mumbai",
      "kids dirt biking Maharashtra",
      "off-road mastery training India",
      "adventure biking courses Pune",
      "riding lessons for beginners Mumbai",
    ],
  },
  clinics: [
    {
      slug: "off-road-introduction-clinic",
      legacyId: "1",
      title: "Off-Road Introduction Clinic",
      level: "Beginner",
      summary:
        "For riders new to dirt. A self-paced course in the off-road basics, from body position and throttle control to braking and getting over obstacles, so you can ride gravel roads and trails safely.",
      photo: {
        name: "trials",
        alt: "A BMW GS in the air over a log on the training track",
        position: "50% 30%",
      },
      payLink: "https://rzp.io/rzp/fvkXoMy1",
      bike: "Your own adventure bike",
      gear: "Bring your own",
      sections: [
        {
          title: "What you'll learn",
          items: [
            "Seated and standing body position for off-road",
            "Cornering on loose ground",
            "Exercises for control and balance",
            "Riding inclines and declines",
            "Hill recovery",
            "Lifting a fallen bike",
            "Braking drills",
            "Trail ride",
          ],
        },
        ownGear,
        adventureBikes,
      ],
      sessions: [
        { label: "Half day", times: [{ report: "08:00", start: "09:00", end: "12:00" }] },
        { label: "Full day", times: [{ report: "08:00", start: "09:00", end: "17:00" }] },
      ],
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
        "Builds on the introduction clinic with harder terrain, inclines, declines and technical moves. A full day of self-paced training and riding that leaves you confident on gravel roads and trails.",
      photo: { name: "learning", alt: "A rider standing on the pegs over a wooden obstacle" },
      payLink: "https://rzp.io/rzp/HkGlEktQ",
      bike: "Your own adventure bike",
      gear: "Bring your own",
      sections: [
        {
          title: "What you'll learn",
          items: [
            "A recap of the introduction clinic",
            "Exercises for control and balance",
            "Riding inclines and declines",
            "Using your bike's electronic aids",
            "Brake, throttle and clutch control",
            "Intermediate trail riding drills",
            "Lifting a fallen bike",
            "Braking drills",
            "Level 2 obstacles",
            "Hill recovery",
            "Trail ride",
            "Power sliding, if your coach thinks you're ready",
          ],
        },
        ownGear,
        adventureBikes,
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
      slug: "kawasaki-off-road-program",
      legacyId: "3",
      title: "Kawasaki Off-Road Program",
      level: "Beginner",
      summary:
        "Off-road training on a Kawasaki KLX 230 RS, with an instructor, protective gear and a guided trail ride.",
      photo: {
        name: "kawasaki",
        alt: "A rider on a green Kawasaki KLX 230 RS throwing up dust on a dirt corner",
        position: "35% 50%",
      },
      cover: { name: "para2", alt: "A line of adventure bikes riding through mud on a wet trail" },
      payLink: "https://rzp.io/rzp/Z1qwV3N",
      bike: "Kawasaki KLX 230 RS provided",
      gear: "Available to hire",
      note: "This is your first step into off-road riding, and you can take it **only once**. After it, you move on to the Level 1 Kawasaki Program. KLX 230 RS rentals are available separately for Level 1 riders.",
      sections: [
        {
          title: "Basic riding techniques",
          items: [
            "Getting on and off the bike",
            "Starting and stopping",
            "Throttle control and braking",
            "Basic body position and balance",
            "3 hours in all",
          ],
        },
        {
          title: "Practice session",
          items: [
            "Riding on gravel and dirt tracks",
            "Throttle and brake control",
            "Basic obstacles, turns, stops and starts",
            "Riding uphill and downhill",
            "A guided trail ride on mixed terrain, using what you learned",
            "Supervised practice with feedback from your instructor",
            "A feedback session at the end",
          ],
        },
        {
          title: "Included",
          items: [
            "A 2024 Kawasaki KLX 230",
            "Full protective gear, including helmet, gloves and boots. Available on rent if you don't have your own.",
            "Professional instruction and supervision",
          ],
        },
      ],
      sessions: [
        { label: "Morning session", times: [{ report: "08:30", start: "09:00", end: "12:00" }] },
        { label: "Afternoon session", times: [{ report: "12:30", start: "13:00", end: "16:00" }] },
      ],
      prices: [
        {
          title: "Individual session",
          unit: "per person",
          lines: [{ amount: 10000, duration: "3 hours" }],
        },
        {
          title: "Kawasaki KLX 230 RS rental",
          unit: "",
          addOn: true,
          lines: [{ amount: 0, worth: 5500 }],
        },
      ],
    },
    {
      slug: "open-practice-session",
      legacyId: "4",
      title: "Open Practice Session",
      level: "Intermediate",
      summary:
        "Track time for members, athletes and riders who have done an introductory course with us anywhere in India. Practise at your own pace to sharpen a skill, prepare for an event or just enjoy the track.",
      photo: { name: "exp", alt: "Riders threading a cone course behind their trainer" },
      payLink: "https://rzp.io/rzp/qqgyU4g",
      bike: "Your own bike",
      gear: "Bring your own",
      sections: [
        {
          title: "Who can book",
          text: "Members, athletes and riders who have completed at least an introductory course with us. Ride at your own pace and work on what you want to improve.",
        },
        { ...ownGear, items: ["Your own motorcycle", ...(ownGear.items ?? [])] },
      ],
      sessions: [halfDays],
      prices: [
        {
          title: "Single session pass",
          lines: [{ amount: 3500, duration: "Half day" }],
        },
      ],
    },
    {
      slug: "kids-clinic",
      legacyId: "5",
      title: "Kids Clinic",
      level: "Beginner",
      summary:
        "Gets children riding early. It builds confidence and riding skill and teaches responsibility, whether they go on to race or simply ride safely on public roads.",
      photo: {
        name: "individualfeed",
        alt: "A trainer talking a young rider through a drill",
      },
      payLink: "https://rzp.io/rzp/qEA7yOc",
      bike: "Your own, or hire a Yamaha 85cc",
      sections: [
        {
          title: "What your child learns",
          items: [
            "Open to children aged 6 to 14",
            "Basic riding skills, balance, coordination and control",
            "Why safety gear, road rules and responsible riding matter",
            "Hands-on activities that keep kids engaged",
            "Instructors trained and experienced in teaching children",
          ],
        },
      ],
      sessions: [halfDays],
      prices: [
        {
          title: "Session",
          unit: "per child",
          lines: [
            { amount: 10000, duration: "Half day" },
            { amount: 15000, duration: "Full day" },
          ],
        },
        {
          title: "Yamaha 85cc bike rental",
          unit: "",
          addOn: true,
          lines: [{ amount: 5000, duration: "Full day" }],
        },
      ],
    },
    {
      slug: "flat-track-pro-clinic",
      legacyId: "6",
      title: "Flat Track PRO Clinic",
      level: "Pro",
      summary:
        "Learn to slide a motorcycle. The clinic covers the fundamentals of sliding in a controlled setting, and the trainers break the technique into steps that many experienced riders have never been taught.",
      photo: { name: "driftskid", alt: "A rider sliding past a row of parked bikes in a cloud of dust" },
      payLink: "https://rzp.io/rzp/ShOiNAqO",
      bike: "Your own adventure bike",
      gear: "Bring your own",
      sections: [
        {
          title: "What you'll learn",
          items: [
            "An introduction to sliding",
            "Safety precautions",
            "How a motorcycle behaves in a slide",
            "Sliding fundamentals",
            "Body position",
            "Throttle and brake control",
            "Starting a slide",
            "Holding a slide",
            "Recovering from a slide",
            "Common mistakes and how to avoid them",
          ],
        },
        ownGear,
        adventureBikes,
        {
          title: "Included",
          items: ["The training session", "A professional instructor"],
        },
        notIncluded,
      ],
      sessions: [halfDays],
      prices: [
        {
          title: "Private",
          riders: { max: 4 },
          lines: [{ amount: 10500, duration: "Half day" }],
        },
      ],
    },
    {
      slug: "adventure-membership",
      legacyId: "7",
      title: "Adventure Membership",
      level: "Pro",
      summary:
        "Four months of riding at ProDirt: six ride sessions with a coach, every track and trail, a meal each session and free bike parking.",
      photo: {
        name: "advmem",
        alt: "ProDirt Adventure Membership",
        contain: { background: "#FF3131" },
      },
      cover: { name: "para1", alt: "BMW GS bikes lined up before a ride" },
      payLink: "https://rzp.io/rzp/2XgOTKX",
      sections: [
        {
          title: "What's covered",
          items: [
            "6 ride sessions",
            "A coach with you on every session",
            "Access to all tracks and trails",
            "1 meal per session",
            "Free bike parking",
            "Valid for 4 months",
          ],
        },
      ],
      sessions: [],
      prices: [
        {
          title: "Membership",
          unit: "",
          lines: [{ amount: 63000, duration: "4 months", note: "+ 18% GST" }],
        },
      ],
    },
  ],
};
