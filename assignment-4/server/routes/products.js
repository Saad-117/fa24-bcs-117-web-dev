// Product routes (Lectures 18, 19, 25). Mounted at /api/products
const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// GET /api/products  -> list all products
router.get("/", async function (req, res) {
    try {
        const products = await Product.find().sort({ id: 1 });
        res.status(200).json({ data: products });
    } catch (error) {
        res.status(500).json({ error: "Could not load products." });
    }
});

// GET /api/products/:id  -> one product. :id is a route parameter, read from req.params
router.get("/:id", async function (req, res) {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: "Product id must be a number." });   // 400 = bad request
    }
    try {
        const product = await Product.findOne({ id: id });
        if (!product) {
            return res.status(404).json({ error: "Product not found." });          // 404 = not found
        }
        res.status(200).json({ data: product });
    } catch (error) {
        res.status(500).json({ error: "Could not load the product." });
    }
});

module.exports = router;
