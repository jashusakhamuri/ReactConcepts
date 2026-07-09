const express = require("express");
const router = express.Router();
const { adminLogin, employeeLogin } = require("../controllers/authController");
const asyncWrap = require("../utils/asyncWrap");

router.post("/admin/login", asyncWrap(adminLogin));
router.post("/employee/login", asyncWrap(employeeLogin));

module.exports = router;
