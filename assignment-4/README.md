# Soundpeats.pk - Assignment 4
Same reference site as Assignment 2: https://soundpeats.pk/
Attiq ur Rehman, FA24-BCS-167

A student project for Web Technologies. It is not the real store.

## Stack
Node.js, Express, MongoDB (Mongoose), bcrypt, JSON Web Tokens, plain JavaScript frontend.

## Quick start
    cd server
    npm install
    copy .env.example .env      (macOS/Linux: cp .env.example .env)
    npm run seed
    npm start
Then open http://localhost:3000 (not Live Server: the same server sends the pages and the API).
Details are in [server/README.md](server/README.md).

## What changed from Assignment 3
- Products come from MongoDB through `GET /api/products` and `GET /api/products/:id`; `products.json` is gone from the frontend
- New `login.html` and `register.html`
- "Place Order" sends `POST /api/orders` and needs a logged-in user

## Folders
- `server/` backend (routes, controllers, models, middleware, seed)
- `frontend/` updated pages, served by the backend
