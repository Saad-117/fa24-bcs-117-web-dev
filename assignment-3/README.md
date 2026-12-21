# Assignment 3 — Making It Interactive

Same reference site as Assignment 2 (Allbirds).

## Features
- Products loaded from `products.json` via the Fetch API and rendered with JavaScript
- Add to Cart on the home grid and product page, with a live header count
- `cart.html`: change quantity, remove items, running total (map / filter / reduce)
- Checkout form with regex validation (name, email, phone, address)

## Files
`index.html`, `product.html`, `cart.html`, `style.css`, `cart.js` (cart store), `shop.js` (fetch + product rendering), `cart-page.js` (cart page + validation), `products.json`

## Running
`fetch()` does not work from `file://`. Open the folder with VS Code Live Server (or `python -m http.server`).