// A Mongoose model describes what a document in the "products" collection looks like (Lecture 23).
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },   // simple number id, same as in Assignment 3
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    alt: { type: String },
    description: { type: String }
});

module.exports = mongoose.model("Product", productSchema);
