const mongoose = require('mongoose');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);
};

module.exports = connectDB;
