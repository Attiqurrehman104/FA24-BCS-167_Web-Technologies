// app.js - starts the server and connects all the pieces together
require('dotenv').config({ quiet: true }); // reads .env into process.env

const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');

const requestLogger = require('./middleware/requestLogger');
const setLocals = require('./middleware/locals');
const { notFound, errorHandler } = require('./middleware/errors');
const shop = require('./config/shop');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');

// Stop early with a clear message if .env is incomplete
if (!process.env.MONGO_URI) {
  console.error('MONGO_URI is missing. Copy .env.example to .env first.');
  process.exit(1);
}
if (!process.env.SESSION_SECRET) {
  console.error('SESSION_SECRET is missing. Add it to your .env file.');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// EJS is the template engine; templates live in views/
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Values that every view can use
app.locals.freeShippingFrom = shop.FREE_SHIPPING_FROM;
app.locals.maxQty = shop.Q;
// Formats 12999 as "12,999.00" (always two decimals)
app.locals.money = (amount) =>
  Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ----- Middleware (runs from top to bottom, so the ORDER MATTERS) -----
app.use(requestLogger); // first, so it times every request
app.use(express.static(path.join(__dirname, 'public'))); // CSS and images
app.use(express.urlencoded({ extended: false })); // reads form data into req.body
app.use(session({
  secret: process.env.SESSION_SECRET, // signs the session cookie
  resave: false,
  saveUninitialized: false, // skip saving brand new sessions nothing has touched
  cookie: {
    httpOnly: true, // browser JavaScript cannot read the cookie
    sameSite: 'lax', // cookie is not sent with POSTs from other websites
    maxAge: 60 * 60 * 1000 // one hour, in milliseconds
  }
}));
app.use(flash()); // needs the session, so it comes after it
app.use(setLocals); // needs session + flash, and must be before the routes

// ----- Routes -----
app.use('/', productRoutes);
app.use('/cart', cartRoutes);

// ----- Errors (must be registered last) -----
app.use(notFound); // no route matched
app.use(errorHandler); // something threw an error

// Connect to MongoDB first, and only then accept requests
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Could not connect to MongoDB. Is it running? Check MONGO_URI in .env.');
    console.error(error.message);
    process.exit(1); // stop the process
  });
