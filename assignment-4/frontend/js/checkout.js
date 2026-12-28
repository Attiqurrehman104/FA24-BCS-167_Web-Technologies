// Client-side validation with regular expressions
const rules = {
  name: [/^[A-Za-z][A-Za-z .'-]{2,}$/, 'Enter your name (at least 3 letters).'],
  email: [/^[\w.%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/, 'Enter a valid email, e.g. name@example.com.'],
  phone: [/^(\+92|0)3\d{2}[- ]?\d{7}$/, 'Enter a Pakistani mobile number, e.g. 03001234567 or +923001234567.'],
  address: [/^[\s\S]{10,}$/, 'Enter your full address (at least 10 characters).'],
};
const form = document.querySelector('#checkout-form');
const message = document.querySelector('#order-message');

const validateField = (input) => {
  const [pattern, error] = rules[input.name];
  const valid = pattern.test(input.value.trim());
  input.classList.toggle('is-invalid', !valid);
  input.classList.toggle('is-valid', valid);
  input.nextElementSibling.textContent = valid ? '' : error;
  return valid;
};

// Re-check a field while the user corrects it
form.addEventListener('input', (e) => {
  if (e.target.classList.contains('is-invalid')) validateField(e.target);
});

const submitButton = form.querySelector('button[type="submit"]');

const showMessage = (type, text) => {
  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.textContent = text;
  message.replaceChildren(alert);
  return alert;
};

const askToLogin = (text) => {
  const link = document.createElement('a');
  link.href = 'login.html?next=cart.html';
  link.className = 'alert-link';
  link.textContent = 'Log in';
  showMessage('warning', `${text} `).append(link, ' to place your order. Your cart is saved.');
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  // map first so that every field shows its error, then check them all
  const valid = Object.keys(rules).map((key) => validateField(form.elements[key])).every(Boolean);
  // Send only ids and quantities: the server looks up the prices itself
  const items = cart.filter((item) => products.some((p) => p.id === item.id));

  if (!items.length) return showMessage('warning', 'Your cart is empty.');
  if (!valid) return message.replaceChildren();
  if (!getSession()) return askToLogin('You are not logged in.');

  submitButton.disabled = true;
  try {
    const customer = Object.fromEntries(new FormData(form));
    const order = await api('/api/orders', { method: 'POST', body: { items, customer } });
    cart = [];
    saveCart();
    renderCart();
    form.reset();
    form.querySelectorAll('.is-valid').forEach((el) => el.classList.remove('is-valid'));
    showMessage('success', `Order placed. Total ${formatPrice(order.total)}. Order number: ${order._id}`);
  } catch (error) {
    if (error.status === 401) {
      clearSession();
      renderAuthLinks();
      askToLogin(error.message);
    } else {
      showMessage('danger', error.message);
    }
  } finally {
    submitButton.disabled = false;
  }
});
