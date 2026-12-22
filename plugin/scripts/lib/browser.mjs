import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const EXIT_NO_BROWSER = 3;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
};

async function loadPlaywright() {
  const here = dirname(fileURLToPath(import.meta.url));
  for (const base of [process.cwd(), here]) {
    for (const name of ["playwright", "playwright-core", "@playwright/test"]) {
      try {
        const path = createRequire(join(base, "noop.js")).resolve(name);
        const module = await import(pathToFileURL(path).href);
        const chromium = module.chromium ?? module.default?.chromium;
        if (chromium) return chromium;
      } catch {
        continue;
      }
    }
  }
  return null;
}

export async function launch() {
  const chromium = await loadPlaywright();
  if (!chromium) {
    console.error(
      "Playwright was not found from this folder. Use the host's browser tools instead, or run: npm i -D playwright",
    );
    process.exit(EXIT_NO_BROWSER);
  }
  const problems = [];
  for (const channel of [undefined, "chrome", "msedge"]) {
    try {
      const browser = await chromium.launch(channel ? { channel } : {});
      if (channel) console.error(`using installed ${channel}, because Playwright's own Chromium is not installed`);
      return browser;
    } catch (error) {
      problems.push(String(error).split("\n")[0]);
    }
  }
  console.error(`No browser could start. Run: npx playwright install chromium\n${problems.join("\n")}`);
  process.exit(EXIT_NO_BROWSER);
}

function serve(rootDir) {
  const server = createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let path = join(rootDir, normalize(pathname));
    if (path.startsWith(rootDir) && existsSync(path) && statSync(path).isDirectory()) {
      path = join(path, "index.html");
    }
    if (!path.startsWith(rootDir) || !existsSync(path)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
    response.end(readFileSync(path));
  });
  return new Promise((done) => server.listen(0, "127.0.0.1", () => done(server)));
}

// Local files are served over http because browsers hide stylesheet rules on file:// pages.
export async function openTargets(targets) {
  const servers = [];
  const pages = [];
  for (const target of targets) {
    if (/^https?:/.test(target)) {
      const url = new URL(target);
      const slug = `${url.pathname}${url.search}`.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
      pages.push({ url: target, slug: slug || "index" });
      continue;
    }
    const [file, query = ""] = target.split("?");
    const path = resolve(file);
    if (!existsSync(path)) {
      console.error(`No such file: ${path}`);
      process.exit(2);
    }
    const isDir = statSync(path).isDirectory();
    const server = await serve(isDir ? path : dirname(path));
    servers.push(server);
    const name = isDir ? "" : basename(path);
    const slug = [isDir ? basename(path) : name.replace(/\.html?$/, ""), query]
      .filter(Boolean)
      .join("-")
      .replace(/[^a-z0-9]+/gi, "-");
    pages.push({
      url: `http://127.0.0.1:${server.address().port}/${encodeURIComponent(name)}${query ? `?${query}` : ""}`,
      slug,
    });
  }
  return { pages, close: () => servers.forEach((server) => server.close()) };
}

export function parseArgs(argv, flags) {
  const options = { targets: [] };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (!arg.startsWith("--")) {
      options.targets.push(arg);
      continue;
    }
    const name = arg.slice(2);
    if (!(name in flags)) {
      console.error(`Unknown option ${arg}`);
      process.exit(2);
    }
    if (flags[name] === "boolean") options[name] = true;
    else {
      index += 1;
      if (argv[index] === undefined) {
        console.error(`${arg} needs a value`);
        process.exit(2);
      }
      options[name] = flags[name] === "list" ? argv[index].split(",").map((v) => v.trim()) : argv[index];
    }
  }
  return options;
}

export function parseWidths(values, fallback) {
  const widths = (values ?? fallback).map(Number);
  if (widths.some((width) => !Number.isInteger(width) || width < 160)) {
    console.error("--widths takes whole numbers from 160, such as 390,1440");
    process.exit(2);
  }
  return widths;
}

export async function loadSteps(file) {
  if (!file) return null;
  const module = await import(pathToFileURL(resolve(file)).href);
  if (typeof module.default !== "function") {
    console.error(`${file} must have: export default async (page) => { ... }`);
    process.exit(2);
  }
  return module.default;
}

// 664 is what a common phone shows once the browser's own bars are on screen.
export const viewport = (width) => ({ width, height: width < 600 ? 664 : width < 1000 ? 1024 : 900 });

export async function visit(page, url) {
  const response = await page.goto(url, { waitUntil: "load", timeout: 30000 });
  if (response && response.status() >= 400) throw new Error(`${url} answered ${response.status()}`);
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}
