const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(/\/$/, "");

export const site = {
  name: "AIRES BOXING",
  coach: "Claudio Aires",
  coachFull: "Cláudio Marcio Aires",
  years: 29,
} as const;

export const contact = {
  phoneDisplay: "+1 (801) 970-1398",
  phoneHref: "tel:+18019701398",
  smsHref: "sms:+18019701398",
  email: "airesboxe@gmail.com",
  emailHref: "mailto:airesboxe@gmail.com",
} as const;

/** Endereço de referência informado pelo cliente — confirmar antes de publicar (docs/content-confirmation.md). */
export const location = {
  venue: "Factum CrossFit, Boxing, Kickboxing & MMA",
  street: "8383 South 700 West",
  city: "Sandy",
  region: "Utah",
  country: "USA",
  full: "8383 South 700 West, Sandy, Utah, USA",
  googleUrl: "https://www.google.com/maps/search/?api=1&query=8383+South+700+West+Sandy+Utah",
  appleUrl: "https://maps.apple/p/szyntI2JGq-tkv",
  embedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    "https://www.google.com/maps?q=8383+South+700+West+Sandy+Utah&output=embed",
  nearby: ["Sandy", "Midvale", "Murray", "West Jordan", "South Jordan", "Draper", "Cottonwood Heights", "Salt Lake City"],
} as const;

export const pages = [
  "", "/about", "/programs", "/benefits", "/gym", "/career",
  "/gallery", "/location", "/partnerships", "/contact", "/privacy-policy",
] as const;

export type PagePath = (typeof pages)[number];
