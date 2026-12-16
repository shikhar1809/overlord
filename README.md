<!-- Add the logo/banner here once generated (prompts in assets/IMAGE-PROMPTS.md):
<p align="center"><img src="assets/banner.png" alt="Overlord" width="100%"></p>
-->

# Overlord

**Vibe code without losing the plot.** Overlord is a skill for [Claude Code](https://claude.com/claude-code).
Claude still builds your project at full effort, and then makes sure you understand what it built:
how the pieces fit, why it was done this way, and what to watch out for.

The risk of vibe coding is ending up owning an app you can't explain, then making big decisions
blind. Overlord turns every coding turn into a short lesson about *your* project, so after each
session you can explain what your app does and why, in your own words.

<p align="center"><img src="assets/note-example.svg" alt="An example Vibe Learn note: the idea, what happened, an analogy with where it breaks, a watch-out, and one quiz question" width="640"></p>

## What you get

- **A Vibe Learn note after every coding turn.** It opens with the one idea worth remembering,
  then only the sections that matter this time: what happened, how it fits, an analogy (and where
  the analogy breaks), new terms, why this approach, and one risk to watch.
- **Notes written about your project, not programming in general.** Every line uses your routes,
  files, data and goals. Analogies come from what your app is about. No two notes repeat.
- **One short quiz question** to make you think ("you restart the server: what's on the list?"),
  graded at the start of the next turn.
- **Decision cards before big choices** like the database, framework, auth or hosting: the
  options, what each costs you, and a recommendation. You pick.
- **Drive levels.** As you improve, Claude leaves you small blanks to fill in (level 2) or a whole
  small function to write (level 3), and coaches you through errors instead of fixing them silently.
- **Memory that grows with you.** A profile tracks what you know and what's shaky. A project map
  explains how your app fits together. A learning journal saves every note and quiz answer, with a
  recap of each session.

## How it works

<p align="center"><img src="assets/how-it-works.svg" alt="You type a message, the hook adds a reminder, Claude loads Overlord. Each coding turn: grade, decide, build, your turn, teach. Then the profile, project map and journal are saved." width="100%"></p>

1. A small **hook** runs before every message you send. It reads your settings, saves setting
   commands like `learn lite`, and adds a one-line reminder for Claude.
2. On coding turns, Claude loads the **Overlord skill**: grades your last answer, shows a
   decision card if a big choice is coming, builds and verifies the work, hands you your part,
   and ends with the note.
3. Everything you've learned is saved to plain Markdown files you can open and edit.

## Install

You need [Claude Code](https://claude.com/claude-code) and [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/shikhar1809/overlord.git
cd overlord
node install.mjs
```

Then **start a new Claude Code session**. You'll see the reminder working on your first coding request.

The installer:
1. copies the skill to `~/.claude/skills/overlord`
2. creates your profile at `~/.claude/vibe-learn/profile.md` (an existing one is never overwritten)
3. adds the hook to `~/.claude/settings.json`, keeping everything else and backing the file up first

Don't want the always-on hook? Run `node install.mjs --no-hook`. The skill then loads only when
you ask for it ("overlord", "teach me", "quiz me").

**Update:** `git pull`, then `node install.mjs` again.

**Uninstall:** `node install.mjs --uninstall`. This removes the skill and the hook and keeps your
learning data in `~/.claude/vibe-learn`. Delete that folder too if you want it gone.

## Use it

Just code as usual. These commands work at any time:

| Type this | What happens |
|---|---|
| `skip` | Skip the current quiz. Never held against you. |
| `I know <topic>` | Mark a topic as known, so it's never explained from scratch again |
| `learn lite` / `learn deep` | Shorter notes with one question, or full notes with a diagram |
| `learn off` / `learn on` | Pause or resume notes and quizzes (the project map still updates) |
| `gate strict` / `gate soft` | Strict (the default): new work waits for your answer or `skip`. Soft: quizzes are optional |
| `drive 1` / `2` / `3` / `auto` | How much code you write yourself: none, small blanks, or a whole small function |
| `done` | You finished an exercise: Claude checks it and reviews your code |
| `explain <thing>` | A mini-lesson on one thing, using your own code |
| `map` | Show the project map |
| `quiz me` | A review quiz on weak and recent topics |
| `journal` / `journal <topic>` | Reread the last session, or every lesson about a topic |

Urgent fixes always come first: if your app is broken, Claude fixes it and teaches afterwards.

## Where your learning is kept

| File | What's in it |
|---|---|
| `~/.claude/vibe-learn/profile.md` | Your settings, level per area, known and weak topics, and quiz history. One file for all projects. |
| `<your project>/.vibe-learn/project-map.md` | A plain-language map of the project: the pieces, how a request flows, the decisions log, a glossary |
| `~/.claude/vibe-learn/journal/<project>.md` | Every note from that project, your quiz answers, and a recap of each session |

See [`examples/todo-demo`](examples/todo-demo) for a real project map and journal from a short session.

## What's in this repo

```
SKILL.md              the skill: turn cycle, note format, commands, teaching rules
hooks/vibe-learn.mjs  the hook that runs before every message
install.mjs           install, update and uninstall
references/           detailed rules: teaching, quizzes, decisions, drive levels, analogies,
                      and how to build (build loop, ambition, awareness, reasoning, verification)
templates/            starting files for the profile, project map and journal
examples/todo-demo/   a small app built with Overlord, with its map and journal
assets/               images for this README
```

## Make it yours

Everything is plain Markdown. To change how Claude teaches, edit [`SKILL.md`](SKILL.md) or the
files in [`references/`](references), then run `node install.mjs` again.

## Credits

The ambition guide in [`references/ambition.md`](references/ambition.md) builds on Felix
Rieseberg's essay *How to be more ambitious: A tutorial for humans with models*.

## License

[MIT](LICENSE). Use it, change it and share it; keep the copyright notice.
