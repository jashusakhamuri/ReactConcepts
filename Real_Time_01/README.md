# Real-Time Enterprise Employee Portal

Learn **Axios, JWT, BCrypt, Redis, WebSocket, PostgreSQL & Express** by
running a real, working full-stack app. Admin can add/remove/manage
employees and **ping** any employee in real time; if the employee
replies, the admin sees the reply live — no refresh, on either side.

```
frontend (React + Vite)  ⇄  Axios/WebSocket  ⇄  backend (Express)  ⇄  PostgreSQL + Redis
```

---

## 1. Prerequisites

Install these first (skip anything you already have):

- **Node.js** 18+ — https://nodejs.org
- **PostgreSQL** 14+ — https://www.postgresql.org/download/
- **Redis** 6+ — https://redis.io/docs/getting-started/installation/
  - Windows users: easiest is Redis via WSL, or use `Memurai` (Redis-compatible for Windows), or Docker (see below).

Check they're installed:
```bash
node -v
psql --version
redis-cli ping     # should reply: PONG
```

---

## 2. Create the database

```bash
# Open the Postgres shell and create an empty database
psql -U postgres -c "CREATE DATABASE employee_portal;"

# Load the tables from the schema script (from the project root)
psql -U postgres -d employee_portal -f database/schema.sql
```

This creates 4 tables: `admin`, `employees`, `messages` (the ping/reply
feature), and `notifications`.

---

## 3. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set your real PostgreSQL password (`PG_PASSWORD`) and
`JWT_SECRET` (any long random string). Everything else can stay default
if you used `employee_portal` as the DB name and Redis is running
locally on the default port.

Create the admin login (**Jaswanth / Jashu@01** — already set as the
default in `.env.example`):
```bash
npm run seed:admin
```
You should see: `Admin user "Jaswanth" is ready.`

Start the backend:
```bash
npm run dev
```
You should see `PostgreSQL connected`, `Redis: ready`, and
`Server running on http://localhost:5000`.

> Redis not running? Quickest fix: `docker run -d -p 6379:6379 redis`

---

## 4. Frontend setup

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Visit **http://localhost:5173**. Log in as Admin with:
- Username: `Jaswanth`
- Password: `Jashu@01`

Add an employee from the Admin dashboard, then open a second browser
(or an incognito window) and log in as that employee using the email
and password you gave them. Click **Ping** on the admin side and watch
it appear instantly on the employee side — reply from there and watch
it appear back on the admin side, live.

---

## 5. Project structure

```
project/
├── database/
│   └── schema.sql              ← run this once, see step 2
├── backend/
│   ├── server.js               ← Express + Socket.io entry point
│   ├── config/                 ← PostgreSQL pool + Redis client
│   ├── middleware/              ← JWT verification, error handler
│   ├── routes/                 ← /api/auth, /api/employees, /api/messages
│   ├── controllers/            ← request → response glue
│   ├── services/                ← DB + Redis logic (the real "how it works")
│   ├── socket/socketHandler.js ← presence tracking + ping/reply over WebSocket
│   └── scripts/seedAdmin.js    ← creates the Jaswanth admin login
└── frontend/
    └── src/
        ├── api/axios.js         ← shared Axios instance + JWT auto-attach
        ├── context/              ← AuthContext, SocketContext
        ├── pages/                ← Login, AdminDashboard, EmployeeDashboard
        └── components/           ← ChatPanel (ping/reply UI), EventLog, PresenceDot
```

Every backend file has inline comments explaining **why**, not just
what — start at `backend/socket/socketHandler.js` if you want to
understand the real-time ping/reply flow specifically, or
`backend/services/employeeService.js` for how the Redis cache
(hit/miss/TTL/invalidate) works.

---

## 6. What's implemented vs. what's a good next step

**Implemented and working:**
- Admin login / Employee login (JWT + BCrypt)
- Protected routes (role-based: admin-only endpoints)
- Add / delete employee, change status (PostgreSQL)
- Employee list caching in Redis with TTL + auto-invalidation on writes
- Live online/offline presence per user (Redis hash + WebSocket)
- Admin → Employee ping, Employee → Admin reply, both delivered instantly
  over WebSocket and persisted in PostgreSQL
- Live status-change broadcast to all connected clients
- A basic live "Socket Monitor" (event log) in the UI

**Good next steps if you want to extend it further** (kept out for now
to get you a working app quickly):
- Dedicated Redis Monitor / API Monitor pages with key/TTL inspection
- JWT Inspector / BCrypt Playground standalone tools
- Swagger docs, rate limiting, Docker Compose for one-command startup
- Unit tests

---

## 7. Common issues

| Problem | Fix |
|---|---|
| `ECONNREFUSED` on backend start | Postgres or Redis isn't running — start them first |
| `Invalid credentials` on admin login | Run `npm run seed:admin` again inside `backend/` |
| Socket won't connect (frontend console) | Make sure the backend is running on port 5000 *before* starting the frontend |
| CORS error | Confirm `CLIENT_URL` in `backend/.env` matches `http://localhost:5173` |



# Real-Time Enterprise Employee Portal

Learn **Axios, JWT, BCrypt, Redis, WebSocket, PostgreSQL & Express** by
running a real, working full-stack app. Admin can add/remove/manage
employees and **ping** any employee in real time; if the employee
replies, the admin sees the reply live — no refresh, on either side.

```
frontend (React + Vite)  ⇄  Axios/WebSocket  ⇄  backend (Express)  ⇄  PostgreSQL + Redis
```

---

## 1. Prerequisites

Install these first (skip anything you already have):

- **Node.js** 18+ — https://nodejs.org
- **PostgreSQL** 14+ — https://www.postgresql.org/download/
- **Redis** 6+ — see the **Windows Redis note** below before you install this one.

Check they're installed:
```bash
node -v
psql --version
```

---

## Windows Redis note: why Memurai instead of Docker

**Why the app needs Redis at all (quick version):** two jobs only —
(1) cache the employee list so repeated reads don't hit Postgres every
time, and (2) keep a live "who's online right now" lookup so a ping
can be delivered instantly over WebSocket. Neither is optional; the
backend will retry-loop with `ECONNREFUSED` forever until something is
listening on port `6379`.

**Why not just install real Redis?** Redis Inc. doesn't ship or
support a native Windows build. The only ways to run real Redis on
Windows are Docker Desktop or WSL (a Linux subsystem) — both are extra
software on top of what you already installed.

**Why Memurai specifically:** it's a Redis-protocol-compatible server
built natively for Windows — installs and runs exactly like any other
Windows program/service, no virtualization, no containers, nothing
else to configure. Since this project only uses basic Redis commands
(`GET`, `SET`, `HSET`, `HGET`, `HDEL`, `DEL`, key expiry), it behaves
identically to real Redis for everything this app does. It's free for
dev use.

**If you'd rather use Docker** (skip Memurai entirely) — only do this
if Docker Desktop is already installed:
```powershell
docker run -d --name redis -p 6379:6379 redis
```
That's the entire setup; both approaches end with something listening
on `localhost:6379`, which is all `REDIS_URL=redis://localhost:6379`
in `.env` cares about.

**Memurai setup (recommended path if no Docker):**
1. Download: https://www.memurai.com/get-memurai — install with defaults.
2. It installs as a **Windows Service** and starts automatically —
   nothing to launch manually after this.
   `C:\Program Files\Memurai>sc query Memurai`
3. Confirm it's running:
   ```powershell
   sc query Memurai
   ```
   `STATE` should say `RUNNING`. If `STOPPED`:
   
   ```powershell
   net start Memurai
   ```
   (Run Command Prompt as Administrator if that errors with access denied.)
4. Confirm it actually responds, from `C:\Program Files\Memurai`:
   ```cmd
   memurai-cli.exe ping
   ```
   Should reply `PONG`.

Once that's confirmed, nothing else changes — the app doesn't know or
care whether it's talking to Memurai, Docker Redis, or WSL Redis, it's
all the same protocol on the same port.

---

## 2. Create the database

```bash
# Open the Postgres shell and create an empty database
psql -U postgres -c "CREATE DATABASE employee_portal;"

# Load the tables from the schema script (from the project root)
psql -U postgres -d employee_portal -f database/schema.sql
```

This creates 4 tables: `admin`, `employees`, `messages` (the ping/reply
feature), and `notifications`.

---

## 3. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set your real PostgreSQL password (`PG_PASSWORD`) and
`JWT_SECRET` (any long random string). Everything else can stay default
if you used `employee_portal` as the DB name and Redis is running
locally on the default port.

Create the admin login (**Jaswanth / Jashu@01** — already set as the
default in `.env.example`):
```bash
npm run seed:admin
```
You should see: `Admin user "Jaswanth" is ready.`

Start the backend:
```bash
npm run dev
```
You should see `PostgreSQL connected`, `Redis: ready`, and
`Server running on http://localhost:5000`.

> Seeing repeated `Redis error: ... ECONNREFUSED`? Nothing is listening
> on port 6379 yet — go back to the **Windows Redis note** above.

---

## 4. Frontend setup

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Visit **http://localhost:5173**. Log in as Admin with:
- Username: `Jaswanth`
- Password: `Jashu@01`

Add an employee from the Admin dashboard, then open a second browser
(or an incognito window) and log in as that employee using the email
and password you gave them. Click **Ping** on the admin side and watch
it appear instantly on the employee side — reply from there and watch
it appear back on the admin side, live.

---

## 5. Project structure

```
project/
├── database/
│   └── schema.sql              ← run this once, see step 2
├── backend/
│   ├── server.js               ← Express + Socket.io entry point
│   ├── config/                 ← PostgreSQL pool + Redis client
│   ├── middleware/              ← JWT verification, error handler
│   ├── routes/                 ← /api/auth, /api/employees, /api/messages
│   ├── controllers/            ← request → response glue
│   ├── services/                ← DB + Redis logic (the real "how it works")
│   ├── socket/socketHandler.js ← presence tracking + ping/reply over WebSocket
│   └── scripts/seedAdmin.js    ← creates the Jaswanth admin login
└── frontend/
    └── src/
        ├── api/axios.js         ← shared Axios instance + JWT auto-attach
        ├── context/              ← AuthContext, SocketContext
        ├── pages/                ← Login, AdminDashboard, EmployeeDashboard
        └── components/           ← ChatPanel (ping/reply UI), EventLog, PresenceDot
```

Every backend file has inline comments explaining **why**, not just
what — start at `backend/socket/socketHandler.js` if you want to
understand the real-time ping/reply flow specifically, or
`backend/services/employeeService.js` for how the Redis cache
(hit/miss/TTL/invalidate) works.

---

## 6. What's implemented vs. what's a good next step

**Implemented and working:**
- Admin login / Employee login (JWT + BCrypt)
- Protected routes (role-based: admin-only endpoints)
- Add / delete employee, change status (PostgreSQL)
- Employee list caching in Redis with TTL + auto-invalidation on writes
- Live online/offline presence per user (Redis hash + WebSocket)
- Admin → Employee ping, Employee → Admin reply, both delivered instantly
  over WebSocket and persisted in PostgreSQL
- Live status-change broadcast to all connected clients
- A basic live "Socket Monitor" (event log) in the UI

**Good next steps if you want to extend it further** (kept out for now
to get you a working app quickly):
- Dedicated Redis Monitor / API Monitor pages with key/TTL inspection
- JWT Inspector / BCrypt Playground standalone tools
- Swagger docs, rate limiting, Docker Compose for one-command startup
- Unit tests

---

## 7. Common issues

| Problem | Fix |
|---|---|
| `ECONNREFUSED` on backend start | Postgres or Redis isn't running — start them first |
| `Invalid credentials` on admin login | Run `npm run seed:admin` again inside `backend/` |
| Socket won't connect (frontend console) | Make sure the backend is running on port 5000 *before* starting the frontend |
| CORS error | Confirm `CLIENT_URL` in `backend/.env` matches `http://localhost:5173` |


# Concepts Reference — Real-Time Enterprise Employee Portal

This is the "why does this code work" companion to `README.md` (which
only covers install/run steps). Each section explains one concept,
shows where it lives in this project, and traces exactly what happens
step by step. Read top to bottom — later sections build on earlier ones.

```
1. Axios          → how the frontend talks to the backend
2. Express layers  → how a request moves through the backend
3. PostgreSQL       → where data actually lives
4. BCrypt           → how passwords are stored safely
5. JWT               → how the server remembers who's logged in
6. Redis             → caching + "who's online right now"
7. WebSocket          → instant delivery, no refresh
8. Full trace          → a ping, followed end to end through all 7
```

---

## 1. Axios

**What it is:** a library for making HTTP requests from the browser —
GET/POST/PATCH/DELETE. It's the request half of "frontend asks,
backend answers."

**Where it lives:** `frontend/src/api/axios.js`

```javascript
const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

**Why an interceptor:** without it, every single Axios call in the
app would need to manually attach the JWT token to its headers. The
interceptor runs automatically before every request, so the rest of
the app just writes `api.get("/employees")` and the auth header shows
up for free.

**Used for:** login (`POST /auth/admin/login`), loading the employee
list (`GET /employees`), loading past chat history
(`GET /messages/thread/:id`) — anything that's "ask once, get an
answer."

**Not used for:** anything that needs to arrive instantly without the
frontend asking for it — that's WebSocket's job (section 7).

---

## 2. Express — Route → Controller → Service → Database

**What it is:** the backend web framework. The four-layer pattern
below is what keeps the code organized as it grows — each layer has
exactly one job.

```
routes/employeeRoutes.js        "which URL maps to which function?"
        ↓
controllers/employeeController.js   "read the request, call the service, send a response"
        ↓
services/employeeService.js         "the actual logic: talk to Postgres/Redis"
        ↓
PostgreSQL / Redis
```

**Example, tracing `GET /api/employees`:**

```javascript
// routes/employeeRoutes.js — maps the URL to a function
router.get("/", verifyToken, requireAdmin, asyncWrap(controller.listEmployees));

// controllers/employeeController.js — thin, no DB logic here
async function listEmployees(req, res) {
  const result = await employeeService.getAllEmployees();
  res.json(result);
}

// services/employeeService.js — the real logic lives here
async function getAllEmployees() {
  const cached = await redisClient.get(CACHE_KEY);
  if (cached) return { source: "redis-cache", data: JSON.parse(cached) };
  const { rows } = await pool.query("SELECT * FROM employees ORDER BY id");
  await redisClient.set(CACHE_KEY, JSON.stringify(rows), { EX: 60 });
  return { source: "postgres", data: rows };
}
```

**Why split it up this way:** if you ever need to reuse the "get all
employees" logic somewhere else (a cron job, a CLI script), you call
`employeeService.getAllEmployees()` directly — it doesn't know or care
that it was originally triggered by an HTTP request.

**Middleware** (`verifyToken`, `requireAdmin`) run *before* the
controller — they're gatekeepers that can stop a request early
(e.g. "no valid token → 401, never even reach the controller").

---

## 3. PostgreSQL

**What it is:** the permanent source of truth. Everything that must
survive a server restart lives here — employees, admins, every ping
and reply ever sent.

**Four tables** (`database/schema.sql`):

| Table | Purpose |
|---|---|
| `admin` | login credentials for admin users |
| `employees` | login credentials + profile data for staff |
| `messages` | every ping and reply (self-referencing `parent_message_id` links a reply back to the ping it answers) |
| `notifications` | one-way system alerts (status changes etc.) |

**Parameterized queries** — every query in this project uses `$1, $2`
placeholders instead of building SQL strings by hand:

```javascript
pool.query("SELECT * FROM employees WHERE email = $1", [email]);
```

This is not a style choice — it's what prevents **SQL injection**. If
you concatenated `email` directly into the query string, someone could
type `' OR '1'='1` into the login form and read every row in the table.

---

## 4. BCrypt

**What it is:** one-way password hashing. "One-way" means there is no
function that turns a hash back into the original password — the only
thing you can do with a hash is check whether a *guess* produces the
same hash.

**Storing a password** (`services/authService.js`, used at signup/seed):
```javascript
const hashed = await bcrypt.hash(plainPassword, 10);
// "Jashu@01"  →  "$2b$10$8dfhd7...."  (stored in the database)
```
The `10` is the **cost factor** — how many times the hashing algorithm
loops internally. Higher = slower to compute = harder to brute-force
guess at scale, at the cost of slightly slower logins. `10` is the
standard default.

**Checking a login attempt** (`controllers/authController.js`):
```javascript
const match = await bcrypt.compare(passwordFromLoginForm, admin.password);
// re-hashes the login attempt internally and compares the result — never decrypts
```

**Why this matters:** if your database is ever leaked, plain-text
passwords means every user's real password is exposed. Hashed
passwords means an attacker only gets the hash, which isn't
reversible.

---

## 5. JWT (JSON Web Token)

**What it is:** how the server "remembers" you're logged in, without
storing session data on the server itself. The whole "session" is
encoded inside the token, held by the browser.

**Structure** — three parts separated by dots: `header.payload.signature`

```
eyJhbGciOiJIUzI1NiJ9.eyJpZCI6NSwicm9sZSI6ImVtcGxveWVlIn0.4f9a2...
   ↑ header                ↑ payload                    ↑ signature
   "which algorithm"       "the actual data: {id, role}" "proof it wasn't tampered with"
```

**Generating one on login** (`services/authService.js`):
```javascript
jwt.sign({ id: employee.id, role: "employee" }, process.env.JWT_SECRET, { expiresIn: "8h" });
```

**Verifying one on every protected request** (`middleware/auth.js`):
```javascript
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded; // { id: 5, role: 'employee' }
```

**Why the signature matters:** anyone can *read* a JWT's payload (it's
just base64, not encrypted) — try pasting one into jwt.io. What they
*can't* do is forge a valid signature without knowing `JWT_SECRET`,
which only the server has. That's what stops someone from editing
their own token to say `"role": "admin"`.

**Where it's stored:** `localStorage` in the browser
(`AuthContext.jsx`), attached to every Axios request by the
interceptor from section 1, and to every WebSocket connection at
handshake time (section 7).

---

## 6. Redis

**What it is:** an in-memory key-value store — think of it as a very
fast shared JavaScript object that multiple server processes can all
read and write. This project uses it for two unrelated jobs.

### 6a. Caching (`services/employeeService.js`)

```
Frontend asks for employee list
        ↓
Check Redis — is "employee_list" already there?
        ↓                              ↓
     YES (cache hit)              NO (cache miss)
        ↓                              ↓
  Return instantly              Query PostgreSQL
  (no DB query at all)                ↓
                              Store result in Redis
                              with a 60-second TTL
                                       ↓
                                 Return to frontend
```

**TTL (time-to-live):** `{ EX: 60 }` tells Redis to auto-delete the
key after 60 seconds — so even if you forget to invalidate the cache
somewhere, stale data can't live forever.

**Manual invalidation:** any write (add/delete/status-change) calls
`invalidateEmployeeCache()` immediately, so the *next* read is
guaranteed fresh instead of waiting out the TTL:
```javascript
await redisClient.del("employee_list");
```

### 6b. Online presence (`socket/socketHandler.js`)

```
Employee's browser opens a WebSocket connection
        ↓
Server stores in Redis:  HSET online_users "employee:5" "<socket.id>"
        ↓
Later — admin pings employee #5
        ↓
Server asks Redis:  HGET online_users "employee:5"
        ↓
   Found a socket id?                 Not found?
        ↓                                  ↓
  Push the ping live               Just save to Postgres —
  over that exact socket           employee sees it next login
        ↓
Employee disconnects → HDEL online_users "employee:5"
```

**Why a hash (`HSET`/`HGET`) instead of a plain key:** it keeps every
online user's socket id inside one Redis structure
(`online_users`), so you can add/remove one person's entry
(`HSET`/`HDEL`) without touching anyone else's — the standard "who's
connected right now" pattern.

**Redis vs PostgreSQL, in one line:** Postgres is where data has to
survive forever; Redis is a scratchpad that's fine to lose on restart
because it just gets rebuilt (cache refills, users reconnect).

---

## 7. WebSocket (via Socket.io)

**What it is:** unlike Axios/HTTP (ask once, get one answer, connection
closes), a WebSocket is a connection that stays **open** the whole
session — either side can send a message at any time, with no new
request needed.

**Connecting** (`frontend/src/context/SocketContext.jsx`):
```javascript
const socket = io("/", { auth: { token } }); // same JWT as Axios, reused here
```

**Authenticating the connection** (`socket/socketHandler.js`):
```javascript
io.use((socket, next) => {
  const decoded = jwt.verify(socket.handshake.auth.token, process.env.JWT_SECRET);
  socket.user = decoded;
  next();
});
```
This runs once, at connect time — every event this socket sends
afterward is trusted to belong to `socket.user`.

**Sending an event** (frontend, no HTTP request involved at all):
```javascript
socket.emit("admin:ping", { employeeId: 5, message: "Please check the report" });
```

**Receiving it live** (any other connected client that's listening):
```javascript
socket.on("ping:received", (msg) => setMessages((prev) => [...prev, msg]));
```

**Why this can't just be Axios polling instead:** polling means the
frontend asks "anything new?" every N seconds — wasteful, and up to N
seconds of delay. A WebSocket means the server pushes the instant
something happens — zero delay, and no wasted requests when nothing's
changed.

---

## 8. Full trace: one ping, start to finish

Putting all seven concepts together — this is literally what happens
when admin clicks **Send** on a ping:

```
1. Admin's browser:  socket.emit("admin:ping", { employeeId, message })
                       (WebSocket — no HTTP request, connection already open)

2. socket/socketHandler.js receives it.
   socket.user was already verified via JWT at connection time (step 0),
   so we trust socket.user.id as the real sender.

3. messageService.savePing() runs a parameterized INSERT into the
   `messages` table (PostgreSQL) — this is now permanent, regardless
   of what happens next.

4. redisClient.hGet("online_users", "employee:5") — is that employee
   currently connected? (Redis presence lookup)

5a. Found a socket id → io.to(socketId).emit("ping:received", saved)
    → employee's browser gets it INSTANTLY, no refresh (WebSocket push)

5b. Not found → nothing more happens now. Employee logs in later,
    ChatPanel.jsx calls api.get("/messages/thread/:id") (Axios/HTTP)
    and sees it in their history — nothing was lost, it was just
    waiting in PostgreSQL.

6. Either way, admin's own screen gets a "ping:sent" confirmation
   so their UI updates immediately too.
```

Every concept above played exactly one role: **JWT** proved who was
allowed to send, **Express** routed the event to the right handler,
**PostgreSQL** made it permanent, **Redis** answered "are they online,"
and **WebSocket** delivered it instantly if they were. **BCrypt**
and **Axios** aren't in this particular trace, but they're what got
the admin logged in and holding a valid token in the first place.


# Package Reference

Everything in `backend/package.json` and `frontend/package.json`, listed
one-by-one with what it's actually for. `npm install` (run once inside
`backend/` and once inside `frontend/`) installs all of these at once —
this doc is just so you know what you actually got.

---

## Backend (`cd backend && npm install`)

| Package | Install command (if you ever add it manually) | What it's for |
|---|---|---|
| `express` | `npm install express` | The web framework — handles routes, requests, responses |
| `cors` | `npm install cors` | Lets the frontend (port 5173) call the backend (port 5000) — browsers block cross-port requests by default without this |
| `dotenv` | `npm install dotenv` | Loads your `.env` file into `process.env` so secrets aren't hardcoded |
| `pg` | `npm install pg` | PostgreSQL client — everything in `config/db.js` and every `pool.query(...)` call uses this |
| `redis` | `npm install redis` | Redis client — everything in `config/redis.js`, the employee-list cache, and online-presence tracking uses this |
| `bcryptjs` | `npm install bcryptjs` | Password hashing (Section 4 of `CONCEPTS.md`). Pure-JS version, not `bcrypt` — avoids native-compile issues on Windows |
| `jsonwebtoken` | `npm install jsonwebtoken` | Creates and verifies JWTs (login tokens) |
| `socket.io` | `npm install socket.io` | The WebSocket server — powers live ping/reply and online status |

**Dev-only (not installed by these, but useful to know):** `node --watch server.js` (already in `package.json`'s `dev` script) restarts the server automatically on file changes — no `nodemon` package needed, this is built into modern Node.

---

## Frontend (`cd frontend && npm install`)

| Package | Install command | What it's for |
|---|---|---|
| `react` | `npm install react` | The UI library itself |
| `react-dom` | `npm install react-dom` | Renders React components into the actual browser DOM |
| `react-router-dom` | `npm install react-router-dom` | Page routing — `/login`, `/admin`, `/employee` in `App.jsx` |
| `axios` | `npm install axios` | HTTP client — every API call in `api/axios.js`, `Login.jsx`, `ChatPanel.jsx`, etc. |
| `socket.io-client` | `npm install socket.io-client` | The browser-side counterpart to the backend's `socket.io` — opens the live WebSocket connection |
| `vite` *(dev dependency)* | `npm install -D vite` | The dev server + build tool that actually runs `npm run dev` |
| `@vitejs/plugin-react` *(dev dependency)* | `npm install -D @vitejs/plugin-react` | Lets Vite understand `.jsx` files |

`-D` / `devDependencies` means "only needed while developing/building,"
not shipped in a production bundle — that's why Vite and its React
plugin are separated from the rest.

---

## If `npm install` alone isn't working

Running `npm install` inside `backend/` (with `package.json` present)
installs every backend package above in one shot — same for
`frontend/`. You'd only ever type the individual `npm install X`
commands if you were adding a *new* package later that wasn't already
in `package.json`.

To sanity-check everything installed correctly:
```bash
cd backend
npm list --depth=0
```
```bash
cd frontend
npm list --depth=0
```
Each should print exactly the packages listed in the tables above with
no `UNMET DEPENDENCY` warnings.