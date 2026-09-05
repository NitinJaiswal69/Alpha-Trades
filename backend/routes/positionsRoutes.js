const express = require("express");
const { PositionsModel } = require("../model/PositionsModel");  

const router = express.Router();

router.get("/allPositions", async (req, res) => {
  try {
    const positions = await PositionsModel.find({});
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