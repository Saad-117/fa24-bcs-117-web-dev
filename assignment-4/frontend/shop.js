// ============================================================
// shop.js — used on index.html and product.html
// Job: get products from MY BACKEND API with fetch(), draw them on the page,
//      and handle the "Add to Cart" buttons.
// ============================================================

// async function + await = wait for the data without freezing the page (Lecture 15).
// Assignment 3 read products.json. Now the data comes from the server: GET /api/products.
// The server answers { data: [ ...products ] }, so I return body.data.
async function loadProducts() {
    const response = await fetch("/api/products");    // ask the backend
    // fetch() only fails on network problems, so I check response.ok myself
    if (!response.ok) {
        throw new Error("Could not load products. Status: " + response.status);
    }
    const body = await response.json();               // JSON text -> JS object
    return body.data;
}

// Build the HTML of ONE product card using a template literal (Lecture 11).
// ${...} puts the product's values inside the text.
function makeCard(product) {
    return `
    <div class="col">
        <div class="card">
            <img src="${product.image}" class="card-img-top" alt="${product.alt}">
            <div class="card-body">
                <h5 class="card-title"><a href="product.html?id=${product.id}">${product.name}</a></h5>
                <p class="card-text">$${product.price}</p>
                <button type="button" class="btn btn-dark rounded-pill w-100 add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    </div>`;
}

// Small feedback: button says "Added" for a short time (setTimeout, Lecture 15)
function showAdded(button) {
    button.textContent = "Added ✓";
    setTimeout(function () {
        button.textContent = "Add to Cart";
    }, 800);
}

// ---------- HOME PAGE: the product grid ----------
async function showGrid(grid) {
    try {
        const products = await loadProducts();

        // map() turns every product into card HTML, join("") glues them into one string.
        // Then innerHTML puts it on the page. So the cards are NOT hardcoded anymore.
        grid.innerHTML = products.map(makeCard).join("");

        // EVENT DELEGATION (Lecture 13): one listener on the grid instead of 8 listeners.
        // Clicks "bubble up" from the button to the grid, and event.target tells me
        // which element was really clicked.
        grid.addEventListener("click", function (event) {
            if (event.target.classList.contains("add-to-cart")) {
                const id = Number(event.target.getAttribute("data-id")); // attribute is text, so Number()
                const product = products.find(p => p.id === id);          // find the clicked product
                addToCart(product, 1);
                showAdded(event.target);
            }
        });
    } catch (error) {
        // try...catch (Lecture 15): if fetch fails, show a message instead of a broken page
        console.error(error);
        grid.innerHTML = "<p>Products could not be loaded. Is the server running?</p>";
    }
}

// ---------- PRODUCT PAGE: one product ----------
async function showProduct(box) {
    try {
        // The link is product.html?id=3 . URLSearchParams reads the "id" from the address.
        const params = new URLSearchParams(window.location.search);
        const id = Number(params.get("id")) || 1;   // if no id in the address, show product 1

        // GET /api/products/:id  -> only this one product
        const response = await fetch("/api/products/" + id);
        if (response.status === 404) {              // the server says: no such product
            box.innerHTML = "<p>Product not found.</p>";
            return;
        }
        if (!response.ok) {
            throw new Error("Status: " + response.status);
        }
        const body = await response.json();
        const product = body.data;

        document.title = product.name + " | Allbirds Clone";
        box.innerHTML = `
        <div class="col-12 col-md-6">
            <img class="product-img img-fluid" src="${product.image}" alt="${product.alt}">
        </div>
        <div class="col-12 col-md-6">
            <h1>${product.name}</h1>
            <p class="product-price">$${product.price}</p>
            <p>${product.description}</p>
            <label class="d-block mb-3">Quantity
                <input id="qty" class="form-control w-auto mt-1" type="number" min="1" value="1">
            </label>
            <button type="button" id="add-btn" class="btn btn-dark rounded-pill px-5">Add to Cart</button>
        </div>`;

        // Listen for a click on the button I just created (Lecture 13: addEventListener)
        const addButton = document.getElementById("add-btn");
        addButton.addEventListener("click", function () {
            let qty = parseInt(document.getElementById("qty").value);
            if (isNaN(qty) || qty < 1) {
                qty = 1;   // protect against empty or negative numbers
            }
            addToCart(product, qty);
            showAdded(addButton);
        });
    } catch (error) {
        console.error(error);
        box.innerHTML = "<p>Product could not be loaded. Is the server running?</p>";
    }
}

// ---------- Decide which page we are on ----------
// getElementById returns null if the element is not on this page.
const grid = document.getElementById("product-grid");       // exists only on index.html
const productBox = document.getElementById("product-detail"); // exists only on product.html

if (grid) {
    showGrid(grid);
}
if (productBox) {
    showProduct(productBox);
}
