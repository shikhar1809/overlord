# Project map: todo-demo

Your plain-language guide to how this project works. Claude keeps it current. Type `map` to see it.
Last updated: 2026-12-16

## In one sentence
A tiny to-do list in the browser, made to demo how Overlord teaches while it builds.

## Analogy world
Your own to-do habits. The server is the person who keeps your list, `todos.json` is their
notebook, and the page is you asking them "what's on my list?". (Switched from a generic restaurant
on 2026-12-16, so analogies come from what this app is about.)

## The pieces
| Piece | What it does | Where it lives | Tech |
|---|---|---|---|
| Frontend | Shows the list and the form, sends new to-dos | `index.html` | HTML + plain JavaScript |
| Backend / API | Hands out the page, answers `GET /todos` and `POST /todos`, checks the title | `server.mjs` | Node.js, built-in `http`, no packages |
| Storage | The saved list. Read once at startup, rewritten in full after every new to-do | `todos.json` (next to `server.mjs`) | A JSON file |
| External services | None | | |

## How a typical request flows
```
Click Add → fetch POST /todos (JSON) → server.mjs route 3 → check title → push into todos → rewrite todos.json → 201 + the new to-do → page reloads the list (GET /todos)
```

## Where secrets live
None yet. Nothing in this app is secret.

## How to run it
- Locally: `node server.mjs` in this folder, then open http://localhost:3000
- Deployed at: not deployed

## Decision log
| Date | Decision | Chosen | Why | Revisit if… |
|---|---|---|---|---|
| 2026-12-16 | Framework | None (Node's built-in `http`) | Fewest moving parts, so every line can be read and explained | Routes grow past a handful |
| 2026-12-16 | Storage (temporary) | In-memory array | A demo stand-in before the real choice | Replaced by the JSON file below |
| 2026-12-16 | Storage | A: JSON file (`todos.json`) | Simplest step up, and you can open the file and read your data | Saves start colliding, the file gets large, or the app goes online |

## Project glossary
- route: a method plus a path (`POST /todos`) that one piece of server code answers to
- todos.json: the file your list is saved in; open it to see exactly what the server knows
- status code: the number the server sends back to say how it went (201 created, 400 your fault, 404 not found)

## Known risks and TODOs
- Every save rewrites the whole file: fine for hundreds of to-dos, slow for many thousands.
- A damaged `todos.json` stops the server on purpose (so it can't be overwritten); fix or delete it.
- Anyone who can reach port 3000 can add to-dos: there are no accounts.

## Teaching log
<!-- Last ten notes, newest first. Claude reads this so no two notes feel the same. -->
| Date | The idea | Analogy scene | Question types |
|---|---|---|---|
| 2026-12-16 | Saving to a file is what makes the list outlast a restart | To-do habits: writing the list in a notebook instead of remembering it | change it |
| 2026-12-16 | The list lives in the server, not the page | Restaurant: the waiter carrying orders | predict, trace |
