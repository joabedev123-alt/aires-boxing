import { icons } from "./icons-data";

export type IconName = keyof typeof icons;

export function Icon({ name, size = 16, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false" className={className} dangerouslySetInnerHTML={{ __html: icons[name] }} />
  );
}
