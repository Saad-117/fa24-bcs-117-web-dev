# Server — how to run

**Needs:** Node.js and a running **MongoDB** (local, default `mongodb://127.0.0.1:27017`).
Database name: `allbirds`. Collections (created automatically): `products`, `users`, `orders`.

```bash
cd assignment-4/server
npm install
cp .env.example .env        # Windows: copy .env.example .env   (then edit JWT_SECRET)
npm run seed                # puts the 8 products into MongoDB (run once)
npm start                   # http://localhost:3000
```

Open http://localhost:3000 (not Live Server — the server serves the frontend itself).

## API

| Method | URL | Auth | Success | Errors |
|---|---|---|---|---|
| GET | `/api/products` | no | 200 | 500 |
| GET | `/api/products/:id` | no | 200 | 400 (id not a number), 404 |
| POST | `/api/auth/register` | no | 201 | 400, 409 (email taken) |
| POST | `/api/auth/login` | no | 200 + token | 400, 401 |
| POST | `/api/orders` | **Bearer token** | 201 | 400, 401, 404 |

Responses: `{ "data": ... }` on success, `{ "error": "..." }` on failure.

## Middleware (`middleware/`)
- `logger.js` — prints every request
- `auth.js` — `verifyToken`: checks the JWT; protects `POST /api/orders`

## Quick test (curl)
```bash
curl http://localhost:3000/api/products
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d '{"name":"Saad","email":"saad@example.com","password":"password123"}'
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d '{"email":"saad@example.com","password":"password123"}'
```
