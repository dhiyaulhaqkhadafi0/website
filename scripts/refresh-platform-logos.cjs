/* eslint-disable @typescript-eslint/no-require-imports -- Standalone CommonJS maintenance script. */
// Explicit maintenance command, independent of site builds. Keep existing images and their provenance.
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const catalog = path.join(root, "src/content");
const dir = path.join(root, "public/images/platforms");
const manifestPath = path.join(catalog, "platform-logos.json");
const cliSlugs = new Set(process.argv.slice(2));
const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/135.0.0.0 Safari/537.36",
};

async function fetchSafe(url, accept, limit = 1024 * 1024) {
  if (new URL(url).protocol !== "https:") throw new Error("HTTPS required");
  const response = await fetch(url, { headers: { ...headers, Accept: accept }, signal: AbortSignal.timeout(12000) });
  if (!response.ok || new URL(response.url).protocol !== "https:") throw new Error(`HTTP ${response.status}`);
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) throw new Error("Response too large");
      chunks.push(value);
      if (accept === "text/html" && /<\/head>/i.test(Buffer.from(value).toString())) break;
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  return { url: response.url, bytes: Buffer.concat(chunks) };
}

function attributes(tag) {
  return Object.fromEntries(Array.from(tag.matchAll(/([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+))/g),
    ([, key, double, single, unquoted]) => [key.toLowerCase(), double ?? single ?? unquoted]));
}

function absolute(value, base) {
  try {
    const url = new URL(value.replaceAll("&amp;", "&"), base);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

async function saveIcon(slug, url) {
  const { bytes, url: source } = await fetchSafe(url, "image/*,*/*;q=0.8");
  const isIco = bytes.length >= 22 && bytes.readUInt32LE(0) === 0x00010000 && bytes.readUInt16LE(4) > 0;
  const output = isIco ? bytes : await sharp(bytes, { limitInputPixels: 4096 * 4096 })
    .resize(64, 64, { fit: "inside", withoutEnlargement: true }).webp({ quality: 88 }).toBuffer();
  if (output.length > 128 * 1024) throw new Error("Icon too large");
  const file = `${slug}.${isIco ? "ico" : "webp"}`;
  await fs.writeFile(path.join(dir, file), output);
  return { path: `/images/platforms/${file}`, source };
}

async function discover(page) {
  const { url, bytes } = await fetchSafe(page, "text/html", 2 * 1024 * 1024);
  const links = Array.from(bytes.toString().matchAll(/<link\b[^>]*>/gi), ([tag]) => attributes(tag));
  const declared = links
    .filter(link => /^(?:shortcut\s+)?(?:icon|apple-touch-icon(?:-precomposed)?|mask-icon)$/i.test(link.rel ?? "") && link.href)
    .sort((a, b) => Number(!a.rel.startsWith("apple")) - Number(!b.rel.startsWith("apple")))
    .map(link => absolute(link.href, url));
  return [...declared, absolute("/favicon.ico", url)].filter(Boolean);
}

async function main() {
  const original = await fs.readFile(path.join(catalog, "freelance-directory.ts"), "utf8");
  const additional = JSON.parse(await fs.readFile(path.join(catalog, "freelance-directory-platforms.json"), "utf8"));
  const entries = [
    ...Array.from(original.matchAll(/platform\(\{ slug: "([^"]+)", name: "[^"]+", website: "([^"]+)"/g),
      ([, slug, website]) => ({ slug, website })),
    ...additional,
  ];
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  const overrides = process.env.PLATFORM_LOGO_SOURCES
    ? JSON.parse(await fs.readFile(process.env.PLATFORM_LOGO_SOURCES, "utf8"))
    : {};
  await fs.mkdir(dir, { recursive: true });
  const pending = entries.filter(({ slug }) => cliSlugs.size ? cliSlugs.has(slug) : !manifest[slug]);

  async function worker() {
    while (pending.length) {
      const { slug, website, source } = pending.shift();
      const input = new URL(website);
      const sites = [...new Set([website, input.origin, source].filter(Boolean))];
      const tried = new Set();
      async function useIcons(urls) {
        for (const url of urls) {
          if (!url || tried.has(url)) continue;
          tried.add(url);
          try {
            manifest[slug] = await saveIcon(slug, url);
            console.log(`${slug} ${manifest[slug].source}`);
            return true;
          } catch { /* Try the next official icon source. */ }
        }
        return false;
      }
      if (await useIcons(overrides[slug] ?? [])) continue;
      for (const site of sites) {
        const icons = await discover(site).catch(() => []);
        if (await useIcons(icons)) break;
      }
      if (!manifest[slug] && !await useIcons(["/favicon.ico", "/apple-touch-icon.png", "/favicon.png", "/favicon.svg"].map(file => absolute(file, website)))) {
        console.log(`${slug} MISSING`);
      }
    }
  }
  await Promise.all(Array.from({ length: 10 }, worker));
  const ordered = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  await fs.writeFile(manifestPath, JSON.stringify(ordered, null, 2) + "\n");
  console.log(`${Object.keys(ordered).length}/${entries.length} platform icons stored locally.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
