import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { useTranslations as useNav } from "next-intl";
import { Gallery } from "@/components/gallery/Gallery";
import { CtaBand } from "@/components/sections/shared";
import { gallery } from "@/config/assets";

export const generateMetadata = ({ params }: PageProps<"/[locale]/gallery">) => pageMetadata(params, "/gallery", "gallery");

export default function GalleryPage({ params }: PageProps<"/[locale]/gallery">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const n = useNav("nav");
  const c = useNav("common");
  return (
    <>
      <PageJsonLd path="/gallery" metaKey="gallery" />
      <PageHero crumb={n("gallery")} lines={list<string[]>("galleryPage.hero.title")} watermark="Round" />
      <section className="section bg-graphite">
        <div className="wrap">
          <h2 className="sr-only">{n("gallery")}</h2>
          <Gallery items={gallery} filters />
        </div>
      </section>
      <CtaBand lines={list<string[]>("galleryPage.cta")} label={c("contactUs")} />
    </>
  );
}
