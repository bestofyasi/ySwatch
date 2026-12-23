import { createHash } from "node:crypto";
// Checks manifests, frontmatter, and every relative link or named skill in the plugin.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const fail = (file, message) => errors.push(`${relative(root, file)}: ${message}`);
const json = (path) => {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    fail(path, error.message);
    return {};
  }
};

const NAME = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/;
const MANIFEST_KEYS = new Set([
  "$schema", "name", "displayName", "description", "version", "minClientVersions", "author",
  "publisher", "homepage", "repository", "license", "logo", "keywords", "category", "tags",
  "commands", "agents", "skills", "rules", "hooks", "variables", "mcpServers",
]);

const versions = new Set();
for (const host of [".cursor-plugin", ".claude-plugin"]) {
  const marketplacePath = join(root, host, "marketplace.json");
  const marketplace = json(marketplacePath);
  if (!marketplace.name) fail(marketplacePath, "name is required");
  for (const entry of marketplace.plugins ?? []) {
    const manifestPath = join(root, entry.source, host, "plugin.json");
    if (!existsSync(manifestPath)) {
      fail(marketplacePath, `no manifest at ${relative(root, manifestPath)}`);
      continue;
    }
    const manifest = json(manifestPath);
    versions.add(manifest.version);
    if (!NAME.test(manifest.name ?? "")) fail(manifestPath, "name must be kebab-case");
    if (manifest.name !== entry.name) fail(manifestPath, "name differs from the marketplace entry");
    for (const key of Object.keys(manifest)) {
      if (!MANIFEST_KEYS.has(key)) fail(manifestPath, `unknown key "${key}"`);
    }
    for (const key of ["logo", "skills", "agents"]) {
      if (manifest[key] && !existsSync(join(root, entry.source, manifest[key]))) {
        fail(manifestPath, `${key} path does not exist: ${manifest[key]}`);
      }
    }
  }
}
const portable = json(join(root, "plugin/plugin.json"));
const catalogPath = join(root, ".agents/plugins/marketplace.json");
const listing = json(catalogPath).plugins?.find((entry) => entry.name === portable.name);
if (listing?.source?.path !== "./plugin") fail(catalogPath, "missing local plugin entry");
versions.add(portable.version);
if (versions.size > 1) errors.push(`manifest versions differ: ${[...versions].join(", ")}`);

const plugin = join(root, "plugin");
const walk = (dir) =>
  !existsSync(dir)
    ? []
    : readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? walk(path) : [path];
      });

const frontmatter = (path) => {
  const match = readFileSync(path, "utf8").match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  return Object.fromEntries(
    match[1].split("\n").flatMap((line) => {
      const pair = line.match(/^([\w-]+):\s*(.*)$/);
      return pair ? [[pair[1], pair[2].replace(/^"|"$/g, "")]] : [];
    }),
  );
};

const skillsDir = join(plugin, "skills");
const skillNames = existsSync(skillsDir)
  ? readdirSync(skillsDir).filter((name) => statSync(join(skillsDir, name)).isDirectory())
  : [];
for (const name of skillNames) {
  const path = join(skillsDir, name, "SKILL.md");
  if (!existsSync(path)) {
    errors.push(`plugin/skills/${name}: SKILL.md is missing`);
    continue;
  }
  const meta = frontmatter(path);
  if (!meta) fail(path, "frontmatter is missing");
  else {
    if (meta.name !== name) fail(path, `name "${meta.name}" differs from its folder`);
    if (!meta.description) fail(path, "description is required");
  }
}
const agentFiles = walk(join(plugin, "agents")).filter((path) => path.endsWith(".md"));
for (const path of agentFiles) {
  const meta = frontmatter(path);
  if (!meta?.name || !meta?.description) fail(path, "name and description are required");
}

const known = new Set([
  ...skillNames,
  ...agentFiles.map((path) => frontmatter(path)?.name),
]);
const markdown = [...walk(plugin), join(root, "README.md")].filter(
  (path) => path.endsWith(".md") && existsSync(path),
);
for (const path of markdown) {
  const text = readFileSync(path, "utf8");
  for (const [, target] of text.matchAll(/\]\((\.{1,2}\/[^)#\s]+)/g)) {
    if (!existsSync(resolve(dirname(path), target))) fail(path, `broken link ${target}`);
  }
  for (const [, name] of text.matchAll(/\*\*((?:principle|yswatch)-[a-z-]+)\*\*/g)) {
    if (!known.has(name)) fail(path, `names "${name}", which does not exist`);
  }
}

const strategy = join(skillsDir, "beyond-the-happy-path", "SKILL.md");
const pin = json(join(root, "scripts/yskill.json"));
if (!existsSync(strategy) || createHash("sha256").update(readFileSync(strategy)).digest("hex") !== pin.skillSha256) {
  fail(strategy, "restore the ySkills copy with python3 scripts/sync-yskill.py /path/to/ySkills");
}

const mode = join(skillsDir, "y-mode");
if (!existsSync(join(mode, "SKILL.md"))) {
  fail(mode, "missing entry skill");
} else {
  const text = readFileSync(join(mode, "SKILL.md"), "utf8");
  const lines = text.trimEnd().split("\n").length;
  if (lines >= 110) fail(join(mode, "SKILL.md"), `${lines} lines, the limit is under 110`);
  for (const name of skillNames.filter((name) => name.startsWith("principle-"))) {
    if (!text.includes(name)) fail(join(mode, "SKILL.md"), `principle index omits ${name}`);
  }
  for (const path of walk(join(mode, "playbooks"))) {
    const name = path.split("/").pop();
    if (!text.includes(name)) fail(join(mode, "SKILL.md"), `playbook router omits ${name}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  `ok: ${skillNames.length} skills, ${agentFiles.length} agents, ${markdown.length} markdown files, version ${[...versions][0]}`,
);
