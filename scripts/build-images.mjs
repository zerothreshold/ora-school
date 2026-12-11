// Turns the originals in assets/ into the files the site serves.
//
//   node scripts/build-images.mjs
//
// Photos in assets/photos become WebP files at a few widths in
// public/images/photos (name-480.webp, name-800.webp, ...) plus one JPEG share
// card per photo (name-og.jpg) for WhatsApp and social previews. Logos in
// assets/logos are scaled down to 640px wide. app/data/images.json records
// what was written, and the <Photo> and <Logo> components read it to build
// srcset and width/height, so the page never guesses a size.
//
// Needs ImageMagick 7 (`magick`) on the PATH. Only run it after adding or
// replacing an original; the output is committed. Files whose output is
// newer than the original are skipped. Originals are expected to be sRGB.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const photoSrc = join(root, "assets/photos");
const logoSrc = join(root, "assets/logos");
const photoOut = join(root, "public/images/photos");
const logoOut = join(root, "public/images/logos");
const manifestPath = join(root, "app/data/images.json");

const PHOTO_WIDTHS = [480, 800, 1200, 1600, 2400];
const OG = { width: 1200, height: 630 };
const LOGO_MAX_WIDTH = 640;

const isImage = (file) =>
  [".jpg", ".jpeg", ".png", ".webp"].includes(extname(file).toLowerCase()) &&
  // Superseded originals kept for reference, never served.
  !file.includes("(old)");

const slug = (file) => basename(file, extname(file)).toLowerCase();

const size = (file) => {
  const out = execFileSync("magick", ["identify", "-format", "%w %h", `${file}[0]`]);
  const [width, height] = out.toString().trim().split(" ").map(Number);
  return { width, height };
};

const stale = (src, out) =>
  !existsSync(out) || statSync(out).mtimeMs < statSync(src).mtimeMs;

const magick = (args) => execFileSync("magick", args, { stdio: "inherit" });

mkdirSync(photoOut, { recursive: true });
mkdirSync(logoOut, { recursive: true });

const photos = {};
for (const file of readdirSync(photoSrc).filter(isImage).sort()) {
  const src = join(photoSrc, file);
  const name = slug(file);
  const { width, height } = size(src);
  const top = Math.min(width, PHOTO_WIDTHS.at(-1));
  const widths = [...PHOTO_WIDTHS.filter((w) => w < top), top];

  for (const w of widths) {
    const out = join(photoOut, `${name}-${w}.webp`);
    if (!stale(src, out)) continue;
    magick([
      `${src}[0]`, "-auto-orient", "-strip",
      "-resize", `${w}x`,
      "-quality", "72", "-define", "webp:method=6",
      out,
    ]);
  }

  // Share cards are 1.91:1. Small originals stay at their own width rather
  // than being blown up past it.
  const ogWidth = Math.min(OG.width, width);
  const ogHeight = Math.round((ogWidth * OG.height) / OG.width);
  const og = join(photoOut, `${name}-og.jpg`);
  if (stale(src, og)) {
    magick([
      `${src}[0]`, "-auto-orient", "-strip",
      "-resize", `${ogWidth}x${ogHeight}^`,
      "-gravity", "center", "-extent", `${ogWidth}x${ogHeight}`,
      "-quality", "80", "-interlace", "Plane",
      og,
    ]);
  }

  photos[name] = {
    width: top,
    height: Math.round((height * top) / width),
    widths,
    og: { width: ogWidth, height: ogHeight },
  };
  console.log(`photo ${name}: ${widths.join(", ")}`);
}

const logos = {};
for (const file of readdirSync(logoSrc).filter(isImage).sort()) {
  const src = join(logoSrc, file);
  const name = slug(file);
  const { width, height } = size(src);
  const w = Math.min(width, LOGO_MAX_WIDTH);
  const out = join(logoOut, `${name}.webp`);
  if (stale(src, out)) {
    magick([
      `${src}[0]`, "-strip",
      "-resize", `${w}x`,
      "-quality", "90", "-define", "webp:alpha-quality=100",
      out,
    ]);
  }
  logos[name] = { width: w, height: Math.round((height * w) / width) };
  console.log(`logo ${name}: ${w}`);

  // Footers are dark, so every black logo also gets a white copy, unless a
  // hand-made white version exists.
  const whiteName = name.replace(/-black$/, "-white");
  if (whiteName !== name && !existsSync(join(logoSrc, `${whiteName}.webp`))) {
    const whiteOut = join(logoOut, `${whiteName}.webp`);
    if (stale(src, whiteOut)) {
      magick([
        `${src}[0]`, "-strip",
        "-resize", `${w}x`,
        "-channel", "RGB", "-negate", "+channel",
        "-quality", "90", "-define", "webp:alpha-quality=100",
        whiteOut,
      ]);
    }
    logos[whiteName] = logos[name];
    console.log(`logo ${whiteName}: ${w}`);
  }
}

// Each school's browser tab icon, in the school's own colours. A school whose
// logo still reads at 32px uses the logo; otherwise a race-plate monogram.
const FAVICONS = [
  { name: "prodirt", background: "#FF3131", logo: "prodirt-black" },
  { name: "driftr", background: "#1F56B3", plate: "DR", color: "#FFFFFF" },
  { name: "mototrip", background: "#FFFFFF", logo: "mototrip-black" },
];
const faviconOut = join(root, "public/favicons");
const plateFont = join(root, "public/fonts/barlow-condensed-800-italic.woff2");
mkdirSync(faviconOut, { recursive: true });

for (const icon of FAVICONS) {
  const master = join(faviconOut, `${icon.name}-512.png`);
  const tile = [
    "-size", "512x512", "xc:none",
    "-fill", icon.background, "-draw", "roundrectangle 0,0 511,511 96,96",
  ];
  const mark = icon.logo
    ? ["(", join(logoSrc, `${icon.logo}.webp`), "-trim", "+repage", "-resize", "450x", ")",
       "-gravity", "center", "-composite"]
    : ["-font", plateFont, "-fill", icon.color, "-pointsize", "360",
       "-gravity", "center", "-annotate", "+0+14", icon.plate];
  magick([...tile, ...mark, master]);
  magick([master, "-resize", "180x180", join(faviconOut, `${icon.name}-180.png`)]);
  magick([master, "-resize", "32x32", join(faviconOut, `${icon.name}-32.png`)]);
  magick([master, "-define", "icon:auto-resize=48,32,16", join(faviconOut, `${icon.name}.ico`)]);
  console.log(`favicon ${icon.name}`);
}

writeFileSync(manifestPath, `${JSON.stringify({ photos, logos }, null, 2)}\n`);
console.log(`wrote ${manifestPath}`);
