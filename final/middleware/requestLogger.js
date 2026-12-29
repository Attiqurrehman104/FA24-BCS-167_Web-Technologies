// Prints one line for every request, for example:  GET /cart 200 12 ms
module.exports = function requestLogger(req, res, next) {
  const start = Date.now();

  // "finish" fires after the response has been sent, so the status code is final
  res.on('finish', () => {
    const time = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${time} ms`);
  });

  next();
};
