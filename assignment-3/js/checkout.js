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

form.addEventListener('submit', (e) => {
  e.preventDefault();
  // map first so that every field shows its error, then check them all
  const valid = Object.keys(rules).map((key) => validateField(form.elements[key])).every(Boolean);
  if (!cart.length) {
    message.innerHTML = '<div class="alert alert-warning">Your cart is empty.</div>';
  } else if (valid) {
    cart = [];
    saveCart();
    renderCart();
    form.reset();
    form.querySelectorAll('.is-valid').forEach((el) => el.classList.remove('is-valid'));
    message.innerHTML = '<div class="alert alert-success">Order placed (demo). Thank you!</div>';
  } else {
    message.innerHTML = '';
  }
});
