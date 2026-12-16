#!/usr/bin/env node
// Installs (or updates) the Overlord skill for Claude Code. Safe to run again after editing the skill.
//   node install.mjs            install or update everything
//   node install.mjs --no-hook  install the skill and profile, but don't register the always-on hook
//   node install.mjs --uninstall  remove the skill and the hook; your learning data is kept
//
// 1. Copies this folder to ~/.claude/skills/overlord (replacing the old installed copy).
// 2. Creates ~/.claude/vibe-learn/profile.md from the template, but only if it doesn't exist.
//    An existing profile is never overwritten; missing setting lines are added.
// 3. Registers the UserPromptSubmit hook in ~/.claude/settings.json, keeping everything else in
//    the file. It backs the file up first and doesn't add the hook twice.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC = path.dirname(fileURLToPath(import.meta.url));
const CLAUDE = path.join(os.homedir(), ".claude");
const DEST = path.join(CLAUDE, "skills", "overlord");
const PROFILE = path.join(CLAUDE, "vibe-learn", "profile.md");
const SETTINGS = path.join(CLAUDE, "settings.json");
const HOOK_FILE = path.join(DEST, "hooks", "vibe-learn.mjs").replace(/\\/g, "/");
const HOOK_CMD = `node "${HOOK_FILE}"`;
const noHook = process.argv.includes("--no-hook");

// Uninstall: remove the skill and the hook entry, keep the profile and journals.
if (process.argv.includes("--uninstall")) {
  fs.rmSync(DEST, { recursive: true, force: true });
  console.log(`skill   -> removed ${DEST}`);
  if (fs.existsSync(SETTINGS)) {
    const raw = fs.readFileSync(SETTINGS, "utf8");
    let settings;
    try { settings = JSON.parse(raw); } catch (e) {
      console.error(`settings.json is not valid JSON, so the hook was left in place: ${e.message}`);
      process.exit(1);
    }
    const groups = settings.hooks?.UserPromptSubmit;
    if (Array.isArray(groups)) {
      fs.writeFileSync(`${SETTINGS}.bak-overlord`, raw, "utf8");
      for (const g of groups) if (Array.isArray(g.hooks))
        g.hooks = g.hooks.filter((h) => !(typeof h.command === "string" && h.command.includes("vibe-learn.mjs")));
      settings.hooks.UserPromptSubmit = groups.filter((g) => !Array.isArray(g.hooks) || g.hooks.length);
      if (!settings.hooks.UserPromptSubmit.length) delete settings.hooks.UserPromptSubmit;
      if (!Object.keys(settings.hooks).length) delete settings.hooks;
      fs.writeFileSync(SETTINGS, JSON.stringify(settings, null, 2) + "\n", "utf8");
      console.log("hook    -> removed (backup: settings.json.bak-overlord)");
    }
  }
  console.log(`\nKept your learning data in ${path.dirname(PROFILE)}. Delete that folder to remove it too.`);
  process.exit(0);
}

// 1. Copy the skill
if (path.resolve(SRC) !== path.resolve(DEST)) {
  fs.rmSync(DEST, { recursive: true, force: true });
  fs.cpSync(SRC, DEST, {
    recursive: true,
    // Only look at the path inside this folder, so where you cloned it can't matter.
    filter: (p) => !/^(\.git|\.github|\.claude|node_modules|test-runs|examples|assets)([\\/]|$)/.test(path.relative(SRC, p)),
  });
  console.log(`skill   -> ${DEST}`);
}

// 2. Profile
fs.mkdirSync(path.dirname(PROFILE), { recursive: true });
if (!fs.existsSync(PROFILE)) {
  fs.copyFileSync(path.join(SRC, "templates", "profile.md"), PROFILE);
  console.log(`profile -> ${PROFILE} (new)`);
} else {
  let text = fs.readFileSync(PROFILE, "utf8");
  const defaults = { learning: "on", mode: "normal", gate: "strict", drive: "auto" };
  let added = [];
  for (const [k, v] of Object.entries(defaults)) {
    if (!new RegExp(`^-\\s*${k}:`, "m").test(text)) {
      text = /^## Settings\s*$/m.test(text)
        ? text.replace(/^## Settings\s*$/m, `## Settings\n- ${k}: ${v}`)
        : `## Settings\n- ${k}: ${v}\n\n` + text;
      added.push(k);
    }
  }
  if (added.length) fs.writeFileSync(PROFILE, text, "utf8");
  console.log(`profile -> kept existing${added.length ? ` (added: ${added.join(", ")})` : ""}`);
}

// 3. Hook
if (noHook) {
  console.log("hook    -> skipped (--no-hook)");
} else {
  let settings = {};
  if (fs.existsSync(SETTINGS)) {
    const raw = fs.readFileSync(SETTINGS, "utf8");
    try { settings = JSON.parse(raw); } catch (e) {
      console.error(`settings.json is not valid JSON, so the hook was not added: ${e.message}`);
      process.exit(1);
    }
    const backup = `${SETTINGS}.bak-overlord`;
    fs.writeFileSync(backup, raw, "utf8");
    console.log(`backup  -> ${backup}`);
  }
  settings.hooks ??= {};
  settings.hooks.UserPromptSubmit ??= [];
  const present = JSON.stringify(settings.hooks.UserPromptSubmit).includes("vibe-learn.mjs");
  if (present) {
    // Refresh the command in case the path changed.
    for (const group of settings.hooks.UserPromptSubmit)
      for (const h of group.hooks ?? [])
        if (typeof h.command === "string" && h.command.includes("vibe-learn.mjs")) h.command = HOOK_CMD;
    console.log("hook    -> already registered (refreshed)");
  } else {
    settings.hooks.UserPromptSubmit.push({ hooks: [{ type: "command", command: HOOK_CMD, timeout: 10 }] });
    console.log("hook    -> registered (UserPromptSubmit)");
  }
  fs.writeFileSync(SETTINGS, JSON.stringify(settings, null, 2) + "\n", "utf8");
}

console.log("\nDone. Start a new Claude Code session for the hook to take effect.");
console.log('Type "learn off" any time to pause it.');
