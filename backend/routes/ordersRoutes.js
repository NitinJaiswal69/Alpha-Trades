const express = require("express");
const { OrdersModel } = require("../model/OrdersModel");
const { FundsModel } = require("../model/FundsModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const authMiddleware = require("../auth/authMiddleware");
const {
  MarketDataError,
  getQuote,
  normalizeSymbol,
} = require("../services/marketData");

const router = express.Router();

router.post("/newOrder", authMiddleware, async (req, res) => {
  try {
    const { name, qty, mode } = req.body;
    const userId = req.user.userId;
    const symbol = normalizeSymbol(name);
    const quantity = Number(qty);
    if (!symbol || !Number.isInteger(quantity) || quantity <= 0) {
      return res
        .status(400)
        .json({ message: "Quantity must be a positive whole number." });
    }
    if (mode !== "BUY" && mode !== "SELL")
      return res.status(400).json({ message: "Invalid order mode." });

    let quote;
    try {
      quote = await getQuote(symbol);
    } catch (error) {
      return res
        .status(error instanceof MarketDataError ? error.status : 502)
        .json({
          message:
            error.message || "Unable to verify the current market price.",
        });
    }
    const stockPrice = quote.price;
    const totalValue = quantity * stockPrice;
    const funds = await FundsModel.findOne({ userId });
    if (!funds)
      return res.status(400).json({ message: "Funds account not found." });

    const holding = await HoldingsModel.findOne({ userId, name: symbol });
    let resultingQuantity;
    let resultingAverage;

    if (mode === "BUY") {
      if (totalValue > Number(funds.availableCash)) {
        return res
          .status(400)
          .json({
            message: `Insufficient funds. Available cash: ₹${Number(funds.availableCash).toFixed(2)}`,
          });
      }
      if (holding) {
        const oldQuantity = Number(holding.qty);
        resultingQuantity = oldQuantity + quantity;
        resultingAverage =
          (oldQuantity * Number(holding.avg) + totalValue) / resultingQuantity;
        holding.qty = resultingQuantity;
        holding.avg = resultingAverage;
        holding.price = stockPrice;
        holding.day = quote.changePercent || "0%";
        holding.isLoss = Number(quote.change) < 0;
        await holding.save();
      } else {
        resultingQuantity = quantity;
        resultingAverage = stockPrice;
        await HoldingsModel.create({
          userId,
          name: symbol,
          qty: quantity,
          avg: stockPrice,
          price: stockPrice,
          net: "0%",
          day: quote.changePercent || "0%",
          isLoss: Number(quote.change) < 0,
        });
      }
      funds.availableCash = Number(funds.availableCash) - totalValue;
      await funds.save();
      await PositionsModel.findOneAndUpdate(
        { userId, name: symbol },
        {
          $set: {
            product: "CNC",
            qty: resultingQuantity,
            avg: resultingAverage,
            price: stockPrice,
            net: "0%",
            day: quote.changePercent || "0%",
            isLoss: Number(quote.change) < 0,
          },
          $setOnInsert: { userId, name: symbol },
        },
        { upsert: true, new: true, runValidators: true },
      );
    } else {
      if (!holding)
        return res
          .status(400)
          .json({ message: `You don't own any ${symbol} shares.` });
      const ownedQuantity = Number(holding.qty);
      if (quantity > ownedQuantity)
        return res
          .status(400)
          .json({
            message: `You only have ${ownedQuantity} shares of ${symbol}.`,
          });
      resultingQuantity = ownedQuantity - quantity;
      if (resultingQuantity === 0)
        await HoldingsModel.deleteOne({ _id: holding._id, userId });
      else {
        holding.qty = resultingQuantity;
        holding.price = stockPrice;
        holding.day = quote.changePercent || "0%";
        holding.isLoss = Number(quote.change) < 0;
        await holding.save();
      }
      funds.availableCash = Number(funds.availableCash) + totalValue;
      await funds.save();
      if (resultingQuantity === 0)
        await PositionsModel.deleteOne({ userId, name: symbol });
      else
        await PositionsModel.findOneAndUpdate(
          { userId, name: symbol },
          {
            $set: {
              product: "CNC",
              qty: resultingQuantity,
              avg: Number(holding.avg),
              price: stockPrice,
              net: "0%",
              day: quote.changePercent || "0%",
              isLoss: Number(quote.change) < 0,
            },
            $setOnInsert: { userId, name: symbol },
          },
          { upsert: true, runValidators: true },
        );
    }

    const order = await OrdersModel.create({
      userId,
      name: symbol,
      qty: quantity,
      price: stockPrice,
      mode,
    });
    return res
      .status(201)
      .json({
        message: `${mode} order placed successfully`,
        order,
        availableCash: funds.availableCash,
        executionPrice: stockPrice,
      });
  } catch (error) {
    console.error("ERROR CREATING ORDER:", error);
    return res.status(500).json({ message: "Error creating order." });
  }
});

router.get("/allOrders", authMiddleware, async (req, res) => {
  try {
    const orders = await OrdersModel.find({ userId: req.user.userId }).sort({
      createdAt: -1,
    });
    return res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return res.status(500).json({ message: "Error fetching orders." });
  }
});

module.exports = router;
