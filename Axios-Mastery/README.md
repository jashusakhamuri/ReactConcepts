# Axios Mastery — Complete Full-Stack Learning Project

Learn Axios from beginner to advanced by building two Express backends and one
React frontend — the same way real companies structure their services.

## Architecture

```
React Frontend  --Axios-->  Backend B (API Gateway)  --Axios-->  Backend A (Data Service)  -->  employees.json
```

The frontend only ever talks to Backend B. Backend B uses Axios server-side to
call Backend A. This mirrors real microservice communication.

## Project Structure

```
Axios-Mastery/
├── Backend-A/     Express + JSON "database" + full CRUD REST API (port 5000)
├── Backend-B/     Express API Gateway that uses Axios to call Backend A (port 8000)
└── Frontend/      React (Vite) documentation-style learning app (port 5173)
```

## Getting Started

Open three terminals.

### 1. Backend A (Data Service)
```
cd Backend-A
npm install
npm run dev      # or: npm start
```
Runs on http://localhost:5000

### 2. Backend B (API Gateway)
```
cd Backend-B
npm install
npm run dev      # or: npm start
```
Runs on http://localhost:8000

### 3. Frontend (React)
```
cd Frontend
npm install
npm run dev
```
Runs on http://localhost:5173

Open http://localhost:5173 in your browser. The sidebar walks you through
Axios theory, live code, and a fully working CRUD demo — all backed by real
requests to Backend B → Backend A.

## Backend A — Endpoints

```
GET    /employees            (supports ?search=&department=&sort=&order=&page=&limit=)
GET    /employees/:id
POST   /employees
PUT    /employees/:id
PATCH  /employees/:id
DELETE /employees/:id
```

## Backend B — Endpoints (Gateway, forwards to Backend A via Axios)

```
GET    /employees
GET    /employees/:id
POST   /employees
PUT    /employees/:id
DELETE /employees/:id
GET    /simulate-error/:type    (type = 404 | timeout | network — used by the Error Handling page)
```

## What the frontend teaches

- GET / POST / PUT / DELETE requests, each with a live demo
- Axios instances (`axios.create`)
- Request & response interceptors
- Centralised error handling
- Loading states & skeleton UI
- Search, sort, filter, and pagination via query params
- A full working CRUD directory (add / search / sort / paginate / delete)
- 10 common Axios interview questions with answers

## Notes

- Backend A stores data in `Backend-A/data/employees.json` — every write
  persists to disk, so restarting the server keeps your changes.
- CORS is enabled on both backends for local development.
- No database setup required — everything runs out of the box with `npm install && npm run dev`.

---

# Complete Axios Guide — From Scratch to Advanced

## 1. What is Axios?

Axios is a promise-based HTTP client for the browser and Node.js. It lets you
send HTTP requests (GET, POST, PUT, PATCH, DELETE, etc.) to a server and
handle the response using promises or `async/await`.

Under the hood:
- In the **browser**, Axios uses `XMLHttpRequest`.
- In **Node.js**, Axios uses the built-in `http`/`https` modules.

This means the same Axios code works almost identically on both the frontend
and the backend — exactly why Backend B in this project can use Axios to
call Backend A.

## 2. Installation

```bash
npm install axios
# or
yarn add axios
```

CDN (browser only, no bundler):
```html
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
```

## 3. Why Axios instead of the native `fetch` API?

| Feature | Axios | fetch |
|---|---|---|
| JSON parsing | Automatic | Manual (`response.json()`) |
| Error on 4xx/5xx | Rejects the promise | Resolves — you must check `response.ok` |
| Request/response interceptors | Built-in | Not built-in |
| Timeout support | Built-in `timeout` option | Requires `AbortController` manually |
| Upload/download progress | Built-in `onUploadProgress` / `onDownloadProgress` | Not built-in |
| Automatic request body transform | Yes (JSON.stringify handled for you) | Manual |
| Works identically in Node & browser | Yes | fetch in Node needs a polyfill on older versions |
| Request cancellation | `AbortController` (or legacy `CancelToken`) | `AbortController` |

## 4. Basic Requests

### GET
```javascript
const response = await axios.get("https://api.example.com/users");
console.log(response.data);
```

### POST
```javascript
const response = await axios.post("https://api.example.com/users", {
  name: "John",
  email: "john@example.com",
});
```

### PUT (replace entire resource)
```javascript
await axios.put("https://api.example.com/users/1", {
  name: "John Updated",
  email: "john@example.com",
});
```

### PATCH (partial update)
```javascript
await axios.patch("https://api.example.com/users/1", {
  name: "John Updated",
});
```

### DELETE
```javascript
await axios.delete("https://api.example.com/users/1");
```

### HEAD & OPTIONS
```javascript
await axios.head("https://api.example.com/users");
await axios.options("https://api.example.com/users");
```

## 5. The Response Object

Every successful Axios call resolves with an object shaped like this:

```javascript
{
  data: {},        // the actual payload returned by the server
  status: 200,      // HTTP status code
  statusText: "OK",
  headers: {},      // response headers
  config: {},        // the config that was used for the request
  request: {}         // the underlying request object
}
```

`response.data` is what you almost always want.

## 6. Sending Query Parameters

```javascript
// Manually in the URL
axios.get("/employees?search=john&sort=name");

// Better: let Axios build the query string
axios.get("/employees", {
  params: { search: "john", sort: "name", order: "asc" },
});
```

## 7. Sending Headers

```javascript
axios.get("/employees", {
  headers: {
    Authorization: "Bearer YOUR_TOKEN",
    "X-Custom-Header": "value",
  },
});
```

## 8. Config Options (the full request config)

```javascript
axios({
  url: "/employees",
  method: "get",
  baseURL: "https://api.example.com",
  headers: { "Content-Type": "application/json" },
  params: { page: 1 },
  data: {},                 // request body (POST/PUT/PATCH)
  timeout: 5000,             // ms before the request is aborted
  responseType: "json",      // json | blob | text | arraybuffer | stream
  withCredentials: false,     // send cookies cross-origin
  validateStatus: (status) => status < 500, // customise which status codes reject
});
```

## 9. Axios Instances (`axios.create`)

An instance is a pre-configured copy of Axios with its own defaults, so you
don't repeat `baseURL`, headers, or timeout on every call.

```javascript
const api = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

// use it everywhere instead of the global axios
const res = await api.get("/employees");
```

This is exactly what `Frontend/src/api/axiosInstance.js` does in this project.

## 10. Interceptors

Interceptors let you run code **before** a request is sent, or **after** a
response is received — globally, without repeating logic in every call.

### Request interceptor — e.g. attach an auth token
```javascript
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);
```

### Response interceptor — e.g. centralised error logging / token refresh
```javascript
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // e.g. try refreshing the token here and retrying the request
    }
    return Promise.reject(error);
  }
);
```

### Removing an interceptor
```javascript
const id = api.interceptors.request.use((c) => c);
api.interceptors.request.eject(id);
```

## 11. Error Handling

Axios rejects the promise for:
1. Any response with a status outside 2xx.
2. Network failures (server unreachable, DNS failure, CORS block).
3. Timeouts.

```javascript
try {
  const response = await api.get("/employees");
} catch (error) {
  if (error.response) {
    // server responded with a non-2xx status
    console.log(error.response.status);
    console.log(error.response.data);
  } else if (error.request) {
    // request was sent, no response received (network error / timeout)
    console.log("No response received:", error.message);
  } else {
    // something went wrong setting up the request
    console.log("Error:", error.message);
  }
}
```

Common `error.code` values worth checking:
- `ECONNABORTED` → request timed out
- `ERR_NETWORK` → network error (server down, CORS, wrong port/blocked port)
- `ERR_BAD_REQUEST` → 4xx response
- `ERR_BAD_RESPONSE` → 5xx response

## 12. `async/await` vs `.then()/.catch()`

Both work identically under the hood — pick whichever reads more clearly for
the situation.

```javascript
// then/catch
axios.get("/employees")
  .then((response) => setEmployees(response.data))
  .catch((error) => console.error(error))
  .finally(() => setLoading(false));

// async/await
try {
  const response = await axios.get("/employees");
  setEmployees(response.data);
} catch (error) {
  console.error(error);
} finally {
  setLoading(false);
}
```

`async/await` tends to be easier to read once you have multiple sequential
or conditional requests.

## 13. Concurrent / Parallel Requests

```javascript
// Run in parallel, fail fast if any one fails
const [users, products] = await Promise.all([
  api.get("/users"),
  api.get("/products"),
]);

// Run in parallel, get every result even if some fail
const results = await Promise.allSettled([
  api.get("/users"),
  api.get("/products"),
]);
```

(Older Axios versions had `axios.all` / `axios.spread` — modern code should
just use native `Promise.all`.)

## 14. Request Cancellation

Modern Axios (v1+) uses the standard `AbortController`:

```javascript
const controller = new AbortController();

api.get("/employees", { signal: controller.signal })
  .catch((err) => {
    if (axios.isCancel(err) || err.code === "ERR_CANCELED") {
      console.log("Request cancelled");
    }
  });

// cancel it
controller.abort();
```

Useful for search-as-you-type: cancel the previous request every time a new
character is typed, so only the latest response is used.

## 15. File Upload (multipart/form-data)

```javascript
const formData = new FormData();
formData.append("file", fileInput.files[0]);

await api.post("/upload", formData, {
  headers: { "Content-Type": "multipart/form-data" },
  onUploadProgress: (progressEvent) => {
    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
    console.log(`Upload progress: ${percent}%`);
  },
});
```

## 16. File Download (Blob)

```javascript
const response = await api.get("/report", {
  responseType: "blob",
  onDownloadProgress: (progressEvent) => {
    console.log(progressEvent.loaded);
  },
});

const url = window.URL.createObjectURL(new Blob([response.data]));
const link = document.createElement("a");
link.href = url;
link.setAttribute("download", "report.pdf");
document.body.appendChild(link);
link.click();
link.remove();
```

## 17. Authentication Flow (typical real-world pattern)

```javascript
// 1. Login and store the token
const { data } = await api.post("/auth/login", { email, password });
localStorage.setItem("token", data.token);

// 2. Request interceptor attaches it automatically to every future call
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 3. Response interceptor handles expired tokens
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
```

## 18. Retrying Failed Requests

Axios has no built-in retry, but it's easy to add manually or with a small
helper library like `axios-retry`:

```javascript
import axiosRetry from "axios-retry";

axiosRetry(api, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => error.code === "ERR_NETWORK" || error.response?.status >= 500,
});
```

Manual version:
```javascript
async function getWithRetry(url, retries = 3) {
  try {
    return await api.get(url);
  } catch (err) {
    if (retries > 0) return getWithRetry(url, retries - 1);
    throw err;
  }
}
```

## 19. `transformRequest` / `transformResponse`

Modify the request body before it's sent, or the response body before your
code sees it:

```javascript
const api = axios.create({
  transformRequest: [(data, headers) => {
    // e.g. convert camelCase keys to snake_case before sending
    return JSON.stringify(data);
  }],
  transformResponse: [(data) => {
    const parsed = JSON.parse(data);
    // e.g. unwrap a nested { data: {...} } envelope
    return parsed.data ?? parsed;
  }],
});
```

## 20. Default Config (global settings)

```javascript
axios.defaults.baseURL = "https://api.example.com";
axios.defaults.headers.common["Authorization"] = "Bearer token";
axios.defaults.timeout = 5000;
```
Prefer `axios.create()` over mutating global defaults in real apps — it
avoids one part of the app accidentally affecting another.

## 21. TypeScript

```typescript
interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

const response = await api.get<{ total: number; data: Employee[] }>("/employees");
const employees: Employee[] = response.data.data;
```

## 22. Testing Axios Calls

Use `axios-mock-adapter` or `msw` to mock requests in unit tests instead of
hitting a real server:

```javascript
import MockAdapter from "axios-mock-adapter";
const mock = new MockAdapter(api);

mock.onGet("/employees").reply(200, { total: 1, data: [{ id: 1, name: "Test" }] });
```

## 23. Common Mistakes (full checklist)

- Forgetting `await` / not returning the promise.
- Not wrapping calls in `try/catch` (or missing `.catch()`).
- Assuming `response.data` is always the array you want — check the actual API shape (`response.data.data` vs `response.data`).
- Mutating `axios.defaults` globally when a scoped instance would be safer.
- Re-creating an Axios instance on every render in React instead of defining it once outside the component.
- Not cancelling stale requests in search-as-you-type inputs, causing race conditions where an old response overwrites a newer one.
- Sending `Content-Type: application/json` manually with `FormData` — let the browser set the multipart boundary automatically.
- Using a "reserved/unsafe" port (like 6000) for local dev servers — browsers block certain ports for security (`ERR_UNSAFE_PORT`). Stick to common dev ports like 3000, 5000, 5173, 8000, 8080.
- Forgetting `withCredentials: true` when the API relies on cookies cross-origin.
- Not distinguishing `error.response` (server responded with an error) from `error.request` (no response at all) from a generic setup error.

## 24. Quick Reference Cheat Sheet

```javascript
axios.get(url, config)
axios.post(url, data, config)
axios.put(url, data, config)
axios.patch(url, data, config)
axios.delete(url, config)

axios.create(config)               // new instance
instance.interceptors.request.use(onFulfilled, onRejected)
instance.interceptors.response.use(onFulfilled, onRejected)

axios.isCancel(error)
axios.isAxiosError(error)
```
