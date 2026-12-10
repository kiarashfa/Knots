import { cp, readdir, rm, writeFile } from "node:fs/promises";
import type { Config } from "@react-router/dev/config";
import { knots } from "./src/engine/knots";
import { BASE_PATH, absoluteUrl, knotPath } from "./src/app/shared/site";

// Pages that are built to plain HTML. The recorder has no knot of its own and is not in the sitemap.
const pages = ["/", ...knots.map((k) => knotPath(k.id))];

export default {
  appDirectory: "src/app",
  // Served from https://kiarashfa.github.io/knots/ (GitHub Pages project site).
  basename: BASE_PATH,
  // A static site: every page is prerendered to HTML, then runs as a client-side app.
  ssr: false,
  // The 404 page is built like any other and moved to 404.html below.
  prerender: [...pages, "/recorder/", "/404/"],
  async buildEnd({ reactRouterConfig: { buildDirectory } }) {
    const urls = pages.map((p) => `<url><loc>${absoluteUrl(p)}</loc></url>`);
    await writeFile(
      `${buildDirectory}/client/sitemap.xml`,
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`,
    );
    // React Router writes the pages under the base path (client/knots/...), next to assets and
    // public files at the top. Pages serves the folder it is given AT the base path, so lift the
    // pages up one level, and drop the single-page fallback (it would be the home page's place).
    const client = `${buildDirectory}/client`;
    const pagesDir = `${client}/__pages`;
    // Copy and delete rather than rename: renaming a folder that was just written fails on Windows.
    const move = async (from: string, to: string) => {
      await cp(from, to, { recursive: true });
      await rm(from, { recursive: true });
    };
    await rm(`${client}/index.html`, { force: true });
    await move(`${client}${BASE_PATH.replace(/\/$/, "")}`, pagesDir);
    for (const name of await readdir(pagesDir))
      await move(`${pagesDir}/${name}`, `${client}/${name}`);
    await rm(pagesDir, { recursive: true });
    // An unknown address gets 404.html (and the status 404) at any depth.
    await move(`${client}/404/index.html`, `${client}/404.html`);
    await rm(`${client}/404`, { recursive: true });
  },
} satisfies Config;
