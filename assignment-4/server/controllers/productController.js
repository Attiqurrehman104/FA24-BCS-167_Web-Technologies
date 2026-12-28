const Product = require('../models/Product');

// GET /api/products
const listProducts = async (req, res) => {
  const products = await Product.find().sort({ _id: 1 });
  res.status(200).json({ data: products });
};

// GET /api/products/:id
const getProduct = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Product id must be a positive whole number.' });
  }
  const product = await Product.findById(id);
  if (!product) return res.status(404).json({ error: 'Product not found.' });
  res.status(200).json({ data: product });
};

module.exports = { listProducts, getProduct };
