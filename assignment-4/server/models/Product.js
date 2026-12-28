const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    _id: { type: Number },   // same numeric ids as Assignment 3: product.html?id=3
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, min: 0 },
    image: { type: String, required: true },
    description: { type: String, default: '' },
    gallery: { type: [String], default: [] },
  },
  {
    versionKey: false,
    // Send "id" to the browser instead of MongoDB's "_id"
    toJSON: {
      transform: (doc, { _id, ...rest }) => ({ id: _id, ...rest }),
    },
  }
);

module.exports = mongoose.model('Product', productSchema);
