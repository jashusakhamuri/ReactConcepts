const express = require("express");
const cors = require("cors");
const employeeRoutes = require("./routes/employees");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ service: "Backend A - Main Data Service", status: "running" });
});

app.use("/employees", employeeRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Backend A (Data Service) running on http://localhost:${PORT}`);
});
