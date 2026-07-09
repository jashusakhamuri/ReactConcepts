const express = require("express");
const router = express.Router();
const { verifyToken, requireAdmin } = require("../middleware/auth");
const asyncWrap = require("../utils/asyncWrap");
const controller = require("../controllers/messageController");

router.get("/thread/:otherId", verifyToken, asyncWrap(controller.getThread));
router.get("/inbox", verifyToken, requireAdmin, asyncWrap(controller.getInbox));

module.exports = router;
