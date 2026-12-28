# Backend

## Needs
- Node.js 20.19 or newer
- MongoDB, either installed locally (MongoDB Community Server) or a free MongoDB Atlas cluster

## Run
1. `npm install`
2. Copy `.env.example` to `.env`. Set `JWT_SECRET` to a long random string:
   `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
3. Check `MONGO_URI`. The default `mongodb://127.0.0.1:27017/soundpeats` suits a local install.
   For Atlas, paste your cluster's connection string and keep `/soundpeats` before the `?`.
4. `npm run seed` loads the 12 products from `seed-data.json`.
5. `npm start`, then open http://localhost:3000

## Database
Database `soundpeats`, created automatically.

| Collection | Holds |
|---|---|
| products | numeric id, name, price, oldPrice, image, description, gallery |
| users | name, email (unique), passwordHash (bcrypt) |
| orders | user (id of the owner), items, total, customer details |

## API
Success replies are `{ "data": ... }`, errors are `{ "error": "message" }`.

| Method and path | Login | Success | Errors |
|---|---|---|---|
| GET /api/products | no | 200 | |
| GET /api/products/:id | no | 200 | 400 bad id, 404 not found |
| POST /api/auth/register | no | 201 | 400 bad input, 409 email taken |
| POST /api/auth/login | no | 200 | 400 missing fields, 401 wrong email or password |
| POST /api/orders | yes | 201 | 400 bad cart or details, 401 no or expired token |

Request bodies:

    register: { "name": "...", "email": "...", "password": "8+ characters" }
    login:    { "email": "...", "password": "..." }
    orders:   { "items": [{ "id": 3, "qty": 2 }],
                "customer": { "name": "...", "email": "...", "phone": "03001234567", "address": "..." } }

For orders, send the header `Authorization: Bearer <token>` with the token from login.

## Security
- Passwords are hashed with bcrypt (10 rounds); plain text is never stored or logged
- Tokens expire after 1 hour
- Order prices are read from the database, never taken from the browser
- `.env` is in `.gitignore`

## Custom middleware
- `middleware/logger.js` logs method, address, status and time of every request
- `middleware/auth.js` checks the token on protected routes
