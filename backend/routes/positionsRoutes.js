const express = require("express");

const { PositionsModel } = require("../model/PositionsModel");
const authMiddleware = require("../auth/authMiddleware");
const { getQuote } = require("../services/marketData");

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

    const enrichedPositions = await Promise.all(
      positions.map(async (position) => {
        const result = position.toObject();
        try {
          const quote = await getQuote(result.name);
          return {
            ...result,
            price: quote.price,
            day: quote.changePercent || "0%",
            isLoss: Number(quote.change) < 0,
          };
        } catch (error) {
          return { ...result, price: null, marketError: error.message };
        }
      }),
    );
    res.status(200).json(enrichedPositions);
  } catch (error) {
    console.error("Error fetching positions:", error);

    res.status(500).json({
      message: "Error fetching positions",
    });
  }
});

module.exports = router;
