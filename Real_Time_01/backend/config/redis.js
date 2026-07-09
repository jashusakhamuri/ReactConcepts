// Redis client — used for two things in this project:
//   1. Caching the employee list (Module 6: cache hit/miss/TTL/invalidation)
//   2. Tracking who is online right now, for instant ping delivery
const { createClient } = require("redis");

const redisClient = createClient({ url: process.env.REDIS_URL });

redisClient.on("error", (err) => console.error("Redis error:", err));
redisClient.on("connect", () => console.log("Redis: connecting..."));
redisClient.on("ready", () => console.log("Redis: ready"));

async function connectRedis() {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
}

module.exports = { redisClient, connectRedis };
