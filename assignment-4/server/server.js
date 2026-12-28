// Entry point: load settings, connect to MongoDB, then start listening
require('dotenv').config({ quiet: true });
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

const start = async () => {
  if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
    throw new Error('MONGO_URI or JWT_SECRET is missing. Copy .env.example to .env first.');
  }
  await connectDB();
  app.listen(PORT, (error) => {
    if (error) throw error;
    console.log(`Server running at http://localhost:${PORT}`);
  });
};

start().catch((error) => {
  console.error('Could not start the server:', error.message);
  process.exit(1);
});
