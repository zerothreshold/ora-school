// The shape of an academy and its clinics. Each academy lives in its own file
// under data/academies, and SCHOOL_VALUE picks which one a deploy renders.

type ImageManifest = typeof import("./images.json");

/** A photo from assets/photos. Run scripts/build-images.mjs after adding one. */
export type PhotoName = keyof ImageManifest["photos"];
export type LogoName = keyof ImageManifest["logos"];

export type Photo = {
  name: PhotoName;
  /** Describe what is in the frame. Leave empty only for decoration. */
  alt: string;
  /** CSS object-position, for photos whose subject is off centre. */
  position?: string;
  /**
   * For artwork with text near its edges: show all of it on a flat colour
   * instead of cropping it to fill the frame.
   */
  contain?: { background: string };
};

export type Address = {
  /** One line, as printed on the page. */
  line: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
};

/** Times are 24-hour "HH:MM". The page prints them in 12-hour form. */
export type SessionTime = {
  report: string;
  start: string;
  end: string;
};

export type Session = {
  /** "Half day", "Batch 1", "Morning session". */
  label: string;
  times: SessionTime[];
};

export type PriceLine = {
  /** Rupees. 0 means the item is free with the clinic. */
  amount: number;
  /** "Half day", "Full day", "4 months". */
  duration?: string;
  /** Printed after the price, for example "+ 18% GST". */
  note?: string;
  /** For free items, what it would cost on its own. */
  worth?: number;
};

export type PriceGroup = {
  title: string;
  /** Printed after each price. Defaults to "per rider". Set "" to hide. */
  unit?: string;
  riders?: { min?: number; max?: number };
  /**
   * An optional extra, like a bike rental. It is listed with the prices but
   * never counts as the clinic's starting price.
   */
  addOn?: boolean;
  lines: PriceLine[];
};

export type ClinicSection = {
  title: string;
  text?: string;
  items?: string[];
  /** "tags" sets the items as short chips, for lists of bikes. */
  style?: "list" | "tags";
};

export type Clinic = {
  /** The URL is /clinics/<slug>. Changing it breaks shared links. */
  slug: string;
  /** The old URL was /<legacyId>. Those links redirect to the slug. */
  legacyId: string;
  title: string;
  level: string;
  summary: string;
  /** Shown in clinic lists and share cards. */
  photo: Photo;
  /**
   * The wide banner at the top of the clinic's page, when `photo` is a
   * graphic with its own text that would clash with the page title.
   */
  cover?: Photo;
  /** Razorpay payment page. Without one the page asks people to call. */
  payLink?: string;
  /** A highlighted note above the details. **Bold** is supported. */
  note?: string;
  /** Which bike the rider uses, in a few words: "Your own adventure bike". */
  bike?: string;
  /** Riding gear, in a few words: "Bring your own", "Included". */
  gear?: string;
  sections: ClinicSection[];
  sessions: Session[];
  prices: PriceGroup[];
};

export type Academy = {
  /** Short id for file names, such as the favicons in public/favicons. */
  id: "prodirt" | "driftr" | "mototrip";
  name: string;
  /** Live address of this deploy, used for canonical links and the sitemap. */
  origin?: string;
  discipline: string;
  /** Black logo for the header. A white copy must exist for the footer. */
  logo: LogoName;
  logoWhite: LogoName;
  /**
   * The school's colour, used for price plates, the main button and focus
   * rings, and the text colour that sits on it.
   */
  brand: { accent: string; onAccent: string };
  active: boolean;
  /**
   * The home page. The intro and up to three short facts sit under the
   * school's name at the top. The title heads the course list below them.
   */
  catalog: { title: string; intro: string; highlights?: string[] };
  /** The school's photo, beside the catalogue heading and on shared links. */
  photo: Photo;
  about: string[];
  /** What riders find at the venue. */
  onSite?: readonly string[];
  address: Address;
  instagram?: { handle: string; href: string };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  clinics: Clinic[];
};
