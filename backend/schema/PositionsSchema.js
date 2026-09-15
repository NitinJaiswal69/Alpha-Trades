const { Schema } = require("mongoose");

const PositionsSchema = new Schema({
  // User who owns this position 
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, },
  product: {
    type: String,
    required: true,
  },

  name: {
    type: String,
    required: true,
  },

  qty: {
    type: Number,
    required: true,
  },

  avg: {
    type: Number,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  net: {
    type: String,
    required: true,
  },

  day: {
    type: String,
    required: true,
  },

  isLoss: {
    type: Boolean,
    required: true,
  },
});
PositionsSchema.index({ userId: 1, name: 1 }, { unique: true });

module.exports = { PositionsSchema };
