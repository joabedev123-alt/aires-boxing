import type { ComponentProps, ReactNode } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { assets, type AssetKey } from "@/config/assets";
import { Icon, type IconName } from "./Icon";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "outline-dark";
  icon?: IconName;
  track?: string;
  className?: string;
};

export function Button({ href, children, variant = "primary", icon = "arrow-right", track, className = "" }: ButtonProps) {
  const cls = `btn btn-${variant} ${className}`;
  const content = (<>{children}<Icon name={icon} /></>);
  if (href.startsWith("/")) return <Link href={href} className={cls} data-track={track}>{content}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={cls} data-track={track} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{content}</a>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`text-link ${className}`}><span>{children}</span><Icon name="arrow-right" /></Link>
  );
}

/** Título em várias linhas; `accent` pinta a linha indicada de laranja. */
export function Lines({ lines, accent }: { lines: string[]; accent?: number }) {
  return lines.map((line, i) => (
    <span key={line} className={`block ${i === accent ? "text-orange" : ""}`}>{line}{" "}</span>
  ));
}

type PhotoProps = Omit<ComponentProps<typeof Image>, "src" | "alt" | "width" | "height"> & {
  id: AssetKey;
  sizes: string;
  caption?: boolean;
  frameClassName?: string;
};

/** Foto real do acervo, preenchendo o quadro definido por `frameClassName`. */
export function Photo({ id, sizes, caption, frameClassName = "", className = "", style, ...rest }: PhotoProps) {
  const t = useTranslations("photos");
  const asset = assets[id];
  return (
    <figure className={`m-0 ${caption ? "flex flex-col" : ""}`}>
      <div className={`relative overflow-hidden ${frameClassName}`}>
        <Image src={asset.src} alt={t(`${id}.alt`)} fill sizes={sizes} className={`object-cover ${className}`} style={{ objectPosition: asset.position, ...style }} {...rest} />
      </div>
      {caption && <figcaption className="muted mt-3 border-l-2 border-orange pl-3 text-xs leading-relaxed">{t(`${id}.caption`)}</figcaption>}
    </figure>
  );
}
