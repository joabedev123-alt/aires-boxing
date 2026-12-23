import { useLocale, useTranslations } from "next-intl";
import { contact, site, siteUrl, type PagePath } from "@/config/site";
import { url } from "@/lib/seo";
import { languageTags, type Locale } from "@/i18n/routing";

function Script({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

// Sem LocalBusiness, avaliações, horários ou coordenadas enquanto os dados não forem confirmados.
export function SiteJsonLd() {
  return (
    <Script data={{
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", "@id": `${siteUrl}/#org`, name: site.name, url: siteUrl, email: contact.email, telephone: "+18019701398" },
        { "@type": "Person", "@id": `${siteUrl}/#coach`, name: site.coachFull, alternateName: "Coach Claudio Aires", jobTitle: "Boxing Coach", worksFor: { "@id": `${siteUrl}/#org` } },
        { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: site.name, inLanguage: Object.values(languageTags), publisher: { "@id": `${siteUrl}/#org` } },
      ],
    }} />
  );
}

export function PageJsonLd({ path, metaKey }: { path: PagePath; metaKey: string }) {
  const locale = useLocale();
  const t = useTranslations("meta");
  const n = useTranslations("nav");
  const pageUrl = url(path, locale);
  const name = t(`${metaKey}.title`);
  return (
    <Script data={{
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name, description: t(`${metaKey}.description`), inLanguage: languageTags[locale as Locale], isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": `${siteUrl}/#coach` } },
        ...(path ? [{ "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: n("home"), item: url("", locale) },
          { "@type": "ListItem", position: 2, name: name.split(" | ")[0], item: pageUrl },
        ] }] : []),
      ],
    }} />
  );
}
