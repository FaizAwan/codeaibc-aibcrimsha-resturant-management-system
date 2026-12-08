// Shared app shell: checks login, builds sidebar by role, handles logout.
// Each app page calls appShell('owner'|'waiter'|'kitchen'|'cashier', 'page-key').
const APP_LINKS = {
  owner: [
    ['dashboard', 'Dashboard', 'owner/dashboard.html'],
    ['menu', 'Menu', 'owner/menu.html'],
    ['tables', 'Tables', 'owner/tables.html'],
    ['orders', 'Orders', 'owner/orders.html'],
    ['report', 'Report', 'owner/report.html'],
    ['billing', 'Subscription', 'owner/billing.html'],
  ],
  waiter: [
    ['orders', 'New order', 'waiter/orders.html'],
    ['menu', 'Menu', 'waiter/menu.html'],
    ['tables', 'Tables', 'waiter/tables.html'],
    ['delivery', 'Delivery', 'waiter/delivery.html'],
  ],
  kitchen: [['kitchen', 'Kitchen tickets', 'kitchen/index.html']],
  cashier: [
    ['bills', 'Bills', 'cashier/bills.html'],
    ['delivery', 'Delivery bills', 'cashier/delivery.html'],
  ],
};

async function appShell(role, active) {
  let me;
  try {
    const r = await api('auth.php', 'me');
    me = r.user;
  } catch (_) { me = null; }
  if (!me || me.role !== role) {
    location.href = '../login.html';
    return null;
  }
  const depth = role === 'owner' || role === 'waiter' || role === 'kitchen' || role === 'cashier' ? '../' : '';
  const links = APP_LINKS[role].map(([key, label, href]) => {
    const file = href.split('/').pop();
    const current = file === location.pathname.split('/').pop() ? 'active' : '';
    return `<a class="${current}" href="${href.split('/').slice(1).join('/')}">${label}</a>`;
  }).join('');
  const side = document.getElementById('sidebar');
  if (side) {
    side.innerHTML = `
      <a class="brand" href="${depth}index.html">Cloud<span>RMS</span></a>
      ${links}
      <a href="#" id="logout-link" style="margin-top:20px">Logout (${esc(me.name)})</a>`;
    document.getElementById('logout-link').addEventListener('click', async (e) => {
      e.preventDefault();
      await api('auth.php', 'logout', { method: 'POST' }).catch(() => {});
      location.href = '../login.html';
    });
  }
  return me;
}

// Shows a friendly message if the subscription is unpaid or expired.
function handleApiError(err) {
  if (err.status === 401) { location.href = '../login.html'; return; }
  if (err.status === 402) {
    toast(err.message, true);
    setTimeout(() => location.href = 'billing.html', 1200);
    return;
  }
  toast(err.message, true);
}