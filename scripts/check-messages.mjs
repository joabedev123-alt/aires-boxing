import { readFileSync } from "node:fs";
const keys = (o, p = "") => typeof o === "object" ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}.${k}`)) : [p];
const read = (l) => new Set(keys(JSON.parse(readFileSync(`messages/${l}.json`, "utf8"))));
const en = read("en");
const diff = ["es", "pt"].flatMap((l) => {
  const other = read(l);
  return [...[...en].filter((k) => !other.has(k)).map((k) => `missing in ${l}: ${k}`), ...[...other].filter((k) => !en.has(k)).map((k) => `extra in ${l}: ${k}`)];
});
if (diff.length) { console.error(diff.join("\n")); process.exit(1); }
console.log(`en/es/pt: ${en.size} keys match`);
