const { Schema } = require("mongoose");

const OrdersSchema = new Schema({
    // User who placed this order 
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, },
    name: {
        type :String,
        required: true,
    },
     qty: {
        type: Number,
        required: true,
    },
    

    price: {
        type: Number,
        required: true,
    },
    mode : {
        type : String,
        required : true,
    }
}, { timestamps: true })

module.exports = { OrdersSchema }
