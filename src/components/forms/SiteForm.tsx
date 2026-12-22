"use client";
import { useState, type ReactNode } from "react";
import { useForm, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { contact } from "@/config/site";
import { experienceKeys, goalKeys, methodKeys, schemas, type FormKind } from "@/lib/forms";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/track";

type Field = { name: string; type?: string; autoComplete?: string; options?: { value: string; label: string }[]; wide?: boolean; optional?: boolean; area?: boolean };

export function SiteForm({ kind, submitLabel, interests = [], available }: { kind: FormKind; submitLabel: string; interests?: string[]; available: boolean }) {
  const t = useTranslations("form");
  const n = useTranslations("nav");
  const [state, setState] = useState<{ status: "idle" | "success" | "unavailable" | "rate" | "failed"; mailto?: string }>({ status: "idle" });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FieldValues>({
    resolver: zodResolver(schemas[kind] as never),
    defaultValues: { consent: false, website: "" },
  });

  const opts = (group: string, keys: readonly string[]) => keys.map((k) => ({ value: k, label: t(`${group}.${k}`) }));
  const fields: Field[] = kind === "contact"
    ? [
        { name: "fullName", autoComplete: "name", wide: true },
        { name: "email", type: "email", autoComplete: "email" },
        { name: "phone", type: "tel", autoComplete: "tel" },
        { name: "experience", options: opts("experienceOptions", experienceKeys) },
        { name: "goal", options: opts("goalOptions", goalKeys) },
        { name: "method", options: opts("methodOptions", methodKeys), wide: true },
        { name: "message", area: true, wide: true },
      ]
    : [
        { name: "fullName", autoComplete: "name" },
        { name: "organization", autoComplete: "organization" },
        { name: "email", type: "email", autoComplete: "email" },
        { name: "phone", type: "tel", autoComplete: "tel", optional: true },
        { name: "interest", options: interests.map((i) => ({ value: i, label: i })), wide: true },
        { name: "message", area: true, wide: true },
      ];

  const onSubmit = handleSubmit(async (values) => {
    setState({ status: "idle" });
    let code = "failed";
    try {
      const res = await fetch(`/api/${kind}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      code = ((await res.json()) as { code: string }).code;
    } catch {}
    if (code === "ok") {
      track(kind === "contact" ? "contact_form_submit" : "partnership_form_submit");
      reset();
      return setState({ status: "success" });
    }
    // Falhou: oferece enviar o mesmo conteúdo pelo programa de e-mail da pessoa
    const body = fields.map((f) => `${t(f.name)}: ${f.options?.find((o) => o.value === values[f.name])?.label ?? values[f.name] ?? ""}`).join("\n");
    setState({ status: code === "unavailable" || code === "rate" ? code : "failed", mailto: `${contact.emailHref}?subject=Aires%20Boxing&body=${encodeURIComponent(body)}` });
  });

  const error = (name: string): ReactNode => {
    const key = errors[name]?.message as string | undefined;
    return key ? <p id={`${kind}-${name}-error`} className="field-error"><Icon name="exclamation-circle" className="mr-1 inline" />{t(`errors.${key}`)}</p> : null;
  };

  const notice = (
    <div className="border-l-4 border-orange bg-surface p-5 text-sm">
      <p>{t(state.status === "rate" || state.status === "failed" ? state.status : "unavailable")}</p>
      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
        <a className="py-1 underline underline-offset-4" href={contact.phoneHref}>{contact.phoneDisplay}</a>
        <a className="py-1 underline underline-offset-4" href={state.mailto ?? contact.emailHref}>{contact.email}</a>
      </p>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate data-hide-bar className="grid gap-5 sm:grid-cols-2">
      {!available && state.status === "idle" && <div className="sm:col-span-2">{notice}</div>}
      {fields.map((f) => {
        const id = `${kind}-${f.name}`;
        const common = { id, ...register(f.name), "aria-invalid": errors[f.name] ? true : undefined, "aria-describedby": errors[f.name] ? `${id}-error` : undefined, required: !f.optional };
        return (
          <div key={f.name} className={`field ${f.wide ? "sm:col-span-2" : ""}`}>
            <label htmlFor={id}>{t(f.name)}{f.optional && <span className="muted font-normal"> ({t("optional")})</span>}</label>
            {f.options ? (
              <select {...common} defaultValue="">
                <option value="" disabled>{t("choose")}</option>
                {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            ) : f.area ? (
              <textarea {...common} rows={5} maxLength={2000} />
            ) : (
              <input {...common} type={f.type ?? "text"} autoComplete={f.autoComplete} />
            )}
            {error(f.name)}
          </div>
        );
      })}
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Website<input type="text" tabIndex={-1} autoComplete="off" {...register("website")} /></label></div>
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-orange" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? `${kind}-consent-error` : undefined} {...register("consent")} />
          <span>{t("consent")} <Link href="/privacy-policy" className="underline underline-offset-4">{n("privacy")}</Link>.</span>
        </label>
        {error("consent")}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full sm:w-auto">{isSubmitting ? t("sending") : submitLabel}<Icon name="arrow-right" /></button>
      </div>
      <div role="status" className="sm:col-span-2">
        {state.status === "success" && <p className="border-l-4 border-success bg-surface p-5 text-sm"><Icon name="check-circle" className="mr-2 inline text-success" />{t("success")}</p>}
        {state.status !== "idle" && state.status !== "success" && (<><p className="mb-2 font-bold">{t("errorTitle")}</p>{notice}</>)}
      </div>
    </form>
  );
}
