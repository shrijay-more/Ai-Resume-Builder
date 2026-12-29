import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import { protect } from "./middleware/authMiddleware.js";

const app = express();
if (process.env.RENDER === "true") {
  app.set("trust proxy", 1);
}

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

const resumeJsonParser = express.json({ limit: "5mb" });
app.use("/api/resumes/:id", (req, res, next) => {
  if (req.method === "PATCH") {
    return resumeJsonParser(req, res, next);
  }

  next();
});

app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Resume Builder API is running",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Resume routes
app.use("/api/resumes", resumeRoutes);

// Protected user profile
app.get("/api/auth/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile fetched successfully",
    user: {
      id: req.user._id,
      fullName: req.user.fullName,
      email: req.user.email,
      authProvider: req.user.authProvider,
    },
  });
});

export default app;
