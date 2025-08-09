import jwt from "jsonwebtoken";

export function adminOnly(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decoded) => {
      if (err) return res.status(403).json({ message: "Invalid token" });
      if (decoded.role !== "admin")
        return res.status(403).json({ message: "Access denied" });
      req.user = decoded;
      next();
    });
  } catch (error) {
    req.json({ meassage: "hello" });
  }
}
