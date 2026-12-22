import { readFileSync } from "node:fs";
const keys = (o, p = "") => typeof o === "object" ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}.${k}`)) : [p];
const [en, es] = ["en", "es"].map((l) => new Set(keys(JSON.parse(readFileSync(`messages/${l}.json`, "utf8")))));
const diff = [...[...en].filter((k) => !es.has(k)).map((k) => `missing in es: ${k}`), ...[...es].filter((k) => !en.has(k)).map((k) => `missing in en: ${k}`)];
if (diff.length) { console.error(diff.join("\n")); process.exit(1); }
console.log(`en/es: ${en.size} keys match`);
