"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { contact, location } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/layout/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

const links = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "training", href: "/programs", children: [{ key: "programs", href: "/programs" }, { key: "facility", href: "/gym" }] },
  { key: "benefits", href: "/benefits" },
  { key: "legacy", href: "/career" },
  { key: "gallery", href: "/gallery" },
  { key: "location", href: "/location" },
] as const;

const mobileLinks = [["home", "/"], ["about", "/about"], ["programs", "/programs"], ["facility", "/gym"], ["benefits", "/benefits"], ["legacy", "/career"], ["gallery", "/gallery"], ["location", "/location"], ["partnerships", "/partnerships"], ["contact", "/contact"]] as const;

export function Header() {
  const t = useTranslations("nav");
  const c = useTranslations("common");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [sub, setSub] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { menu.current?.close(); }, [pathname]);

  const closeMenu = () => menu.current?.close();
  const active = (href: string) => pathname === href;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled ? "bg-black shadow-[0_1px_0_#303030]" : "bg-gradient-to-b from-black/90 to-transparent"}`}>
      <div className={`overflow-hidden bg-black transition-[height] duration-300 ${scrolled ? "h-0" : "h-11 border-b border-line/70"}`} inert={scrolled}>
        <div className="wrap flex h-11 items-center justify-between gap-4 text-xs font-semibold tracking-wider">
          <Link href="/location" className="flex min-h-9 items-center gap-2 uppercase hover:text-orange">
            <Icon name="geo-alt" className="text-orange" />{c("place")}
          </Link>
          <div className="flex items-center gap-6">
            <a href={contact.phoneHref} className="hidden min-h-9 items-center gap-2 hover:text-orange sm:flex"><Icon name="telephone" className="text-orange" />{contact.phoneDisplay}</a>
            <a href={location.googleUrl} target="_blank" rel="noopener noreferrer" className="hidden min-h-9 items-center gap-2 uppercase hover:text-orange md:flex">{c("directions")}<Icon name="arrow-up-right" /></a>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-[84px]">
        <Link href="/" className="flex min-h-11 shrink-0 items-center"><Logo /></Link>

        <nav aria-label={t("main")} className="hidden xl:block">
          <ul className="flex items-center gap-5 text-[0.8125rem] font-semibold uppercase tracking-wider 2xl:gap-8">
            {links.map((l) =>
              "children" in l ? (
                <li key={l.key} className="relative"
                  onMouseEnter={() => setSub(true)}
                  onMouseLeave={() => setSub(false)}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setSub(false); }}
                  onKeyDown={(e) => { if (e.key === "Escape") setSub(false); }}>
                  <button type="button" aria-expanded={sub} aria-controls="training-menu" onClick={() => setSub((v) => !v)}
                    className={`flex min-h-11 cursor-pointer items-center gap-1.5 uppercase tracking-wider hover:text-orange ${l.children.some((ch) => active(ch.href)) ? "text-orange" : ""}`}>
                    {t(l.key)}<Icon name="chevron-down" size={10} />
                  </button>
                  <ul id="training-menu" className={`absolute left-0 top-full w-60 border-t-2 border-orange bg-surface py-2 ${sub ? "block" : "hidden"}`}>
                    {l.children.map((ch) => (
                      <li key={ch.key}><Link href={ch.href} onClick={() => setSub(false)} aria-current={active(ch.href) ? "page" : undefined} className="block px-5 py-3 hover:bg-black hover:text-orange aria-[current=page]:text-orange">{t(ch.key)}</Link></li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={l.key}>
                  <Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className="flex min-h-11 items-center border-b-2 border-transparent hover:text-orange aria-[current=page]:border-orange">{t(l.key)}</Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" data-track="start_training_click" className="btn btn-primary !hidden !min-h-11 !px-5 sm:!inline-flex">{c("start")}<Icon name="arrow-right" /></Link>
          <button type="button" className="flex size-11 cursor-pointer items-center justify-center xl:hidden" aria-label={c("menu")} aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
            <Icon name="list" size={28} />
          </button>
        </div>
      </div>

      <dialog ref={menu} aria-label={t("main")} className="m-0 h-dvh max-h-none w-full max-w-none bg-black p-0 text-offwhite">
        <div className="diag flex min-h-full flex-col px-5 pb-8">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <Link href="/" onClick={closeMenu}><Logo /></Link>
            <button type="button" autoFocus className="flex size-11 cursor-pointer items-center justify-center" aria-label={c("close")} onClick={closeMenu}><Icon name="x-lg" size={22} /></button>
          </div>
          <nav aria-label={t("main")}>
            <ul className="mt-4 font-display text-3xl font-extrabold uppercase">
              {mobileLinks.map(([key, href]) => (
                <li key={key} className="border-b border-line">
                  <Link href={href} onClick={closeMenu} aria-current={active(href) ? "page" : undefined} className="block py-2.5 aria-[current=page]:text-orange">{t(key)}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-4">
            <Link href="/contact" onClick={closeMenu} data-track="start_training_click" className="btn btn-primary">{c("start")}<Icon name="arrow-right" /></Link>
            <a href={contact.phoneHref} className="flex min-h-11 items-center gap-3 font-semibold"><Icon name="telephone" className="text-orange" />{contact.phoneDisplay}</a>
            <Link href="/location" onClick={closeMenu} className="flex min-h-11 items-center gap-3 font-semibold"><Icon name="geo-alt" className="text-orange" />{c("place")}</Link>
            <LanguageSwitcher className="self-start" />
          </div>
        </div>
      </dialog>
    </header>
  );
}
