const express = require('express');
const verifyToken = require('../middleware/auth');
const { createOrder } = require('../controllers/orderController');

const router = express.Router();
router.post('/', verifyToken, createOrder);   // only logged-in users

module.exports = router;
