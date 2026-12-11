import images from "~/data/images.json";
import type { LogoName, PhotoName } from "~/data/types";

// Reads the manifest scripts/build-images.mjs writes, so every <img> gets a
// real srcset and its true width and height.

export function photoSources(name: PhotoName) {
  const { width, height, widths } = images.photos[name];
  const url = (w: number) => `/images/photos/${name}-${w}.webp`;
  // The plain src is for the rare browser that ignores srcset.
  const fallback = widths.find((w) => w >= 800) ?? widths[widths.length - 1];
  return {
    src: url(fallback),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", "),
    width,
    height,
  };
}

/** The JPEG share card for a photo, for og:image and JSON-LD. */
export function shareImage(name: PhotoName, origin: string) {
  const { og } = images.photos[name];
  return { url: `${origin}/images/photos/${name}-og.jpg`, ...og };
}

export function logoSource(name: LogoName) {
  return { src: `/images/logos/${name}.webp`, ...images.logos[name] };
}
