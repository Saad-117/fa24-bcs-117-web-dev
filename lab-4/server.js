// server.js - Lab 4: a minimal Express server with exactly ONE route:
//   GET /api/products  ->  returns a JSON array of products with status 200

// 1) Load Express (the web framework we installed with "npm install").
const express = require('express');

// 2) Create the app. "app" is the server object we add routes to.
const app = express();
const PORT = 3000;   // the server will listen at http://localhost:3000

// 3) CORS permission (a middleware, NOT a route).
//    Our HTML page is opened from a different "origin" (file:// or another port).
//    Browsers block such requests unless the server says they are allowed,
//    so this adds a permission header to every response.
app.use(function (req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();   // next() = "continue on to the route below"
});

// 4) The data: a hardcoded array of products (at least 5 required).
//    Each product is a JavaScript object, which becomes a JSON object when sent.
const products = [
  { id: 1, name: 'Wool Runner Sneakers', price: 95, category: 'Shoes' },
  { id: 2, name: 'Trail Running Shoes', price: 120, category: 'Shoes' },
  { id: 3, name: 'Cotton Crew T-Shirt', price: 28, category: 'Clothing' },
  { id: 4, name: 'Merino Wool Sweater', price: 85, category: 'Clothing' },
  { id: 5, name: 'Canvas Backpack', price: 60, category: 'Accessories' },
  { id: 6, name: 'Steel Water Bottle', price: 22, category: 'Accessories' }
];

// 5) THE ONE ROUTE.
//    app.get(path, handler): when the browser sends GET /api/products,
//    run the handler. req = the request, res = the response we send back.
app.get('/api/products', function (req, res) {
  // .status(200) = "OK"; .json() converts the array to JSON text
  // and sets the header Content-Type: application/json for us.
  res.status(200).json(products);
});

// 6) Start the server and wait for requests.
app.listen(PORT, function () {
  console.log('Server running at http://localhost:' + PORT);
  console.log('Try it: http://localhost:' + PORT + '/api/products');
});
