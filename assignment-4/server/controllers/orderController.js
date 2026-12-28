const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

// Same rules as the checkout form; checked again because requests can skip the browser
const RULES = {
  name: [/^[A-Za-z][A-Za-z .'-]{2,}$/, 'Enter your name (at least 3 letters).'],
  email: [/^[\w.%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/, 'Enter a valid email.'],
  phone: [/^(\+92|0)3\d{2}[- ]?\d{7}$/, 'Enter a Pakistani mobile number.'],
  address: [/^[\s\S]{10,}$/, 'Enter your full address (at least 10 characters).'],
};
const MAX_QTY = 10;

// POST /api/orders  (protected by verifyToken)
const createOrder = async (req, res) => {
  const { items, customer } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Your cart is empty.' });
  }
  const validItems = items.every(
    (item) => item && Number.isSafeInteger(item.id) && item.id > 0 &&
      Number.isInteger(item.qty) && item.qty >= 1 && item.qty <= MAX_QTY
  );
  const ids = validItems ? items.map((item) => item.id) : [];
  if (!validItems || new Set(ids).size !== ids.length) {
    return res.status(400).json({ error: `Each product needs a valid id, listed once, with quantity 1 to ${MAX_QTY}.` });
  }

  const details = {};
  for (const [field, [pattern, message]] of Object.entries(RULES)) {
    const value = typeof customer?.[field] === 'string' ? customer[field].trim() : '';
    if (!pattern.test(value)) return res.status(400).json({ error: message });
    details[field] = value;
  }

  if (!(await User.exists({ _id: req.userId }))) {
    return res.status(401).json({ error: 'This account no longer exists.' });
  }

  // Prices come from the database, never from the browser
  const products = await Product.find({ _id: { $in: ids } });
  if (products.length !== ids.length) {
    return res.status(400).json({ error: 'A product in your cart is no longer available.' });
  }
  const orderItems = items.map(({ id, qty }) => {
    const { name, price } = products.find((p) => p._id === id);
    return { productId: id, name, price, qty };
  });
  const total = orderItems.reduce((sum, { price, qty }) => sum + price * qty, 0);

  const order = await Order.create({ user: req.userId, items: orderItems, total, customer: details });
  res.status(201).json({ data: order });
};

module.exports = { createOrder };
