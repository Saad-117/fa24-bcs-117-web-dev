// ============================================================
// server.js — starting point of the backend (Lectures 16-21)
// ============================================================
require("dotenv").config();                 // reads the .env file into process.env (Lecture 25)
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const logger = require("./middleware/logger");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");

// The secret is used to sign tokens. Without it, login cannot work, so stop early.
if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is missing. Copy .env.example to .env and fill it in.");
    process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/allbirds";

// ---------- Middleware (Lecture 21) ----------
// Middleware = a function that runs on every request BEFORE the route.
app.use(express.json());   // reads a JSON request body into req.body
app.use(logger);           // my own middleware: prints every request

// ---------- Routes (Lecture 18) ----------
// Each router handles one resource. The prefix is added in front of the route paths.
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// Any other /api/... URL does not exist -> 404
app.use("/api", function (req, res) {
    res.status(404).json({ error: "API route not found." });
});

// ---------- Frontend ----------
// Express also serves the frontend files, so the page and the API share one address
// (http://localhost:3000). That means no CORS problems.
app.use(express.static(path.join(__dirname, "..", "frontend")));

// ---------- Error handler ----------
// An error-handling middleware has 4 parameters. It catches errors that were not handled.
app.use(function (err, req, res, next) {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Request body is not valid JSON." });
    }
    console.error(err);
    res.status(500).json({ error: "Something went wrong on the server." });
});

// ---------- Connect to the database, THEN start listening ----------
mongoose.connect(MONGO_URI)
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
