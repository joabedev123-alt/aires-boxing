"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { location } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/track";

/** O iframe do Google só carrega a pedido: menos peso e nenhum dado enviado sem ação. */
export function MapEmbed({ className = "h-80 lg:h-[460px]" }: { className?: string }) {
  const t = useTranslations("common");
  const [on, setOn] = useState(false);
  return (
    <div className={`relative w-full overflow-hidden border border-line bg-surface ${className}`}>
      {on ? (
        <iframe title={t("mapTitle")} src={location.embedUrl} className="absolute inset-0 size-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="diag absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
          <Icon name="pin-map" size={40} className="text-orange" />
          <p className="font-display text-2xl font-extrabold uppercase">{location.street}<br />{location.city}, {location.region}</p>
          <button type="button" className="btn btn-secondary" onClick={() => setOn(true)}>{t("mapLoad")}<Icon name="arrow-right" /></button>
          <p className="muted max-w-xs text-xs">{t("mapNote")}</p>
        </div>
      )}
    </div>
  );
}

export function CopyAddressButton({ variant = "secondary" }: { variant?: "secondary" | "outline-dark" }) {
  const t = useTranslations("common");
  const [status, setStatus] = useState<"idle" | "copied" | "fail">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.full);
      setStatus("copied");
      track("copy_address");
    } catch {
      setStatus("fail");
    }
    setTimeout(() => setStatus("idle"), 4000);
  };
  return (
    <div className="grid">
      <button type="button" onClick={copy} className={`btn btn-${variant}`}>
        {status === "copied" ? t("copied") : t("copy")}
        <Icon name={status === "copied" ? "check-circle" : "copy"} />
      </button>
      <span role="status" className="text-xs">{status === "fail" ? t("copyFail") : status === "copied" ? <span className="sr-only">{t("copied")}</span> : null}</span>
    </div>
  );
}
