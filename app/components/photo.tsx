import type { Photo as PhotoData } from "~/data/types";
import { photoSources } from "~/lib/images";

type Props = {
  photo: PhotoData;
  /** The width the photo takes on screen, as a sizes attribute. */
  sizes: string;
  /** For the photo at the top of the page: load it first, never lazily. */
  priority?: boolean;
  /** For photos likely on screen at load: never lazily, but no head start. */
  eager?: boolean;
  className?: string;
};

export default function Photo({ photo, sizes, priority = false, eager = false, className }: Props) {
  const { src, srcSet, width, height } = photoSources(photo.name);
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={photo.alt}
      loading={priority || eager ? "eager" : "lazy"}
      decoding="async"
      // React 18 does not know fetchPriority yet, so pass the raw attribute.
      {...(priority ? { fetchpriority: "high" } : {})}
      style={{
        objectPosition: photo.position,
        // Inline, so it wins over the object-cover every frame sets.
        ...(photo.contain && { objectFit: "contain", backgroundColor: photo.contain.background }),
      }}
      className={className}
    />
  );
}
