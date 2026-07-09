const employeeService = require("../services/employeeService");

async function listEmployees(req, res) {
  const result = await employeeService.getAllEmployees();
  // "source" tells the frontend whether this came from Redis or Postgres —
  // handy for the Redis Monitor panel (cache hit vs miss).
  res.json(result);
}

async function createEmployee(req, res) {
  const { employeeId, name, email, password, department, salary } = req.body;
  if (!employeeId || !name || !email || !password) {
    return res.status(400).json({ message: "employeeId, name, email, password are required" });
  }
  const employee = await employeeService.addEmployee({
    employeeId, name, email, password, department, salary,
  });
  res.status(201).json(employee);
}

async function removeEmployee(req, res) {
  await employeeService.deleteEmployee(req.params.id);
  res.json({ message: "Employee deleted" });
}

async function changeStatus(req, res) {
  const { status } = req.body;
  const employee = await employeeService.updateStatus(req.params.id, status);

  // Broadcast the change live to every connected client (Module 7).
  const io = req.app.get("io");
  io.emit("status:changed", { employeeId: employee.id, status: employee.status });

  res.json(employee);
}

async function updateOwnProfile(req, res) {
  const employee = await employeeService.updateProfile(req.user.id, req.body);
  res.json(employee);
}

async function getOwnProfile(req, res) {
  const employee = await employeeService.getEmployeeById(req.user.id);
  res.json(employee);
}

async function sendNotification(req, res) {
  const { employeeId, title, body } = req.body;
  const notification = await employeeService.createNotification(employeeId, title, body);

  const io = req.app.get("io");
  const { redisClient } = require("../config/redis");
  const socketId = await redisClient.hGet("online_users", `employee:${employeeId}`);
  if (socketId) io.to(socketId).emit("notification:new", notification);

  res.status(201).json(notification);
}

module.exports = {
  listEmployees,
  createEmployee,
  removeEmployee,
  changeStatus,
  updateOwnProfile,
  getOwnProfile,
  sendNotification,
};
