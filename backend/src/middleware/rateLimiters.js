import { rateLimit, ipKeyGenerator } from "express-rate-limit";
import { createHash } from "node:crypto";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

function createLimiter({ windowMs, limit, message, ...options }) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      success: false,
      message,
    },
    ...options,
  });
}

export const registerLimiter = createLimiter({
  windowMs: HOUR,
  limit: 10,
  message: "Too many registration attempts. Please try again later.",
});

export const loginLimiter = createLimiter({
  windowMs: 15 * MINUTE,
  limit: 10,
  skipSuccessfulRequests: true,
  message: "Too many login attempts. Please try again in 15 minutes.",
});

export const googleLoginLimiter = createLimiter({
  windowMs: 15 * MINUTE,
  limit: 20,
  message: "Too many Google login attempts. Please try again later.",
});

export const forgotPasswordLimiter = createLimiter({
  windowMs: 15 * MINUTE,
  limit: 5,
  message: "Too many password reset requests. Please try again later.",
});

export const forgotPasswordEmailLimiter = createLimiter({
  windowMs: HOUR,
  limit: 3,

  keyGenerator: (req) => {
    const email = req.body?.email;

    if (typeof email !== "string" || !email.trim()) {
      return `ip:${ipKeyGenerator(req.ip)}`;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailHash = createHash("sha256")
      .update(normalizedEmail)
      .digest("hex");

    return `email:${emailHash}`;
  },

  message: "Too many password reset requests. Please try again later.",
});

export const resetPasswordLimiter = createLimiter({
  windowMs: 15 * MINUTE,
  limit: 10,
  message: "Too many password reset attempts. Please try again later.",
});

export const summaryGenerationLimiter = createLimiter({
  windowMs: HOUR,
  limit: 10,
  keyGenerator: (req) => String(req.user._id),
  message: "Summary generation limit reached. Please try again later.",
});

export const descriptionImprovementLimiter = createLimiter({
  windowMs: HOUR,
  limit: 20,
  keyGenerator: (req) => String(req.user._id),
  message: "Description improvement limit reached. Please try again later.",
});

export const resumeChatLimiter = createLimiter({
  windowMs: HOUR,
  limit: 20,
  keyGenerator: (req) => String(req.user._id),
  message:
    "AI chat limit reached. Please try again later.",
});

export const resumeChatGlobalLimiter = createLimiter({
  windowMs: MINUTE,
  limit: 10,
  keyGenerator: () => "resume-chat-global",
  message:
    "The AI assistant is currently busy. Please try again shortly.",
});