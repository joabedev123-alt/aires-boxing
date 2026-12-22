import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button, Photo } from "@/components/ui";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SiteForm } from "@/components/forms/SiteForm";
import { mailConfigured } from "@/lib/mail-status";

const icons: IconName[] = ["shield-check", "trophy", "people", "award", "person-check", "lightning-charge"];

export const generateMetadata = ({ params }: PageProps<"/[locale]/partnerships">) => pageMetadata(params, "/partnerships", "partnerships");

export default function Partnerships({ params }: PageProps<"/[locale]/partnerships">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("partnershipsPage");
  const n = useTranslations("nav");
  const types = list<string[]>("partnershipsPage.types.items");
  return (
    <>
      <PageJsonLd path="/partnerships" metaKey="partnerships" />
      <PageHero variant="split" image="eventHandshake" crumb={n("partnerships")} lines={list<string[]>("partnershipsPage.hero.title")}>
        <Button href="#partnership-form">{t("submit")}</Button>
      </PageHero>

      <section className="on-light section">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-24">
          <h2 className="h-section">{t("collab.title")}</h2>
          <p className="lead muted self-end">{t("collab.p")}</p>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap">
          <h2 className="h-section">{t("types.title")}</h2>
          <ul className="mt-12 border-t border-line">
            {types.map((type, i) => (
              <li key={type} className="flex items-center justify-between gap-6 border-b border-line py-6">
                <span className="h-block">{type}</span><Icon name={icons[i]} size={30} className="shrink-0 text-orange" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[7fr_5fr]">
          <Photo id="korea" sizes="(min-width: 1024px) 58vw, 100vw" caption frameClassName="aspect-[16/10]" />
          <div>
            <h2 className="h-section">{t("background.title")}</h2>
            <p className="lead muted mt-5">{t("background.p")}</p>
          </div>
        </div>
      </section>

      <section id="partnership-form" className="section bg-black">
        <div className="wrap max-w-4xl">
          <h2 className="h-section mb-10">{t("formTitle")}</h2>
          <SiteForm kind="partnerships" submitLabel={t("submit")} interests={types} available={mailConfigured()} />
        </div>
      </section>
    </>
  );
}
