#!/usr/bin/env node
/**
 * Mirrors public/ into the designer folder, one folder per page and section.
 *
 *   npm run assets:mirror              report only
 *   npm run assets:mirror -- --apply   copy site files and write the NEEDED notes
 *   add --archive <dir>                also move files the site does not use into <dir>
 *
 * Files that are new or different in the designer folder are only listed unless
 * --archive is given, so new work from the designer is never lost.
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const DEST = process.env.DESIGNER_DIR ?? "Z:/MMEink-Admin/New Marketing/MME Worldwide/Marketing Assets/Website/2026/website assets";
const args = process.argv.slice(2);
const apply = args.includes("--apply");
const archive = args.includes("--archive") ? args[args.indexOf("--archive") + 1] : null;
const NOTE = "WHAT TO PUT HERE.txt";
const KEEP = /^(READ ME FIRST\.txt|Photos still needed.*\.docx)$/i;

const manifest = JSON.parse(fs.readFileSync("scripts/placeholder-manifest.json", "utf8"));
const missing = new Map(manifest.map((m) => [m.target, m]));
const data = fs.readFileSync("data/index.tsx", "utf8");

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]
  );
const hash = (f) => createHash("sha1").update(fs.readFileSync(f)).digest("hex");

const NAMES = {
  work: "Our Work", "index/cards": "Overview Page Cards", "what-we-do": "What We Do Tiles",
  "event-management": "Event Management Band", slides: "Project Slides", related: "Related Projects",
  "design-decor": "Design and Decor", "case-study": "Case Study", gifs: "Clips", videos: "Clips", images: "Photos",
  dta: "DTA", "carnegie-melon": "Carnegie Mellon", "builders-risk-and-constrution": "Builders Risk and Construction",
  "djs-music-curators": "DJs and Music Curators", "fire-led-visual": "Fire LED and Visual",
};
const RATIOS = {
  hero: "16x9", "case-study": "16x9", gallery: "4x3", "what-we-do": "4x3", "what-we-offer": "3x2", "index/cards": "1x1",
  "featured-work": "3x4", slides: "4x5", related: "4x3", reel: "16x9", difference: "16x9",
};
const title = (s) => NAMES[s] ?? s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
const label = (s) => title(s) + (RATIOS[s] ? ` (${RATIOS[s]})` : "");

/** Site path to designer folder, such as Services/Staging/Gallery (4x3). */
const folderOf = (webPath) => {
  const dir = path.posix.dirname(webPath).slice(1).replace("index/cards", "index|cards");
  if (!dir) return "Shared";
  return dir.split("/").map((s) => label(s.replace("|", "/"))).join("/");
};

const site = walk("public").map((f) => f.slice(6)).filter((f) => !/\.(txt|DS_Store|db)$/i.test(f));
const want = new Map();
for (const f of site) if (!missing.has(f)) want.set(`${folderOf(f)}/${path.posix.basename(f)}`, `public${f}`);

const notes = new Map();
for (const m of missing.values()) {
  const dir = `${folderOf(m.target)} NEEDED`;
  if (!notes.has(dir)) notes.set(dir, []);
  const at = data.indexOf(`"${m.target}"`);
  const about = [...data.slice(Math.max(0, at - 500), at).matchAll(/(?:title|headline|projectTitle): "([^"]+)"/g)].pop()?.[1];
  const alt = data.slice(at, at + 160).match(/^[^}]*alt: "([^"]+)"/)?.[1];
  notes.get(dir).push({ ...m, about: at < 0 ? "" : alt ?? about ?? "" });
}
for (const [dir, list] of notes) {
  const video = list.some((m) => /video/.test(m.target));
  const ratio = dir.match(/\((\d+)x(\d+)\)/);
  const lines = list.map((m) => {
    const base = path.posix.basename(m.target, ".png");
    if (video) return "  hero-video.mp4";
    return `  ${base}.jpg${m.about && !/case-study/.test(base) ? `    (${m.about})` : ""}`;
  });
  notes.set(dir, [
    "WHAT GOES IN THIS FOLDER",
    `${dir.replace(/ \(\d+x\d+\) NEEDED$/, "").split("/").join(" / ")}`, "",
    `How many: ${list.length} ${video ? "video" : list.length > 1 ? "photos" : "photo"}`,
    `Aspect ratio: ${ratio[1]}:${ratio[2]}. Please stick to this ratio exactly.`,
    `Size: ${list[0].width} x ${list[0].height} pixels or larger. Any high quality size at this ratio is fine.`,
    video ? "Format: MP4, no sound, 20 to 40 seconds." : "Format: JPG or PNG.",
    ...(/Case Study/.test(dir) ? ["Use one real project for all the photos, and tell us the client and project name."] : []),
    "", "Name the files like this:", ...lines, "",
    "When the folder is full, remove the word NEEDED from the folder name so we know it is ready.", "",
  ].join("\r\n"));
}
for (const [dir, text] of notes) want.set(`${dir}/${NOTE}`, { text });

const same = (rel, src) => {
  const to = `${DEST}/${rel}`;
  if (!fs.existsSync(to)) return false;
  return typeof src === "string" ? fs.statSync(to).size === fs.statSync(src).size && hash(to) === hash(src) : fs.readFileSync(to, "utf8") === src.text;
};

const have = fs.existsSync(DEST) ? walk(DEST).map((f) => f.slice(DEST.length + 1)) : [];
const extra = have.filter((f) => !want.has(f) && !KEEP.test(f));
const differs = [...want].filter(([rel, src]) => !same(rel, src));
const changed = archive ? [] : differs.filter(([rel, src]) => typeof src === "string" && fs.existsSync(`${DEST}/${rel}`));
const stale = differs.filter((d) => !changed.includes(d));

if (archive)
  for (const f of extra) {
    const to = `${archive}/${f}`;
    if (fs.existsSync(to)) throw new Error(`already archived: ${to}`);
    if (!apply) continue;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(`${DEST}/${f}`, to);
  }

if (apply) {
  for (const [rel, src] of stale) {
    const to = `${DEST}/${rel}`;
    if (archive && fs.existsSync(to)) {
      fs.mkdirSync(path.dirname(`${archive}/${rel}`), { recursive: true });
      fs.renameSync(to, `${archive}/${rel}`);
    }
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (typeof src === "string") fs.copyFileSync(src, to);
    else fs.writeFileSync(to, src.text);
  }
  const prune = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) prune(`${dir}/${e.name}`);
    if (dir !== DEST && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
  };
  prune(DEST);
}

console.log(`site files ${want.size - notes.size}, NEEDED folders ${notes.size}`);
console.log(`${apply ? "copied" : "to copy"} ${stale.length}`);
console.log(`not on the site ${extra.length}${archive ? (apply ? " (moved to the archive)" : " (would move to the archive)") : ""}`);
if (!archive) for (const f of extra.slice(0, 80)) console.log(`  new? ${f}`);
for (const [f] of changed) console.log(`  changed, not touched: ${f}`);
