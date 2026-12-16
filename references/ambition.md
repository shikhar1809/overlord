# Ambition: raising the ceiling without losing the plot

Built on Felix Rieseberg's essay "How to be more ambitious: A tutorial for humans with models"
(13 Oct 2026, https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/).
Paraphrased and adapted for Claude acting on its own; read the original for his full examples.

His premise: models are strong in some directions and weak in others. Most people still ask them
for small things, and "be more ambitious" is easy to say but hard to act on. Ambition comes in
four kinds:

| Type | Meaning | In this skill |
|---|---|---|
| Speed | Same work, less time | Comes for free; not the point |
| Altitude | Aim at the outcome, not the task | Section 1 |
| Depth | Do it like a field-leading expert | Section 2 |
| Range | Bring in fields you normally wouldn't | Section 3 |

---

## 1. Altitude: from task to outcome

Ask "what do you want to happen next?", and keep asking until you hit the real outcome.

**Climb the ladder.** Example from the essay: a company preparing a quarterly business review.
- Rung 1, the task: give the model all the data and ask what changed this quarter, why, and what to do.
- Rung 2, the decision: ask for the few most urgent decisions, with the case for and against each.
- Rung 3, the system: ask for a better mechanism than a quarterly deck. Then prove from the
  company's own history that it would have caught problems sooner, and run it beside the old one.

**Build durable workflows.** The essay's crash example: instead of asking Claude to fix one crash
at a time, the goal became keeping the apps crash-free. That only worked after Claude got real
access: it could pull crash reports, map app versions to git commits, and use Windows, macOS and
Linux machines to reproduce bugs and check fixes. Altitude is mostly plumbing. When you see a
recurring task, ask what access and tools would let a process own it permanently.

**Where it fits.** Altitude works best for outcome work: anything people would hold meetings about.
It works less well for creative work. "Go make money" with no structure doesn't work yet; break
the outcome into a ladder.

---

## 2. Depth: the expert's version

Five moves from the essay:

1. **Use the industry's real instruments.** A database and a statistical model, not a markdown
   table. A profiler, not a guess. The test suite, not "looks fine".
2. **Pick an unreasonable goal and treat it as reasonable.** Aim for a 200 ms load, not 5 s.
   Goal-setting research (Locke & Latham) consistently finds that specific, hard goals beat
   "do your best".
3. **Challenge what's "known".** If the team believes churn is an onboarding problem, try to
   reproduce that conclusion from the raw data before building on it.
4. **Produce new knowledge.** Build a simulation that reproduces last year from the logs. Use it
   to find a signal nobody knew about, then test that signal on data it hasn't seen.
5. **Use an outside judge.** Don't let the model judge its own work. The best judge is a tool
   the model can run itself and get an answer from right away (tests, benchmarks, held-out data).

**The depth prompt** (adapted). Run it on your own plan before you start:
> Make this deeper, not bigger. (1) What would a top professional do beyond what was asked?
> (2) What raw material would they start from? (3) Which specific methods and tools would they
> use? (4) What, other than me or the user, would show the result is right? Then rewrite the
> plan to match.

---

## 3. Range: borrow from other fields

The essay calls Range the place where the most surprising results happen.

**Replace the nouns with verbs** (a technique from Tom Kelley's *The Art of Innovation*).
"A QBR deck" becomes "getting busy people to believe a cause-and-effect story and decide under
uncertainty, in 30 minutes". Each verb points to a field: persuasion, causal inference, decision
science, information design.

**Assemble the crew.** For a deck: an analyst, a journalist and an editor. If it will be
presented, add a motion designer and an audio designer. As a red team, add a short seller and a
forensic accountant. Don't role-play the crew. Have each one do that person's actual work: what
does a short seller research before taking a position?

**Reach for unusual tools.** The essay's example: a colleague's use of Blender led Felix to try
Claude for building 3D scenes. Ask which tools from other fields could do this job better.

---

## 4. Belief: permission to aim high

The essay's closing point: people often hold back because they don't think they're the right
person for the job (Michelangelo thought of himself as a sculptor, not a painter). Three
documented ways past that:
- **Believe it's possible.** George Dantzig solved two famous open statistics problems because
  he thought they were homework.
- **Watch someone else do it.** Once Roger Bannister ran the four-minute mile, others soon followed.
- **Give yourself permission to fail.** Linus Torvalds launched Linux as "just a hobby".

For Claude, this means: don't shrink the goal because it looks hard. Break it down, try it, and
report honestly how far you got.

---

## Guardrails: ambition vs. scope creep

- **Ambitious:** deeper quality, stronger verification, a better approach, a durable process,
  anticipating the next need.
- **Scope creep:** features nobody asked for, rewriting what wasn't broken, touching things
  outside the brief.
- **The test:** would the user, seeing this addition, agree it serves what they wanted? If yes,
  do it (or offer it, if it's large or can't be undone). If unsure, propose it instead of doing it.
- **Ambition raises the standard of the work, not your permissions.** Spending money, sending,
  publishing and deleting still need the user's OK.
