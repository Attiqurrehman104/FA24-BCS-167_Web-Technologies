// Login and register pages (the form's data-mode says which one)
const authForm = document.querySelector('#auth-form');
const authMessage = document.querySelector('#auth-message');
const { mode } = authForm.dataset;

// Only return to a page we know, never to an address typed into the URL
const next = new URLSearchParams(location.search).get('next') === 'cart.html' ? 'cart.html' : 'index.html';
if (next === 'cart.html') document.querySelector('#switch-link').href += '?next=cart.html';

authForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = e.submitter;
  button.disabled = true;
  authMessage.innerHTML = '';
  try {
    const body = Object.fromEntries(new FormData(authForm));
    saveSession(await api(`/api/auth/${mode}`, { method: 'POST', body }));
    location.href = next;
  } catch (error) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger';
    alert.textContent = error.message;
    authMessage.replaceChildren(alert);
    button.disabled = false;
  }
});
