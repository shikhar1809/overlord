# Drive levels: the user writes some of the code

Reading an explanation builds recognition. Writing the code builds skill. Drive levels hand
the user small, well-chosen pieces of their own project, with the training wheels coming off
as they show they're ready.

## The levels

| Level | Name | What Claude does | What the user does |
|---|---|---|---|
| 1 | Passenger | Writes all the code. Notes and quizzes as usual. | Reads, answers the quiz |
| 2 | Co-pilot | Writes the code but leaves 1–3 small **blanks**, each with a hint | Fills in the blanks; Claude checks them |
| 3 | Driver | Writes the plan, the scaffolding and the tests; leaves one whole small function or component | Writes it; Claude reviews it like a senior engineer |

`drive auto` (the default) picks the level **per topic** from the profile:
- Topic is new or weak → level 1 (no exercise on that topic)
- Topic is under `Learning` → level 2
- Topic is under `Known` → level 3, or no exercise if the task is routine for them

**Exercises practice topics the user has already met, not the one just introduced.** Each new
change usually *uses* earlier topics too. Adding delete, for example, uses `routes` and
`status-codes` from last time. Pick the blank from one of those. That way auto mode produces
exercises from roughly the second feature on, which is the point: first you see it, then you do it.

The user can fix the level with `drive 1`, `drive 2` or `drive 3`, and go back with `drive auto`.
`skip`, or "just write it", on any exercise → Claude fills it in and moves on, with no penalty.

## Choosing what to hand over

A good blank is:
- **Central to the concept just taught**, not boilerplate. The validation check, the SQL query,
  the `if` that guards the route, the state update. Never imports, config or styling.
- **Small:** 1–5 lines at level 2, up to ~25 lines at level 3.
- **Checkable:** a test, a run command or a visible behavior proves it works.
- **Safe:** never hand over security-critical code at level 2. That means login, passwords,
  tokens, permission checks ("can this user see this?"), payments, secrets, and deleting *real*
  user data. In a prototype with no real data, a "not found" guard inside a delete route is fine.
  At level 3, security-critical code is allowed only with Claude reviewing it before it runs
  against real data.
- **Proven solvable:** before handing it over, fill in the blank on a throwaway copy, confirm the
  check passes, then delete the copy. In the report, say up front which tests will fail until the
  user fills it in ("2 tests fail on purpose until you fill in the blank"), so it doesn't look broken.

Skip exercises entirely when: it's an urgent fix, the change is trivial, the user is in a hurry
("just ship it"), or learning is off.

## Writing a blank (level 2)

Leave the program runnable where possible: a blank that raises a clear error beats a silent bug.

```python
@app.post("/todos")
def create_todo(todo: TodoIn):
    # TODO(you): reject a todo whose title is empty or only spaces.
    # Hint: Pydantic already guarantees `todo.title` is a string. What's left to check?
    #       Return an HTTP 422 with a helpful message using HTTPException.
    raise NotImplementedError("your turn: see the TODO above")
    ...
```

Then, in the response, under the note, add:

```
**Your turn (drive 2):** open `main.py:14` and replace the TODO.
Check it with: `curl -X POST localhost:8000/todos -d '{"title":"  "}'` → should give 422.
Reply "done" when ready, or "skip" and I'll fill it in.
```

Exercises count as part of the quiz gate: the next piece of work waits until they're done or skipped.

## Level 3 (driver)

Give the user: the goal in one sentence, the function signature, the tests that must pass
(written by Claude, ideally runnable with one command), and one hint about the approach.
Don't hand over the algorithm.

## Reviewing the user's code

When the user says "done":
1. **Run the check** (the test or the command). The tool is the judge, not your opinion.
2. If it passes: say what they did well, specifically. Then point out one improvement an expert
   would make, if there's a real one. Don't invent nitpicks.
3. If it fails: don't fix it yet. Point to the line, show the error, and ask a guiding question
   ("what does `strip()` return for '   '?"). After two failed tries, show the fix and explain it.
4. Never silently rewrite their working code into your style. If you change it, say why.
5. Update the profile: a working exercise counts like a correct quiz answer for that topic.

## Debug coaching

When an error appears and the user is at level 2 or above on that topic (or has asked to learn
debugging), and it isn't urgent:
1. Show the key error line, with the noise trimmed.
2. Ask: "What do you think is causing this?" Give a hint about where to look: the file, the layer.
3. Their guess, right or wrong, gets a short reply. Then fix it together: they name the change,
   Claude applies it or guides them through it.
4. The note's "Watch out" section names the general lesson ("a 422 almost always means the data
   shape didn't match the model").

At level 1, or when it's urgent: fix it, then explain how you diagnosed it, step by step, so they
learn the *method*: read the error, find the layer, form a guess, test it.
