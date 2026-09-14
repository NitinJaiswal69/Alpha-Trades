const express = require("express");
const { HoldingsModel } = require("../model/HoldingsModel");
const authMiddleware = require("../auth/authMiddleware");
const router = express.Router();
router.get("/allHoldings", authMiddleware, async (req, res) => {
  try {
    const holdings = await HoldingsModel.find({ userId: req.user.userId });
    res.status(200).json(holdings);
  } catch (error) {
    console.error("Error fetching holdings:", error);
    res
      .status(500)
      .json({ message: "Error fetching holdings", error: error.message });
  }
});
module.exports = router;
