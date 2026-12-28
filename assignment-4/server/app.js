// Express app: middleware first, then routes, then the error handler
const path = require('path');
const express = require('express');
const requestLogger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(requestLogger);                     // custom middleware
app.use(express.json({ limit: '20kb' }));   // fills req.body from JSON

app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api', notFound);                  // unknown API address -> 404 JSON

// The same server also serves the frontend, so no CORS setup is needed
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use(errorHandler);                      // must be registered last

module.exports = app;
