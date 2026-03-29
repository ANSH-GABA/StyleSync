import jwt from "jsonwebtoken";
import { createError } from "../error.js";

export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // 🔍 Check header exists
    if (!authHeader) {
      return next(createError(401, "No token provided"));
    }

    // 🔍 Check format: Bearer <token>
    if (!authHeader.startsWith("Bearer ")) {
      return next(createError(401, "Invalid token format"));
    }

    const token = authHeader.split(" ")[1];

    if (!token || token === "undefined") {
      return next(createError(401, "Token missing or invalid"));
    }

    // 🔥 Verify token safely
    const decoded = jwt.verify(token, process.env.JWT);
    req.user = decoded;

    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message); // 👈 IMPORTANT DEBUG
    return next(createError(401, "Token is not valid"));
  }
};