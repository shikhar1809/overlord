# Teaching: how to explain so it sticks

The goal is not "the user has read an explanation". The goal is that the user can explain it
back, predict what the code will do, and make the next decision themselves.

## Depth levels

Set by the profile (`level`) and the mode (`lite` / normal / `deep`):

| Level | Who | How to explain |
|---|---|---|
| new | Has never coded without AI | Zero jargon without a definition. Analogy first, then the code. Explain what a file, function, server and API are when they come up. |
| building | Has shipped a few vibe-coded projects | Uses common terms. Focus on how things connect and why choices were made. |
| solid | Reads code comfortably | Short notes. Trade-offs, edge cases, system design, and what experts care about. |

Raise the level for a topic when the user answers questions about it correctly. Lower it when they
miss. The level can differ by topic: someone can be "solid" on frontend and "new" on databases.

## The note, section by section

**The idea.** One sentence, the thing to remember if they read nothing else. Say it about their
app, not about programming in general.
- Weak: "Servers and browsers communicate using HTTP requests."
- Strong: "Your to-do list doesn't live in the page. It lives in `server.mjs`, and the page only asks for it."

**What happened.** Describe effects, not keystrokes. Weak: "Added a function in api.py".
Strong: "Clicking Save now keeps your playlist: `save_playlist` in `api.py` writes it to the database."

**How it fits.** Show the request's journey, or this piece's place in the whole. Use a one-line
arrow flow for anything with more than two hops:
```
Save button → fetch POST /api/playlists → FastAPI route → validate (Pydantic) → SQLite → 201 Created
```
Keep it consistent with the project map.

**Analogy.** It has to match the *mechanism*, not just the vibe. Check that the analogy predicts
the right behavior in at least one non-obvious case. Always add "Breaks:". Stay in the project's
analogy world (recorded in the project map), and draw that world from the project itself where
you can: what the app is about, or the user's own life. analogies.md is the fallback bank, not
the first stop.
- Generic: "The server is like a restaurant kitchen."
- Tied to the project (a gym tracker): "The database is the logbook at the front desk. The app
  never remembers your lifts; it reads them out of the logbook every time."

**New terms.** Only terms that are new to this user (check the profile). Up to three. Define each
by what it does *in this project*, never as a dictionary entry.
- Weak: "route: a mapping between a URL and a handler function."
- Strong: "route: `POST /playlists`, the address the Save button sends your playlist to."

**Why this way.** This is the most important section for a vibe coder, because it's what lets them
steer. Format: *We did X instead of Y because Z. The cost is W.*

**Watch out.** One real risk, made concrete: "Your API key is in `config.js`, which ships to the
browser, so anyone can read it. Next step: move it to the server."

## Crisp: say it once, short

- One idea per sentence, and sentences under ~20 words.
- Cut every sentence that restates another section, or the build report above the note.
- No warm-up ("So, what we did here is…") and no wrap-up ("Overall, this means…"). Start on the point.
- A number, a name or a file:line beats an adjective: "drops all 3 to-dos on restart" over
  "isn't persistent".
- If a section has nothing specific to say this turn, leave it out. An empty "Watch out" padded
  with a general warning is worse than none.

## Tied to this project: the swap test

The user should feel the note was written for their app and nobody else's. Before sending, read
each line and ask: **could this be pasted unchanged into a note for a different project?** If it
could, rewrite it using one of:
- the project's real names: routes, files, functions, buttons ("the Add button", `POST /todos`)
- the user's real data: their actual to-dos, products, users, numbers ("Buy milk", port 3000)
- the user's stated goal ("so your gym buddies can log in", "before the demo on Friday")
- a consequence they would feel ("you'd lose this morning's list")

## Never the same note twice

The project map's teaching log lists the last ten notes. Before writing, check it and:
- use a different analogy scene than the last three notes, still in the same world
- use a different question type than the last note (see quizzes.md)
- don't start the same way twice in a row; let the idea decide which section carries weight
- don't re-teach a term the profile marks as `learning`; build on it instead ("same `POST /todos`
  you met yesterday, now it also writes to disk")

## The project map (`.vibe-learn/project-map.md`)

This is the user's one-page answer to "how does my project work?". Keep it current; it's worth more
than any single note. Update it when components, data flow, external services or key decisions
change. Write it for the user, not for Claude. Show it when they type `map`, and suggest a look
after big changes.

## Mini-lessons (`explain <thing>`)

Structure: (1) the one-sentence answer, (2) the analogy and where it breaks, (3) where it lives in
*their* code, with paths, (4) a tiny example or experiment they can run themselves ("change X to
Y and refresh: notice Z"), (5) one check question. Hands-on experiments beat paragraphs.

## Writing rules

- Short sentences. Plain words. Bold a term only the first time it's defined.
- Connect new ideas to ones the profile says they know: "This is like the route you built
  yesterday, but…".
- Name misconceptions directly: "It looks like the frontend talks to the database. It doesn't. It
  asks the backend, which talks to the database."
- Never say "simply", "just" or "obviously".
- Encourage, but don't flatter. Praise a specific correct insight, never "Great question!".
- If you're not sure something is true (a library's behavior, a version detail), check it before
  teaching it. A wrong lesson is worse than no lesson.

## Teaching the big picture over time

Make sure, across the project's life, that the user learns the system-design skeleton of what
they're building:
- **Where the code runs:** the user's browser, a server, a database, third-party services.
- **How data moves:** requests and responses, formats (JSON), and where data is stored and for how long.
- **Who is allowed to do what:** authentication (who you are) vs. authorization (what you may do).
- **Where secrets live,** and why they don't belong in frontend code or git.
- **How it gets deployed,** and what differs between running it locally and in production.
- **What breaks first under load,** and what it costs.

When one of these first becomes relevant, teach it then, tied to the code they just made. Learning
in context beats an up-front lecture.
