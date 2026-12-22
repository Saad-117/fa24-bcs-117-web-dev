// Orders (Lecture 25). Mounted at /api/orders
const express = require("express");
const verifyToken = require("../middleware/auth");
const Product = require("../models/Product");
const Order = require("../models/Order");
const router = express.Router();

const nameRegex = /^[A-Za-z ]{2,50}$/;
const emailRegex = /^[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}$/;
const phoneRegex = /^03\d{2}-?\d{7}$/;
const addressRegex = /^.{10,}$/;

// POST /api/orders  — PROTECTED: verifyToken runs first, so only a logged-in user gets in.
router.post("/", verifyToken, async function (req, res) {
    const { items, shipping } = req.body;

    // 1) Check the request
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "The cart is empty." });
    }
    if (!shipping ||
        !nameRegex.test(shipping.name || "") ||
        !emailRegex.test(shipping.email || "") ||
        !phoneRegex.test(shipping.phone || "") ||
        !addressRegex.test(shipping.address || "")) {
        return res.status(400).json({ error: "Shipping details are missing or invalid." });
    }

    try {
        // 2) Build the order lines. I take the PRICE FROM THE DATABASE, not from the client,
        //    because the client could send a fake price.
        const orderItems = [];
        let total = 0;

        for (const item of items) {
            const qty = Number(item.qty);
            if (!Number.isInteger(qty) || qty < 1) {
                return res.status(400).json({ error: "Quantity must be a whole number of 1 or more." });
            }
            const product = await Product.findOne({ id: Number(item.productId) });
            if (!product) {
                return res.status(404).json({ error: "Product " + item.productId + " not found." });
            }
            orderItems.push({ productId: product.id, name: product.name, price: product.price, qty: qty });
            total = total + product.price * qty;
        }

        // 3) Save the order, tied to the logged-in user (req.userId was set by verifyToken)
        const order = await Order.create({
            user: req.userId,
            items: orderItems,
            total: total,
            shipping: {
                name: shipping.name.trim(),
                email: shipping.email.trim(),
                phone: shipping.phone.trim(),
                address: shipping.address.trim()
            }
        });

        res.status(201).json({ data: order });
    } catch (error) {
        res.status(500).json({ error: "Could not place the order." });
    }
});

module.exports = router;
