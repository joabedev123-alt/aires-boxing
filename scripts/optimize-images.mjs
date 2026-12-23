// Gera as versões públicas a partir de ./imagens. Os originais nunca são alterados.
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const root = "imagens";
const folder = (prefix) => join(root, readdirSync(root).find((f) => f.startsWith(prefix)));
const dir = folder("WhatsApp");
const medals = folder("novas fotos");
const medal = (id) => join(medals, `WhatsApp Image 2026-12-22 at ${id}.jpeg`);
const src = (id) => join(dir, `WhatsApp Image 2026-12-22 at 13.58.${id}.jpeg`);

// crop = [left, top, width, height] em pixels do original
const jobs = [
  { id: "07 (1)", out: "training/ring-flags" },
  { id: "07", out: "training/hand-wraps" },
  { id: "06", out: "competition/corner-team" },
  { id: "07 (4)", out: "competition/medal-athlete", crop: [0, 0, 958, 675] }, // remove texto sobreposto
  { id: "08 (1)", out: "competition/two-medalists" },
  { id: "05", out: "career/pan-am-1999", crop: [4, 120, 1149, 748] }, // remove contador de medalhas cortado
  { id: "08 (3)", out: "coach/portrait" },
  { id: "08 (2)", out: "career/team-reception", crop: [0, 396, 946, 1256] }, // remove interface do celular
  { id: "07 (3)", out: "career/painting", crop: [0, 345, 1140, 1490] },
  { id: "08 (4)", out: "international/korea" },
  { id: "07 (5)", out: "international/event-handshake", tone: true },
  { id: "07 (6)", out: "international/event-evening", tone: true },
  { id: "07 (7)", out: "international/championships-2019", tone: true },
  { id: "08", out: "international/championship-press", crop: [28, 652, 875, 840] },
  // Medalhistas (pasta "novas fotos de medalhistas")
  { file: "19.16.31", out: "medals/esquiva-falcao-london-2012" },
  { file: "19.16.34 (1)", out: "medals/robson-coach-gold", crop: [12, 158, 1056, 1079] }, // remove cabeçalho do Instagram
  { file: "19.16.34 (10)", out: "medals/coach-aiba" },
  { file: "19.16.34 (2)", out: "medals/coach-sportv", crop: [20, 345, 1030, 675] },
  { file: "19.16.34 (3)", out: "medals/robson-celebration", crop: [0, 160, 1080, 605] },
  { file: "19.16.34 (4)", out: "medals/rio-fight" },
  { file: "19.16.34 (5)", out: "medals/rio-referee" },
  { file: "19.16.34 (6)", out: "medals/rio-victory" },
  { file: "19.16.34 (7)", out: "medals/rio-leap" },
  { file: "19.16.34 (8)", out: "medals/rio-arms-raised" },
  { file: "19.16.34 (9)", out: "medals/rio-decision" },
  { file: "19.16.34", out: "medals/robson-gold" },
];

// Foto do treinador na Home (recorte remove o texto sobreposto e a faixa branca)
jobs.push({ path: join(root, "foto principal hero.jpeg"), out: "coach/worlds-ekaterinburg", crop: [310, 185, 680, 850] });

for (const { id, file: medalFile, path, out, crop, tone } of jobs) {
  const file = `public/images/${out}.jpg`;
  mkdirSync(dirname(file), { recursive: true });
  let img = sharp(path ?? (medalFile ? medal(medalFile) : src(id))).rotate();
  if (crop) img = img.extract({ left: crop[0], top: crop[1], width: crop[2], height: crop[3] });
  if (tone) img = img.grayscale().linear(1.05, -4); // neutraliza a iluminação magenta do evento
  const info = await img
    .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(file);
  console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
}

await sharp(src("07 (1)")).rotate().resize(1200, 630, { fit: "cover" })
  .composite([{ input: Buffer.from('<svg width="1200" height="630"><rect width="1200" height="630" fill="#080808" opacity="0.55"/><text x="70" y="500" font-family="Arial Narrow, Arial" font-weight="900" font-size="120" fill="#F5F5F5">AIRES <tspan fill="#FF6800">BOXING</tspan></text><text x="74" y="560" font-family="Arial" font-size="32" fill="#F5F5F5">Coach Claudio Aires — Sandy, Utah</text></svg>') }])
  .jpeg({ quality: 82 }).toFile("public/images/og.jpg");

const mark = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="#080808"/><path d="M96 416 212 96h88l116 320h-80l-19-62h-122l-19 62Zm119-130h82l-41-134Z" fill="#F5F5F5"/><path d="M0 466h512v46H0Z" fill="#FF6800"/></svg>');
await sharp(mark).png().toFile("src/app/icon.png");
await sharp(mark).resize(180, 180).png().toFile("src/app/apple-icon.png");
