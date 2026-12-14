const jwt = require("jsonwebtoken");
const { readUsers } = require("../utils/userStorage");

// Check the Authorization: Bearer token before allowing access to a protected route.
function protect(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Access denied. Provide a Bearer token." });
  }

  try {
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ success: false, message: "JWT_SECRET is not configured" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = readUsers().find(item => item.id === decoded.id);

    if (!user) {
      return res.status(401).json({ success: false, message: "User account not found" });
    }

    // Do not expose the stored password hash.
    req.user = { id: user.id, name: user.name, email: user.email };
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}

module.exports = { protect };
