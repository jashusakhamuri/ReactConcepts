// Run once: node scripts/seedAdmin.js  (or  npm run seed:admin)
// Creates the initial admin login (Jaswanth / Jashu@01) using the SAME
// bcrypt hashing the app uses at login time — never insert a plain-text
// password into the admin table directly.
require("dotenv").config();
const bcrypt = require("bcryptjs");
const pool = require("../config/db");

async function seed() {
  const username = process.env.SEED_ADMIN_USERNAME || "Jaswanth";
  const password = process.env.SEED_ADMIN_PASSWORD || "Jashu@01";
  const email = process.env.SEED_ADMIN_EMAIL || "jaswanth@company.com";

  const hashed = await bcrypt.hash(password, 10);

  await pool.query(
    `INSERT INTO admin (username, email, password, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (username) DO UPDATE SET password = EXCLUDED.password`,
    [username, email, hashed]
  );

  console.log(`Admin user "${username}" is ready. You can now log in with that username and the password from your .env / defaults.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
