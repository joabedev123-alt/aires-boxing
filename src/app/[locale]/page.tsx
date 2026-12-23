import { use } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { assets, type AssetKey } from "@/config/assets";
import { contact, location, site } from "@/config/site";
import { Button, Lines, Photo, TextLink } from "@/components/ui";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/gallery/Gallery";
import { CopyAddressButton, MapEmbed } from "@/components/maps";
import { Faq, LocationDetails } from "@/components/sections/shared";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = ({ params }: PageProps<"/[locale]">) => pageMetadata(params, "", "home");

const programPhotos: AssetKey[] = ["cornerTeam", "medalAthlete", "teamReception", "twoMedalists"];

export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("home");
  const c = useTranslations("common");
  const p = useTranslations("photos");
  const list = <T,>(key: string) => t.raw(key) as T;
  const root = useTranslations();
  const focus = root.raw("focus") as { t: string; d: string }[];
  const benefits = root.raw("benefitList") as { i: IconName; t: string; d: string }[];
  const faq = root.raw("faq") as { q: string; a: string }[];

  return (
    <>
      <PageJsonLd path="" metaKey="home" />

      {/* 01 — Hero */}
      <section id="hero" className="relative isolate flex overflow-hidden pb-14 pt-[34svh] lg:min-h-[max(780px,90svh)] lg:items-center lg:pb-24 lg:pt-32">
        <div className="absolute inset-x-0 top-0 -z-20 h-[58svh] lg:inset-y-0 lg:left-[24%] lg:h-full">
          <Image src={assets.ringFlags.src} alt={p("ringFlags.alt")} fill preload sizes="(min-width: 1024px) 85vw, 100vw" className="object-cover" style={{ objectPosition: "50% 70%" }} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,8,8,.55)_0,rgba(8,8,8,.1)_16svh,rgba(8,8,8,.45)_32svh,rgba(8,8,8,.88)_42svh,#080808_58svh)] lg:bg-[linear-gradient(90deg,#080808_0%,#080808_24%,rgba(8,8,8,.82)_42%,rgba(8,8,8,.25)_75%,rgba(8,8,8,.1)_100%)]" />
        <div aria-hidden="true" className="diag pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-4 right-0 -z-10 hidden font-display text-[17vw] font-black leading-none text-white/[0.07] lg:block">BOXING</span>

        <div className="wrap">
          <p className="eyebrow mb-5">{t("hero.eyebrow")}</p>
          <h1 className="h-hero">
            <Lines lines={[t("hero.l1"), t("hero.l2")]} accent={1} />
            <span className="mt-3 block"><Lines lines={[t("hero.l3"), t("hero.l4")]} /></span>
          </h1>
          <p className="lead mt-6 max-w-xl text-[#d4d4d4]">{t("hero.text")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" track="start_training_click">{c("startJourney")}</Button>
            <Button href="/location" variant="secondary" icon="compass">{c("directions")}</Button>
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-metal">{t("hero.line")}</p>
        </div>
        <a href="#authority" className="absolute bottom-6 right-20 hidden items-center gap-2 text-xs font-bold uppercase tracking-widest lg:flex">{c("scroll")}<Icon name="chevron-down" className="text-orange motion-safe:animate-bounce" /></a>
      </section>

      {/* 02 — Autoridade */}
      <section id="authority" className="border-y border-line bg-graphite">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {list<{ big: string; unit: string; label: string }[]>("authority").map((item, i) => (
            <li key={item.label} className={`min-w-0 border-line py-8 pr-4 lg:py-10 ${i % 2 ? "border-l pl-5" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i ? "lg:border-l lg:pl-8" : ""}`}>
              <p className="font-display text-[clamp(1.75rem,9vw,2.5rem)] font-black uppercase leading-none md:text-6xl lg:text-5xl xl:text-6xl">
                <span className={i === 0 ? "text-orange" : ""}>{item.big}</span> <span className="text-2xl md:text-3xl">{item.unit}</span>
              </p>
              <p className="mt-2 hyphens-auto break-words text-[0.6875rem] font-semibold uppercase tracking-wide text-metal sm:text-xs sm:tracking-widest">{item.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 03 — Treinador */}
      <section id="coach" className="on-light section">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative mx-auto w-full max-w-[540px]">
            <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-2/3 w-2/3 bg-orange" />
            <Photo id="coachWorlds" sizes="(min-width: 1024px) 540px, 100vw" frameClassName="aspect-[4/5] z-10" />
            <p className="relative z-10 ml-auto -mt-8 w-fit bg-black px-5 py-3 font-display text-2xl font-extrabold uppercase text-offwhite">{site.coach}</p>
          </Reveal>
          <div>
            <p className="eyebrow">{t("coach.eyebrow")}</p>
            <h2 className="h-section mt-5"><Lines lines={list<string[]>("coach.title")} /></h2>
            {list<string[]>("coach.p").map((text) => <p key={text} className="muted mt-5 leading-relaxed">{text}</p>)}
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {list<string[]>("coach.points").map((point) => (
                <li key={point} className="flex items-center gap-3 border-t border-line-light py-4 text-sm font-semibold"><Icon name="check-circle" className="shrink-0 text-orange-ink" />{point}</li>
              ))}
            </ul>
            <TextLink href="/about" className="mt-6">{c("discoverStory")}</TextLink>
          </div>
        </div>
      </section>

      {/* 04 — Programas */}
      <section id="programs" className="section bg-black">
        <div className="wrap">
          <div className="grid items-end gap-8 lg:grid-cols-[3fr_2fr]">
            <div>
              <p className="eyebrow">{t("programs.eyebrow")}</p>
              <h2 className="h-section mt-5"><Lines lines={list<string[]>("programs.title")} accent={1} /></h2>
            </div>
            <p className="lead muted">{t("programs.text")}</p>
          </div>
          <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4">
            {focus.map((item, i) => (
              <li key={item.t} className={`w-[78%] shrink-0 snap-start sm:w-auto ${i % 2 ? "xl:mt-16" : ""}`}>
                <Link href="/programs" className="zoom group relative block aspect-[3/4]">
                  <Photo id={programPhotos[i]} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" frameClassName="aspect-[3/4]" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 block p-5">
                    <span className="block font-display text-xl font-bold text-orange">0{i + 1}</span>
                    <span className="mt-1 block font-display text-3xl font-extrabold uppercase leading-none">{item.t}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-[#d4d4d4]">{item.d}</span>
                    <span aria-hidden="true" className="mt-4 flex items-center justify-between">
                      <span className="h-0.5 w-10 bg-orange transition-all duration-300 group-hover:w-3/4" />
                      <Icon name="arrow-right" className="text-orange transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="muted max-w-md text-sm">{t("programs.note")}</p>
            <Button href="/programs" variant="secondary">{c("explorePrograms")}</Button>
          </div>
        </div>
      </section>

      {/* 05 — Benefícios */}
      <section id="benefits" className="section bg-graphite">
        <div className="wrap grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">{t("benefits.eyebrow")}</p>
            <h2 className="h-section mt-5"><Lines lines={list<string[]>("benefits.title")} accent={1} /></h2>
            <p className="lead muted mt-6">{t("benefits.text")}</p>
            <Button href="/benefits" variant="secondary" className="mt-8">{t("benefits.cta")}</Button>
          </div>
          <ul className="border-t border-line">
            {benefits.map((b) => (
              <li key={b.t} className="border-b border-line">
                <Reveal className="grid grid-cols-[3rem_1fr] gap-4 py-7 md:grid-cols-[4rem_1fr_1fr] md:items-center">
                  <Icon name={b.i} size={30} className="text-orange" />
                  <h3 className="h-item">{b.t}</h3>
                  <p className="muted col-start-2 text-sm leading-relaxed md:col-start-3">{b.d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06 — Iniciantes */}
      <section id="beginners" className="relative isolate overflow-hidden py-24 lg:py-40">
        <div className="absolute inset-0 -z-20 lg:left-[35%]">
          <Image src={assets.handWraps.src} alt={p("handWraps.alt")} fill sizes="(min-width: 1024px) 65vw, 100vw" className="object-cover" style={{ objectPosition: "50% 38%" }} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-black/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,#080808_35%,rgba(8,8,8,.75)_55%,rgba(8,8,8,.1))]" />
        <div className="wrap">
          <div className="max-w-xl">
            <h2 className="h-section"><Lines lines={list<string[]>("beginners.title")} accent={2} /></h2>
            <p className="lead mt-6 text-[#d4d4d4]">{t("beginners.text")}</p>
            <ul className="mt-8 grid gap-3">
              {list<string[]>("beginners.points").map((point) => <li key={point} className="flex items-center gap-3 font-semibold"><Icon name="arrow-right" className="text-orange" />{point}</li>)}
            </ul>
            <Button href="/contact" track="start_training_click" className="mt-10">{c("askFirst")}</Button>
          </div>
        </div>
      </section>

      {/* 07 — Filosofia */}
      <section id="philosophy" className="on-light section">
        <div className="wrap">
          <p className="eyebrow">{t("philosophy.eyebrow")}</p>
          <h2 className="h-section mt-5 flex flex-wrap gap-x-[0.25em]">{list<string[]>("philosophy.title").map((w) => <span key={w}>{w}</span>)}</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {list<{ t: string; d: string }[]>("philosophy.items").map((item, i) => (
              <li key={item.t} className="border-t-4 border-black pt-6">
                <p aria-hidden="true" className="font-display text-7xl font-black leading-none text-orange-ink">0{i + 1}</p>
                <h3 className="h-block mt-4">{item.t}</h3>
                <p className="muted mt-3 leading-relaxed">{item.d}</p>
              </li>
            ))}
          </ol>
          <Reveal className="mt-14">
            <Photo id="korea" sizes="(min-width: 1400px) 1240px, 100vw" caption frameClassName="aspect-[16/9] md:aspect-[21/9]" />
          </Reveal>
          <Button href="/about" variant="outline-dark" className="mt-10">{c("meetCoach")}</Button>
        </div>
      </section>

      {/* 08 — Local de treino */}
      <section id="facility" className="section bg-black">
        <div className="wrap grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <p className="eyebrow">{t("facility.eyebrow")}</p>
            <h2 className="h-section mt-5"><Lines lines={list<string[]>("facility.title")} accent={1} /></h2>
            <p className="lead muted mt-6 max-w-xl">{t("facility.text")}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/gym">{t("facility.cta")}</Button>
              <Button href="/location" variant="secondary" icon="compass">{c("directions")}</Button>
            </div>
          </div>
          {/* Cordas do ringue + endereço (sem fotos do local ainda confirmadas) */}
          <div className="relative flex flex-col justify-center border-x-8 border-surface py-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-between py-2">
              {["bg-orange", "bg-line", "bg-offwhite/30", "bg-line"].map((color, i) => <span key={i} className={`h-1 ${color}`} />)}
            </div>
            <div className="relative bg-black px-6 py-6">
              <p className="eyebrow">{c("venue")}</p>
              <p className="h-block mt-3">{location.venue}</p>
              <address className="muted mt-4 not-italic">{location.full}</address>
              <p className="muted mt-2 text-xs">{c("confirmNote")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 09 — Legado */}
      <section id="legacy" className="section border-t border-gold/30 bg-black">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <p className="eyebrow !text-gold">{t("legacy.eyebrow")}</p>
              <h2 className="h-section mt-5"><Lines lines={list<string[]>("legacy.title")} /></h2>
              <p className="lead muted mt-6">{t("legacy.text")}</p>
              <Button href="/career" variant="secondary" className="mt-8">{t("legacy.cta")}</Button>
            </div>
            <Reveal className="relative">
              <p aria-hidden="true" className="font-display text-[clamp(6rem,16vw,14rem)] font-black leading-[0.75] text-gold">1999</p>
              <div className="relative border border-gold/40 p-2"><Photo id="panAm" sizes="(min-width: 1024px) 55vw, 100vw" caption frameClassName="aspect-[3/2]" /></div>
            </Reveal>
          </div>
          <ol className="mt-16 grid border-t border-gold/40 md:grid-cols-3">
            {list<{ y: string; t: string }[]>("legacy.timeline").map((item) => (
              <li key={item.y} className="relative py-6 pr-6">
                <span aria-hidden="true" className="absolute -top-1.5 left-0 size-3 rotate-45 bg-gold" />
                <p className="font-display text-3xl font-extrabold uppercase text-gold">{item.y}</p>
                <p className="muted mt-1 text-sm">{item.t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10 — Galeria */}
      <section id="gallery" className="on-light section">
        <div className="wrap">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">{t("gallery.eyebrow")}</p>
              <h2 className="h-section mt-5"><Lines lines={list<string[]>("gallery.title")} /></h2>
            </div>
            <Button href="/gallery" variant="outline-dark">{c("viewGallery")}</Button>
          </div>
          <Gallery items={[
            { key: "championships2019", category: "international" }, { key: "eventHandshake", category: "international" },
            { key: "painting", category: "career" }, { key: "championshipPress", category: "international" }, { key: "eventEvening", category: "international" },
          ]} />
        </div>
      </section>

      {/* 11 — Localização */}
      <section id="location" className="section bg-graphite">
        <div className="wrap">
          <p className="eyebrow">{t("location.eyebrow")}</p>
          <h2 className="h-section mt-5"><Lines lines={list<string[]>("location.title")} accent={2} /></h2>
          <p className="lead muted mt-6 max-w-2xl">{t("location.text")}</p>
          <div className="mt-12 grid gap-10 lg:grid-cols-[5fr_7fr]">
            <div>
              <LocationDetails />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Button href={location.googleUrl} icon="google">Google Maps</Button>
                <Button href={location.appleUrl} variant="secondary" icon="apple">Apple Maps</Button>
                <CopyAddressButton />
                <Button href={contact.phoneHref} variant="secondary" icon="telephone">{c("call")}</Button>
              </div>
            </div>
            <MapEmbed className="h-80 md:h-[360px] lg:h-full lg:min-h-[460px]" />
          </div>
          <p className="muted mt-10 border-t border-line pt-6 text-sm">{t("location.nearby")}: {location.nearby.join(" · ")}.</p>
        </div>
      </section>

      {/* 12 — FAQ */}
      <section id="faq" className="on-light section">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <p className="eyebrow">{t("faq.eyebrow")}</p>
            <h2 className="h-section mt-5"><Lines lines={list<string[]>("faq.title")} /></h2>
            <Button href="/contact" variant="dark" className="mt-8">{c("contactCoach")}</Button>
          </div>
          <Faq items={faq} />
        </div>
      </section>

      {/* 13 — CTA final */}
      <section id="final-cta" className="on-orange relative overflow-hidden py-20 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 inset-y-0 w-1/2 -skew-x-[30deg] border-x-[40px] border-black/10" />
        <div className="wrap relative">
          <h2 className="font-display text-[clamp(3.25rem,10vw,10rem)] font-black leading-[0.88]"><Lines lines={list<string[]>("final.title")} /></h2>
          <p className="lead mt-8 max-w-xl font-medium">{t("final.text")}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/contact" variant="dark" track="start_training_click">{c("start")}</Button>
            <Button href="/location" variant="outline-dark" icon="compass">{c("directions")}</Button>
            <a href={contact.phoneHref} className="flex min-h-14 items-center gap-3 font-display text-3xl font-black sm:ml-6"><Icon name="telephone" size={22} />{contact.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
