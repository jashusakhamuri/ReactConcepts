// --- Module 3 (PostgreSQL) + Module 6 (Redis cache) live together here ---
const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const { redisClient } = require("../config/redis");

const CACHE_KEY = "employee_list";
const CACHE_TTL_SECONDS = 60; // how long cached data is considered "fresh"

// GET all employees, cache-aside pattern:
//   1. Ask Redis first (cheap, fast, in-memory)
//   2. Cache miss -> ask Postgres (source of truth) -> store result in Redis
async function getAllEmployees() {
  const cached = await redisClient.get(CACHE_KEY);

  if (cached) {
    return { source: "redis-cache", data: JSON.parse(cached) };
  }

  const { rows } = await pool.query(
    "SELECT id, employee_id, name, email, department, salary, status, last_login, created_at FROM employees ORDER BY id"
  );

  // EX sets the TTL in seconds — Redis will auto-expire this key,
  // so stale data never lives forever even if we forget to invalidate it.
  await redisClient.set(CACHE_KEY, JSON.stringify(rows), { EX: CACHE_TTL_SECONDS });

  return { source: "postgres", data: rows };
}

// Any write (add/update/delete/status change) must invalidate the cache,
// otherwise clients would keep seeing old data until the TTL expires.
async function invalidateEmployeeCache() {
  await redisClient.del(CACHE_KEY);
}

async function addEmployee({ employeeId, name, email, password, department, salary }) {
  const hashed = await bcrypt.hash(password, 10);
  const { rows } = await pool.query(
    `INSERT INTO employees (employee_id, name, email, password, department, salary)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, employee_id, name, email, department, salary, status, created_at`,
    [employeeId, name, email, hashed, department, salary]
  );
  await invalidateEmployeeCache();
  return rows[0];
}

async function deleteEmployee(id) {
  await pool.query("DELETE FROM employees WHERE id = $1", [id]);
  await invalidateEmployeeCache();
}

async function updateStatus(id, status) {
  const { rows } = await pool.query(
    "UPDATE employees SET status = $1 WHERE id = $2 RETURNING *",
    [status, id]
  );
  await invalidateEmployeeCache();
  return rows[0];
}

async function updateProfile(id, { name, department }) {
  const { rows } = await pool.query(
    "UPDATE employees SET name = COALESCE($1, name), department = COALESCE($2, department) WHERE id = $3 RETURNING *",
    [name, department, id]
  );
  await invalidateEmployeeCache();
  return rows[0];
}

async function getEmployeeById(id) {
  const { rows } = await pool.query(
    "SELECT id, employee_id, name, email, department, salary, status, last_login, created_at FROM employees WHERE id = $1",
    [id]
  );
  return rows[0] || null;
}

async function createNotification(employeeId, title, body) {
  const { rows } = await pool.query(
    `INSERT INTO notifications (employee_id, title, body) VALUES ($1, $2, $3) RETURNING *`,
    [employeeId, title, body]
  );
  return rows[0];
}

module.exports = {
  getAllEmployees,
  invalidateEmployeeCache,
  addEmployee,
  deleteEmployee,
  updateStatus,
  updateProfile,
  getEmployeeById,
  createNotification,
};
