// Shared by all pages: calls to the backend and the logged-in user
const SESSION_KEY = 'soundpeats-session';

// The session is { token, user } as returned by login or register
const getSession = () => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
  catch { return null; }
};
const saveSession = (session) => localStorage.setItem(SESSION_KEY, JSON.stringify(session));
const clearSession = () => localStorage.removeItem(SESSION_KEY);

// fetch wrapper: sends JSON and the token, returns "data" or throws the server's error
const api = async (path, { method = 'GET', body } = {}) => {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  const session = getSession();
  if (session) headers.Authorization = `Bearer ${session.token}`;

  const response = await fetch(path, { method, headers, body: body && JSON.stringify(body) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error || `HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return result.data;
};

// "Sign in" link, or the user's name with a "Log out" button
const renderAuthLinks = () => {
  const box = document.querySelector('#auth-links');
  if (!box) return;
  const session = getSession();
  if (!session) {
    box.innerHTML = '<a class="text-decoration-none" href="login.html">Sign in</a>';
    return;
  }
  const name = document.createElement('span');
  name.textContent = `Hi, ${session.user.name.split(' ')[0]} · `;
  const logout = document.createElement('button');
  logout.type = 'button';
  logout.className = 'btn btn-link p-0 align-baseline text-reset';
  logout.textContent = 'Log out';
  logout.addEventListener('click', () => {
    clearSession();
    renderAuthLinks();
  });
  box.replaceChildren(name, logout);
};
renderAuthLinks();
window.addEventListener('pageshow', renderAuthLinks);
