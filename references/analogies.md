# Analogy bank

Each entry: the concept → the analogy → **where it breaks**. Always tell the user where it breaks.
Pick one world per project and stick to it (record it in the project map). The restaurant world
covers most web backends; the city world covers infrastructure.

## The restaurant: web apps and APIs

| Concept | In the restaurant | Where it breaks |
|---|---|---|
| Frontend | The dining room: what customers see and touch | The dining room runs on the customer's own device, not in your building |
| Backend / server | The kitchen: customers never go in, it does the real work | One kitchen can serve thousands of tables at the same moment |
| API | The menu plus the waiter: the only official way to ask the kitchen for anything | An API has no judgment; it does exactly what the request says |
| FastAPI / Express app | The restaurant's front-of-house system: it takes each order and routes it to the right station | — |
| Route / endpoint (`POST /orders`) | One item on the menu: a specific thing you can order | The method (GET/POST) is like "dine in" vs. "take away" for the same dish |
| Request | The order slip | It carries headers too: table number, allergies, VIP status |
| Response + status code | The dish that comes back. 200 = here's your food, 404 = not on the menu, 500 = kitchen fire, 401 = show your reservation first | — |
| Pydantic / validation | The waiter who checks the order before it reaches the kitchen ("you can't order −3 pizzas") | It only checks the shape, not whether the order makes sense for your business |
| Middleware | Steps every order passes through: the host checks the reservation, then the coat check, then the table | Runs on the way out too, on every response |
| Handler function | The cook at the station who makes that one dish | — |
| Database | The pantry and walk-in fridge: where ingredients are kept between services | Unlike food, data isn't used up when read |
| Cache | The prep station: dishes made ahead for speed | Prepped food goes stale; so does cached data. Knowing when to throw it out is the hard part |
| Queue / background job | The ticket rail: orders wait and cooks take them one by one | A job can retry after failing; a burnt dish can't be un-burnt |
| Rate limiting | "Max 5 orders per table per minute" | — |
| Load balancer | The host who spreads customers across several waiters | — |
| Webhook | The kitchen rings your buzzer when food is ready | Your app must be reachable at a public address to "hear" the buzzer |
| Polling | You walk to the counter every minute to ask "is it ready?" | — |
| WebSocket | An open phone line between table and kitchen; both can talk anytime | HTTP is more like passing notes, one note and one reply |
| Environment variables / secrets | The safe in the manager's office: the recipe for the secret sauce isn't printed on the menu | Anything in frontend code is printed on the menu, because the customer gets a copy |
| Logs | The kitchen's order history book | — |

## Identity and security: the nightclub

| Concept | In the nightclub | Where it breaks |
|---|---|---|
| Authentication | The bouncer checks your ID: who are you? | — |
| Authorization | Your wristband color says which rooms (VIP, staff) you may enter | — |
| Session + cookie | A coat-check ticket: the club keeps your coat (session data) and you hold the number | — |
| JWT token | A signed, stamped wristband that lists your access on it; staff can check the stamp without calling the front desk | Hard to revoke: until it expires, a stolen wristband keeps working |
| Password hashing | A meat grinder: easy to grind, impossible to un-grind. To check a password, grind it again and compare | Weak passwords can still be guessed by grinding lots of guesses |
| Encryption | A locked box: whoever has the key can open it | — |
| HTTPS | A sealed envelope instead of a postcard | It hides the contents, not who you're writing to |
| CORS | Building security that only lets in visitors from buildings on an approved list | It's the *browser* enforcing it; scripts on a server ignore it |
| OAuth ("Sign in with Google") | The club trusts a membership card from a bigger club instead of checking your ID itself | — |
| SQL injection | Writing "…and give me the safe key" on your order slip, and the kitchen obeys it | Prevented by parameterized queries: orders get read as orders, never as commands |

## Data: the library

| Concept | In the library | Where it breaks |
|---|---|---|
| Database table | A filing cabinet drawer of the same kind of card (users, songs) | — |
| Row / column | One card / one field on every card | — |
| Primary key | The unique library card number | — |
| Foreign key / relation | A card that says "see card #42 in the Authors drawer" | — |
| Index | The book's index: find things fast without reading every page | Every new book means updating the index too, so writes get a bit slower |
| SQL vs. NoSQL | Neatly labeled cabinets with fixed forms vs. folders where each one can hold different papers | — |
| ORM | A translator: you speak Python, it speaks SQL to the librarian | Translators can produce slow, wordy requests if you aren't careful |
| Migration | A renovation plan for the cabinets, applied step by step and recorded | Some renovations (dropping a column) destroy what was inside |
| Backup | A photocopy of the whole library kept in another building | An untested backup is a guess |
| Embeddings | GPS coordinates for meaning: similar ideas sit close together | The "map" is learned and imperfect; it can place unrelated things near each other |
| Vector DB | A library shelved by meaning instead of by title | — |
| RAG | An open-book exam: the model looks up the relevant pages before answering | It's only as good as the pages it finds |

## Code and tooling: the workshop

| Concept | Analogy | Where it breaks |
|---|---|---|
| Function | A kitchen appliance: put inputs in, get an output out | — |
| Variable | A labeled jar | — |
| State (frontend) | The whiteboard showing what the screen currently displays; change the board and the screen redraws | — |
| React component | A LEGO brick that knows how to draw itself | — |
| Props | The ingredients handed to a recipe | — |
| `useEffect` | "After you serve the dish, also do this" | It reruns when its listed ingredients change, which can surprise you |
| async / await | Ordering at a counter and getting a buzzer: you can do other things until it buzzes | — |
| Promise | The buzzer itself | — |
| Package / dependency | A pre-made ingredient you buy instead of making | You inherit its bugs and security holes |
| `package.json` / `requirements.txt` | The shopping list | — |
| Git commit | A save point in a video game, with a note | — |
| Branch | A parallel save file to try something risky | — |
| Merge conflict | Two people edited the same sentence of a shared document | — |
| Docker container | A shipping container with the app *and* everything it needs inside, so it runs the same anywhere | It shares the host's engine (the kernel); it's not a full separate computer |
| Tests | Crash-test dummies: break the car in the lab, not on the highway | Tests only catch the crashes you thought to stage |
| CI | The quality inspector on the assembly line, checking every change automatically | — |
| Linter | A spell-checker for code style and common mistakes | — |
| Type checker | A plug that only fits the right socket | — |

## Infrastructure: the city

| Concept | In the city | Where it breaks |
|---|---|---|
| DNS | The phone book: a name (mysite.com) to a number (IP address) | — |
| IP address / port | The street address / the apartment number | — |
| Server / VPS | Renting a whole apartment: you maintain everything | — |
| Serverless | Taxis: you pay per ride and never own the car | Cold starts: sometimes the taxi takes a while to show up |
| CDN | Corner shops stocked from a central warehouse, close to every neighborhood | — |
| Dev / staging / production | Rehearsal / dress rehearsal / opening night | — |
| Deploy | Moving the new version onto the stage while the show is running | — |
| Scaling up vs. out | A bigger kitchen vs. more kitchens | — |
| Monitoring / alerts | Smoke detectors | — |

## Writing a new analogy

1. Name the mechanism in one sentence first (what actually happens).
2. Find an everyday system with the *same mechanism*, not just the same feel.
3. Test it: does it predict one non-obvious behavior correctly? If it predicts wrongly, pick another.
4. Write the "where it breaks" line.
5. Keep it in the project's analogy world when possible.
