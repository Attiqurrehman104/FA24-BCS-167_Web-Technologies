# Soundpeats.pk – CSC336 Lab Final

**Name:** Attiq ur Rehman
**Registration number:** FA24-BCS-167
**Personal numbers:** N = 67, P = 10, Q = 5, T = Rs. 6,700

| Number | Formula | Meaning |
|---|---|---|
| N = 67 | roll number | |
| P = 10 | (N mod 5) + 8 | products in the database |
| Q = 5 | (N mod 5) + 3 | most of one product in a cart |
| T = 6700 | N × 100 | free shipping from this subtotal |

## Project description
My Assignment 2 static SoundPEATS store, now served by Express. Products come from MongoDB,
pages are rendered with EJS, and the shopping cart is stored in a server-side session.

Reference site: <https://soundpeats.pk/> (student project, not the real store).

## Technologies
Node.js, Express 5, EJS, MongoDB, Mongoose, dotenv, express-session, connect-flash, HTML, CSS, Bootstrap 5.3.

## How to run

Needs **Node.js 20.19 or newer** and a running **MongoDB** server (local or Atlas).

1. Copy `.env.example` to `.env` and fill it in.

| Variable | Meaning | Example |
|---|---|---|
| `PORT` | server port (3000 if not set) | `3000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/soundpeats_final` |
| `SESSION_SECRET` | long random text that signs the session cookie | |

2. Run:

```bash
npm install
npm run seed
npm start
```

3. Open <http://localhost:3000>.

Product photos and Bootstrap load from the internet, as in Assignment 2.

## Routes

| Method | URL | Purpose |
|---|---|---|
| GET | `/` | Home page with all products |
| GET | `/products/:id` | One product; 404 if the id is invalid or missing |
| GET | `/featured` | Footer link; redirects to the featured product |
| GET | `/cart` | Cart with totals and shipping |
| POST | `/cart/add/:id` | Add a product to the cart |
| POST | `/cart/update/:id` | Change a quantity (0 or less removes) |
| POST | `/cart/remove/:id` | Remove one product |
| POST | `/cart/clear` | Empty the cart |
| any | anything else | Styled 404 page |

## Files changed compared with Assignment 2

**Created:** `app.js`, `seed.js`, `package.json`, `package-lock.json`, `.gitignore`, `.env.example`,
`config/shop.js`, `models/Product.js`, `routes/products.js`, `routes/cart.js`,
`middleware/locals.js`, `middleware/requestLogger.js`, `middleware/errors.js`,
`views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/404.ejs`, `views/500.ejs`,
`views/partials/header.ejs`, `views/partials/footer.ejs`, `FA24-BCS-167-final.pdf`.

**Modified:** `README.md` (rewritten), `style.css` (moved to `public/`, one `.cart-box` rule added).

**Moved to `public/`:** `style.css`, `SDPT_Logo.avif`, `sound-peats.png`, `shopping-cart-glass.svg`,
`vecteezy_solid-shopping-cart-icon_12791182.svg`.

**Removed:** `index.html` and `product.html` (now EJS views), the Assignment 2 report PDF
(so that `final/` holds only the final exam PDF).

**Unchanged:** `screenshot.png`.

## Design decisions
- Both pages now share the Assignment 2 **home page** header and one footer (required: partials).
- The orange announcement bar still appears on the product page.
- The free-shipping text changed from Rs.9,999 to Rs.6,700 to match T.
- `Product` has three extra optional fields (`oldPrice`, `gallery`, `highlights`) to keep the original card and product page look.

## AI tools used
[TO COMPLETE – list the AI tools you used]
