const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },   // only the HASH is stored, never the real password
    role: { type: String, default: "user" }
});

module.exports = mongoose.model("User", userSchema);
