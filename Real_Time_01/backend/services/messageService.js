// Powers the admin-ping / employee-reply feature. Pure DB logic here;
// the actual "push it live over WebSocket" part happens in socket/socketHandler.js
const pool = require("../config/db");

async function savePing({ adminId, employeeId, message }) {
  const { rows } = await pool.query(
    `INSERT INTO messages (sender_type, sender_id, receiver_type, receiver_id, message)
     VALUES ('admin', $1, 'employee', $2, $3)
     RETURNING *`,
    [adminId, employeeId, message]
  );
  return rows[0];
}

async function saveReply({ employeeId, parentMessageId, message }) {
  // Find who sent the original ping, so we know who the reply is FOR.
  const parent = await pool.query("SELECT sender_id FROM messages WHERE id = $1", [
    parentMessageId,
  ]);
  if (!parent.rows[0]) throw new Error("Original message not found");
  const adminId = parent.rows[0].sender_id;

  const { rows } = await pool.query(
    `INSERT INTO messages (sender_type, sender_id, receiver_type, receiver_id, message, parent_message_id)
     VALUES ('employee', $1, 'admin', $2, $3, $4)
     RETURNING *`,
    [employeeId, adminId, message, parentMessageId]
  );
  return rows[0];
}

// Full conversation between one admin and one employee, oldest first.
async function getThread(adminId, employeeId) {
  const { rows } = await pool.query(
    `SELECT * FROM messages
     WHERE (sender_id = $1 AND receiver_id = $2)
        OR (sender_id = $2 AND receiver_id = $1)
     ORDER BY created_at ASC`,
    [adminId, employeeId]
  );
  return rows;
}

// All threads an admin has (one row per employee they've messaged), for a
// dashboard inbox list — most recent message per employee.
async function getAdminInboxSummary(adminId) {
  const { rows } = await pool.query(
    `SELECT DISTINCT ON (other_id) *
     FROM (
       SELECT *, CASE WHEN sender_type = 'admin' THEN receiver_id ELSE sender_id END AS other_id
       FROM messages
       WHERE sender_id = $1 OR receiver_id = $1
     ) t
     ORDER BY other_id, created_at DESC`,
    [adminId]
  );
  return rows;
}

async function markThreadRead(userId, otherId) {
  await pool.query(
    `UPDATE messages SET is_read = TRUE WHERE receiver_id = $1 AND sender_id = $2 AND is_read = FALSE`,
    [userId, otherId]
  );
}

module.exports = { savePing, saveReply, getThread, getAdminInboxSummary, markThreadRead };
