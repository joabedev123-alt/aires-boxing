import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { siteUrl, type PagePath } from "@/config/site";

export const url = (path: PagePath, locale: string) => `${siteUrl}${getPathname({ href: path || "/", locale })}`.replace(/\/$/, "");

export const alternates = (path: PagePath) => ({
  ...Object.fromEntries(routing.locales.map((l) => [l, url(path, l)])),
  "x-default": url(path, routing.defaultLocale),
});

export async function pageMetadata(params: Promise<{ locale: string }>, path: PagePath, key: string): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: `meta.${key}` });
  const title = t("title");
  const description = t("description");
  const image = { url: "/images/og.jpg", width: 1200, height: 630, alt: "Aires Boxing" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url(path, locale), languages: alternates(path) },
    openGraph: { title, description, url: url(path, locale), siteName: "Aires Boxing", locale: locale === "es" ? "es_US" : "en_US", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
