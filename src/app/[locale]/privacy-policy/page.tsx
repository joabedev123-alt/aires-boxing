import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { contact } from "@/config/site";

export const generateMetadata = ({ params }: PageProps<"/[locale]/privacy-policy">) => pageMetadata(params, "/privacy-policy", "privacy");

export default function Privacy({ params }: PageProps<"/[locale]/privacy-policy">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const root = useTranslations();
  const list = <T,>(key: string) => root.raw(key) as T;
  const t = useTranslations("privacyPage");
  const sections = list<{ h: string; p: string }[]>("privacyPage.sections");
  const all = process.env.NEXT_PUBLIC_GTM_ID ? [...sections, list<{ h: string; p: string }>("privacyPage.analytics")] : sections;
  return (
    <>
      <PageJsonLd path="/privacy-policy" metaKey="privacy" />
      <section className="bg-black pb-12 pt-40">
        <div className="wrap max-w-3xl">
          <h1 className="h-section">{t("title")}</h1>
          <p className="muted mt-4 text-sm">{t("updated")}</p>
        </div>
      </section>
      <section className="on-light section">
        <div className="wrap max-w-3xl">
          {all.map((s) => (
            <div key={s.h} className="mb-10"><h2 className="h-block">{s.h}</h2><p className="muted mt-3 leading-relaxed">{s.p}</p></div>
          ))}
          <a href={contact.emailHref} className="inline-block py-3 font-bold underline underline-offset-4">{contact.email}</a>
        </div>
      </section>
    </>
  );
}
