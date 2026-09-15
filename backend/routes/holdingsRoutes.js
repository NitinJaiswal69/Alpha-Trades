const express = require("express");
const { HoldingsModel } = require("../model/HoldingsModel");
const authMiddleware = require("../auth/authMiddleware");
const { getQuote } = require("../services/marketData");
const router = express.Router();
router.get("/allHoldings", authMiddleware, async (req, res) => {
  try {
    const holdings = await HoldingsModel.find({ userId: req.user.userId });
    const enrichedHoldings = await Promise.all(
      holdings.map(async (holding) => {
        const result = holding.toObject();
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
    res.status(200).json(enrichedHoldings);
  } catch (error) {
    console.error("Error fetching holdings:", error);
    res.status(500).json({ message: "Error fetching holdings" });
  }
});
module.exports = router;
