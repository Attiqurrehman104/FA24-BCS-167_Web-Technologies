// Renders the cart, handles quantity changes and removal
const cartBox = document.querySelector('#cart-items');
let products = [];

const renderCart = () => {
  // Join cart entries with product details; ignore unknown ids
  const rows = cart
    .map((item) => ({ ...products.find((p) => p.id === item.id), qty: item.qty }))
    .filter((row) => row.name);

  cartBox.innerHTML = rows.length
    ? rows.map(({ id, name, price, image, qty }) => `
      <div class="d-flex align-items-center gap-3 bg-white border rounded p-2 mb-2">
        <img src="${image}" alt="${name}" width="70" height="70" style="object-fit:contain">
        <div class="flex-grow-1">
          <div class="fw-semibold">${name}</div>
          <div>${formatPrice(price)} × ${qty} = <strong>${formatPrice(price * qty)}</strong></div>
          <button type="button" class="btn btn-link text-danger p-0" data-remove="${id}">Remove</button>
        </div>
        <input type="number" class="form-control" style="width:75px" min="1" max="${MAX_QTY}" value="${qty}" data-qty="${id}" aria-label="Quantity of ${name}">
      </div>`).join('')
    : '<p>Your cart is empty. <a href="index.html">Continue shopping</a></p>';

  const total = rows.reduce((sum, { price, qty }) => sum + price * qty, 0);
  document.querySelector('#cart-total').textContent = formatPrice(total);
};

cartBox.addEventListener('click', (e) => {
  const id = Number(e.target.dataset.remove);
  if (!id) return;
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
});

cartBox.addEventListener('change', (e) => {
  const id = Number(e.target.dataset.qty);
  if (!id) return;
  const qty = Math.min(Math.max(Math.floor(Number(e.target.value)) || 1, 1), MAX_QTY);
  cart = cart.map((item) => (item.id === id ? { ...item, qty } : item));
  saveCart();
  renderCart();
});

fetchProducts()
  .then((data) => { products = data; renderCart(); })
  .catch((error) => {
    cartBox.innerHTML = '<p>Could not load the cart. Start the server and open http://localhost:3000</p>';
    console.error(error);
  });

window.addEventListener('pageshow', () => products.length && renderCart());
