/**
 * Regenerates the downloadable PDF media kits from the live pages, so the PDF
 * always uses the same verified data as the website.
 *
 * One-time setup:   npm i -D playwright && npx playwright install chromium
 * Then:             npm run build && npm start      (in one terminal)
 *                   node scripts/generate-media-kit-pdf.mjs   (in another)
 *
 * Optional: BASE_URL=https://your-site.vercel.app node scripts/generate-media-kit-pdf.mjs
 */
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const targets = [
  { path: "/media-kit", out: "public/media-kit/ejaz-hussain-falconry-media-kit-en.pdf" },
  { path: "/ar/media-kit", out: "public/media-kit/ejaz-hussain-falconry-media-kit-ar.pdf" },
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const t of targets) {
  await page.goto(base + t.path, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: t.out, format: "A4", printBackground: true, preferCSSPageSize: true });
  console.log("Saved", t.out);
}
await browser.close();
