import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button, Lines, Photo } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/gallery/Gallery";
import { gallery } from "@/config/assets";

export const generateMetadata = ({ params }: PageProps<"/[locale]/career">) => pageMetadata(params, "/career", "career");

export default function Career({ params }: PageProps<"/[locale]/career">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("career");
  const n = useTranslations("nav");
  return (
    <>
      <PageJsonLd path="/career" metaKey="career" />
      <PageHero crumb={n("career")} lines={list<string[]>("career.hero.title")} text={t("hero.text")} accentClass="text-gold" watermark="1999" />

      <section className="on-light section">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-24">
          <h2 className="h-section">{t("journey.title")}</h2>
          <div>{list<string[]>("career.journey.p").map((p) => <p key={p} className="lead muted mb-5">{p}</p>)}</div>
        </div>
      </section>

      <section id="medals" className="section border-t border-gold/30 bg-black">
        <div className="wrap">
          <p className="eyebrow !text-gold">{t("medals.eyebrow")}</p>
          <h2 className="h-section mt-4"><Lines lines={list<string[]>("career.medals.title")} /></h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <figure className="m-0 border-l-4 border-gold pl-6 md:pl-8">
              <blockquote>
                {list<string[]>("career.medals.story").map((p) => <p key={p} className="lead mb-5">{p}</p>)}
              </blockquote>
              <figcaption className="eyebrow !text-gold">{t("medals.by")}</figcaption>
              <div className="mt-10"><Photo id="robsonCoach" sizes="(min-width: 1024px) 50vw, 100vw" caption frameClassName="aspect-square max-w-xl" /></div>
            </figure>
            <ul className="self-start border-t border-gold/40">
              {list<{ y: string; place: string; medal: string; name: string }[]>("career.medals.list").map((m) => (
                <li key={m.name} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-gold/40 py-5">
                  <span className="font-display text-3xl font-black text-gold">{m.y}</span>
                  <div>
                    <h3 className="h-item">{m.name}</h3>
                    <p className="muted mt-1 text-sm">{m.medal} · {m.place}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-16">
            <Gallery items={gallery.filter((g) => g.category === "medals" && g.key !== "robsonCoach")} />
          </div>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap">
          <p className="eyebrow !text-gold">1999 — Winnipeg</p>
          <h2 className="h-section mt-4">{t("archive.title")}</h2>
          <p className="lead muted mt-5 max-w-2xl">{t("archive.p")}</p>
          <Reveal className="mx-auto mt-12 max-w-[1149px] border border-gold/40 p-2 md:p-4">
            <Photo id="panAm" sizes="(min-width: 1200px) 1150px, 100vw" caption frameClassName="aspect-[1149/748]" />
          </Reveal>
        </div>
      </section>

      <section className="on-light section">
        <div className="wrap grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-5"><Photo id="teamReception" sizes="(min-width: 768px) 40vw, 100vw" caption frameClassName="aspect-[3/4]" /></div>
          <div className="md:col-span-6 md:col-start-7">
            <h2 className="h-section">{t("brazil.title")}</h2>
            <p className="lead muted mt-5">{t("brazil.p")}</p>
            <div className="mt-10 max-w-sm"><Photo id="portrait" sizes="384px" caption frameClassName="aspect-square" /></div>
          </div>
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="wrap">
          <h2 className="h-section">{t("international.title")}</h2>
          <p className="lead muted mt-5">{t("international.p")}</p>
          <div className="mt-12 grid gap-x-4 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-12"><Photo id="korea" sizes="100vw" caption frameClassName="aspect-[16/9]" /></div>
            <div className="md:col-span-7"><Photo id="eventHandshake" sizes="(min-width: 768px) 58vw, 100vw" caption frameClassName="aspect-square" /></div>
            <div className="md:col-span-5 md:pt-24"><Photo id="championships2019" sizes="(min-width: 768px) 42vw, 100vw" caption frameClassName="aspect-[3/4]" /></div>
          </div>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Photo id="handWraps" sizes="(min-width: 1024px) 50vw, 100vw" caption frameClassName="aspect-[3/4]" />
          <div className="self-center">
            <h2 className="h-section">{t("development.title")}</h2>
            <p className="lead muted mt-5">{t("development.p")}</p>
            <div className="mt-10"><Photo id="twoMedalists" sizes="(min-width: 1024px) 45vw, 100vw" caption frameClassName="aspect-[3/2]" /></div>
          </div>
        </div>
      </section>

      <section className="section border-y border-gold/30 bg-black">
        <div className="wrap max-w-4xl">
          <h2 className="h-section">{t("timeline.title")}</h2>
          <ol className="mt-12 border-l border-gold/50">
            {list<{ y: string; t: string; d: string }[]>("career.timeline.items").map((item) => (
              <li key={item.y} className="relative pb-12 pl-8 md:pl-12">
                <span aria-hidden="true" className="absolute -left-1.5 top-3 size-3 rotate-45 bg-gold" />
                <p className="font-display text-6xl font-black leading-none text-gold">{item.y}</p>
                <h3 className="h-item mt-3">{item.t}</h3>
                <p className="muted mt-2">{item.d}</p>
              </li>
            ))}
          </ol>
          <p className="muted text-xs">{t("timeline.note")}</p>
        </div>
      </section>

      <section className="on-light section">
        <div className="wrap">
          <h2 className="h-section mb-10">{t("galleryTitle")}</h2>
          <Gallery items={gallery.filter((g) => g.category === "career" || g.key === "championshipPress" || g.key === "eventEvening")} />
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="wrap">
          <h2 className="h-section"><Lines lines={list<string[]>("career.cta")} accent={2} /></h2>
          <Button href="/contact" className="mt-10" track="start_training_click">{t("ctaButton")}</Button>
        </div>
      </section>
    </>
  );
}
