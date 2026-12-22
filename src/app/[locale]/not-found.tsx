import { useTranslations } from "next-intl";
import { Button } from "@/components/ui";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="diag flex min-h-[80svh] items-center pt-32">
      <div className="wrap">
        <p aria-hidden="true" className="font-display text-9xl font-black text-orange">404</p>
        <h1 className="h-section mt-2">{t("title")}</h1>
        <p className="lead muted my-6">{t("text")}</p>
        <Button href="/">{t("cta")}</Button>
      </div>
    </section>
  );
}
