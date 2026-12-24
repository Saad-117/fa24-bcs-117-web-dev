const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const router = express.Router();

router.get("/", async function (req, res) {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const category = typeof req.query.category === "string" ? req.query.category : "";
    const sorts = {
        newest: { createdAt: -1, _id: -1 },
        price_asc: { price: 1, _id: 1 },
        price_desc: { price: -1, _id: 1 }
    };
    const sort = ["price_asc", "price_desc"].includes(req.query.sort) ? req.query.sort : "newest";

    const filter = {};
    if (q) filter.name = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    if (category) filter.category = category;

    const perPage = 5; // S
    const total = await Product.countDocuments();
    const count = await Product.countDocuments(filter);
    const pages = Math.max(1, Math.ceil(count / perPage));
    let page = parseInt(req.query.page, 10) || 1;
    page = Math.min(Math.max(page, 1), pages);

    const products = await Product.find(filter).sort(sorts[sort]).skip((page - 1) * perPage).limit(perPage);
    const categories = await Product.distinct("category");
    const query = new URLSearchParams({ q, category, sort }).toString();

    res.render("index", { products, categories, q, category, sort, page, pages, count, total, query });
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