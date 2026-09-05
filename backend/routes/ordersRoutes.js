const express = require("express");

const { OrdersModel } = require("../model/OrdersModel");
const { FundsModel } = require("../model/FundsModel");
const { HoldingsModel } = require("../model/HoldingsModel");

const router = express.Router();

router.post("/newOrder", async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;

    console.log("ORDER RECEIVED:", {
      name,
      qty,
      price,
      mode,
    });

    const quantity = Number(qty);
    const stockPrice = Number(price);

    // =========================
    // VALIDATION
    // =========================
    if (
      !name ||
      !Number.isFinite(quantity) ||
      !Number.isFinite(stockPrice) ||
      quantity <= 0 ||
      stockPrice <= 0
    ) {
      return res.status(400).json({
        message: "Invalid quantity or price",
      });
    }

    if (mode !== "BUY" && mode !== "SELL") {
      return res.status(400).json({
        message: "Invalid order mode",
      });
    }

    const totalValue = quantity * stockPrice;

    // =========================
    // FIND FUNDS
    // =========================
    const funds = await FundsModel.findOne({});

    if (!funds) {
      return res.status(400).json({
        message: "Funds account not found",
      });
    }

    // ==================================================
    // BUY
    // ==================================================
    if (mode === "BUY") {
      if (totalValue > Number(funds.availableCash)) {
        return res.status(400).json({
          message: `Insufficient funds. Available cash: ₹${Number(
            funds.availableCash
          ).toFixed(2)}`,
        });
      }

      const existingHolding = await HoldingsModel.findOne({
        name: name,
      });

      if (existingHolding) {
        const oldQty = Number(existingHolding.qty);
        const oldAvg = Number(existingHolding.avg);

        const newQty = oldQty + quantity;

        const newAvg =
          (oldQty * oldAvg + quantity * stockPrice) / newQty;

        existingHolding.qty = newQty;
        existingHolding.avg = newAvg;
        existingHolding.price = stockPrice;

        await existingHolding.save();
      } else {
        const newHolding = new HoldingsModel({
          name: name,
          qty: quantity,
          avg: stockPrice,
          price: stockPrice,
          net: "0%",
          day: "0%",
          isLoss: false,
        });

        await newHolding.save();
      }

      funds.availableCash -= totalValue;
      await funds.save();
    }

    // ==================================================
    // SELL
    // ==================================================
    else if (mode === "SELL") {
      console.log("SELL REQUEST");

      const existingHolding = await HoldingsModel.findOne({
        name: name,
      });

      // -----------------------------------------------
      // STOCK DOES NOT EXIST
      // -----------------------------------------------
      if (!existingHolding) {
        console.log("NO HOLDING FOUND");

        return res.status(400).json({
          message: `You don't own any ${name} shares`,
        });
      }

      const ownedQuantity = Number(existingHolding.qty);

      console.log("OWNED:", ownedQuantity);
      console.log("REQUESTED SELL:", quantity);

      // -----------------------------------------------
      // SELL MORE THAN OWNED
      // -----------------------------------------------
      if (quantity > ownedQuantity) {
        console.log("SELL REJECTED");

        return res.status(400).json({
          message: `You only have ${ownedQuantity} shares of ${name}`,
        });
      }

      // -----------------------------------------------
      // SELL IS VALID
      // -----------------------------------------------
      const remainingQuantity = ownedQuantity - quantity;

      if (remainingQuantity === 0) {
        await HoldingsModel.deleteOne({
          _id: existingHolding._id,
        });
      } else {
        existingHolding.qty = remainingQuantity;
        await existingHolding.save();
      }

      // Add money only AFTER successful quantity check
      funds.availableCash =
        Number(funds.availableCash) + totalValue;

      await funds.save();

      console.log(
        `SELL SUCCESS: ${quantity} ${name}, remaining: ${remainingQuantity}`
      );
    }

    // ==================================================
    // SAVE ORDER
    // ==================================================
    const newOrder = new OrdersModel({
      name: name,
      qty: quantity,
      price: stockPrice,
      mode: mode,
    });

    const order = await newOrder.save();

    return res.status(201).json({
      message: `${mode} order placed successfully`,
      order: order,
      availableCash: funds.availableCash,
    });
  } catch (error) {
    console.error("ERROR CREATING ORDER:", error);

    return res.status(500).json({
      message: "Error creating order",
      error: error.message,
    });
  }
});

// =========================
// GET ALL ORDERS
// =========================
router.get("/allOrders", async (req, res) => {
  try {
    const orders = await OrdersModel.find({});

    return res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);

    return res.status(500).json({
      message: "Error fetching orders",
      error: error.message,
    });
  }
});

module.exports = router;