const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const { UserModel } = require("../model/UserModel");

const router = express.Router();

// =========================
// EMAIL CONFIGURATION
// =========================

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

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

    const normalizedEmail = email.toLowerCase();

    // Check existing user
    const existingUser = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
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

    const otpHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    // OTP expires after 5 minutes
    const otpExpiryAt = new Date(Date.now() + 5 * 60 * 1000);

    // =========================
    // CREATE USER
    // =========================

    const user = await UserModel.create({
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

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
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
      error: error.message,
    });
  }
});

// =========================
// VERIFY OTP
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

    // Hash the OTP entered by user
    const otpHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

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

    return res.status(200).json({
      message: "Email verified successfully",
    });
  } catch (error) {
    console.error("OTP verification error:", error);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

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
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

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

    const otpHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    // OTP expires in 5 minutes
    const otpExpiryAt = new Date(
      Date.now() + 5 * 60 * 1000
    );

    // Save OTP
    user.otpHash = otpHash;
    user.otpExpiryAt = otpExpiryAt;

    await user.save();

    // =========================
    // SEND OTP
    // =========================

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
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
      error: error.message,
    });
  }
});

module.exports = router;