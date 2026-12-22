import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button, Photo } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/shared";
import type { AssetKey } from "@/config/assets";

const photos: AssetKey[] = ["handWraps", "ringFlags", "medalAthlete", "cornerTeam"];
type Focus = { t: string; d: string; who: string; level: string; goals: string[]; gains: string[] };

export const generateMetadata = ({ params }: PageProps<"/[locale]/programs">) => pageMetadata(params, "/programs", "programs");

export default function Programs({ params }: PageProps<"/[locale]/programs">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("programs");
  const c = useTranslations("common");
  const n = useTranslations("nav");
  return (
    <>
      <PageJsonLd path="/programs" metaKey="programs" />
      <PageHero variant="full" image="cornerTeam" crumb={n("programs")} lines={list<string[]>("programs.hero.title")} text={t("hero.text")}>
        <Button href="/contact">{c("requestInfo")}</Button>
      </PageHero>

      <section className="on-light section">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-24">
          <h2 className="h-section">{t("intro.title")}</h2>
          <p className="lead muted self-end">{t("intro.p")}</p>
        </div>
        <div className="wrap mt-16">
          <ul className="grid border-l border-t border-line-light sm:grid-cols-2 lg:grid-cols-3">
            {list<string[]>("programs.goals").map((goal) => (
              <li key={goal} className="flex items-center justify-between gap-4 border-b border-r border-line-light p-6">
                <span className="h-item">{goal}</span><Icon name="bullseye" size={22} className="shrink-0 text-orange-ink" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-black">
        <div className="wrap">
          <h2 className="h-section">{t("programsTitle")}</h2>
          <p className="muted mt-4 max-w-xl">{root("home.programs.note")}</p>
          <div className="mt-16 grid gap-24">
            {list<Focus[]>("focus").map((f, i) => (
              <Reveal key={f.t}>
                <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <Photo id={photos[i]} sizes="(min-width: 1024px) 50vw, 100vw" caption className={i === 1 ? "!object-[50%_75%]" : ""} frameClassName="aspect-[4/3]" />
                  <div className={i % 2 ? "lg:order-first" : ""}>
                    <p aria-hidden="true" className="font-display text-7xl font-black leading-none text-orange">0{i + 1}</p>
                    <h3 className="h-section !text-[clamp(2.25rem,4vw,3.5rem)] mt-3">{f.t}</h3>
                    <p className="lead muted mt-4">{f.d}</p>
                    <dl className="mt-8 border-t border-line text-sm">
                      {([["who", f.who], ["level", f.level], ["goals", f.goals.join(" · ")], ["gains", f.gains.join(" · ")]] as const).map(([k, v]) => (
                        <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr]">
                          <dt className="eyebrow">{t(`labels.${k}`)}</dt><dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <Button href="/contact" variant="secondary" className="mt-8">{c("requestInfo")}</Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-light section">
        <div className="wrap">
          <h2 className="h-section">{t("method.title")}</h2>
          <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
            {list<{ t: string; d: string }[]>("programs.method.items").map((m, i) => (
              <li key={m.t} className="grid grid-cols-[4rem_1fr] border-t border-line-light py-6">
                <span aria-hidden="true" className="font-display text-4xl font-black text-orange-ink">0{i + 1}</span>
                <div><h3 className="h-item">{m.t}</h3><p className="muted mt-2 text-sm">{m.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section diag bg-graphite">
        <div className="wrap">
          <h2 className="h-section">{t("steps.title")}</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {list<{ t: string; d: string }[]>("programs.steps.items").map((s, i) => (
              <li key={s.t} className="border-l-4 border-orange pl-6">
                <p className="font-display text-2xl font-bold text-metal">0{i + 1}</p>
                <h3 className="h-block mt-2">{s.t}</h3>
                <p className="muted mt-3">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand lines={[t("cta")]} label={c("requestInfo")} />
    </>
  );
}
