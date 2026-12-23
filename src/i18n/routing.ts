import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es", "pt"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

/** Código completo do idioma (atributo lang, hreflang) e do Open Graph. */
export const languageTags: Record<Locale, string> = { en: "en-US", es: "es", pt: "pt-BR" };
export const ogLocales: Record<Locale, string> = { en: "en_US", es: "es_US", pt: "pt_BR" };
