const { Schema } = require("mongoose");

const FundsSchema = new Schema({
  // User who owns this funds account 
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, },
  availableCash: { type: Number, required: true },
  openingBalance: { type: Number, required: true },
  previousClosingBalance: { type: Number, required: true },
  payin: { type: Number, required: true },
  span: { type: Number, required: true },
  deliveryMargin: { type: Number, required: true },
  exposure: { type: Number, required: true },
  optionsPremium: { type: Number, required: true },
  collateralLiquid: { type: Number, required: true },
  collateralEquity: { type: Number, required: true },
});

module.exports = { FundsSchema };
