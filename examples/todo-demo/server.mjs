// A tiny to-do app: one server that hands out the web page and answers /todos requests.
// No packages needed. Run it with:  node server.mjs   then open http://localhost:3000

import http from "node:http";
import fs from "node:fs";

// The to-dos are saved in todos.json, next to this file, so they survive a restart.
const FILE = new URL("./todos.json", import.meta.url);

// On startup, read the saved list. No file yet means no to-dos yet.
// A broken file stops the server instead of starting empty, so a save can't wipe your list.
function loadTodos() {
  if (!fs.existsSync(FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(FILE, "utf8"));
  } catch (e) {
    console.error(`todos.json is damaged, so the server won't start (fix or delete it): ${e.message}`);
    process.exit(1);
  }
}

// Write the whole list to a temporary file, then swap it in. If the computer dies mid-write,
// the old todos.json is still whole. (Sync writes also mean only one save happens at a time.)
function saveTodos() {
  const tmp = new URL("./todos.json.tmp", import.meta.url);
  fs.writeFileSync(tmp, JSON.stringify(todos, null, 2));
  fs.renameSync(tmp, FILE);
}

const todos = loadTodos();
let nextId = Math.max(0, ...todos.map((t) => t.id)) + 1;

// Read the request body (the data the browser sent) and turn it from JSON text into an object.
function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try { resolve(JSON.parse(body || "{}")); } catch { reject(new Error("bad json")); }
    });
  });
}

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  // Route 1: the web page itself
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(fs.readFileSync(new URL("./index.html", import.meta.url)));
  }

  // Route 2: list every to-do
  if (req.method === "GET" && req.url === "/todos") {
    return send(res, 200, todos);
  }

  // Route 3: add a to-do
  if (req.method === "POST" && req.url === "/todos") {
    let data;
    try { data = await readJson(req); } catch { return send(res, 400, { error: "Send JSON." }); }
    const title = typeof data.title === "string" ? data.title.trim() : "";
    if (!title) return send(res, 400, { error: "A to-do needs a title." });
    const todo = { id: nextId++, title };
    todos.push(todo);
    try { saveTodos(); } catch (e) {
      todos.pop();   // the save failed, so don't pretend it worked
      return send(res, 500, { error: "Couldn't save the to-do." });
    }
    return send(res, 201, todo);
  }

  send(res, 404, { error: "No such route." });
});

const PORT = 3000;
server.listen(PORT, () => console.log(`To-do app running at http://localhost:${PORT}`));
