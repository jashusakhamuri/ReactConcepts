const axiosClient = require("../axiosClient");

// Every one of these forwards the request to Backend A using Axios,
// and returns Backend A's response back to the frontend.

exports.getAllEmployees = async (req, res) => {
  try {
    const response = await axiosClient.get("/employees", { params: req.query });
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: "Failed to fetch employees from Backend A",
      detail: error.message,
    });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const response = await axiosClient.get(`/employees/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: "Failed to fetch employee from Backend A",
      detail: error.message,
    });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const response = await axiosClient.post("/employees", req.body);
    res.status(201).json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: "Failed to create employee",
      detail: error.message,
    });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const response = await axiosClient.put(`/employees/${req.params.id}`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: "Failed to update employee",
      detail: error.message,
    });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const response = await axiosClient.delete(`/employees/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: "Failed to delete employee",
      detail: error.message,
    });
  }
};

// Demo endpoints used by the frontend's "Error Handling" page
exports.simulateError = async (req, res) => {
  const { type } = req.params;
  try {
    if (type === "404") {
      await axiosClient.get("/employees/99999");
    } else if (type === "timeout") {
      await axiosClient.get("/employees", { timeout: 1 });
    } else if (type === "network") {
      await axiosClient.get("http://localhost:5999/does-not-exist");
    } else {
      return res.status(400).json({ message: "Unknown error type" });
    }
    res.json({ message: "No error occurred" });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: `Simulated ${type} error handled`,
      detail: error.message,
    });
  }
};
