const fs = require("fs");
const path = require("path");

const DATA_PATH = path.join(__dirname, "..", "data", "employees.json");

function readData() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

// GET /employees  (supports ?search=&sort=&order=&page=&limit=&department=)
exports.getAllEmployees = (req, res) => {
  let employees = readData();
  const { search, department, sort, order = "asc", page, limit } = req.query;

  if (search) {
    const q = search.toLowerCase();
    employees = employees.filter((e) => e.name.toLowerCase().includes(q));
  }

  if (department) {
    employees = employees.filter(
      (e) => e.department.toLowerCase() === department.toLowerCase()
    );
  }

  if (sort) {
    employees.sort((a, b) => {
      if (a[sort] < b[sort]) return order === "asc" ? -1 : 1;
      if (a[sort] > b[sort]) return order === "asc" ? 1 : -1;
      return 0;
    });
  }

  const total = employees.length;

  if (page && limit) {
    const p = parseInt(page, 10);
    const l = parseInt(limit, 10);
    const start = (p - 1) * l;
    employees = employees.slice(start, start + l);
    return res.json({ total, page: p, limit: l, data: employees });
  }

  res.json({ total, data: employees });
};

exports.getEmployeeById = (req, res) => {
  const employees = readData();
  const employee = employees.find((e) => e.id === parseInt(req.params.id, 10));
  if (!employee) return res.status(404).json({ message: "Employee not found" });
  res.json(employee);
};

exports.createEmployee = (req, res) => {
  const employees = readData();
  const { name, department, salary } = req.body;

  if (!name || !department || salary === undefined) {
    return res.status(400).json({ message: "name, department and salary are required" });
  }

  const newEmployee = {
    id: employees.length ? Math.max(...employees.map((e) => e.id)) + 1 : 1,
    name,
    department,
    salary,
  };

  employees.push(newEmployee);
  writeData(employees);
  res.status(201).json(newEmployee);
};

exports.updateEmployee = (req, res) => {
  const employees = readData();
  const index = employees.findIndex((e) => e.id === parseInt(req.params.id, 10));
  if (index === -1) return res.status(404).json({ message: "Employee not found" });

  const { name, department, salary } = req.body;
  if (!name || !department || salary === undefined) {
    return res.status(400).json({ message: "name, department and salary are required" });
  }

  employees[index] = { id: employees[index].id, name, department, salary };
  writeData(employees);
  res.json(employees[index]);
};

exports.patchEmployee = (req, res) => {
  const employees = readData();
  const index = employees.findIndex((e) => e.id === parseInt(req.params.id, 10));
  if (index === -1) return res.status(404).json({ message: "Employee not found" });

  employees[index] = { ...employees[index], ...req.body, id: employees[index].id };
  writeData(employees);
  res.json(employees[index]);
};

exports.deleteEmployee = (req, res) => {
  const employees = readData();
  const index = employees.findIndex((e) => e.id === parseInt(req.params.id, 10));
  if (index === -1) return res.status(404).json({ message: "Employee not found" });

  const [removed] = employees.splice(index, 1);
  writeData(employees);
  res.json({ message: "Employee deleted", employee: removed });
};
