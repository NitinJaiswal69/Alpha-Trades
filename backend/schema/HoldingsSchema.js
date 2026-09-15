const { Schema } = require("mongoose");
const HoldingsSchema = new Schema({
  // Which user owns this holding
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  avg: { type: Number, required: true },
  price: { type: Number, required: true },
  net: { type: String, required: true },
  day: { type: String, required: true },
  isLoss: { type: Boolean, default: false },
});
HoldingsSchema.index({ userId: 1, name: 1 }, { unique: true });
module.exports = { HoldingsSchema };
