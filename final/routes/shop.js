const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const router = express.Router();

router.get("/", async function (req, res) {
    const products = await Product.find();
    res.render("index", { products });
});

router.get("/products/:id", async function (req, res) {
    let product = null;
    if (mongoose.isValidObjectId(req.params.id)) {
        product = await Product.findById(req.params.id);
    }
    if (!product) {
        return res.status(404).render("404", { message: "Product not found" });
    }
    res.render("product", { product });
});

module.exports = router;