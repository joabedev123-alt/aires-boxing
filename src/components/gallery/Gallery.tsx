"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { assets, type AssetKey, type GalleryCategory } from "@/config/assets";
import { Icon } from "@/components/ui/Icon";

type Item = { key: AssetKey; category: GalleryCategory };

/** Mosaico em colunas + lightbox. O <dialog> nativo cuida de foco, Esc e retorno do foco. */
export function Gallery({ items, filters = false, columns = "columns-2 lg:columns-3" }: { items: Item[]; filters?: boolean; columns?: string }) {
  const t = useTranslations("galleryPage");
  const p = useTranslations("photos");
  const c = useTranslations("common");
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);

  const shown = filter === "all" ? items : items.filter((i) => i.category === filter);
  const categories = [...new Set(items.map((i) => i.category))];
  const current = index === null ? null : shown[index];
  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length));
  const open = (i: number) => { setIndex(i); dialog.current?.showModal(); };

  return (
    <>
      {filters && (
        <div role="group" aria-label={t("filters.label")} className="mb-10 flex flex-wrap gap-2">
          {(["all", ...categories] as const).map((cat) => (
            <button key={cat} type="button" aria-pressed={filter === cat} onClick={() => setFilter(cat)}
              className="min-h-11 cursor-pointer border border-current/30 px-4 text-xs font-bold uppercase tracking-widest aria-pressed:border-orange aria-pressed:bg-orange aria-pressed:text-black">
              {t(`filters.${cat}`)}
            </button>
          ))}
        </div>
      )}
      <ul className={`gap-2 sm:gap-4 ${columns}`}>
        {shown.map((item, i) => {
          const a = assets[item.key];
          return (
            <li key={item.key} className="mb-2 break-inside-avoid sm:mb-4">
              <button type="button" onClick={() => open(i)} className="zoom group relative block w-full cursor-zoom-in" aria-label={`${t("open")}: ${p(`${item.key}.caption`)}`}>
                <Image src={a.src} alt={p(`${item.key}.alt`)} width={a.width} height={a.height} sizes="(min-width: 1024px) 33vw, 50vw" className="h-auto w-full" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/90 to-transparent p-2 pt-8 sm:p-4 sm:pt-10 text-left text-xs font-semibold text-offwhite">
                  <span className="hidden sm:inline">{p(`${item.key}.caption`)}</span><Icon name="arrows-angle-expand" className="ml-auto shrink-0 text-orange" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <dialog ref={dialog} aria-label={t("viewer")} onClose={() => setIndex(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-black/97 p-0 text-offwhite">
        {current && (
          <div className="flex h-full flex-col gap-3 p-3 md:p-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-bold" aria-live="polite">{index! + 1} / {shown.length}</span>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label={c("close")} className="flex size-12 cursor-pointer items-center justify-center"><Icon name="x-lg" size={22} /></button>
            </div>
            <div className="relative min-h-0 flex-1 touch-pan-y" onPointerDown={(e) => { startX.current = e.clientX; }} onPointerUp={(e) => { const dx = e.clientX - startX.current; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }}>
              <Image src={assets[current.key].src} alt={p(`${current.key}.alt`)} fill sizes="100vw" className="object-contain" draggable={false} />
            </div>
            <div className="flex items-center justify-between gap-4">
              <button type="button" onClick={() => step(-1)} aria-label={t("prev")} className="flex size-12 shrink-0 cursor-pointer items-center justify-center border border-line"><Icon name="chevron-left" size={20} /></button>
              <p className="text-center text-sm">{p(`${current.key}.caption`)}</p>
              <button type="button" onClick={() => step(1)} aria-label={t("next")} className="flex size-12 shrink-0 cursor-pointer items-center justify-center border border-line"><Icon name="chevron-right" size={20} /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
