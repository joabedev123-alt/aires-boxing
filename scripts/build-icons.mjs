// Embute apenas os Bootstrap Icons usados (evita carregar a fonte inteira).
import { readFileSync, writeFileSync } from "node:fs";

const names = ["geo-alt","telephone","envelope","arrow-up-right","arrow-right","chevron-down","chevron-left","chevron-right","list","x-lg","globe2","chat-dots","trophy","award","heart-pulse","lightning-charge","shield-check","bullseye","people","person-check","play-circle","compass","pin-map","copy","check-circle","exclamation-circle","google","apple","arrows-angle-expand"];

const entries = names.map((n) => {
  const svg = readFileSync(`node_modules/bootstrap-icons/icons/${n}.svg`, "utf8");
  const inner = svg.replace(/<svg[^>]*>/, "").replace("</svg>", "").replace(/\s+/g, " ").trim();
  return `  "${n}": '${inner}',`;
});
writeFileSync("src/components/ui/icons-data.ts", `// Gerado por scripts/build-icons.mjs (Bootstrap Icons, MIT).\nexport const icons = {\n${entries.join("\n")}\n} as const;\n`);
console.log(names.length, "icons");
