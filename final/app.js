require("dotenv").config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.use("/", require("./routes/shop"));


app.use(function (req, res) {
    res.status(404).render("404", { message: "Page not found" });
});
app.use(function (err, req, res, next) {
    console.error(err);
    res.status(500).render("500", { message: "Something went wrong" });
});
mongoose.connect(process.env.MONGO_URI)
    .then(function () {
        console.log("Connected to MongoDB");
        app.listen(PORT, function () {
            console.log("Server running at http://localhost:" + PORT);
        });
    })
    .catch(function (error) {
        console.error("Could not connect to MongoDB:", error.message);
        process.exit(1);
    });
