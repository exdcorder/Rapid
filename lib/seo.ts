import type { Metadata } from "next";
import { fillText, site } from "@/lib/data";

type PageKey = keyof typeof site.seo.pages;

/** Title, description, canonical URL and social preview for one page, from data/site.json. */
export function pageMetadata(key: PageKey, path: string): Metadata {
  const p = site.seo.pages[key];
  const title = fillText(p.title);
  const description = fillText(p.description);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: site.seo.ogTitle,
      description: fillText(site.seo.ogDescription),
      images: [{ url: site.seo.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: site.seo.ogTitle,
      description: fillText(site.seo.ogDescription),
      images: [site.seo.ogImage],
    },
  };
}
