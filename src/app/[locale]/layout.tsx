import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { languageTags, routing } from "@/i18n/routing";
import { siteUrl } from "@/config/site";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileConversionBar } from "@/components/layout/MobileConversionBar";
import { Tracking } from "@/components/layout/Tracking";
import { SiteJsonLd } from "@/components/seo/JsonLd";
import "@/styles/globals.css";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-barlow" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };
export const viewport: Viewport = { themeColor: "#080808", viewportFit: "cover" };
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("common");
  const { common, nav, photos, form, galleryPage } = messages;
  const gtm = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang={languageTags[locale]} className={`${barlow.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider messages={{ common, nav, photos, form, galleryPage }}>
          <a href="#main" className="btn btn-primary fixed left-3 top-3 z-50 -translate-y-24 focus:translate-y-0">{t("skip")}</a>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <MobileConversionBar />
          <Tracking />
        </NextIntlClientProvider>
        <SiteJsonLd />
        {gtm && /^GTM-[A-Z0-9]+$/.test(gtm) && (
          <Script id="gtm" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${gtm}';document.head.appendChild(s);`}</Script>
        )}
      </body>
    </html>
  );
}
