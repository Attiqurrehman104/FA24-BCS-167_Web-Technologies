// Loads the 12 products into the database. Safe to run more than once.
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const data = require('./seed-data.json');

const seed = async () => {
  await connectDB();
  await Product.bulkWrite(
    data.map(({ id, ...fields }) => ({
      replaceOne: { filter: { _id: id }, replacement: { _id: id, ...fields }, upsert: true },
    }))
  );
  console.log(`Seeded ${data.length} products.`);
};

seed()
  .catch((error) => {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
