import type { Clinic, PriceGroup, SessionTime } from "~/data/types";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** 12500 -> "12,500". Indian grouping, so 100000 -> "1,00,000". */
export const formatAmount = (amount: number) => inr.format(amount);

/** "13:30" -> "1:30 pm". */
export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const hour = h % 12 || 12;
  // A no-break space keeps "9:00 am" on one line.
  return `${hour}:${String(m).padStart(2, "0")}\u00a0${h < 12 ? "am" : "pm"}`;
}

/** "13:30" -> 13.5, for laying times out on a scale. */
export function hours(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h + m / 60;
}

export const priceUnit = (group: PriceGroup) => group.unit ?? "per rider";

export type StartingPrice = {
  amount: number;
  unit: string;
  note?: string;
  /** True when this is the clinic's only price, so "From" would mislead. */
  only: boolean;
};

/**
 * The lowest price a rider can pay for the clinic itself. Add-ons such as
 * bike rentals and free extras are left out, so a ₹5,000 rental never reads
 * as the clinic's price.
 */
export function startingPrice(clinic: Pick<Clinic, "prices">): StartingPrice | undefined {
  const lines = clinic.prices
    .filter((group) => !group.addOn)
    .flatMap((group) => group.lines.map((line) => ({ line, group })))
    .filter(({ line }) => line.amount > 0);
  if (!lines.length) return undefined;
  const { line, group } = lines.reduce((low, next) =>
    next.line.amount < low.line.amount ? next : low,
  );
  return {
    amount: line.amount,
    unit: priceUnit(group),
    note: line.note,
    only: lines.length === 1,
  };
}

export function ridersLabel(group: PriceGroup) {
  const { min, max } = group.riders ?? {};
  if (min && max) return `${min} to ${max} riders`;
  if (max) return `Up to ${max} riders`;
  if (min) return `${min} riders or more`;
  return undefined;
}

/**
 * How long the clinic runs, in the words riders use: "Half day",
 * "Half or full day", "3 hours", "4 months".
 */
export function durationLabel(clinic: Pick<Clinic, "prices" | "sessions">) {
  const named = new Set(
    clinic.prices
      .filter((group) => !group.addOn)
      .flatMap((group) => group.lines.map((line) => line.duration))
      .filter((d): d is string => Boolean(d)),
  );
  if (named.size === 1) return [...named][0];
  if (named.has("Half day") && named.has("Full day")) return "Half or full day";

  const lengths = new Set(
    clinic.sessions.flatMap((s) => s.times).map((t) => hours(t.end) - hours(t.start)),
  );
  if (lengths.size === 1) {
    const [length] = lengths;
    return `${length} hours`;
  }
  return undefined;
}

/** What a list of clinics needs, without each clinic's full details. */
export function clinicCard(clinic: Clinic) {
  return {
    slug: clinic.slug,
    title: clinic.title,
    level: clinic.level,
    summary: clinic.summary,
    photo: clinic.photo,
    bike: clinic.bike,
    price: startingPrice(clinic),
    duration: durationLabel(clinic),
  };
}

/** One thing a rider can buy, as listed on the clinic's Razorpay page. */
export type BuyOption = {
  id: string;
  /** "Private, half day". */
  label: string;
  /** "Up to 4 riders". */
  detail?: string;
  amount: number;
  unit: string;
  note?: string;
};

/** Something sold alongside the clinic, such as a bike rental. */
export type Extra = {
  label: string;
  duration?: string;
  amount: number;
  worth?: number;
};

/**
 * The clinic's prices as purchase options. Each Razorpay payment page lists
 * the same items, so what a rider picks here is what they pick at checkout.
 */
export function buyOptions(clinic: Pick<Clinic, "prices">) {
  const options: BuyOption[] = [];
  const extras: Extra[] = [];
  for (const group of clinic.prices) {
    for (const line of group.lines) {
      if (group.addOn) {
        extras.push({ label: group.title, duration: line.duration, amount: line.amount, worth: line.worth });
        continue;
      }
      const label = line.duration ? `${group.title}, ${line.duration.toLowerCase()}` : group.title;
      options.push({
        id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        label,
        detail: ridersLabel(group),
        amount: line.amount,
        unit: priceUnit(group),
        note: line.note,
      });
    }
  }
  return { options, extras };
}

/** The handful of facts a rider checks before buying, in a fixed order. */
export function keyFacts(clinic: Clinic) {
  const sizes = clinic.prices
    .filter((group) => !group.addOn && group.riders)
    .map((group) => `${group.title}, ${ridersLabel(group)?.toLowerCase()}`);
  const facts = [
    { label: "Level", value: clinic.level },
    { label: "Duration", value: durationLabel(clinic) },
    { label: "Bike", value: clinic.bike },
    { label: "Gear", value: clinic.gear },
    { label: "Group size", value: sizes.length ? sizes.join(" · ") : undefined },
  ];
  return facts.filter((fact): fact is { label: string; value: string } => Boolean(fact.value));
}

/** Levels in the order a rider progresses through them. */
const LEVELS = ["Beginner", "Intermediate", "Pro"];

export const levelSlug = (level: string) => level.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** The levels present in a list of clinics, easiest first, with counts. */
export function levelCounts(clinics: Pick<Clinic, "level">[]) {
  const counts = new Map<string, number>();
  for (const { level } of clinics) counts.set(level, (counts.get(level) ?? 0) + 1);
  const rank = (level: string) => (LEVELS.includes(level) ? LEVELS.indexOf(level) : LEVELS.length);
  return [...counts]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([level, count]) => ({ level, slug: levelSlug(level), count }));
}

export type ClinicCard = ReturnType<typeof clinicCard>;

export type Slot = SessionTime & { label: string };

/**
 * Every session time as its own row, labelled so two times under one session
 * read as "Half day, morning" and "Half day, afternoon".
 */
export function slots(clinic: Pick<Clinic, "sessions">): Slot[] {
  return clinic.sessions.flatMap((session) =>
    session.times.map((time) => ({
      ...time,
      label:
        session.times.length > 1
          ? `${session.label}, ${hours(time.start) < 12 ? "morning" : "afternoon"}`
          : session.label,
    })),
  );
}
