# Lab Final: CSC336 Web Technologies

- Name: Saad Imran
- Roll number: FA24-BCS-117
- N = 17, P = 10 (products seeded), S = 5 (per page), L = 7 (low stock below this)

## How to run
1. Copy `.env.example` to `.env` and set `MONGO_URI`, `ADMIN_PASSWORD`, `SESSION_SECRET` (`PORT` is optional, default 3000).
2. `npm install`
3. `npm run seed`
4. `npm start`

## Routes
- GET `/` : product list with search, category, sort and pagination
- GET `/products/:id` : product page
- GET `/admin/login` : login form
- POST `/admin/login` : check password
- POST `/admin/logout` : destroy session
- GET `/admin/products` : product table
- GET `/admin/products/new` : new product form
- POST `/admin/products` : create product
- GET `/admin/products/:id/edit` : edit form
- POST `/admin/products/:id` : update product
- POST `/admin/products/:id/delete` : delete product

## Files added or changed
app.js, seed.js, package.json, package-lock.json, .gitignore, .env.example, HANDOFF.md, README.md,
models/Product.js, middleware/requireAdmin.js, routes/shop.js, routes/admin.js,
views/index.ejs, views/product.ejs, views/404.ejs, views/500.ejs,
views/partials/header.ejs, views/partials/footer.ejs,
views/admin/login.ejs, views/admin/products.ejs, views/admin/form.ejs,
public/style.css and public/images/ (moved), index.html and product.html (converted to EJS)

## AI tools used
Claude
