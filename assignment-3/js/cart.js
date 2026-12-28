// Shared by all pages: cart state and helpers
const CART_KEY = 'soundpeats-cart';
const MAX_QTY = 10;

// The cart lives in memory; localStorage keeps it when we change pages
const loadCart = () => {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
};
let cart = loadCart();

const formatPrice = (n) => `Rs.${n.toLocaleString('en-US')}`;

const updateCartCount = () => {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach((el) => (el.textContent = count));
};

const saveCart = () => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
};

const addToCart = (id, qty = 1) => {
  const item = cart.find((i) => i.id === id);
  if (item) item.qty = Math.min(item.qty + qty, MAX_QTY);
  else cart = [...cart, { id, qty: Math.min(qty, MAX_QTY) }];
  saveCart();
};

const fetchProducts = async () => {
  const response = await fetch('products.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
};

// Also runs when the user returns with the Back button
window.addEventListener('pageshow', () => {
  cart = loadCart();
  updateCartCount();
});
