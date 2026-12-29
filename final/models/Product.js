const mongoose = require('mongoose');

const CATEGORIES = ['Earbuds', 'Open-Ear', 'Headphones'];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, enum: CATEGORIES },
    image: { type: String, default: '' },
    description: { type: String, default: '' },
    stock: { type: Number, min: 0, default: 10 },

    // Extra fields so the pages keep the Assignment 2 look
    oldPrice: { type: Number, min: 0 }, // crossed-out price + "Sale" badge
    gallery: [String], // extra thumbnails on the product page
    highlights: [String] // bullet points on the product page
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// mongoose.model('Product') uses the "products" collection
module.exports = mongoose.model('Product', productSchema);
