#!/usr/bin/env node
/**
 * Copy listed marketplace plugins into Cursor's local plugin folder.
 * This is the test surface. Marketplace is later.
 */
import { cpSync, existsSync, mkdirSync, rmSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const localRoot = join(homedir(), ".cursor", "plugins", "local");
const listed = ["holoscript", "holomesh"];
const retire = ["holoscript-framework", "holoscript-runtime"];

mkdirSync(localRoot, { recursive: true });

for (const name of listed) {
  const src = join(root, "plugins", name);
  const dest = join(localRoot, name);
  if (!existsSync(src)) {
    console.error(`missing plugins/${name}`);
    process.exit(1);
  }
  rmSync(dest, { recursive: true, force: true });
  cpSync(src, dest, { recursive: true });
  console.log(`synced ${name} -> local`);
}

for (const name of retire) {
  const dest = join(localRoot, name);
  if (existsSync(dest)) {
    rmSync(dest, { recursive: true, force: true });
    console.log(`removed leftover ${name}`);
  }
}

const names = readdirSync(localRoot);
console.log(`local plugins: ${names.join(", ")}`);
console.log("Reload Cursor (Developer: Reload Window) before judging.");
