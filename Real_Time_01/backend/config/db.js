// PostgreSQL connection pool.
// A "pool" reuses a small set of open DB connections instead of opening
// a brand new connection for every query — much faster under load.
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.PG_HOST,
  port: process.env.PG_PORT,
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

pool.on("connect", () => console.log("PostgreSQL pool: connection acquired"));
pool.on("error", (err) => console.error("Unexpected PostgreSQL error:", err));

module.exports = pool;
