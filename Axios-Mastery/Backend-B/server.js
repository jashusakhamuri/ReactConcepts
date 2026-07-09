const express = require("express");
const cors = require("cors");
const employeeRoutes = require("./routes/employees");
const { simulateError } = require("./controllers/employeeController");

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ service: "Backend B - API Gateway", status: "running" });
});

app.use("/employees", employeeRoutes);
app.get("/simulate-error/:type", simulateError);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Backend B (API Gateway) running on http://localhost:${PORT}`);
});
