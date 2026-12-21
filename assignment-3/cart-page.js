// ============================================================
// cart-page.js — used only on cart.html
// Job: draw the cart, change quantity / remove, show total, validate checkout form.
// ============================================================

const itemsBox = document.getElementById("cart-items");
const summary = document.getElementById("cart-summary");
const checkoutBox = document.getElementById("checkout-wrap");

// ---------- Draw the cart ----------
// Everything is calculated from the cart array — nothing is hardcoded.
function showCart() {
    // Empty cart: show a message and hide the checkout form
    if (cart.length === 0) {
        itemsBox.innerHTML = '<p>Your cart is empty. <a href="index.html">Continue shopping</a></p>';
        summary.innerHTML = "";
        checkoutBox.classList.add("d-none");
        return;
    }
    checkoutBox.classList.remove("d-none");

    // map() turns each cart item into a row of HTML (Lecture 12)
    itemsBox.innerHTML = cart.map(item => `
        <div class="d-flex align-items-center gap-3 mb-3 p-3 bg-white rounded-4">
            <img src="${item.image}" alt="${item.alt}" class="cart-thumb">
            <div class="flex-grow-1">
                <div class="fw-semibold">${item.name}</div>
                <div class="text-muted">$${item.price} each</div>
            </div>
            <input type="number" min="1" value="${item.qty}" class="form-control qty-input" data-id="${item.id}">
            <div class="fw-semibold line-total">$${item.price * item.qty}</div>
            <button type="button" class="btn btn-outline-danger btn-sm remove-btn" data-id="${item.id}">Remove</button>
        </div>`).join("");

    // Running total comes from reduce() inside getTotal() (in cart.js)
    summary.innerHTML = `<span>Total (${getCount()} items)</span><span>$${getTotal()}</span>`;
}

// ---------- Quantity change + Remove (event delegation, Lecture 13) ----------
// One listener on the container handles every row, even after the cart is redrawn.

// "change" fires when the user edits a number and leaves the box / presses Enter
itemsBox.addEventListener("change", function (event) {
    if (event.target.classList.contains("qty-input")) {
        const id = Number(event.target.getAttribute("data-id"));
        let qty = parseInt(event.target.value);
        if (isNaN(qty) || qty < 1) {
            qty = 1;
        }
        setQuantity(id, qty);   // from cart.js
        showCart();             // redraw so the totals update
    }
});

itemsBox.addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-btn")) {
        const id = Number(event.target.getAttribute("data-id"));
        removeFromCart(id);     // from cart.js (uses filter)
        showCart();
    }
});

// ---------- Checkout form validation with regular expressions (Lecture 14) ----------
// Each regex describes the SHAPE of valid input. ^ = start, $ = end of the text.
const patterns = {
    name: /^[A-Za-z ]{2,50}$/,                 // only letters and spaces, 2 to 50 characters
    email: /^[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}$/,  // something@something.com (same as lecture)
    phone: /^03\d{2}-?\d{7}$/,                 // Pakistani mobile: 0300-1234567 or 03001234567
    address: /^.{10,}$/                        // at least 10 characters of anything
};

// Check one field. Returns true if valid, false if not.
function checkField(id) {
    const input = document.getElementById(id);
    const isValid = patterns[id].test(input.value.trim());   // test() gives true/false

    // Bootstrap classes: is-invalid shows the red border + the error message under the box
    if (isValid) {
        input.classList.remove("is-invalid");
    } else {
        input.classList.add("is-invalid");
    }
    return isValid;
}

const form = document.getElementById("checkout-form");

// Re-check a field while the user is typing, so the error disappears when fixed
["name", "email", "phone", "address"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () {
        checkField(id);
    });
});

form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the browser from reloading the page (Lecture 13)

    // Check ALL fields (not just until the first wrong one) so every error shows
    const nameOk = checkField("name");
    const emailOk = checkField("email");
    const phoneOk = checkField("phone");
    const addressOk = checkField("address");

    // If anything is invalid, stop here -> the order is blocked
    if (!(nameOk && emailOk && phoneOk && addressOk)) {
        return;
    }

    // All valid -> show success message (textContent is the safe way to insert text)
    const message = document.getElementById("order-success");
    message.textContent = "Thank you, " + document.getElementById("name").value.trim() +
        "! Your order of $" + getTotal() + " has been placed.";
    message.classList.remove("d-none");

    clearCart();                    // empty the cart
    form.classList.add("d-none");   // hide the form
    showCart();                     // redraw (cart is now empty)
    checkoutBox.classList.remove("d-none");   // keep the success message visible
});

// Draw the cart when the page opens
showCart();