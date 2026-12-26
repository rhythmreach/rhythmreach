import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Add each page here as it is built. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/contact"].map((path) => ({ url: site.url + path, priority: path ? 0.8 : 1 }));
}
