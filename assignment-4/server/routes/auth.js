// Register + login (Lecture 25). Mounted at /api/auth
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

// The server must check input again, because the client can be bypassed (Lecture 14).
const nameRegex = /^[A-Za-z ]{2,50}$/;
const emailRegex = /^[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^.{8,}$/;   // at least 8 characters

// POST /api/auth/register
router.post("/register", async function (req, res) {
    const { name, email, password } = req.body;   // destructuring

    if (!nameRegex.test(name || "") || !emailRegex.test(email || "") || !passwordRegex.test(password || "")) {
        return res.status(400).json({ error: "Enter a valid name, a valid email and a password of at least 8 characters." });
    }

    try {
        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(409).json({ error: "This email is already registered." });   // 409 = conflict
        }

        // Hash the password. 10 = salt rounds. bcrypt adds a random salt automatically.
        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, passwordHash });

        // Never send the hash back
        res.status(201).json({ data: { id: user._id, name: user.name, email: user.email } });   // 201 = created
    } catch (error) {
        res.status(500).json({ error: "Could not register the user." });
    }
});

// POST /api/auth/login
router.post("/login", async function (req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required." });
    }

    try {
        const user = await User.findOne({ email: email.toLowerCase() });
        // compare() hashes the typed password the same way and checks if the result matches
        const passwordOk = user && await bcrypt.compare(password, user.passwordHash);

        if (!passwordOk) {
            // Same message for "no such email" and "wrong password", so attackers learn nothing
            return res.status(401).json({ error: "Invalid email or password." });   // 401 = not authenticated
        }

        // Create a signed token (JWT) that expires in 1 hour
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({ data: { token: token, user: { name: user.name, email: user.email } } });
    } catch (error) {
        res.status(500).json({ error: "Could not log in." });
    }
});

module.exports = router;
