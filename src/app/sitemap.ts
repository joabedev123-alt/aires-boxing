import type { MetadataRoute } from "next";
import { pages } from "@/config/site";
import { routing } from "@/i18n/routing";
import { alternates, url } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) =>
    routing.locales.map((locale) => ({ url: url(path, locale), alternates: { languages: alternates(path) } })),
  );
}
