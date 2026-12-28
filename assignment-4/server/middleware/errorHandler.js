const notFound = (req, res) => {
  res.status(404).json({ error: `No API route for ${req.method} ${req.originalUrl}` });
};

// Four parameters mark this as an error handler.
// Express 5 also sends errors thrown inside async route handlers here.
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'The request body is not valid JSON.' });
  }
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Something went wrong on the server.' : err.message });
};

module.exports = { notFound, errorHandler };
