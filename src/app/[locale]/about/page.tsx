import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button, Lines, Photo } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/shared";

export const generateMetadata = ({ params }: PageProps<"/[locale]/about">) => pageMetadata(params, "/about", "about");

export default function About({ params }: PageProps<"/[locale]/about">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("about");
  const c = useTranslations("common");
  const n = useTranslations("nav");
  return (
    <>
      <PageJsonLd path="/about" metaKey="about" />
      <PageHero variant="split" image="portrait" crumb={n("coach")} eyebrow={t("hero.eyebrow")} lines={list<string[]>("about.hero.title")} text={t("hero.text")}>
        <Button href="/contact" track="start_training_click">{c("startJourney")}</Button>
      </PageHero>

      <section className="on-light section">
        <div className="wrap grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-24">
          <div>
            <h2 className="h-section">{t("bio.title")}</h2>
            {list<string[]>("about.bio.p").map((p) => <p key={p} className="lead muted mt-6">{p}</p>)}
          </div>
          <dl>
            {list<{ k: string; v: string }[]>("about.bio.facts").map((f) => (
              <div key={f.k} className="border-t-4 border-black py-6">
                <dt className="font-display text-6xl font-black uppercase leading-none">{f.k}</dt>
                <dd className="muted mt-2 text-sm font-semibold uppercase tracking-widest">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[5fr_7fr]">
          <div>
            <span aria-hidden="true" className="slash !bg-gold" />
            <h2 className="h-section mt-6">{t("olympic.title")}</h2>
            <p className="lead muted mt-6">{t("olympic.p")}</p>
          </div>
          <Reveal><Photo id="twoMedalists" sizes="(min-width: 1024px) 58vw, 100vw" caption frameClassName="aspect-[3/2]" /></Reveal>
        </div>
      </section>

      <section className="bg-graphite">
        <div className="grid lg:grid-cols-2">
          <Photo id="korea" sizes="(min-width: 1024px) 50vw, 100vw" frameClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]" />
          <div className="section px-5 md:px-12 lg:px-20">
            <h2 className="h-section">{t("international.title")}</h2>
            <p className="lead muted mt-6">{t("international.p")}</p>
            <p className="muted mt-6 border-l-2 border-orange pl-3 text-xs">{root("photos.korea.caption")}</p>
          </div>
        </div>
      </section>

      <section className="on-orange section">
        <div className="wrap">
          <h2 className="eyebrow !text-black">{t("philosophy.title")}</h2>
          <p className="mt-6 font-display text-[clamp(3rem,9vw,8rem)] font-black uppercase leading-[0.9]">
            <Lines lines={list<{ t: string }[]>("home.philosophy.items").map((i) => `${i.t}.`)} />
          </p>
          <p className="lead mt-6 max-w-xl font-medium">{t("philosophy.p")}</p>
        </div>
      </section>

      <section className="on-light section">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Photo id="handWraps" sizes="(min-width: 1024px) 40vw, 100vw" caption frameClassName="aspect-[4/5]" />
          <div className="self-center">
            <h2 className="h-section">{t("guidance.title")}</h2>
            {list<string[]>("about.guidance.p").map((p) => <p key={p} className="lead muted mt-6">{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap">
          <h2 className="h-section mb-12">{t("docTitle")}</h2>
          <div className="grid gap-x-4 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-5"><Photo id="teamReception" sizes="(min-width: 768px) 42vw, 100vw" caption frameClassName="aspect-[3/4]" /></div>
            <div className="md:col-span-7 md:pt-24"><Photo id="cornerTeam" sizes="(min-width: 768px) 58vw, 100vw" caption frameClassName="aspect-[4/3]" /></div>
          </div>
        </div>
      </section>

      <CtaBand lines={[t("cta")]} label={c("startJourney")} />
    </>
  );
}
