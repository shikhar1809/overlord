# Learning journal: todo-demo

Every Vibe Learn note from this project, in order, with your quiz answers and how they went.
Claude adds to it after each note. Type `journal` to see the latest session, or
`journal <topic>` to find everything about a topic.

# Session 2026-12-16

## 18:20 · The list lives in the server, not the page
Topics: routes, status-codes, json, validation, in-memory-vs-database

**What just happened:** There are now two programs. `index.html` runs in your browser and draws
the page. `server.mjs` runs on your computer, keeps the list and checks every new to-do.

**How it fits:**
Click Add → fetch POST /todos → server.mjs checks the title → adds it to the list → 201 → page asks GET /todos → redraws

**Analogy:** A restaurant. The page is the dining room, the server is the kitchen, and `fetch` is
the waiter carrying orders back and forth.
**Where it breaks:** a real kitchen remembers yesterday's orders. This one forgets everything when it restarts.

**Terms to know:**
- route: a method plus a path (`POST /todos`) that one block of server code answers to.
- status code: the number sent back to say how it went. 201 means created; 400 means something was wrong with your request.
- JSON: the text format the page and server use to send data to each other.

**Quiz:**
1. You add three to-dos, then stop and restart the server. What does the page show, and why?
2. The page only displays errors. If someone bypassed the page and sent an empty title straight to the server, would it get saved? Which file decides?

**Your answer:** none → skipped (both)

## 18:56 · Saving to a file is what makes the list outlast a restart
Topics: in-memory-vs-database, file-storage

**The idea:** Your list now lives in `todos.json`, so a restart no longer wipes it. The server
reads that file once, when it starts.

**What happened:** `server.mjs` loads `todos.json` at startup and rewrites it after every new
to-do. I added "Buy milk" and "Call mum", restarted the server, and both were still there.
"Water plants" then got number 3, not 1.

**Analogy:** Before, the server kept your list in its head, and a restart was a nap that wiped it.
Now it writes every item in a notebook and reads the notebook when it wakes up.
**Breaks:** a person adds one line; this server copies out the whole notebook on every save.

**Watch out:** if `todos.json` gets damaged, `server.mjs:17` refuses to start, so your list can't
be overwritten by an empty one. Fix the file or delete it.

**Quiz:**
1. You add a Delete button for "Call mum". Besides removing it from the list in memory, what else must the delete route do?

**Your answer:** (waiting)
