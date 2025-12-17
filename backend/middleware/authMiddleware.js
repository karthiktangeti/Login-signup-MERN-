const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // 1️⃣ get token from header
    const token = req.header("Authorization");

    // token not present
    if (!token) {
      return res.status(401).json({ message: "No token, access denied" });
    }

    // 2️⃣ verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3️⃣ attach user id to request
    req.userId = decoded.id;

    // 4️⃣ allow request to continue
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;
