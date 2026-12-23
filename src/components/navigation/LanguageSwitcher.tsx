"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Flag } from "@/components/ui/Flag";
import { track } from "@/lib/track";

const names = { en: "English", es: "Español", pt: "Português (Brasil)" } as const;

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("common");
  return (
    <div role="group" aria-label={t("language")} className={`flex items-center gap-1 ${className}`}>
      {routing.locales.map((l) => (
        <Link key={l} href={pathname} locale={l} hrefLang={l} lang={l} aria-label={names[l]} title={names[l]} aria-current={l === locale ? "true" : undefined} onClick={() => l !== locale && track("language_change")}
          className={`flex min-h-11 min-w-11 items-center justify-center border-b-2 transition-opacity ${l === locale ? "border-orange" : "border-transparent opacity-55 hover:opacity-100"}`}>
          <Flag locale={l} />
        </Link>
      ))}
    </div>
  );
}
