// Run once:  npm run seed
// Puts the 8 products (which used to live in products.json) into MongoDB.
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
    { id: 1, name: "Women's Canvas Cruiser", price: 75, image: "images/best seller1.webp", alt: "Women's canvas cruiser sneaker", description: "A lightweight everyday sneaker with a soft canvas upper and a cushioned sole. Easy to wear for walks, errands and relaxed days out." },
    { id: 2, name: "Joggers", price: 75, image: "images/best seller2.webp", alt: "Jogger shoes", description: "Breathable, bouncy joggers built for daily movement." },
    { id: 3, name: "Gray Shoes", price: 75, image: "images/best seller3.webp", alt: "Gray shoes", description: "Clean gray everyday shoes that go with everything." },
    { id: 4, name: "Brown Shoes", price: 75, image: "images/best seller4.webp", alt: "Brown shoes", description: "Earthy brown shoes with a soft, comfortable fit." },
    { id: 5, name: "Women's Green Sneaker", price: 75, image: "images/shoe4.webp", alt: "Green knit sneaker", description: "A light knit sneaker in a fresh green colourway." },
    { id: 6, name: "Women's Pink Shoes", price: 35, image: "images/shoe3.webp", alt: "Pink flat shoes", description: "Soft pink flats, easy to slip on and wear all day." },
    { id: 7, name: "Women's Runners", price: 65, image: "images/shoe2.webp", alt: "Gray and brown runner", description: "Gray and brown runners with a cushioned sole." },
    { id: 8, name: "Blue Shoes", price: 75, image: "images/shoe1.webp", alt: "Blue sneaker", description: "Bright blue sneakers for a pop of colour." }
];
products.push(
    { name: "Trail Runners", price: 90, image: "images/shoe2.webp", description: "Grippy runners for rough paths." },
    { name: "Everyday Flats", price: 40, image: "images/shoe3.webp", description: "Light flats for daily wear." }
);
const categories = ["Sneakers", "Runners", "Sneakers", "Sneakers", "Sneakers", "Flats", "Runners", "Sneakers", "Runners", "Flats"];
const stocks = [15, 3, 0, 10, 6, 20, 12, 8, 2, 10];
products.forEach(function (p, i) {
    delete p.id;
    delete p.alt;
    p.image = "/" + p.image;
    p.category = categories[i];
    p.stock = stocks[i];
});
async function seed() {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/allbirds");
    await Product.deleteMany({});          // clear old products so running seed twice is safe
    await Product.insertMany(products);
    console.log("Seeded " + products.length + " products");
    await mongoose.disconnect();
}

seed().catch(function (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
});
