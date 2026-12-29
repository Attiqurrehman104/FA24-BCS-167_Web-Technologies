const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { productNotFound } = require('../middleware/errors');
const { Q, FREE_SHIPPING_FROM, SHIPPING_FEE } = require('../config/shop');

const router = express.Router();

// The cart lives in the session as: [{ productId: '...', qty: 2 }, ...]
const getCart = (req) => req.session.cart || [];

// Never more than Q, and never more than we have in stock
const maxAllowed = (product) => Math.min(Q, product.stock);

function limitMessage(product) {
  if (product.stock < 1) return `${product.name} is out of stock`;
  if (product.stock < Q) return `Limit reached: only ${product.stock} of ${product.name} in stock`;
  return `Limit reached: you can have at most ${Q} of ${product.name} in your cart`;
}

// Send the user back to the page the form was on (only if it is our own site)
function redirectBack(req, res) {
  const referer = req.get('referer');
  if (referer && URL.canParse(referer) && new URL(referer).host === req.get('host')) {
    return res.redirect(referer);
  }
  res.redirect('/');
}

// GET /cart - show the cart
router.get('/', async (req, res) => {
  const cart = getCart(req);

  // ONE query that fetches every product in the cart
  const ids = cart.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: ids } });
  const productById = new Map(products.map((product) => [product.id, product]));

  // Products deleted from the database are dropped from the cart
  const existing = cart.filter((item) => productById.has(item.productId));
  const somethingDeleted = existing.length < cart.length;

  // If stock went down since the item was added, lower the quantity
  const somethingReduced = existing.some((item) => item.qty > maxAllowed(productById.get(item.productId)));

  if (somethingDeleted || somethingReduced) {
    req.session.cart = existing
      .map((item) => ({ ...item, qty: Math.min(item.qty, maxAllowed(productById.get(item.productId))) }))
      .filter((item) => item.qty > 0);
    if (somethingDeleted) req.flash('error', 'A product in your cart is no longer available and was removed');
    if (somethingReduced) req.flash('error', 'Some quantities were lowered to match the stock available');
    return res.redirect('/cart'); // reload so the message and badge are up to date
  }

  // All totals are calculated here on the server with map and reduce
  const items = cart
    .filter((item) => productById.has(item.productId))
    .map((item) => {
      const product = productById.get(item.productId);
      return { product, qty: item.qty, max: maxAllowed(product), lineTotal: product.price * item.qty };
    });

  const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);
  const freeShipping = subtotal >= FREE_SHIPPING_FROM;
  const shipping = items.length === 0 || freeShipping ? 0 : SHIPPING_FEE;

  res.render('cart', {
    title: 'Your Cart | Soundpeats.pk',
    items,
    subtotal,
    shipping,
    grandTotal: subtotal + shipping,
    remaining: freeShipping ? 0 : FREE_SHIPPING_FROM - subtotal
  });
});

// POST /cart/add/:id
router.post('/add/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return productNotFound(res);

  const product = await Product.findById(id);
  if (!product) return productNotFound(res);

  // Cards send no quantity (so 1); the product page sends one
  const qty = Number(req.body?.quantity ?? 1);
  if (!Number.isInteger(qty) || qty < 1) {
    req.flash('error', 'Quantity must be a whole number, 1 or more');
    return redirectBack(req, res);
  }

  const cart = getCart(req);
  const item = cart.find((entry) => entry.productId === product.id);
  const newQty = (item ? item.qty : 0) + qty; // what is in the cart + what was asked

  if (newQty > maxAllowed(product)) {
    req.flash('error', limitMessage(product)); // nothing is added
    return redirectBack(req, res);
  }

  if (item) item.qty = newQty;
  else cart.push({ productId: product.id, qty });
  req.session.cart = cart;

  req.flash('success', `${product.name} added to cart`);
  redirectBack(req, res); // post/redirect/get
});

// POST /cart/update/:id
router.post('/update/:id', async (req, res) => {
  const cart = getCart(req);
  const item = cart.find((entry) => entry.productId === req.params.id);
  if (!item) {
    req.flash('error', 'That item is not in your cart');
    return res.redirect('/cart');
  }

  const input = String(req.body?.quantity ?? '').trim();
  const qty = Number(input);
  if (input === '' || !Number.isInteger(qty)) {
    req.flash('error', 'Quantity must be a whole number');
    return res.redirect('/cart');
  }

  // 0 or less means "remove it"
  if (qty <= 0) {
    req.session.cart = cart.filter((entry) => entry !== item);
    req.flash('success', 'Item removed from cart');
    return res.redirect('/cart');
  }

  const product = await Product.findById(item.productId);
  if (!product) {
    req.session.cart = cart.filter((entry) => entry !== item);
    req.flash('error', 'A product in your cart is no longer available and was removed');
    return res.redirect('/cart');
  }

  if (qty > maxAllowed(product)) {
    req.flash('error', limitMessage(product)); // quantity stays as it was
    return res.redirect('/cart');
  }

  item.qty = qty;
  req.session.cart = cart;
  req.flash('success', 'Cart updated');
  res.redirect('/cart');
});

// POST /cart/remove/:id
router.post('/remove/:id', (req, res) => {
  req.session.cart = getCart(req).filter((item) => item.productId !== req.params.id);
  req.flash('success', 'Item removed from cart');
  res.redirect('/cart');
});

// POST /cart/clear
router.post('/clear', (req, res) => {
  req.session.cart = [];
  req.flash('success', 'Your cart has been cleared');
  res.redirect('/cart');
});

module.exports = router;
