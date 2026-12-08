// Small fetch helper used by every page. Always sends the session cookie.
// API_BASE is relative so the app works inside any sub-folder.
const API_BASE = './server/';

async function api(file, action, options = {}) {
  const { method = 'GET', body = null, params = {} } = options;
  const qs = new URLSearchParams({ action, ...params }).toString();
  const res = await fetch(`${API_BASE}${file}?${qs}`, {
    method,
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : null,
  });
  let data = {};
  try { data = await res.json(); } catch (_) { data = { ok: false, error: 'Server error.' }; }
  if (!res.ok || data.ok === false) {
    const err = new Error(data.error || 'Something went wrong.');
    err.status = res.status;
    throw err;
  }
  return data;
}

// Shows a short message at the bottom of the screen.
function toast(msg, isError = false) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.toggle('error', isError);
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2800);
}

// Escapes text before putting it in HTML (protects against XSS).
function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}

function money(n) {
  return 'PKR ' + Number(n || 0).toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Shared header menu for the public site.
function renderPublicNav(active) {
  const links = [
    ['index.html', 'Home'], ['about.html', 'About'], ['features.html', 'Features'],
    ['services.html', 'Services'], ['contact.html', 'Contact'],
  ];
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  nav.innerHTML = `
    <div class="container">
      <a class="brand" href="index.html">Cloud<span>RMS</span></a>
      <div class="nav-links">
        ${links.map(([href, label]) => `<a href="${href}" class="${href === active ? 'active' : ''}">${label}</a>`).join('')}
      </div>
      <div class="flex">
        <a class="btn btn-outline btn-sm" href="login.html">Login</a>
        <a class="btn btn-sm" href="signup.html">Sign up</a>
      </div>
    </div>`;
}