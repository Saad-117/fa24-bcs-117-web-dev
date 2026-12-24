const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");
const router = express.Router();

router.get("/login", function (req, res) {
    res.render("admin/login", { error: req.flash("error")[0] });
});

router.post("/login", function (req, res) {
    if (process.env.ADMIN_PASSWORD && req.body.password === process.env.ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        return res.redirect("/admin/products");
    }
    res.status(401).render("admin/login", { error: "Wrong password" });
});

router.use(requireAdmin); // everything below needs login

router.post("/logout", function (req, res, next) {
    req.session.destroy(function (err) {
        if (err) return next(err);
        res.redirect("/admin/login");
    });
});

const categories = ["Sneakers", "Runners", "Flats"];

function readForm(body) {
    return {
        name: body.name, price: body.price, category: body.category,
        image: body.image, description: body.description,
        stock: body.stock === "" ? 10 : body.stock
    };
}
function showForm(res, data) {
    res.render("admin/form", { categories, errors: [], ...data });
}
function notFound(res) {
    res.status(404).render("404", { message: "Product not found" });
}
function formError(err, req, res, next, action, title) {
    if (err.name !== "ValidationError" && err.name !== "CastError") return next(err);
    const errors = err.errors ? Object.values(err.errors).map(e => e.message) : [err.message];
    res.status(422);
    showForm(res, { errors, product: req.body, action, title });
}

router.get("/products", async function (req, res) {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render("admin/products", { products, message: req.flash("success")[0] });
});

router.get("/products/new", function (req, res) {
    showForm(res, { product: {}, action: "/admin/products", title: "Add Product" });
});

router.post("/products", async function (req, res, next) {
    try {
        await Product.create(readForm(req.body));
        req.flash("success", "Product created");
        res.redirect("/admin/products");
    } catch (err) {
        formError(err, req, res, next, "/admin/products", "Add Product");
    }
});

router.get("/products/:id/edit", async function (req, res) {
    const id = req.params.id;
    const product = mongoose.isValidObjectId(id) && await Product.findById(id);
    if (!product) return notFound(res);
    showForm(res, { product, action: "/admin/products/" + id, title: "Edit Product" });
});

router.post("/products/:id", async function (req, res, next) {
    const id = req.params.id;
    if (!mongoose.isValidObjectId(id)) return notFound(res);
    try {
        const product = await Product.findByIdAndUpdate(id, readForm(req.body), { runValidators: true });
        if (!product) return notFound(res);
        req.flash("success", "Product updated");
        res.redirect("/admin/products");
    } catch (err) {
        formError(err, req, res, next, "/admin/products/" + id, "Edit Product");
    }
});

router.post("/products/:id/delete", async function (req, res) {
    const id = req.params.id;
    const product = mongoose.isValidObjectId(id) && await Product.findByIdAndDelete(id);
    if (!product) return notFound(res);
    req.flash("success", "Product deleted");
    res.redirect("/admin/products");
});
module.exports = router;