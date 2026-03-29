import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import * as dotenv from "dotenv";
import authRouter from "./routes/auth/auth-routes.js";
import UserRouter from "./routes/User.js";
import ProductRoutes from "./routes/Products.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5001;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

// 🔥 DEBUG: check if env is loaded
console.log("MONGO URI:", process.env.MONGODB_URI);

// 🔥 DIRECT DB CONNECT (no retry confusion)
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1); // stop server if DB fails
  }
};

// Middleware
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Server running" });
});

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    dbState: mongoose.connection.readyState,
  });
});

app.use("/api/user", UserRouter);
app.use("/api/products", ProductRoutes);
app.use("/api/auth", authRouter);

// Error handler
app.use((err, req, res, next) => {
  console.error("API ERROR:", err.message);
  res.status(500).json({ message: err.message });
});

// 🔥 START SERVER ONLY AFTER DB CONNECTS
const startServer = async () => {
  if (!process.env.MONGODB_URI) {
    console.error("❌ MONGODB_URI missing in .env");
    process.exit(1);
  }

  await connectDB(); // MUST succeed first

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();