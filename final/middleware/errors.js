// The "something went wrong" handlers. They all use the shop's header and footer.

// Used when a product id is invalid or does not exist
function productNotFound(res) {
  res.status(404).render('404', {
    title: 'Product not found',
    heading: 'Product not found',
    message: 'This product does not exist or has been removed.'
  });
}

// Catch-all: runs only if no route above handled the request
function notFound(req, res) {
  res.status(404).render('404', {
    title: 'Page not found',
    heading: 'Page not found',
    message: 'The page you are looking for does not exist.'
  });
}

// Error handler: Express knows it is one because it has FOUR parameters
function errorHandler(error, req, res, next) {
  console.error(error); // full details stay in the terminal
  if (res.headersSent) return next(error);
  res.status(500).render('500', { title: 'Something went wrong' }); // nothing technical
}

module.exports = { productNotFound, notFound, errorHandler };
