#!/usr/bin/env node
// Overlord vibe-learn hook (Claude Code UserPromptSubmit).
// Runs before every prompt. If learning is on, it reminds Claude to use the overlord skill.
// It also applies setting commands (learn off, gate soft, drive 2, ...) straight to the profile,
// so they work even when the skill isn't loaded. It never blocks a prompt: any error just exits 0.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROFILE = path.join(os.homedir(), ".claude", "vibe-learn", "profile.md");
// The full profile template ships next to this hook: <skill>/templates/profile.md
const TEMPLATE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "templates", "profile.md");
const DEFAULTS = { learning: "on", mode: "normal", gate: "strict", drive: "auto" };
const ALLOWED = {
  learning: ["on", "off"],
  mode: ["lite", "normal", "deep"],
  gate: ["strict", "soft"],
  drive: ["1", "2", "3", "auto"],
};

function readStdin() {
  try { return fs.readFileSync(0, "utf8"); } catch { return ""; }
}

function readSettings(text) {
  const s = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS)) {
    const m = text.match(new RegExp(`^-\\s*${key}:\\s*([\\w]+)`, "m"));
    if (m && ALLOWED[key].includes(m[1].toLowerCase())) s[key] = m[1].toLowerCase();
  }
  return s;
}

function writeSetting(text, key, value) {
  const re = new RegExp(`^(-\\s*${key}:\\s*)([\\w]+)`, "m");
  if (re.test(text)) return text.replace(re, `$1${value}`);
  // Setting missing: add it under "## Settings", or at the top if there's no such section.
  if (/^## Settings\s*$/m.test(text)) return text.replace(/^## Settings\s*$/m, `## Settings\n- ${key}: ${value}`);
  return `## Settings\n- ${key}: ${value}\n\n` + text;
}

// Map a bare command prompt to a [key, value] setting change.
function parseCommand(prompt) {
  const p = prompt.trim().toLowerCase().replace(/[.!]+$/, "");
  let m;
  if ((m = p.match(/^learn\s+(on|off)$/))) return ["learning", m[1]];
  if ((m = p.match(/^learn\s+(lite|normal|deep)$/))) return ["mode", m[1]];
  if ((m = p.match(/^gate\s+(strict|soft)$/))) return ["gate", m[1]];
  if ((m = p.match(/^drive\s+(1|2|3|auto)$/))) return ["drive", m[1]];
  return null;
}

function emit(context) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: context },
  }));
}

try {
  let input = {};
  try { input = JSON.parse(readStdin() || "{}"); } catch { /* ignore malformed input */ }
  const prompt = typeof input.prompt === "string" ? input.prompt : "";

  let text = "";
  let haveProfile = false;
  try { text = fs.readFileSync(PROFILE, "utf8"); haveProfile = true; } catch { /* no profile yet: defaults */ }

  const cmd = parseCommand(prompt);
  // Before saving a setting into a profile that doesn't exist yet, start from the full template
  // (levels, known topics, quiz log), not just a bare settings list.
  if (cmd && !haveProfile) {
    try { text = fs.readFileSync(TEMPLATE, "utf8"); } catch { /* template missing: bare settings */ }
  }
  let changed = "";
  if (cmd) {
    const [key, value] = cmd;
    try {
      fs.mkdirSync(path.dirname(PROFILE), { recursive: true });
      text = writeSetting(text, key, value);
      fs.writeFileSync(PROFILE, text, "utf8");
      changed = `The user just set ${key}=${value}; the hook already saved it to the profile. Confirm in one line and do nothing else for this message.`;
    } catch (e) {
      changed = `The user asked to set ${key}=${value} but the hook could not write ${PROFILE} (${e.message}). Update the profile yourself.`;
    }
  }

  const s = readSettings(text);

  if (s.learning === "off") {
    if (changed) emit(`[Overlord vibe-learn] ${changed} Learning is now OFF: no notes, no quizzes, no gate until "learn on".`);
    process.exit(0);
  }

  const lines = [
    `[Overlord vibe-learn ON | mode=${s.mode} | gate=${s.gate} | drive=${s.drive}]`,
    changed ||
      "If this turn writes, changes, runs or debugs code, or answers a pending quiz: load the overlord skill " +
      "(Skill tool) if it isn't loaded in this session yet, and follow it. Grade any pending quiz first, apply the gate, " +
      "show a decision card before key choices, apply the drive level, and end with the Vibe Learn note. " +
      "For pure conversation, ignore this.",
    `Profile: ${PROFILE}`,
  ];
  emit(lines.join("\n"));
} catch {
  process.exit(0);
}
