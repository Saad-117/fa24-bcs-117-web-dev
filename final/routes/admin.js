const express = require("express");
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

router.get("/products", function (req, res) {
    res.render("admin/products");
});

module.exports = router;