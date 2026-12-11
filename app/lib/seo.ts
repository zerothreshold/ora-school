import type { MetaDescriptor } from "@remix-run/node";
import type { Shell } from "./academy.server";

type Image = { url: string; width: number; height: number; alt: string };

type Page = {
  /** Page title without the academy name. Omit on the home page's brand-only title. */
  title: string;
  description: string;
  /** Path from the site root, starting with "/". */
  path: string;
  image?: Image;
  keywords?: readonly string[];
  noindex?: boolean;
};

/** Title, description, canonical link and share card tags for one page. */
export function seo(shell: Shell | undefined, page: Page): MetaDescriptor[] {
  if (!shell) return [{ title: page.title }];
  const url = new URL(page.path, shell.origin).toString();
  const title = `${page.title} | ${shell.name}`;

  const tags: (MetaDescriptor | false | undefined)[] = [
    { title },
    { name: "description", content: page.description },
    page.keywords?.length
      ? { name: "keywords", content: page.keywords.join(", ") }
      : undefined,
    {
      name: "robots",
      content: page.noindex ? "noindex" : "index, follow, max-image-preview:large",
    },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: shell.name },
    { property: "og:locale", content: "en_IN" },
    { property: "og:title", content: title },
    { property: "og:description", content: page.description },
    { property: "og:url", content: url },
    { name: "twitter:card", content: page.image ? "summary_large_image" : "summary" },
  ];

  if (page.image) {
    tags.push(
      { property: "og:image", content: page.image.url },
      { property: "og:image:width", content: String(page.image.width) },
      { property: "og:image:height", content: String(page.image.height) },
      { property: "og:image:alt", content: page.image.alt },
    );
  }

  return tags.filter((tag): tag is MetaDescriptor => Boolean(tag));
}

/** The root loader's data, from inside a route's meta function. */
export function shellFrom(matches: readonly { id: string; data: unknown }[]) {
  return matches.find((match) => match.id === "root")?.data as Shell | undefined;
}
