// JWT verification middleware.
// Every protected route runs this first. It reads the token from the
// "Authorization: Bearer <token>" header, verifies its signature, and
// attaches the decoded payload to req.user so controllers know who's calling.
const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const header = req.headers.authorization; // "Bearer eyJhbGciOi..."

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // decoded looks like: { id: 5, role: 'employee', iat: ..., exp: ... }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// Only allows the request through if req.user.role is 'admin'.
// Chain AFTER verifyToken: [verifyToken, requireAdmin]
function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
}

module.exports = { verifyToken, requireAdmin };
