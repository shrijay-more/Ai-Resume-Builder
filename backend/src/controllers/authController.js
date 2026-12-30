import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { OAuth2Client } from "google-auth-library";
import crypto from "crypto";
import sendEmail from "../config/email.js";

const generateToken = (user) => {
  const token = jwt.sign(
    {
      userId: user._id,
      tokenVersion: user.tokenVersion,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    },
  );

  return token;
};

const startNewSession = async (filter) => {
  return User.findOneAndUpdate(
    filter,
    {
      $inc: {
        tokenVersion: 1,
      },
    },
    {
      returnDocument: "after",
    },
  );
};

export const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    if (
      typeof fullName !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid input data",
      });
    }

    const trimmedName = fullName.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must be at least 2 characters",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Server authentication configuration error",
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email already exists. Please use its original login method.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName: trimmedName,
      email: normalizedEmail,
      password: hashedPassword,
      authProvider: "local",
    });

    const token = generateToken(user);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        authProvider: user.authProvider,
        isEmailVerified: user.isEmailVerified,
      },
    });
  } catch (error) {
    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email already exists. Please use its original login method.",
      });
    }
    console.error("Registration error", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required!",
      });
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid input data",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }
    // Find user explicitly include password
    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // check authentication provider.
    if (user.authProvider !== "local") {
      return res.status(401).json({
        success: false,
        message: "Please login using google",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const sessionUser = await startNewSession({
      _id: user._id,
      authProvider: "local",
      password: user.password,
    });

    if (!sessionUser) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    const token = generateToken(sessionUser);
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: sessionUser._id,
        fullName: sessionUser.fullName,
        email: sessionUser.email,
        authProvider: sessionUser.authProvider,
      },
    });
  } catch (error) {
    console.error("Login error", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while login",
    });
  }
};

export const googleLogin = async (req, res) => {
  try {
    const { idToken } = req.body;

    // 1. Validate input
    if (!idToken || typeof idToken !== "string") {
      return res.status(400).json({
        success: false,
        message: "Google ID token is required",
      });
    }

    // 2. Check environment configuration
    if (!process.env.GOOGLE_CLIENT_ID) {
      throw new Error("GOOGLE_CLIENT_ID is missing");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    // 3. Verify Google ID token
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

    let payload;

    try {
      const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      payload = ticket.getPayload();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid Google authentication token",
      });
    }

    // 4. Validate Google account information
    if (
      !payload ||
      !payload.sub ||
      !payload.email ||
      payload.email_verified !== true
    ) {
      return res.status(401).json({
        success: false,
        message: "Google account information is invalid or unverified",
      });
    }

    const normalizedEmail = payload.email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(401).json({
        success: false,
        message: "Google account email is invalid",
      });
    }
    // 5. Check whether this Google account already exists
    let user = await User.findOne({
      googleId: payload.sub,
    });

    // 6. If Google ID is new, check whether email already exists
    if (!user) {
      const existingUser = await User.findOne({
        email: normalizedEmail,
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message:
            "An account with this email already exists. Please use your original login method.",
        });
      }

      // 7. Create a new Google user
      user = await User.create({
        fullName: (payload.name || payload.given_name || "Google User").trim(),
        email: normalizedEmail,
        googleId: payload.sub,
        authProvider: "google",
        isEmailVerified: true,
      });
    }

    // 8. Start a new session and generate our own JWT
    user = await startNewSession({
      _id: user._id,
      googleId: payload.sub,
      authProvider: "google",
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unable to establish Google login session",
      });
    }

    const token = generateToken(user);
    // 9. Return response
    return res.status(200).json({
      success: true,
      message: "Google login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        authProvider: user.authProvider,
      },
    });
  } catch (error) {
    console.error("Google login error:", error.message);
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this information already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error during Google login",
    });
  }
};

export const logoutUser = async (req, res) => {
  try {
    const result = await User.updateOne(
      {
        _id: req.user._id,
        tokenVersion: req.user.tokenVersion,
      },
      {
        $inc: {
          tokenVersion: 1,
        },
      },
    );
    if (result.matchedCount === 0) {
      return res.status(401).json({
        success: false,
        code: "SESSION_INVALIDATED",
        message: "Your session is no longer active. Please login again.",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error during logout",
    });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body || {};

    // 1. Validate email
    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Valid email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!process.env.CLIENT_URL) {
      throw new Error("CLIENT_URL is missing");
    }

    // 2. Find local account
    const user = await User.findOne({
      email: normalizedEmail,
      authProvider: "local",
    });

    // 3. Return a generic response for privacy
    const message =
      "If a local account exists with this email, a password reset link will be sent.";

    if (!user) {
      return res.status(200).json({
        success: true,
        message,
      });
    }

    // 4. Generate a secure random token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // 5. Hash the token before storing it
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // 6. Save token and expiry in database
    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

    await user.save();

    // 7. Create reset link
    const clientURL = process.env.CLIENT_URL.replace(/\/+$/, "");

    const resetURL = `${clientURL}/reset-password/${resetToken}`;

    // 8. Send reset email using Brevo
    try {
      await sendEmail({
        to: user.email,
        subject: "ResumeCraft - Password Reset",
        text: `You requested a password reset.

Click the following link to reset your password:

${resetURL}

This link expires in 15 minutes.

If you did not request this, please ignore this email.`,
      });
    } catch (emailError) {
      console.error("Password reset email failed:", emailError.message);

      // Clear only the token generated by this request
      await User.updateOne(
        {
          _id: user._id,
          resetPasswordToken: hashedToken,
        },
        {
          $set: {
            resetPasswordToken: null,
            resetPasswordExpires: null,
          },
        },
      );
    }

    return res.status(200).json({
      success: true,
      message,
    });
  } catch (error) {
    console.error("Forgot password error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while processing password reset request",
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    // 1. Validate password
    if (!password || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Password is required and must be a string",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
    }

    // 2. Validate reset token
    if (!token || typeof token !== "string") {
      return res.status(400).json({
        success: false,
        message: "Reset token is required",
      });
    }

    // 3. Hash the received token
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // 4. Find user with matching, unexpired token
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
      authProvider: "local",
    }).select("+resetPasswordToken +resetPasswordExpires");

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired password reset token",
      });
    }

    // 5. Hash the new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6. Update password and clear reset token
    const result = await User.updateOne(
      {
        _id: user._id,
        authProvider: "local",
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: new Date() },
      },
      {
        $set: {
          password: hashedPassword,
          resetPasswordToken: null,
          resetPasswordExpires: null,
        },
        $inc: {
          tokenVersion: 1,
        },
      },
    );

    if (result.matchedCount === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired password reset token",
      });
    }
    return res.status(200).json({
      success: true,
      message:
        "Password reset successful. Please login with your new password.",
    });
  } catch (error) {
    console.error("Reset password error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while resetting password",
    });
  }
};
