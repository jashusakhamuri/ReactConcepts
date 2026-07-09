// Global error handler — catches anything thrown/rejected inside routes
// so the server never crashes on a bad request and errors look consistent.
function errorHandler(err, req, res, next) {
  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
}

module.exports = errorHandler;
