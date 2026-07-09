const express = require("express");
const router = express.Router();
const { verifyToken, requireAdmin } = require("../middleware/auth");
const asyncWrap = require("../utils/asyncWrap");
const controller = require("../controllers/employeeController");

// --- Employee's own profile (must come before /:id routes) ---
router.get("/me", verifyToken, asyncWrap(controller.getOwnProfile));
router.patch("/me", verifyToken, asyncWrap(controller.updateOwnProfile));

// --- Admin-only employee management ---
router.get("/", verifyToken, requireAdmin, asyncWrap(controller.listEmployees));
router.post("/", verifyToken, requireAdmin, asyncWrap(controller.createEmployee));
router.delete("/:id", verifyToken, requireAdmin, asyncWrap(controller.removeEmployee));
router.patch("/:id/status", verifyToken, requireAdmin, asyncWrap(controller.changeStatus));
router.post("/notify", verifyToken, requireAdmin, asyncWrap(controller.sendNotification));

module.exports = router;
