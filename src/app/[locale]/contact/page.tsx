import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button, Lines } from "@/components/ui";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SiteForm } from "@/components/forms/SiteForm";
import { MapEmbed } from "@/components/maps";
import { LocationDetails } from "@/components/sections/shared";
import { contact, location } from "@/config/site";
import { mailConfigured } from "@/lib/mail-status";

export const generateMetadata = ({ params }: PageProps<"/[locale]/contact">) => pageMetadata(params, "/contact", "contact");

export default function Contact({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("contactPage");
  const c = useTranslations("common");
  const n = useTranslations("nav");
  const channels: { icon: IconName; label: string; value: string; href: string }[] = [
    { icon: "telephone", label: c("call"), value: contact.phoneDisplay, href: contact.phoneHref },
    { icon: "chat-dots", label: c("sms"), value: "SMS", href: contact.smsHref },
    { icon: "envelope", label: c("email"), value: contact.email, href: contact.emailHref },
    { icon: "geo-alt", label: t("find"), value: `${location.city}, ${location.region}`, href: location.googleUrl },
  ];
  return (
    <>
      <PageJsonLd path="/contact" metaKey="contact" />
      <PageHero crumb={n("contact")} lines={list<string[]>("contactPage.hero.title")} text={t("hero.text")} watermark="Go" />

      <section className="border-y border-line bg-graphite">
        <h2 className="sr-only">{t("direct")}</h2>
        <ul className="wrap grid sm:grid-cols-2 xl:grid-cols-4">
          {channels.map((ch) => (
            <li key={ch.label} className="border-b border-line xl:border-b-0 xl:border-r xl:last:border-r-0">
              <a href={ch.href} className="group flex h-full flex-col gap-3 py-8 xl:px-6" {...(ch.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <Icon name={ch.icon} size={28} className="text-orange" />
                <span className="eyebrow">{ch.label}</span>
                <span className="break-all font-display text-2xl font-extrabold group-hover:text-orange">{ch.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section bg-black">
        <div className="wrap grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <div>
            <span aria-hidden="true" className="slash" />
            <h2 className="h-section mt-6">{t("formTitle")}</h2>
          </div>
          <SiteForm kind="contact" submitLabel={c("requestInfo")} available={mailConfigured()} />
        </div>
      </section>

      <section className="section bg-graphite">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr]">
          <div>
            <LocationDetails headingLevel="h2" />
            <Button href="/location" variant="secondary" icon="compass" className="mt-8">{c("directions")}</Button>
          </div>
          <MapEmbed />
        </div>
      </section>

      <section className="on-orange section">
        <div className="wrap"><h2 className="font-display text-[clamp(3.25rem,10vw,9rem)] font-black leading-[0.88]"><Lines lines={list<string[]>("contactPage.final")} /></h2></div>
      </section>
    </>
  );
}
