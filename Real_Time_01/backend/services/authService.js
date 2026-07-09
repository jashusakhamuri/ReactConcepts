// All password/token logic lives here, separate from the controller,
// so controllers stay thin (just parse request -> call service -> send response).
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

// --- Module 4: BCrypt ---
// hash: turns "Jashu@01" into something like "$2b$10$8dfhd7..."
// compare: re-hashes the login attempt and checks it matches the stored hash.
// We NEVER decrypt a hash back into a password — bcrypt is one-way by design.
async function hashPassword(plain) {
  const saltRounds = 10; // cost factor: higher = slower = more brute-force resistant
  return bcrypt.hash(plain, saltRounds);
}

async function comparePassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

// --- Module 5: JWT ---
// The token payload is intentionally small — id + role is all any
// protected route needs to know who's calling and what they can do.
function generateToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "8h",
  });
}

async function findAdminByUsername(username) {
  const { rows } = await pool.query(
    "SELECT * FROM admin WHERE username = $1",
    [username]
  );
  return rows[0] || null;
}

async function findEmployeeByEmail(email) {
  const { rows } = await pool.query(
    "SELECT * FROM employees WHERE email = $1",
    [email]
  );
  return rows[0] || null;
}

async function touchEmployeeLastLogin(employeeId) {
  await pool.query("UPDATE employees SET last_login = NOW() WHERE id = $1", [
    employeeId,
  ]);
}

module.exports = {
  hashPassword,
  comparePassword,
  generateToken,
  findAdminByUsername,
  findEmployeeByEmail,
  touchEmployeeLastLogin,
};
