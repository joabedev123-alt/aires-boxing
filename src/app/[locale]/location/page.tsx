import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";
import { CopyAddressButton, MapEmbed } from "@/components/maps";
import { CtaBand, LocationDetails } from "@/components/sections/shared";
import { contact, location, site } from "@/config/site";

export const generateMetadata = ({ params }: PageProps<"/[locale]/location">) => pageMetadata(params, "/location", "location");

export default function LocationPage({ params }: PageProps<"/[locale]/location">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("locationPage");
  const c = useTranslations("common");
  const n = useTranslations("nav");
  return (
    <>
      <PageJsonLd path="/location" metaKey="location" />
      <PageHero crumb={n("location")} eyebrow={t("hero.eyebrow")} lines={list<string[]>("locationPage.hero.title")} text={t("hero.text")} watermark="UT">
        <Button href={location.googleUrl} icon="compass">{c("directions")}</Button>
        <Button href={contact.phoneHref} variant="secondary" icon="telephone">{c("call")}</Button>
      </PageHero>

      <section className="on-light section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="h-section">{t("info")}</h2>
            <p className="h-block mt-8">{site.name}</p>
            <p className="muted mt-1 font-semibold">Coach {site.coach}</p>
          </div>
          <LocationDetails />
        </div>
      </section>

      <section className="bg-graphite">
        <MapEmbed className="h-[380px] !border-x-0 lg:h-[560px]" />
        <div className="section">
          <div className="wrap">
            <h2 className="h-section mb-10">{t("directions")}</h2>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <Button href={location.googleUrl} icon="google" className="!min-h-20">{c("google")}</Button>
              <Button href={location.appleUrl} variant="secondary" icon="apple" className="!min-h-20">{c("apple")}</Button>
              <div className="grid [&_button]:min-h-20"><CopyAddressButton /></div>
              <Button href={contact.phoneHref} variant="secondary" icon="telephone" className="!min-h-20">{c("call")}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap">
          <h2 className="h-section">{t("nearby.title")}</h2>
          <p className="lead muted mt-5 max-w-2xl">{t("nearby.p")}</p>
          <ul className="mt-12 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {location.nearby.map((city) => <li key={city} className="h-item flex items-center gap-3 border-t border-line py-5"><Icon name="geo-alt" className="text-orange" />{city}</li>)}
          </ul>
        </div>
      </section>

      <section className="on-light section">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="h-section">{t("before.title")}</h2>
            <p className="lead muted mt-5">{t("before.p")}</p>
          </div>
          <ul>
            {list<string[]>("locationPage.before.items").map((item) => <li key={item} className="h-item flex items-center gap-4 border-t-2 border-black py-5"><Icon name="check-circle" size={22} className="text-orange-ink" />{item}</li>)}
          </ul>
        </div>
      </section>

      <CtaBand lines={list<string[]>("locationPage.cta")} label={c("contactCoach")} />
    </>
  );
}
