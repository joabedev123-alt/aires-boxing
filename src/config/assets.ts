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
  robsonGold: a("medals/robson-gold", 1600, 1108, "50% 30%"),
  robsonCoach: a("medals/robson-coach-gold", 1056, 1079, "50% 30%"),
  robsonCelebration: a("medals/robson-celebration", 1080, 605, "50% 40%"),
  rioVictory: a("medals/rio-victory", 1222, 818, "50% 40%"),
  rioFight: a("medals/rio-fight", 1218, 810, "40% 40%"),
  rioReferee: a("medals/rio-referee", 1210, 808, "55% 40%"),
  rioLeap: a("medals/rio-leap", 1224, 814, "40% 40%"),
  rioArmsRaised: a("medals/rio-arms-raised", 1230, 814, "50% 40%"),
  rioDecision: a("medals/rio-decision", 1218, 818, "45% 40%"),
  esquivaLondon: a("medals/esquiva-falcao-london-2012", 850, 567, "50% 40%"),
  coachSportv: a("medals/coach-sportv", 1030, 675, "50% 50%"),
  coachAiba: a("medals/coach-aiba", 1600, 900, "25% 40%"),
} satisfies Record<string, Asset>;

export type AssetKey = keyof typeof assets;

export type GalleryCategory = "medals" | "training" | "competitions" | "career" | "international";

export const gallery: { key: AssetKey; category: GalleryCategory }[] = [
  { key: "robsonGold", category: "medals" },
  { key: "robsonCoach", category: "medals" },
  { key: "robsonCelebration", category: "medals" },
  { key: "rioVictory", category: "medals" },
  { key: "rioFight", category: "medals" },
  { key: "rioReferee", category: "medals" },
  { key: "rioLeap", category: "medals" },
  { key: "rioArmsRaised", category: "medals" },
  { key: "rioDecision", category: "medals" },
  { key: "esquivaLondon", category: "medals" },
  { key: "coachSportv", category: "medals" },
  { key: "coachAiba", category: "medals" },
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
