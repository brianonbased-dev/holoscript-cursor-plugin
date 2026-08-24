#!/usr/bin/env node
/**
 * Packaging checks for the HoloScript Cursor plugin marketplace repo.
 * Run from repo root: node scripts/validate.mjs
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const kebab = /^[a-z0-9]+(?:[-.][a-z0-9]+)*$/;
const banned = [
  /C:\\/i,
  /\/Users\/josep/i,
  /127\.0\.0\.1/,
  /192\.168\.0\.119/,
  /holojetson/i,
  /brianonbased-dev/i,
  /Joseph Tax/i,
  /x-mcp-api-key/i,
];

function read(rel) {
  const path = join(root, rel);
  if (!existsSync(path)) {
    errors.push(`missing file: ${rel}`);
    return null;
  }
  return readFileSync(path, "utf8");
}

function json(rel) {
  const text = read(rel);
  if (text == null) return null;
  try {
    return JSON.parse(text);
  } catch (err) {
    errors.push(`${rel}: invalid JSON (${err.message})`);
    return null;
  }
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

function frontmatter(rel, required) {
  const text = read(rel);
  if (text == null) return;
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push(`${rel}: missing YAML frontmatter`);
    return;
  }
  for (const key of required) {
    if (!new RegExp(`^${key}\\s*:`, "m").test(match[1])) {
      errors.push(`${rel}: frontmatter missing ${key}`);
    }
  }
}

function scanBanned() {
  for (const file of walk(join(root, "plugins"))) {
    const rel = relative(root, file).replaceAll("\\", "/");
    if (rel.endsWith(".svg")) continue;
    const text = readFileSync(file, "utf8");
    for (const pattern of banned) {
      if (pattern.test(text)) {
        errors.push(`${rel}: contains banned private-machine pattern ${pattern}`);
      }
    }
  }
}

function collectVars(text) {
  return [...text.matchAll(/\$\{([A-Z][A-Z0-9_]*)\}/g)].map((m) => m[1]);
}

const marketplace = json(".cursor-plugin/marketplace.json");
if (marketplace) {
  if (!kebab.test(marketplace.name || "")) {
    errors.push("marketplace.json name must be kebab-case");
  }
  if (!marketplace.owner?.name) errors.push("marketplace.json owner.name required");
  if (!Array.isArray(marketplace.plugins) || marketplace.plugins.length === 0) {
    errors.push("marketplace.json plugins[] required");
  }
  const names = new Set();
  for (const plugin of marketplace.plugins || []) {
    if (!kebab.test(plugin.name || "")) {
      errors.push(`plugin entry ${plugin.name} is not kebab-case`);
    }
    if (names.has(plugin.name)) errors.push(`duplicate plugin name ${plugin.name}`);
    names.add(plugin.name);
    const source = plugin.source;
    if (!source || source.includes("..") || source.startsWith("/")) {
      errors.push(`plugin ${plugin.name}: source must be a relative path`);
    }
    const manifestRel = join(source, ".cursor-plugin/plugin.json").replaceAll("\\", "/");
    const manifest = json(manifestRel);
    if (!manifest) continue;
    if (manifest.name !== plugin.name) {
      errors.push(`${manifestRel}: name ${manifest.name} != marketplace entry ${plugin.name}`);
    }
    if (!manifest.description) errors.push(`${manifestRel}: description required`);
    if (manifest.logo && !existsSync(join(root, source, manifest.logo))) {
      errors.push(`${source}: logo missing (${manifest.logo})`);
    }
    const mcpRel = join(source, "mcp.json").replaceAll("\\", "/");
    const mcp = existsSync(join(root, source, "mcp.json")) ? json(mcpRel) : null;
    const declared = new Set(
      Object.keys(manifest.variables?.properties || {}),
    );
    if (mcp) {
      for (const name of collectVars(JSON.stringify(mcp))) {
        if (!declared.has(name)) {
          errors.push(`${mcpRel}: \${${name}} is not declared in plugin.json variables`);
        }
      }
    }
    const pluginRoot = join(root, source);
    const skillsDir = join(pluginRoot, "skills");
    if (existsSync(skillsDir)) {
      for (const skill of readdirSync(skillsDir)) {
        frontmatter(join(source, "skills", skill, "SKILL.md").replaceAll("\\", "/"), [
          "name",
          "description",
        ]);
      }
    }
    const commandsDir = join(pluginRoot, "commands");
    if (existsSync(commandsDir)) {
      for (const file of readdirSync(commandsDir)) {
        frontmatter(join(source, "commands", file).replaceAll("\\", "/"), [
          "name",
          "description",
        ]);
      }
    }
    const rulesDir = join(pluginRoot, "rules");
    if (existsSync(rulesDir)) {
      for (const file of readdirSync(rulesDir)) {
        frontmatter(join(source, "rules", file).replaceAll("\\", "/"), ["description"]);
      }
    }
  }
}

for (const rel of ["README.md", "LICENSE", "PRIVACY.md", "SUPPORT.md"]) {
  if (!existsSync(join(root, rel))) errors.push(`missing ${rel}`);
}

scanBanned();

if (errors.length) {
  console.error(`FAIL (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("OK");
