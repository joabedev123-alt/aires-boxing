import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button, Photo } from "@/components/ui";
import { MapEmbed, CopyAddressButton } from "@/components/maps";
import { CtaBand, LocationDetails } from "@/components/sections/shared";
import { location } from "@/config/site";

export const generateMetadata = ({ params }: PageProps<"/[locale]/gym">) => pageMetadata(params, "/gym", "gym");

export default function Gym({ params }: PageProps<"/[locale]/gym">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("gym");
  const c = useTranslations("common");
  const n = useTranslations("nav");
  return (
    <>
      <PageJsonLd path="/gym" metaKey="gym" />
      <PageHero crumb={n("facility")} lines={list<string[]>("gym.hero.title")} text={t("hero.text")} watermark="Sandy">
        <Button href="/location">{t("plan")}</Button>
      </PageHero>

      <section className="on-light section">
        <div className="wrap grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-24">
          <div>
            <h2 className="h-section">{t("env.title")}</h2>
            {list<string[]>("gym.env.p").map((p) => <p key={p} className="lead muted mt-6">{p}</p>)}
          </div>
          <div className="border-y-8 border-black py-8">
            <p className="eyebrow">{c("venue")}</p>
            <p className="h-block mt-3">{location.venue}</p>
            <address className="muted mt-4 not-italic">{location.full}</address>
            <p className="muted mt-2 text-xs">{c("confirmNote")}</p>
          </div>
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Photo id="medalAthlete" sizes="(min-width: 1024px) 50vw, 100vw" caption frameClassName="aspect-[4/3]" />
          <div>
            <h2 className="h-section">{t("coaching.title")}</h2>
            <p className="lead muted mt-6">{t("coaching.p")}</p>
            <Button href="/about" variant="secondary" className="mt-8">{c("meetCoach")}</Button>
          </div>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap">
          <h2 className="h-section">{t("floor")}</h2>
          <p className="muted mt-4 max-w-xl text-sm">{t("floorNote")}</p>
          <div className="mt-10 grid gap-x-4 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-8"><Photo id="ringFlags" sizes="(min-width: 768px) 66vw, 100vw" caption frameClassName="aspect-[4/3]" /></div>
            <div className="md:col-span-4 md:pt-20"><Photo id="cornerTeam" sizes="(min-width: 768px) 33vw, 100vw" caption frameClassName="aspect-[3/4]" /></div>
          </div>
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr]">
          <div>
            <h2 className="h-section mb-8">{t("visit.title")}</h2>
            <LocationDetails />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Button href={location.googleUrl} icon="compass">{c("directions")}</Button>
              <CopyAddressButton />
            </div>
          </div>
          <MapEmbed className="h-80 lg:h-full lg:min-h-[480px]" />
        </div>
      </section>

      <CtaBand lines={list<string[]>("gym.cta")} label={c("contactCoach")} />
    </>
  );
}
