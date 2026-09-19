
const express = require("express");
const { FundsModel } = require("../model/FundsModel");

const authMiddleware = require("../auth/authMiddleware");

const router = express.Router();

router.post("/addFunds", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;

    let funds = await FundsModel.findOne({
      userId: userId,
    });

    if (funds) {
      return res.status(400).json({
        message: "Funds account already exists",
        funds,
      });
    }

    funds = new FundsModel({
      userId: userId,

      availableCash: 4041513.1,
      openingBalance: 4054543.1,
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
    });
  }
});

router.get("/allFunds", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;

    const funds = await FundsModel.findOne({
      userId: userId,
    });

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
    });
  }
});

module.exports = router;

