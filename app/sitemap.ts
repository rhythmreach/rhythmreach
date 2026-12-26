import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Add each page here as it is built. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, priority: 1 }];
}
