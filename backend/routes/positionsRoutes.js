
const express = require("express");

const { PositionsModel } = require("../model/PositionsModel");
const authMiddleware = require("../auth/authMiddleware");

const router = express.Router();

// =========================
// GET USER'S POSITIONS
// =========================
router.get("/allPositions", authMiddleware, async (req, res) => {
  try {
    // Get logged-in user's ID from JWT
    const userId = req.user.userId;

    // Get only this user's positions
    const positions = await PositionsModel.find({
      userId: userId,
    });

    res.status(200).json(positions);

  } catch (error) {
    console.error("Error fetching positions:", error);

    res.status(500).json({
      message: "Error fetching positions",
      error: error.message,
    });
  }
});

module.exports = router;

