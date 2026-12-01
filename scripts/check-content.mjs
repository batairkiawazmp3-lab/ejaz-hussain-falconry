/**
 * Content safety check — run after `npm run build`:   npm run check:content
 *
 * Scans every generated HTML page and fails if it finds:
 *  - any email address other than the official business email
 *  - phone (tel:), WhatsApp or Messenger links
 *  - Facebook links that are not the official profile or a listed portfolio Reel
 *  - unreplaced {placeholders} from the translation files
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

// Read the official values straight from the project's config and data files
const siteConfig = readFileSync(join("config", "site.ts"), "utf8");
const portfolioData = readFileSync(join("data", "portfolio.ts"), "utf8");
const OFFICIAL_EMAIL = siteConfig.match(/contactEmail:\s*"([^"]+)"/)[1].toLowerCase();
const ALLOWED_FACEBOOK = [
  siteConfig.match(/facebookUrl:\s*"([^"]+)"/)[1],
  ...[...portfolioData.matchAll(/url:\s*"(https:\/\/www\.facebook\.com\/[^"]+)"/g)].map((m) => m[1]),
];
const ALLOWED_EMAIL_LIKE = new Set([OFFICIAL_EMAIL, "name@company.com"]); // form placeholder

const root = join(".next", "server", "app");
const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
})(root);

let problems = 0;
const report = (file, msg) => {
  problems++;
  console.error(`✗ ${file}: ${msg}`);
};

for (const file of files) {
  const html = readFileSync(file, "utf8");
  const text = html.replace(/<script[\s\S]*?<\/script>/g, "");
  for (const m of html.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)) {
    if (!ALLOWED_EMAIL_LIKE.has(m[0].toLowerCase())) report(file, `unexpected email ${m[0]}`);
  }
  if (/href="tel:/i.test(html)) report(file, "phone link found");
  if (/wa\.me|api\.whatsapp|whatsapp:\/\//i.test(html)) report(file, "WhatsApp link found");
  if (/m\.me\/|messenger\.com/i.test(html)) report(file, "Messenger link found");
  for (const m of html.matchAll(/href="(https:\/\/(?:www\.)?facebook\.com[^"]*)"/g)) {
    const url = m[1].replace(/&amp;/g, "&");
    if (!ALLOWED_FACEBOOK.includes(url)) report(file, `unlisted Facebook link ${url}`);
  }
  for (const m of text.matchAll(/>[^<]*\{[a-zA-Z]+\}[^<]*</g)) report(file, `unreplaced placeholder: ${m[0].slice(0, 80)}`);
}

console.log(`Checked ${files.length} HTML files.`);
if (problems) {
  console.error(`${problems} problem(s) found.`);
  process.exit(1);
}
console.log("✓ No contact, link or placeholder problems found.");
