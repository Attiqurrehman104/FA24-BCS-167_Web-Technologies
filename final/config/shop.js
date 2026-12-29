// Personal numbers for roll number FA24-BCS-167
//   N = 67  (as given for this submission)
//   P = (N mod 5) + 8 = 10  -> products in the database
//   Q = (N mod 5) + 3 = 5   -> most of one product in a cart
//   T = N x 100 = 6700      -> free shipping from this subtotal
module.exports = {
  Q: 5,
  FREE_SHIPPING_FROM: 6700,
  SHIPPING_FEE: 200
};
