import { site } from "@/config/site";

/** Wordmark tipográfico provisório, até a aprovação do logotipo oficial. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col font-display font-black uppercase leading-none ${className}`} aria-label={site.name} role="img">
      <span aria-hidden="true" className="text-[1.75rem] tracking-tight">Aires <span className="text-orange">Boxing</span></span>
      <span aria-hidden="true" className="mt-0.5 font-sans text-[0.6875rem] font-semibold tracking-[0.18em] text-metal">Coach Claudio Aires</span>
    </span>
  );
}
