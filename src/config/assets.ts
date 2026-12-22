export type Asset = { src: string; width: number; height: number; position?: string };
const a = (src: string, width: number, height: number, position?: string): Asset => ({ src: `/images/${src}.jpg`, width, height, position });

export const assets = {
  ringFlags: a("training/ring-flags", 2400, 1800, "50% 62%"),
  handWraps: a("training/hand-wraps", 1800, 2400, "50% 30%"),
  cornerTeam: a("competition/corner-team", 1800, 2400, "50% 45%"),
  medalAthlete: a("competition/medal-athlete", 958, 675, "50% 30%"),
  twoMedalists: a("competition/two-medalists", 1529, 1051, "50% 30%"),
  panAm: a("career/pan-am-1999", 1149, 748, "50% 50%"),
  portrait: a("coach/portrait", 531, 531, "50% 25%"),
  teamReception: a("career/team-reception", 946, 1256, "50% 35%"),
  painting: a("career/painting", 1140, 1490, "50% 20%"),
  korea: a("international/korea", 1600, 900, "40% 40%"),
  eventHandshake: a("international/event-handshake", 1570, 1570, "50% 25%"),
  eventEvening: a("international/event-evening", 768, 1024, "50% 30%"),
  championships2019: a("international/championships-2019", 768, 1024, "50% 30%"),
  championshipPress: a("international/championship-press", 875, 840, "50% 35%"),
} satisfies Record<string, Asset>;

export type AssetKey = keyof typeof assets;

export type GalleryCategory = "training" | "competitions" | "career" | "international";

export const gallery: { key: AssetKey; category: GalleryCategory }[] = [
  { key: "ringFlags", category: "training" },
  { key: "panAm", category: "career" },
  { key: "cornerTeam", category: "competitions" },
  { key: "korea", category: "international" },
  { key: "handWraps", category: "training" },
  { key: "twoMedalists", category: "competitions" },
  { key: "championshipPress", category: "international" },
  { key: "teamReception", category: "career" },
  { key: "medalAthlete", category: "competitions" },
  { key: "eventHandshake", category: "international" },
  { key: "portrait", category: "career" },
  { key: "championships2019", category: "international" },
  { key: "painting", category: "career" },
  { key: "eventEvening", category: "international" },
];
