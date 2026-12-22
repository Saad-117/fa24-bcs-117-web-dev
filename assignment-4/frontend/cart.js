// ============================================================
// cart.js  — loaded on EVERY page (before the other scripts)
// Job: keep the cart array, and update the number on the bag icon.
// ============================================================

// The cart is just an ARRAY of objects (Lecture 11: objects & arrays):
// [ { id: 1, name: "...", price: 75, image: "...", alt: "...", qty: 2 }, ... ]
let cart = [];

// My understanding: an array in memory is erased when the page changes
// (index.html -> cart.html). So I save it as text in localStorage
// and read it back when a page loads.
// JSON.stringify = array -> text, JSON.parse = text -> array (Lecture 14).
try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];  // "|| []" = empty cart if nothing saved
} catch (error) {
    cart = [];  // if the saved text is broken, start with an empty cart
}

// Save the cart + refresh the number in the header
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateBadge();
}

// Total number of items. reduce() adds up all the quantities (Lecture 12).
function getCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

// Total price. reduce() adds price * qty of every item.
function getTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Show the item count on the bag icon (DOM manipulation, Lecture 13)
function updateBadge() {
    const badge = document.getElementById("cart-count");  // select the <span> in the header
    badge.textContent = getCount();                       // change its text
    // classList.add / remove: hide the badge when the cart is empty
    if (getCount() === 0) {
        badge.classList.add("d-none");
    } else {
        badge.classList.remove("d-none");
    }
}

// Add a product to the cart
function addToCart(product, qty) {
    // find() gives the item if it is already in the cart, otherwise undefined
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        // Same product again -> only increase its quantity
        existing.qty = existing.qty + qty;
    } else {
        // New product -> destructuring pulls out the fields I need (Lecture 11),
        // then push() adds a new object with the quantity to the array
        const { id, name, price, image, alt } = product;
        cart.push({ id, name, price, image, alt, qty });
    }
    saveCart();
}

// Change the quantity of one item.
// map() builds a NEW array; the spread operator "...item" copies the item
// and "qty" replaces just the quantity (Lecture 11 spread + Lecture 12 map).
function setQuantity(id, qty) {
    cart = cart.map(item => item.id === id ? { ...item, qty: qty } : item);
    saveCart();
}

// Remove an item. filter() keeps every item EXCEPT the one with this id (Lecture 12).
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

// Empty the cart (used after placing an order)
function clearCart() {
    cart = [];
    saveCart();
}

// Run once when the page loads so the badge shows the saved count.
// (The script tag is at the END of <body>, so the badge already exists here.)
updateBadge();
