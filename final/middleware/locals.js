// Puts values into res.locals so every view (and the header) can read them
module.exports = function setLocals(req, res, next) {
  // Total quantity, e.g. 2 of one product + 3 of another = 5
  const cart = req.session.cart || [];
  res.locals.cartCount = cart.reduce((total, item) => total + item.qty, 0);

  // Reading a flash message also deletes it, so it shows only once
  res.locals.flash = {
    success: req.flash('success'),
    error: req.flash('error')
  };

  next(); // continue to the next middleware or route
};
