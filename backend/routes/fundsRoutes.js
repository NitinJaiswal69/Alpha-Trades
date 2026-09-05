const express = require("express");
const { FundsModel } = require("../model/FundsModel");

const router = express.Router();

// =========================
// ADD FUNDS
// =========================
router.post("/addFunds", async (req, res) => {
  try {
    // Check if funds already exist
    let funds = await FundsModel.findOne({});

    if (funds) {
      return res.status(400).json({
        message: "Funds account already exists",
        funds,
      });
    }

    funds = new FundsModel({
      availableCash: 4043.1,
      openingBalance: 4043.1,
      previousClosingBalance: 3736.4,
      payin: 4064.0,
      span: 0,
      deliveryMargin: 0,
      exposure: 0,
      optionsPremium: 0,
      collateralLiquid: 0,
      collateralEquity: 0,
    });

    const savedFunds = await funds.save();

    res.status(201).json(savedFunds);
  } catch (error) {
    console.error("Error adding funds:", error);

    res.status(500).json({
      message: "Error adding funds",
      error: error.message,
    });
  }
});

// =========================
// GET FUNDS
// =========================
router.get("/allFunds", async (req, res) => {
  try {
    const funds = await FundsModel.findOne({});

    if (!funds) {
      return res.status(404).json({
        message: "Funds account not found",
      });
    }

    res.status(200).json(funds);
  } catch (error) {
    console.error("Error fetching funds:", error);

    res.status(500).json({
      message: "Error fetching funds",
      error: error.message,
    });
  }
});

module.exports = router;