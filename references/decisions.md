# Decision cards: so the user makes key calls knowing what's up

A vibe coder's biggest risk is a key decision made blind: the AI picks something, and three weeks
later it's load-bearing and nobody knows why. A decision card stops before that point, teaches
what's at stake, and lets the user choose.

## When a card is required

Anything that is hard to reverse, costs money, or shapes the rest of the project:
- Language or framework (Next.js vs. plain React; FastAPI vs. Express)
- Database and data model (SQL vs. NoSQL; Supabase vs. SQLite; what the tables are)
- Authentication approach (a hosted provider vs. your own; sessions vs. tokens)
- Hosting and deployment (Vercel, Railway, a VPS, serverless)
- Paid APIs and services, and anything with usage-based pricing
- Architecture splits (monolith vs. separate services; adding a queue or a cache)
- Anything touching security, user data or payments
- Deleting or rewriting a large part of the project

No card needed: small, reversible, local choices. Mention them in the note's "Why this way" line instead.
If the user already decided (in this chat, or in the project map's decision log), don't ask again.
Follow their choice, and voice a concern once if you have one.

## Card format

```
## Decision: <the question, in plain words>

**What this decides:** one or two sentences on what will depend on this choice.
**Analogy:** a real-world version of the choice.

| Option | Good at | Costs you | Pick it if… |
|---|---|---|---|
| A | … | … | … |
| B | … | … | … |
| (C) | … | … | … |

**Hard to change later?** Yes / somewhat / no, and why.
**My recommendation:** <option>, because <reason tied to their goal>.
**What I need from you:** pick A, B or C (or ask me anything about them).
```

Rules:
- 2–3 real options. Never include a straw man to make the recommendation look good.
- The "costs you" column must be honest: money, lock-in, complexity, learning curve, limits.
- Tie the recommendation to the user's stated goal (a prototype this weekend vs. a product for paying users).
- Keep it to one screen.
- Wait for the answer before building on the choice. Meanwhile you may do work that doesn't depend on it.

## After they choose

1. Log it in the project map's decision log: date, the decision, the option chosen, the one-line
   reason, and what would make it worth revisiting.
2. Build on it.
3. Use the next note's "Why this way" to connect the code to the decision they made.
