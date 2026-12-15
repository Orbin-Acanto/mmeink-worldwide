#!/usr/bin/env node
/**
 * Keeps public/ and the designer folder the same. The designer folder is the source of truth.
 *
 *   npm run assets:pull                report what the designer deleted or replaced
 *   npm run assets:pull -- --apply --archive <dir>
 *                                      put those changes on the site, originals go to <dir>
 *
 * Always pull first, then change the site, then mirror:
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
import sharp from "sharp";

const DEST = process.env.DESIGNER_DIR ?? "Z:/MMEink-Admin/New Marketing/MME Worldwide/Marketing Assets/Website/2026/website assets";
const args = process.argv.slice(2);
const apply = args.includes("--apply");
const archive = args.includes("--archive") ? args[args.indexOf("--archive") + 1] : null;
const pull = args.includes("--pull");
const RECORD = "scripts/designer-sync.json";
const MAX_DELETES = 25;
const PHOTO = /\.(jpe?g|png|webp)$/i;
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
  celebrations: "4x3",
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

// A placeholder that no page shows is not worth asking the designer for.
const code = data + ["app", "components", "sections"].flatMap(walk).filter((f) => /\.tsx?$/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join("\n");
const shown = (m) => code.includes(m.target) || code.includes(m.target.replace(/\d+\.png$/, "${number}.png"));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

const notes = new Map();
for (const m of missing.values()) {
  if (!shown(m)) continue;
  const dir = `${folderOf(m.target)} NEEDED`;
  if (!notes.has(dir)) notes.set(dir, []);
  const at = data.indexOf(`"${m.target}"`);
  const about = [...data.slice(Math.max(0, at - 500), at).matchAll(/(?:title|headline|projectTitle): "([^"]+)"/g)].pop()?.[1];
  const alt = data.slice(at, at + 160).match(/^[^}]*alt: "([^"]+)"/)?.[1];
  notes.get(dir).push({ ...m, about: at < 0 ? "" : alt ?? about ?? "" });
}
for (const [dir, list] of notes) {
  const video = list.some((m) => /video/.test(m.target));
  const part = gcd(list[0].width, list[0].height);
  const lines = list.map((m) => {
    const base = path.posix.basename(m.target, ".png");
    if (video) return "  hero-video.mp4";
    return `  ${base}.jpg${m.about && !/case-study/.test(base) ? `    (${m.about})` : ""}`;
  });
  notes.set(dir, [
    "WHAT GOES IN THIS FOLDER",
    `${dir.replace(/( \(\d+x\d+\))? NEEDED$/, "").split("/").join(" / ")}`, "",
    `How many: ${list.length} ${video ? "video" : list.length > 1 ? "photos" : "photo"}`,
    `Aspect ratio: ${list[0].width / part}:${list[0].height / part}. Please stick to this ratio exactly.`,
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

/** Removes a photo from the page lists. Returns false when a page needs it to stay whole. */
const unlist = (web) => {
  const file = "data/index.tsx";
  const text = fs.readFileSync(file, "utf8");
  const q = `"${web}"`;
  const esc = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const entry = new RegExp(`^[ \\t]*\\{\\s*(?:id: [^\\n]*,\\s*)?src: ${esc},\\s*alt: "[^"\\n]*",?\\s*\\},\\r?\\n`, "gm");
  const line = new RegExp(`^[ \\t]*${esc},\\r?\\n`, "gm");
  const next = text.replace(entry, "").replace(line, "");
  const elsewhere = ["app", "components", "sections", "lib"].filter((d) => fs.existsSync(d)).flatMap(walk)
    .some((f) => /\.(tsx?|css)$/.test(f) && fs.readFileSync(f, "utf8").includes(web));
  if (next === text || next.includes(q) || elsewhere) return false;
  if (apply) fs.writeFileSync(file, next);
  return true;
};

if (pull) {
  const synced = new Set(JSON.parse(fs.readFileSync(RECORD, "utf8")));
  const stem = (f) => f.replace(/\.[^./]+$/, "");
  const files = [...want].filter(([, src]) => typeof src === "string");
  const byStem = new Map(files.filter(([rel]) => PHOTO.test(rel)).map(([rel, src]) => [stem(rel), [rel, src]]));
  const swaps = [
    ...differs.filter(([rel, src]) => typeof src === "string" && fs.existsSync(`${DEST}/${rel}`)).map(([rel, src]) => [rel, rel, src]),
    ...extra.filter((f) => PHOTO.test(f) && byStem.has(stem(f))).map((f) => [f, ...byStem.get(stem(f))]),
  ];
  const swapped = new Set(swaps.map(([, rel]) => rel));
  const gone = files.filter(([rel]) => synced.has(rel) && !swapped.has(rel) && !fs.existsSync(`${DEST}/${rel}`));
  if (gone.length > MAX_DELETES && !args.includes("--force"))
    throw new Error(`${gone.length} files are missing from the designer folder. Check the drive, or add --force.`);
  if (apply && swaps.length && !archive) throw new Error("add --archive <dir> so the designer's originals are kept");

  for (const [from, rel, src] of swaps) {
    console.log(`  replaced: ${from}`);
    if (!apply) continue;
    const keep = `${archive}/${from}`;
    if (fs.existsSync(keep)) throw new Error(`already archived: ${keep}`);
    const ext = path.extname(src).slice(1).toLowerCase().replace("jpg", "jpeg");
    const img = /^(jpeg|png|webp)$/.test(ext) && sharp(fs.readFileSync(`${DEST}/${from}`)).rotate().resize({ width: 2400, withoutEnlargement: true });
    if (img) await img.toFormat(ext, ext === "png" ? { compressionLevel: 9 } : { quality: 82, mozjpeg: true }).toFile(src);
    else fs.copyFileSync(`${DEST}/${from}`, src);
    fs.mkdirSync(path.dirname(keep), { recursive: true });
    fs.renameSync(`${DEST}/${from}`, keep);
    fs.copyFileSync(src, `${DEST}/${rel}`);
  }
  for (const [rel, src] of gone) {
    const ok = unlist(src.slice(6));
    if (ok && apply) fs.unlinkSync(src);
    console.log(`  ${ok ? "deleted" : "deleted by the designer, but the page needs a replacement"}: ${rel}`);
  }
  for (const f of extra) if (!swaps.some(([from]) => from === f) && !/\.DS_Store$/.test(f)) console.log(`  new, needs a place on the page: ${f}`);
  console.log(`replaced ${swaps.length}, deleted ${gone.length}${apply ? "" : " (report only)"}`);
  process.exit(0);
}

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
  const now = [...want].filter(([rel, src]) => typeof src === "string" && fs.existsSync(`${DEST}/${rel}`)).map(([rel]) => rel);
  fs.writeFileSync(RECORD, JSON.stringify(now.sort(), null, 1) + "\n");
}

console.log(`site files ${want.size - notes.size}, NEEDED folders ${notes.size}`);
console.log(`${apply ? "copied" : "to copy"} ${stale.length}`);
console.log(`not on the site ${extra.length}${archive ? (apply ? " (moved to the archive)" : " (would move to the archive)") : ""}`);
if (!archive) for (const f of extra.slice(0, 80)) console.log(`  new? ${f}`);
for (const [f] of changed) console.log(`  changed, not touched: ${f}`);
