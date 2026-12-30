import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
  summaryGenerationLimiter,
  descriptionImprovementLimiter,
  resumeChatLimiter,
  resumeChatGlobalLimiter,
} from "../middleware/rateLimiters.js";

import { improveDescription } from "../controllers/descriptionController.js";

import {
  createResume,
  getUserResumes,
  getResumeById,
  updateResume,
  deleteResume,
  uploadProfilePicture,
  removeProfilePicture,
} from "../controllers/resumeController.js";

import upload from "../config/multer.js";

import { generateSummary } from "../controllers/aiController.js";

import { chatWithResume } from "../controllers/resumeChatController.js";

const router = express.Router();

router.post("/", protect, createResume);

router.get("/", protect, getUserResumes);

router.get("/:id", protect, getResumeById);

router.patch("/:id", protect, updateResume);

router.delete("/:id", protect, deleteResume);

router.post(
  "/:id/profile-picture",
  protect,
  upload.single("profilePicture"),
  uploadProfilePicture,
);

router.delete(
  "/:id/profile-picture",
  protect,
  removeProfilePicture,
);

router.post(
  "/:id/generate-summary",
  protect,
  summaryGenerationLimiter,
  generateSummary,
);

router.post(
  "/:id/improve-description",
  protect,
  descriptionImprovementLimiter,
  improveDescription,
);

// AI Resume Assistant
router.post(
  "/:id/chat",
  protect,
  resumeChatLimiter,
  resumeChatGlobalLimiter,
  chatWithResume,
);

export default router;