import http from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import type { Page } from "playwright";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const args = process.argv.slice(2);
const flag = (n: string) => args.includes(`--${n}`);
const opt = (n: string, d: string) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : d;
};

const INDEX_PATH = opt("index", "/croakerverse");
const OUT_DIR = path.resolve(opt("out", "pdf"));
const SITE_DIR = path.resolve("out");
const SCALE = Number(opt("scale", "0.75"));   // 1 = full size; smaller fits more on each page
const IMG_MAX = Number(opt("img-max", "4"));  // tallest an image may be, in inches
if (!(SCALE >= 0.1 && SCALE <= 2) || !(IMG_MAX > 0)) throw new Error("--scale must be 0.1-2 and --img-max a positive number");

// Printing rules injected into every page: black on white, no navbar/snow/buttons.
const PRINT_CSS = `
  .site-nav, canvas, progress, label[for="page-progress"], button, .site-button { display: none !important; }
  html, body, main, .card, .panel, .box { background: #fff !important; box-shadow: none !important; }
  * { color: #000 !important; text-shadow: none !important; border-color: #000 !important; }
  a { text-decoration: none !important; }
  .panel, .box, .card { border-width: 1px !important; }
  main { min-height: 0 !important; padding: 0 !important; }
  .heading-sub::before { display: none !important; }
  /* compact posts */
  .panel { padding: 0.6rem !important; }
  div:has(> .panel) { padding: 0.25rem 0 !important; max-width: none !important; }
  img, video { max-width: 100% !important; max-height: ${IMG_MAX}in !important; width: auto !important; height: auto !important; object-fit: contain; }
  .bg-white { background: #000 !important; }   /* poll result bars */
  .bg-acid  { background: #666 !important; }
`;

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".gif": "image/gif", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ico": "image/x-icon",
};

// Tiny static server for the exported site (handles /x -> x.html and /x/ -> x/index.html).
async function serveOut(dir: string) {
  const root = dir + path.sep;
  const server = http.createServer(async (req, res) => {
    const urlPath = decodeURIComponent((req.url ?? "/").split("?")[0]);
    for (const c of [urlPath, urlPath + ".html", path.join(urlPath, "index.html")]) {
      const file = path.join(dir, c);
      if (!(file + path.sep).startsWith(root)) continue; // never leave the folder
      try {
        if ((await stat(file)).isFile()) {
          res.writeHead(200, { "content-type": MIME[path.extname(file)] ?? "application/octet-stream" });
          res.end(await readFile(file));
          return;
        }
      } catch { /* try the next candidate */ }
    }
    res.writeHead(404);
    res.end("not found");
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  const { port } = server.address() as AddressInfo;
  return { url: `http://127.0.0.1:${port}`, close: () => server.close() };
}

async function retry<T>(label: string, fn: () => Promise<T>): Promise<T> {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i >= 3) throw new Error(`${label}: ${(e as Error).message}`);
      console.log(`  retrying ${label} (${i}/3)`);
      await new Promise((r) => setTimeout(r, 2000 * i));
    }
  }
}

async function getArcLinks(page: Page, base: string): Promise<string[]> {
  await page.goto(base + INDEX_PATH, { waitUntil: "load" });
  const hrefs = await page.$$eval("h3 a", (as) => as.map((a) => (a as HTMLAnchorElement).href));
  return [...new Set(hrefs)];
}

// Prints one site page to a PDF and returns the URL of its "Next →" link (or null).
async function printPage(page: Page, url: string, file: string, first: boolean): Promise<string | null> {
  await retry(url, async () => {
    await page.goto(url, { waitUntil: "load" });
    await page.addStyleTag({
      content: PRINT_CSS + (first ? "" : " h1 { display: none !important; }"), // arc title only on its first page
    });
    // lazy images only load near the viewport, so force them all and wait
    await page.evaluate(async () => {
      const imgs = Array.from(document.images);
      imgs.forEach((i) => { i.loading = "eager"; });
      await Promise.all(
        imgs.map((i) => i.complete ? null : new Promise((r) => {
          i.onload = i.onerror = () => r(null);
          setTimeout(() => r(null), 30000);
        })),
      );
    });
  });
  const next = await page.evaluate(() => {
    const a = Array.from(document.querySelectorAll("a")).find((x) => x.textContent?.trim() === "Next →");
    return a ? (a as HTMLAnchorElement).href : null;
  });
  await page.pdf({
    path: file, format: "Letter", printBackground: true, scale: SCALE,
    margin: { top: "0.5in", bottom: "0.6in", left: "0.5in", right: "0.5in" },
  });
  return next;
}

async function merge(files: string[], out: string, title: string, numbers: boolean) {
  const doc = await PDFDocument.create();
  doc.setTitle(title);
  for (const f of files) {
    const src = await PDFDocument.load(await readFile(f));
    (await doc.copyPages(src, src.getPageIndices())).forEach((p) => doc.addPage(p));
  }
  if (numbers) {
    const font = await doc.embedFont(StandardFonts.Helvetica);
    doc.getPages().forEach((p, i) => {
      const label = String(i + 1);
      const w = font.widthOfTextAtSize(label, 9);
      p.drawText(label, { x: (p.getWidth() - w) / 2, y: 22, size: 9, font, color: rgb(0.3, 0.3, 0.3) });
    });
  }
  await writeFile(out, await doc.save());
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const given = opt("base", "");
  const server = given ? null : await serveOut(SITE_DIR);
  const base = (given || server!.url).replace(/\/$/, "");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 } });

  try {
    const arcs = await getArcLinks(page, base);
    if (arcs.length === 0) throw new Error(`No arc links found on ${base}${INDEX_PATH} (looking for links inside <h3>).`);
    console.log(`Found ${arcs.length} arcs.`);

    const arcFiles: string[] = [];
    for (let i = 0; i < arcs.length; i++) {
      const slug = new URL(arcs[i]).pathname.split("/").filter(Boolean).pop() ?? `arc-${i + 1}`;
      const arcPdf = path.join(OUT_DIR, `${String(i + 1).padStart(2, "0")}-${slug}.pdf`);
      arcFiles.push(arcPdf);

      const exists = await stat(arcPdf).then(() => true, () => false);
      if (exists && !flag("force")) { console.log(`[${i + 1}/${arcs.length}] ${slug}: already done, skipping`); continue; }

      const tmp = path.join(OUT_DIR, `.tmp-${slug}`);
      await rm(tmp, { recursive: true, force: true });
      await mkdir(tmp, { recursive: true });

      const seen = new Set<string>();
      const pages: string[] = [];
      let url: string | null = arcs[i];
      while (url && !seen.has(url)) {
        seen.add(url);
        const file = path.join(tmp, `p${String(pages.length + 1).padStart(5, "0")}.pdf`);
        process.stdout.write(`[${i + 1}/${arcs.length}] ${slug}: page ${pages.length + 1}\r`);
        url = await printPage(page, url, file, pages.length === 0);
        pages.push(file);
      }
      await merge(pages, arcPdf, slug, false);
      await rm(tmp, { recursive: true, force: true });
      console.log(`[${i + 1}/${arcs.length}] ${slug}: ${pages.length} site pages -> ${path.basename(arcPdf)}`);
    }

    if (!flag("no-merge")) {
      const final = path.join(OUT_DIR, "croakerverse.pdf");
      await merge(arcFiles, final, "The Croakerverse", !flag("no-numbers"));
      console.log(`Wrote ${final}`);
    }
  } finally {
    await browser.close();
    server?.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
