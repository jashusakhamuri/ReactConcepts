// Thin layer: read the request, call the service, send the response.
// (This is Module 2's Route -> Controller -> Service -> DB pattern.)
const authService = require("../services/authService");

async function adminLogin(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "username and password are required" });
  }

  const admin = await authService.findAdminByUsername(username);
  if (!admin) return res.status(401).json({ message: "Invalid credentials" });

  const match = await authService.comparePassword(password, admin.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const token = authService.generateToken({
    id: admin.id,
    role: "admin",
    username: admin.username,
  });

  res.json({
    token,
    user: { id: admin.id, username: admin.username, role: "admin" },
  });
}

async function employeeLogin(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const employee = await authService.findEmployeeByEmail(email);
  if (!employee) return res.status(401).json({ message: "Invalid credentials" });

  const match = await authService.comparePassword(password, employee.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  await authService.touchEmployeeLastLogin(employee.id);

  const token = authService.generateToken({
    id: employee.id,
    role: "employee",
    name: employee.name,
  });

  res.json({
    token,
    user: {
      id: employee.id,
      name: employee.name,
      email: employee.email,
      department: employee.department,
      role: "employee",
    },
  });
}

module.exports = { adminLogin, employeeLogin };
