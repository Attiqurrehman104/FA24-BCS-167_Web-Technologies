// Fills the database. Run with: npm run seed
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const Product = require('./models/Product');

const CDN = 'https://soundpeats.pk/cdn/shop/files/';

const products = [
  {
    name: 'Soundpeats Pop Clip 2 Open Ear Bluetooth Earbuds',
    price: 12999, oldPrice: 15000, category: 'Open-Ear', stock: 10,
    image: CDN + '2_0d864ce6-183e-4dce-8550-9031b09394a1.png?v=1789397394&width=533',
    description: 'Clip-on open-ear Bluetooth earbuds that let you enjoy music while still hearing what is around you.',
    highlights: ['Open-ear clip-on design', 'Bluetooth wireless audio']
  },
  {
    name: 'Soundpeats Air 5 Pro Wireless Earbuds',
    price: 17999, oldPrice: 21500, category: 'Earbuds', stock: 8,
    image: CDN + 'WhatsApp_Image_2025-09-29_at_2.06.51_PM.jpg?v=1759136898&width=533',
    description: 'Wireless earbuds with a compact charging case, made for daily music and calls.',
    highlights: ['True wireless earbuds', 'Compact charging case']
  },
  {
    name: 'Soundpeats Air5 Pro+ Hybrid ANC Earbuds',
    price: 19999, oldPrice: 24500, category: 'Earbuds', stock: 7,
    image: CDN + '1_04e10e9e-45b0-4934-b1a5-c80cf880b9e9.png?v=1769179426&width=533',
    gallery: [CDN + '2_903819d8-05f7-4de6-9aaa-bee5474eb49e.png?v=1769185120&width=533'],
    description: 'Wireless earbuds with hybrid active noise cancellation, sold by the authentic SoundPEATS seller in Pakistan. Built for everyday listening, calls and commuting, with touch controls and a comfortable fit.',
    highlights: ['Hybrid ANC (active noise cancellation)', 'Wireless Bluetooth earbuds with touch controls']
  },
  {
    name: 'Soundpeats T3 Pro ANC Bluetooth Earbuds',
    price: 4499, oldPrice: 6500, category: 'Earbuds', stock: 20,
    image: CDN + 'T3Pro8.webp?v=1750955987&width=533',
    description: 'Affordable Bluetooth earbuds with active noise cancellation for study and travel.',
    highlights: ['Active noise cancellation', 'Bluetooth wireless audio']
  },
  {
    name: 'Soundpeats C30 Hybrid ANC Wireless Earbuds',
    price: 6599, oldPrice: 7000, category: 'Earbuds', stock: 3,
    image: CDN + 'C3014.png?v=1765294283&width=533',
    description: 'Hybrid noise cancelling wireless earbuds for focused listening.',
    highlights: ['Hybrid ANC', 'Wireless Bluetooth earbuds']
  },
  {
    name: 'Soundpeats Q3 Pro ANC Wireless Earbuds',
    price: 5499, oldPrice: 6000, category: 'Earbuds', stock: 0,
    image: CDN + 'Q3Pro1.png?v=1765295622&width=533',
    description: 'Wireless earbuds with active noise cancellation at a friendly price.',
    highlights: ['Active noise cancellation', 'Wireless Bluetooth earbuds']
  },
  {
    name: 'Soundpeats Cove Pro Hybrid ANC Over Ear Headphones',
    price: 10799, oldPrice: 15000, category: 'Headphones', stock: 6,
    image: CDN + 'CovePro.png?v=1769173285&width=533',
    description: 'Over-ear headphones with hybrid active noise cancellation and cushioned ear cups.',
    highlights: ['Over-ear design', 'Hybrid ANC']
  },
  {
    name: 'Soundpeats H3 Wireless Earbuds',
    price: 21999, oldPrice: 30000, category: 'Earbuds', stock: 5,
    image: CDN + '1_dda0163e-5a73-4f09-bc75-2fc30aa7194b.png?v=1764430584&width=533',
    description: 'The premium H3 wireless earbuds, featured on our home page banner.',
    highlights: ['Premium wireless earbuds', 'Charging case included']
  },
  {
    name: 'Soundpeats Open-ear Clip-on Earbuds PearlClip Pro',
    price: 9999, oldPrice: 16499, category: 'Open-Ear', stock: 9,
    image: CDN + 'PearlClip_2.webp?v=1769178888&width=533',
    description: 'Lightweight clip-on earbuds that sit outside the ear canal for all-day comfort.',
    highlights: ['Open-ear clip-on design', 'Lightweight fit']
  },
  {
    name: 'Soundpeats Space ANC Wireless Headset - Black',
    price: 10749, oldPrice: 13500, category: 'Headphones', stock: 12,
    image: CDN + 'Soundpeats_Space_Wireless_Headset_-_Black.png?v=1739635221&width=533',
    description: 'Black wireless headset with active noise cancellation for work, study and travel.',
    highlights: ['Over-ear wireless headset', 'Active noise cancellation']
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB');

    await Product.deleteMany({}); // empty first, so running twice never duplicates
    const inserted = await Product.insertMany(products);
    console.log(`Inserted ${inserted.length} products`);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
