#!/usr/bin/env node
// Replace design-system/ with a fresh export from the Design System artifact.
// Usage: npm run ds:update -- <path to the downloaded .zip or unpacked folder>
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, rmSync, statSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const src = process.argv[2];
if (!src) { console.error("Usage: npm run ds:update -- <export.zip | folder>"); process.exit(1); }
let dir = resolve(src);
if (statSync(dir).isFile()) {
  const tmp = mkdtempSync(join(tmpdir(), "ds-"));
  execFileSync("unzip", ["-q", dir, "-d", tmp]);
  dir = tmp;
}
// The export may keep files under project/, possibly inside one top folder.
const find = (d, depth = 0) => {
  if (existsSync(join(d, "tokens.json"))) return d;
  if (existsSync(join(d, "project", "tokens.json"))) return join(d, "project");
  if (depth > 1) return null;
  for (const e of readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) { const r = find(join(d, e.name), depth + 1); if (r) return r; }
  return null;
};
const root = find(dir);
if (!root) { console.error("No tokens.json found in that export."); process.exit(1); }

const dest = resolve("design-system");
rmSync(dest, { recursive: true, force: true });
cpSync(root, dest, { recursive: true, filter: (p) => !p.endsWith("design-system.json") && !p.includes("/archived/") });
console.log(`design-system/ updated from ${root}`);
try { console.log(execFileSync("git", ["status", "--short", "design-system"], { encoding: "utf8" }) || "No changes."); } catch {}
