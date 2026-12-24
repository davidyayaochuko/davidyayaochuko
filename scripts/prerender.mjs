import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { routes } from "../src/content.js";
import { headTags, missing, viewFor } from "../src/views.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE = "https://davidyayaochuko.com";

function pageFile(route) {
  if (route === "/") return join(dist, "index.html");
  return join(dist, `${route.slice(1)}.html`);
}

function inject(template, view) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>\s*/g, "");
  html = html.replace(/<meta name="description"[^>]*>\s*/g, "");
  html = html.replace(/<link rel="canonical"[^>]*>\s*/g, "");
  html = html.replace("<!--app-head-->", `${headTags(view)}\n`);
  if (html.includes('<main id="app"></main>')) {
    html = html.replace('<main id="app"></main>', `<main id="app">${view.html}</main>`);
  } else {
    html = html.replace(/<main id="app">[\s\S]*?<\/main>/, `<main id="app">${view.html}</main>`);
  }
  return html;
}

const template = await readFile(join(dist, "index.html"), "utf8");

for (const route of routes()) {
  const view = viewFor(route);
  const file = pageFile(route);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, inject(template, view));
}

await writeFile(join(dist, "404.html"), inject(template, missing()));

const urls = routes()
  .map((route) => `  <url><loc>${SITE}${route === "/" ? "/" : route}</loc></url>`)
  .join("\n");
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

await writeFile(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`,
);

console.log("Prerendered", routes().length, "routes plus 404, sitemap, and robots.");
