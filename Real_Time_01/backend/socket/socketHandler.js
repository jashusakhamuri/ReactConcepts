// ============================================================================
// Module 7: WebSocket — real-time layer.
// This is where "online presence" (Redis) and "ping/reply" (Postgres +
// Redis + Socket.io) all come together. Read top to bottom, it's the
// same order events actually happen in.
// ============================================================================
const jwt = require("jsonwebtoken");
const { redisClient } = require("../config/redis");
const messageService = require("../services/messageService");

function registerSocketHandlers(io) {
  // --- Auth: every socket must present the same JWT used for Axios calls ---
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Authentication token missing"));
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded; // { id, role, ... }
      next();
    } catch (err) {
      next(new Error("Invalid or expired token"));
    }
  });

  io.on("connection", async (socket) => {
    const { id, role } = socket.user;
    const presenceKey = `${role}:${id}`;

    // Redis HASH "online_users" -> { "employee:5": "<socket.id>", "admin:1": "<socket.id>" }
    // This is the single lookup table every server process shares.
    await redisClient.hSet("online_users", presenceKey, socket.id);
    console.log(`[socket] connected: ${presenceKey} -> ${socket.id}`);

    // Let everyone know presence changed (drives the little green/gray dot in the UI)
    io.emit("presence:update", { key: presenceKey, online: true });

    // ---- ADMIN sends a ping to an employee ----
    socket.on("admin:ping", async ({ employeeId, message }) => {
      if (socket.user.role !== "admin") return; // ignore spoofed events
      try {
        const saved = await messageService.savePing({
          adminId: socket.user.id,
          employeeId,
          message,
        });

        const employeeSocketId = await redisClient.hGet("online_users", `employee:${employeeId}`);
        if (employeeSocketId) {
          io.to(employeeSocketId).emit("ping:received", saved); // instant delivery
        }
        // Always confirm back to the admin's own screen, online or not.
        socket.emit("ping:sent", saved);
      } catch (err) {
        socket.emit("error:message", { context: "admin:ping", message: err.message });
      }
    });

    // ---- EMPLOYEE replies to a ping ----
    socket.on("employee:reply", async ({ parentMessageId, message }) => {
      if (socket.user.role !== "employee") return;
      try {
        const saved = await messageService.saveReply({
          employeeId: socket.user.id,
          parentMessageId,
          message,
        });

        const adminSocketId = await redisClient.hGet("online_users", `admin:${saved.receiver_id}`);
        if (adminSocketId) {
          io.to(adminSocketId).emit("ping:reply", saved); // admin sees it live
        }
        socket.emit("reply:sent", saved);
      } catch (err) {
        socket.emit("error:message", { context: "employee:reply", message: err.message });
      }
    });

    // ---- Typing indicator (small, but a nice real WebSocket demo) ----
    socket.on("typing", ({ toRole, toId }) => {
      redisClient.hGet("online_users", `${toRole}:${toId}`).then((targetSocketId) => {
        if (targetSocketId) {
          io.to(targetSocketId).emit("typing", { fromRole: role, fromId: id });
        }
      });
    });

    // ---- Disconnect: clean up presence ----
    socket.on("disconnect", async () => {
      await redisClient.hDel("online_users", presenceKey);
      io.emit("presence:update", { key: presenceKey, online: false });
      console.log(`[socket] disconnected: ${presenceKey}`);
    });
  });
}

module.exports = registerSocketHandlers;
