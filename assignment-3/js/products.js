// Renders the home page grid and the product detail page from products.json
const cardHTML = ({ id, name, price, oldPrice, image }) => `
  <div class="col-6 col-md-4 col-lg-3">
    <article class="product-card h-100 d-flex flex-column">
      <span class="sale-badge">Sale</span>
      <img class="product-img" src="${image}" alt="${name}">
      <div class="product-body d-flex flex-column flex-grow-1">
        <h3 class="product-name"><a href="product.html?id=${id}">${name}</a></h3>
        <p class="mb-3"><span class="price-now">${formatPrice(price)}</span><span class="price-old">${formatPrice(oldPrice)}</span></p>
        <button type="button" class="btn btn-brand btn-add w-100 mt-auto" data-id="${id}">Add to Cart</button>
      </div>
    </article>
  </div>`;

const showAdded = (button) => {
  button.textContent = 'Added ✓';
  setTimeout(() => (button.textContent = 'Add to Cart'), 1000);
};

const renderGrid = (grid, products) => {
  grid.innerHTML = products.map(cardHTML).join('');
  // Event delegation: one listener handles every button
  grid.addEventListener('click', (e) => {
    const button = e.target.closest('.btn-add');
    if (!button) return;
    addToCart(Number(button.dataset.id));
    showAdded(button);
  });
};

const renderDetail = (box, products) => {
  const id = Number(new URLSearchParams(location.search).get('id')) || 3;
  const product = products.find((p) => p.id === id);
  if (!product) {
    box.innerHTML = '<p>Product not found. <a href="index.html">Back to home</a></p>';
    return;
  }
  const { name, price, oldPrice, image, description, gallery = [] } = product;
  document.title = `${name} | Soundpeats.pk`;
  box.innerHTML = `
    <article class="row g-4">
      <div class="col-md-6">
        <img class="detail-main-img mb-3" src="${image}" alt="${name}">
        <div class="row g-2">${gallery.map((src) => `<div class="col-4"><img class="detail-thumb" role="button" src="${src}" alt="${name}"></div>`).join('')}</div>
      </div>
      <div class="col-md-6">
        <h1 class="detail-title">${name}</h1>
        <p><span class="detail-price">${formatPrice(price)}</span><span class="detail-price-old">${formatPrice(oldPrice)}</span></p>
        <p>${description}</p>
        <form id="add-form">
          <label for="quantity" class="form-label fw-semibold">Quantity</label>
          <input type="number" id="quantity" class="form-control qty-input mb-3" value="1" min="1" max="${MAX_QTY}" required>
          <button type="submit" class="btn btn-brand btn-lg w-100">Add to Cart</button>
        </form>
      </div>
    </article>`;

  box.querySelectorAll('.detail-thumb').forEach((thumb) =>
    thumb.addEventListener('click', () => (box.querySelector('.detail-main-img').src = thumb.src)));

  box.querySelector('#add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    addToCart(id, Math.floor(Number(box.querySelector('#quantity').value)));
    showAdded(e.submitter);
  });
};

const initProducts = async () => {
  const grid = document.querySelector('#product-grid');
  const detail = document.querySelector('#product-detail');
  try {
    const products = await fetchProducts();
    if (grid) renderGrid(grid, products);
    if (detail) renderDetail(detail, products);
  } catch (error) {
    (grid || detail).innerHTML = '<p>Could not load products. Open the site with a local server (e.g. Live Server).</p>';
    console.error(error);
  }
};
initProducts();
