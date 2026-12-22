"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { contact, location } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/** Aparece após a Hero e se recolhe quando formulário ou rodapé estão na tela. */
export function MobileConversionBar() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    document.querySelectorAll("[data-hide-bar]").forEach((el) => io.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); setBlocked(false); };
  }, [pathname]);

  const show = past && !blocked;
  return (
    <div inert={!show} className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line bg-black px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <a href={contact.phoneHref} className="btn btn-primary !min-h-12 !px-2"><Icon name="telephone" />{t("callNow")}</a>
      <a href={location.googleUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !min-h-12 !px-2"><Icon name="compass" />{t("directions")}</a>
    </div>
  );
}
