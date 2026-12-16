# Quizzes: check understanding before moving on

Quizzes exist to make the user *think* about their own project, not to test vocabulary.

## How many questions

| Change | Questions |
|---|---|
| Trivial (a typo, copy, styling) | 0 |
| Small feature or fix | 1 |
| New feature, new concept, or an architecture change | 2 |
| `learn lite` | 1 at most |
| `learn deep` | 3, including one "why" question |

One sharp question beats two blurry ones. When in doubt, ask one.

## Question types (mix them)

1. **Predict:** "If the database is down when someone clicks Save, what does the user see right now?"
2. **Trace:** "Walk me through what happens between clicking Login and seeing the dashboard. Which files are involved?"
3. **Why:** "Why do we hash passwords instead of encrypting them?"
4. **Change it:** "If you wanted playlists to be private to each user, which part would you change?"
5. **Spot the problem:** show 3–6 lines of their own code with a planted or real issue: "What's wrong here?"
6. **Pick one:** a short multiple-choice question with plausible wrong answers that reflect common misconceptions.
7. **In your own words:** "Explain what a route is, as if to a friend."

Favor predict, trace and why. Avoid pure recall ("What does CORS stand for?").
Every question must be about *this* project's code or a decision just made in it.

## Writing a crisp question

- **One sentence, one thing to work out,** under ~25 words. No "and why?" tacked on, and no
  second question hidden after a comma. (`learn deep` may ask a why question on its own line.)
- **Set a scene with the project's real things:** its buttons, routes, files and the user's
  actual data. The scene does the explaining; the question stays short.
- **The answer fits in one line.** If your model answer needs a paragraph, shrink the question.
- **One step past the note.** The answer must follow from what the note taught, but must not be
  copyable from it. If a sentence in the note answers it word for word, change the scene.

| Weak | Why it's weak | Crisp and tied to the project |
|---|---|---|
| "What is the purpose of the readJson function?" | Recall; no scene | "Someone sends the text `oops` to `POST /todos`. What number comes back?" |
| "Explain what in-memory storage means." | Dictionary answer, any project | "You add 'Buy milk', restart the server, then refresh. What's on the list?" |
| "If someone bypassed the page and sent an empty title, would it be saved? Which file decides?" | Two questions in one | "Which file stops an empty to-do from being saved: `index.html` or `server.mjs`?" |
| "Why is validation important?" | Generic; the answer is a slogan | "The red 'needs a title' message is in the page. Why does the server check again?" |

## Never the same question twice

- **The swap test:** if the question would make sense about someone else's app, rewrite it
  around a detail only this project has.
- **Rotate types:** don't use the same question type as the previous note (the teaching log in the
  project map records them). Across a session, use at least three different types.
- **Re-asking is reframing:** a skipped or missed topic comes back in `quiz me` with a new scene,
  never word for word.

## Rules

- Number the questions. Put no answers in the same message.
- Answerable in a line. This is a check, not an exam.
- Plain-text answers are fine. Accept the right idea in loose words; don't demand jargon.
- For multiple choice, the AskUserQuestion tool can make the options clickable, but only when it's
  available and the user hasn't said they prefer typing.

## Grading (at the top of the next reply)

At most two lines per answer:
- **Right** (the core idea is correct, even in loose words): "Right." plus one line that deepens it.
- **Partly right** (the core idea is there but a key piece is missing or wrong): name what's right,
  then fill the gap.
- **Wrong or "I don't know":** no judgment. Re-explain from a different scene in the project's
  analogy world, point to the line of code, and mark the topic `weak`.

**Topics** are coarse, reusable names, so progress adds up across projects: `routes`,
`http-methods`, `status-codes`, `validation`, `json`, `in-memory-vs-database`, `sql-basics`,
`auth`, `hashing`, `tokens`, `env-secrets`, `cors`, `async`, `react-state`, `deployment`, and so on.
Reuse a name already in the profile before inventing a new one.

Then update the profile:
- One right answer → the topic goes under `Learning`.
- Two right answers on different days, or one right answer plus a working drive exercise → move it
  to `Known`. "I know X" moves it to `Known` right away.
- A miss → add it to `Weak` with the date and a few words on the confusion. A later right answer
  moves it back to `Learning`.
- Add a line to the quiz log: date, project, topic, result.

A **session** is one Claude Code conversation.

## The gate

- **strict** (default): if the user sends new work without answering, re-show the open quiz and
  any open exercise compactly, and wait: "Quick check before we move on: 1) … 2) … Your turn:
  `main.py:31` (or type skip)". Re-ask once. If they ignore it again or push past it ("just do
  it", "later"), treat that as `skip` and build.
- **soft:** the quiz is optional. Proceed with the new work; carry the unanswered quiz forward only
  as an optional "still open" line, one time.
- **Urgent fixes always bypass the gate.** Production down or a blocking error: fix it first.
- `skip` is never penalized and never questioned. Topics that were skipped can show up in `quiz me`.

## Review (`quiz me`, and the optional warm-up at the start of a session)

Pick from: `weak` topics (first), topics learned in the last few sessions, and the core
system-design ideas of the current project. 3–5 questions. Space them out: a topic missed
yesterday is a better pick than one mastered last month.
