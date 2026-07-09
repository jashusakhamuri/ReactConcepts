const messageService = require("../services/messageService");

// GET /api/messages/thread/:otherId
// Works for both roles: if I'm admin, otherId is an employee id, and vice versa.
async function getThread(req, res) {
  const myId = req.user.id;
  const otherId = req.params.otherId;

  const [adminId, employeeId] = req.user.role === "admin" ? [myId, otherId] : [otherId, myId];

  const thread = await messageService.getThread(adminId, employeeId);
  await messageService.markThreadRead(myId, otherId);
  res.json(thread);
}

// GET /api/messages/inbox — admin only, one row per employee conversation
async function getInbox(req, res) {
  const inbox = await messageService.getAdminInboxSummary(req.user.id);
  res.json(inbox);
}

module.exports = { getThread, getInbox };
