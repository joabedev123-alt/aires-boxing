import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { contact, location, site } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";
import { Logo } from "./Logo";

const explore = [["home", "/"], ["coach", "/about"], ["programs", "/programs"], ["benefitsFull", "/benefits"], ["career", "/career"], ["gallery", "/gallery"]] as const;
const info = [["facility", "/gym"], ["location", "/location"], ["partnerships", "/partnerships"], ["contact", "/contact"], ["privacy", "/privacy-policy"]] as const;

export function Footer() {
  const t = useTranslations("footer");
  const n = useTranslations("nav");
  const c = useTranslations("common");
  const column = (title: string, items: typeof explore | typeof info) => (
    <nav aria-label={title}>
      <h2 className="eyebrow !font-sans">{title}</h2>
      <ul className="mt-5 text-sm">
        {items.map(([key, href]) => (
          <li key={key}><Link href={href} className="inline-block py-3 text-[#c9c9c9] hover:text-orange md:py-2">{n(key)}</Link></li>
        ))}
      </ul>
    </nav>
  );
  return (
    <footer data-hide-bar className="border-t-4 border-orange bg-black">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="muted mt-6 max-w-xs text-sm leading-relaxed">{t("description")}</p>
          <p className="mt-6 font-display text-2xl font-extrabold uppercase leading-tight">{t("slogan1")}<br /><span className="text-orange">{t("slogan2")}</span></p>
        </div>
        {column(t("explore"), explore)}
        {column(t("information"), info)}
        <div>
          <h2 className="eyebrow !font-sans">{t("touch")}</h2>
          <ul className="mt-5 grid gap-1 text-sm md:gap-3 text-[#c9c9c9]">
            <li className="flex gap-3"><Icon name="geo-alt" className="mt-0.5 text-orange" />{location.city}, {location.region}, {location.country}</li>
            <li><a href={contact.phoneHref} className="flex gap-3 py-3 hover:text-orange md:py-1"><Icon name="telephone" className="mt-0.5 text-orange" />{contact.phoneDisplay}</a></li>
            <li><a href={contact.emailHref} className="flex gap-3 break-all py-3 hover:text-orange md:py-1"><Icon name="envelope" className="mt-0.5 shrink-0 text-orange" />{contact.email}</a></li>
            <li><a href={location.googleUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 py-3 hover:text-orange md:py-1"><Icon name="compass" className="mt-0.5 text-orange" />{c("directions")}</a></li>
          </ul>
          <LanguageSwitcher className="mt-4" />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-3 py-6 text-xs text-metal sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. {t("rights")}</p>
          <a href="https://camaly.com.br/" target="_blank" rel="noopener noreferrer" lang="en" className="inline-block py-3.5 underline underline-offset-4 hover:text-offwhite">Made with 💚 by CAMALY</a>
        </div>
      </div>
    </footer>
  );
}
