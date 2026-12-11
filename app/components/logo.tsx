import type { LogoName } from "~/data/types";
import { logoSource } from "~/lib/images";

type Props = {
  name: LogoName;
  /** Empty when a link around the logo already names it. */
  alt?: string;
  className?: string;
  priority?: boolean;
};

export default function Logo({ name, alt = "", className = "", priority = false }: Props) {
  const { src, width, height } = logoSource(name);
  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`object-contain ${className}`}
    />
  );
}

/** The Offroad Academies mark, for spaces too narrow for the wordmark. */
export function OraMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 68 30.2"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M67.51 8.69A6.21 6.21 0 0 0 61.68 0.3L51.98 0.3L17.99 23.58A2.6 2.6 0 0 1 14.07 20.56L18.31 8.69A3 3 0 0 1 21.14 6.7L37.97 6.7A0.6 0.6 0 0 0 38.3 6.6L47.49 0.3L13.12 0.3A6.5 6.5 0 0 0 7.09 4.39L0.45 20.99A6.5 6.5 0 0 0 6.48 29.9L19.07 29.9L51.3 7.83A1.8 1.8 0 0 1 53.96 10.06L48.58 21.85A3.5 3.5 0 0 1 45.39 23.9L32.82 23.9A0.6 0.6 0 0 0 32.48 24L23.87 29.9L54.73 29.9A7 7 0 0 0 61.28 25.35Z" />
    </svg>
  );
}
