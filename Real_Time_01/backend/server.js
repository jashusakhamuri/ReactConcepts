require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const pool = require("./config/db");
const { redisClient, connectRedis } = require("./config/redis");
const registerSocketHandlers = require("./socket/socketHandler");
const errorHandler = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const messageRoutes = require("./routes/messageRoutes");

const app = express();
const server = http.createServer(app); // socket.io needs the raw http server, not just express

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || "*" },
});

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

// Make io + redis reachable inside controllers via req.app.get(...)
app.set("io", io);
app.set("redisClient", redisClient);

// --- Simple request logger (a tiny "API Monitor" in your server console) ---
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/messages", messageRoutes);

app.use(errorHandler); // must be registered last

registerSocketHandlers(io);

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await pool.query("SELECT 1"); // fail fast if Postgres isn't reachable
    console.log("PostgreSQL connected");

    await connectRedis();

    server.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
