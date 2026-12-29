const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { productNotFound } = require('../middleware/errors');

const router = express.Router();

// Home page: all products from the database
router.get('/', async (req, res) => {
  const products = await Product.find().sort({ createdAt: 1, _id: 1 }); // seed order
  res.render('index', { title: 'Soundpeats.pk | Official Store', products });
});

// "Featured Product" link in the footer
router.get('/featured', async (req, res) => {
  const product = await Product.findOne({ name: /Air5 Pro\+/ });
  res.redirect(product ? `/products/${product.id}` : '/#products');
});

// One product. ":id" becomes req.params.id
router.get('/products/:id', async (req, res) => {
  const { id } = req.params;

  // "abc" is not a valid ObjectId, so do not even ask the database
  if (!mongoose.isValidObjectId(id)) return productNotFound(res);

  const product = await Product.findById(id);
  if (!product) return productNotFound(res); // valid format, but no such product

  res.render('product', {
    title: `${product.name} | Soundpeats.pk`,
    showAnnouncement: true,
    product
  });
});

module.exports = router;
