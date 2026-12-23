import { useTranslations } from "next-intl";
import { contact, location } from "@/config/site";
import { Button, Lines } from "@/components/ui";
import { Icon } from "@/components/ui/Icon";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-current/20">
      {items.map(({ q, a }) => (
        <details key={q} className="faq border-b border-current/20">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-4 font-semibold">
            {q}<Icon name="chevron-down" className="shrink-0 text-orange" />
          </summary>
          <p className="muted max-w-2xl pb-6 leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}

/** Faixa de chamada das páginas internas. */
export function CtaBand({ lines, label, href = "/contact", tone = "orange", secondary = true }: { lines: string[]; label: string; href?: string; tone?: "orange" | "light" | "dark"; secondary?: boolean }) {
  const c = useTranslations("common");
  const dark = tone === "dark";
  return (
    <section className={`section relative overflow-hidden ${tone === "orange" ? "on-orange" : tone === "light" ? "on-light" : "bg-graphite"}`}>
      <div className="wrap flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="h-section"><Lines lines={lines} /></h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={href} variant={dark ? "primary" : "dark"} track="start_training_click">{label}</Button>
          {secondary && <Button href="/location" variant={dark ? "secondary" : "outline-dark"} icon="compass">{c("directions")}</Button>}
        </div>
      </div>
    </section>
  );
}

export function LocationDetails({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const c = useTranslations("common");
  const H = headingLevel;
  return (
    <div>
      <H className="h-item">{location.venue}</H>
      <dl className="mt-6 grid gap-5 text-sm">
        <div><dt className="eyebrow">{c("address")}</dt><dd className="mt-1 text-lg"><address className="not-italic">{location.full}</address><p className="muted mt-1 text-xs">{c("confirmNote")}</p></dd></div>
        <div><dt className="eyebrow">{c("phone")}</dt><dd className="mt-1"><a href={contact.phoneHref} className="inline-block py-1 font-display text-3xl font-extrabold hover:text-orange">{contact.phoneDisplay}</a></dd></div>
        <div><dt className="eyebrow">{c("emailLabel")}</dt><dd className="mt-1"><a href={contact.emailHref} className="inline-block break-all py-3 text-base underline underline-offset-4">{contact.email}</a></dd></div>
      </dl>
    </div>
  );
}
