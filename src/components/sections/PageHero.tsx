import type { ReactNode } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { assets, type AssetKey } from "@/config/assets";
import { Lines } from "@/components/ui";

type Props = {
  crumb: string;
  lines: string[];
  eyebrow?: string;
  text?: string;
  image?: AssetKey;
  /** full = foto ao fundo · split = foto emoldurada à direita · type = tipográfica */
  variant?: "full" | "split" | "type";
  accent?: number;
  accentClass?: string;
  watermark?: string;
  children?: ReactNode;
};

export function PageHero({ crumb, lines, eyebrow, text, image, variant = "type", accent = lines.length - 1, accentClass = "text-orange", watermark, children }: Props) {
  const n = useTranslations("nav");
  const p = useTranslations("photos");
  return (
    <section className={`relative isolate overflow-hidden bg-black pb-16 pt-36 md:pt-44 ${variant === "full" ? "flex min-h-[640px] items-end md:min-h-[78svh]" : ""}`}>
      {variant === "full" && image && (
        <>
          <Image src={assets[image].src} alt={p(`${image}.alt`)} fill preload sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: assets[image].position }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/20" />
        </>
      )}
      {variant !== "full" && <div aria-hidden="true" className="diag pointer-events-none absolute inset-0 -z-10" />}
      {watermark && <span aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-0 -z-10 font-display text-[28vw] font-black uppercase leading-none text-white/[0.04]">{watermark}</span>}

      <div className={`wrap ${variant === "split" ? "grid items-end gap-12 lg:grid-cols-[7fr_5fr]" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-semibold uppercase tracking-widest text-metal">
            <Link href="/" className="inline-block py-3.5 hover:text-orange">{n("home")}</Link>
            <span aria-hidden="true" className="mx-3 text-orange">/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h1 className="h-hero max-w-[14ch]">
            <Lines lines={lines} accent={accentClass === "text-orange" ? accent : undefined} />
          </h1>
          <span aria-hidden="true" className={`slash mt-8 ${accentClass === "text-gold" ? "!bg-gold" : ""}`} />
          {text && <p className="lead muted mt-6 max-w-xl">{text}</p>}
          {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
        {variant === "split" && image && (
          <figure className="relative m-0 w-full max-w-[520px] justify-self-end">
            <div aria-hidden="true" className="pointer-events-none absolute -right-3 -top-3 h-1/2 w-1/2 border-r-4 border-t-4 border-orange" />
            <div className="relative aspect-square overflow-hidden">
              <Image src={assets[image].src} alt={p(`${image}.alt`)} fill preload sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" style={{ objectPosition: assets[image].position }} />
            </div>
            <figcaption className="muted mt-3 text-xs">{p(`${image}.caption`)}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
