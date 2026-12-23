import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button, Photo } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";
import { CtaBand, Faq } from "@/components/sections/shared";

export const generateMetadata = ({ params }: PageProps<"/[locale]/benefits">) => pageMetadata(params, "/benefits", "benefits");

export default function Benefits({ params }: PageProps<"/[locale]/benefits">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("benefits");
  const c = useTranslations("common");
  const n = useTranslations("nav");
  return (
    <>
      <PageJsonLd path="/benefits" metaKey="benefits" />
      <PageHero crumb={n("benefitsFull")} lines={list<string[]>("benefits.hero.title")} watermark="Box">
        <Button href="/contact" track="start_training_click">{c("start")}</Button>
      </PageHero>

      <section className="on-light section">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Photo id="ringFlags" sizes="(min-width: 1024px) 40vw, 100vw" caption className="!object-[35%_75%]" frameClassName="aspect-[3/4]" />
          <div className="self-center">
            <h2 className="h-section">{t("physical.title")}</h2>
            <p className="lead muted mt-5">{t("physical.p")}</p>
            <ul className="mt-10">
              {list<string[]>("benefits.physical.items").map((item) => (
                <li key={item} className="h-block flex items-center justify-between border-t-2 border-black py-4">{item}<Icon name="arrow-up-right" size={20} className="text-orange-ink" /></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="wrap">
          <h2 className="h-section max-w-3xl">{t("mental.title")}</h2>
          <p className="lead muted mt-5 max-w-xl">{t("mental.p")}</p>
          <p className="mt-14 flex flex-wrap gap-x-10 gap-y-3 font-display text-[clamp(2rem,10vw,2.5rem)] sm:text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-none">
            {list<string[]>("benefits.mental.items").map((item, i) => <span key={item} className={i % 2 ? "text-orange" : ""}>{item}</span>)}
          </p>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-section">{t("sporting.title")}</h2>
            <p className="lead muted mt-5">{t("sporting.p")}</p>
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {list<string[]>("benefits.sporting.items").map((item) => <li key={item} className="flex items-center gap-3 border-t border-line py-5 font-semibold"><Icon name="check-circle" className="shrink-0 text-orange" />{item}</li>)}
            </ul>
          </div>
          <Photo id="handWraps" sizes="(min-width: 1024px) 50vw, 100vw" caption frameClassName="aspect-[4/5]" />
        </div>
      </section>

      <section className="on-orange section">
        <div className="wrap grid gap-8 lg:grid-cols-2 lg:gap-24">
          <h2 className="h-section">{t("beginners.title")}</h2>
          <div>
            <p className="lead font-medium">{t("beginners.p")}</p>
            <Button href="/contact" variant="dark" className="mt-8">{c("askFirst")}</Button>
          </div>
        </div>
      </section>

      <section className="on-light section">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Icon name="shield-check" size={48} className="text-orange-ink" />
            <h2 className="h-section mt-6">{t("safety.title")}</h2>
            <p className="lead muted mt-5">{t("safety.p")}</p>
          </div>
          <ul>
            {list<{ t: string; d: string }[]>("benefits.safety.items").map((s) => (
              <li key={s.t} className="border-t border-line-light py-6"><h3 className="h-item">{s.t}</h3><p className="muted mt-2">{s.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap max-w-4xl">
          <h2 className="h-section mb-10">{t("faqTitle")}</h2>
          <Faq items={list<{ q: string; a: string }[]>("benefits.faq")} />
        </div>
      </section>

      <CtaBand lines={list<string[]>("benefits.cta")} label={c("start")} />
    </>
  );
}
