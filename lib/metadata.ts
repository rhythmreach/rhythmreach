import type { Metadata } from "next";
import { site } from "@/content/site";

/** Title, description, canonical link and social preview for an inner page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const social = `${title} | ${site.name}`;
  const image = "/opengraph-image";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: path, title: social, description, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: social, description, images: [image] },
  };
}
