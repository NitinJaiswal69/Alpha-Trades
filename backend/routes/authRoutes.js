const authMiddleware = require("../auth/authMiddleware");
const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const { UserModel } = require("../model/UserModel");

const router = express.Router();

// =========================
// EMAIL CONFIGURATION
// =========================

const sendOtpEmail = async ({ to, subject, text }) => {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from)
    throw new Error("Email delivery is not configured.");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    console.error("Email API rejected the request:", await response.text());
    throw new Error("Unable to send the verification email.");
  }
};

// =========================
// SIGNUP
// =========================

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase();

    // Check existing user
    const existingUser = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (existingUser?.isVerified) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    // =========================
    // HASH PASSWORD
    // =========================

    const hashedPassword = await bcrypt.hash(password, 10);

    // =========================
    // GENERATE OTP
    // =========================

    const otp = crypto.randomInt(100000, 1000000).toString();

    console.log("Generated OTP:", otp);

    // =========================
    // HASH OTP
    // =========================

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    // OTP expires after 5 minutes
    const otpExpiryAt = new Date(Date.now() + 5 * 60 * 1000);

    // =========================
    // CREATE USER
    // =========================

    const user = existingUser
      ? await UserModel.findByIdAndUpdate(
          existingUser._id,
          {
            name,
            password: hashedPassword,
            otpHash,
            otpExpiryAt,
            isVerified: false,
          },
          { new: true },
        )
      : await UserModel.create({
          name,
          email: normalizedEmail,
          password: hashedPassword,
          otpHash,
          otpExpiryAt,
          isVerified: false,
        });

    // =========================
    // SEND OTP EMAIL
    // =========================

    await sendOtpEmail({
      to: normalizedEmail,
      subject: "Trading App - Email Verification OTP",
      text: `Your OTP is ${otp}. This OTP will expire in 5 minutes.`,
    });

    return res.status(201).json({
      message: "User created successfully. OTP sent to your email.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});

// =========================
// VERIFY SIGNUP OTP
// =========================

router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and OTP are required",
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase();

    // Find user
    const user = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Check if already verified
    if (user.isVerified) {
      return res.status(400).json({
        message: "User is already verified",
      });
    }

    // Check OTP expiry
    if (!user.otpExpiryAt || user.otpExpiryAt < new Date()) {
      return res.status(400).json({
        message: "OTP has expired",
      });
    }

    // Hash entered OTP
    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    // Compare OTP
    if (otpHash !== user.otpHash) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    // =========================
    // VERIFY USER
    // =========================

    user.isVerified = true;

    // Remove OTP after successful verification
    user.otpHash = null;
    user.otpExpiryAt = null;

    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Email verified and logged in successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("OTP verification error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});

// =========================
// LOGIN
// =========================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase();

    // Find user
    const user = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Check email verification
    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your email first",
      });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // =========================
    // GENERATE LOGIN OTP
    // =========================

    const otp = crypto.randomInt(100000, 1000000).toString();

    console.log("Login OTP:", otp);

    // =========================
    // HASH OTP
    // =========================

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    // OTP expires in 5 minutes
    const otpExpiryAt = new Date(Date.now() + 5 * 60 * 1000);

    // Save OTP
    user.otpHash = otpHash;
    user.otpExpiryAt = otpExpiryAt;

    await user.save();

    // =========================
    // SEND LOGIN OTP
    // =========================

    await sendOtpEmail({
      to: normalizedEmail,
      subject: "Trading App - Login OTP",
      text: `Your login OTP is ${otp}. This OTP will expire in 5 minutes.`,
    });

    return res.status(200).json({
      message: "Password verified. Login OTP sent to your email.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});

// =========================
// VERIFY LOGIN OTP
// =========================

router.post("/verify-login-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and OTP are required",
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase();

    // Find user
    const user = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Check OTP expiry
    if (!user.otpExpiryAt || user.otpExpiryAt < new Date()) {
      return res.status(400).json({
        message: "OTP has expired",
      });
    }

    // Hash entered OTP
    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    // Compare OTP
    if (otpHash !== user.otpHash) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    // =========================
    // OTP IS CORRECT
    // =========================

    // Remove OTP
    user.otpHash = null;
    user.otpExpiryAt = null;

    // =========================
    // CREATE JWT
    // =========================

    const token = jwt.sign(
      {
        userId: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    // =========================
    // STORE JWT IN COOKIE
    // =========================

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 60 * 60 * 1000,
    });

    await user.save();
    console.log("JWT COOKIE CREATED");

    // =========================
    // LOGIN SUCCESS
    // =========================

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login OTP verification error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.userId).select(
      "-password -otpHash -otpExpiryAt",
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Authenticated user",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Me route error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});

// =========================
// LOGOUT
// =========================
router.post("/logout", authMiddleware, (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
    });

    return res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout error:", error);

    return res.status(500).json({
      message: "Logout failed",
    });
  }
});

module.exports = router;
