const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    // ref: "User" ties the order to the logged-in user who placed it
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [{
        productId: Number,
        name: String,
        price: Number,
        qty: Number
    }],
    total: { type: Number, required: true },
    shipping: {
        name: String,
        email: String,
        phone: String,
        address: String
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
