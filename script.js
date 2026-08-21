/* ============================================================
   RETAILPRO — DEMO DATA MODEL
   Everything lives in memory only (resets on refresh). This is a
   click-through front-end demo, mirroring the desktop app's behaviour
   (including its security fix: passwords are hashed, never stored or
   shown in the clear — see hashPassword()/verifyPassword() below).
============================================================ */

const VAT_RATE = 0.10;
const LOW_STOCK_THRESHOLD = 20;
const EXPIRY_WARNING_DAYS = 3;
const ADMIN_PIN = "192023";

const CATEGORY_TYPE = {
  "Groceries": "perishable", "Electronics": "electronic",
  "Toys": "standard", "Clothing": "standard", "Furniture": "standard"
};
const CATEGORY_EMOJI = {
  "Groceries": "🛒", "Electronics": "🎧", "Toys": "🧸", "Clothing": "👕", "Furniture": "🪑"
};

function daysFromToday(offset) {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}
function round2(n) { return Math.round(n * 100) / 100; }

/* ---- lightweight password "hashing" for the demo ------------------
   Not cryptographically real (this all runs in a browser tab with the
   full source visible), but it mirrors the desktop app's actual fix:
   nothing keeps the raw password around after account creation, and
   there's no way to "peek" a stored password back out — only reset it
   to a brand-new one, shown once. */
function hashPassword(raw) {
  let h = 0;
  for (let i = 0; i < raw.length; i++) { h = (Math.imul(31, h) + raw.charCodeAt(i)) | 0; }
  return "h_" + Math.abs(h).toString(16) + "_" + raw.length;
}
function verifyPassword(raw, hash) { return hashPassword(raw) === hash; }

/* ---- catalog (cost price added for profit-margin reporting) ------- */
let products = [
  { id: "P0001", name: "Building Blocks Set", category: "Toys", price: 55.26, cost: 31.00, stock: 223, discount: 0.15, sold: 40 },
  { id: "P0002", name: "Wooden Bookshelf", category: "Furniture", price: 44.84, cost: 27.50, stock: 217, discount: 0.10, sold: 99 },
  { id: "P0003", name: "Remote Control Car", category: "Toys", price: 21.94, cost: 12.80, stock: 69, discount: 0.05, sold: 64 },
  { id: "P0004", name: "Basmati Rice 5kg", category: "Groceries", price: 86.37, cost: 64.00, stock: 338, discount: 0.00, sold: 182, expiry: daysFromToday(2) },
  { id: "P0005", name: "Extra Virgin Olive Oil 1L", category: "Groceries", price: 15.58, cost: 9.20, stock: 471, discount: 0.20, sold: 272, expiry: daysFromToday(9) },
  { id: "P0006", name: "Wireless Earbuds", category: "Electronics", price: 64.76, cost: 38.00, stock: 305, discount: 0.10, sold: 87, warranty: 12 },
  { id: "P0007", name: "Cotton T-Shirt", category: "Clothing", price: 77.44, cost: 41.00, stock: 256, discount: 0.10, sold: 9 },
  { id: "P0008", name: "Bluetooth Speaker", category: "Electronics", price: 31.34, cost: 19.50, stock: 315, discount: 0.00, sold: 233, warranty: 24 },
  { id: "P0009", name: "Smart Watch", category: "Electronics", price: 96.80, cost: 61.00, stock: 167, discount: 0.15, sold: 22, warranty: 12 },
  { id: "P0010", name: "Office Chair", category: "Furniture", price: 40.95, cost: 24.00, stock: 167, discount: 0.10, sold: 70 },
  { id: "P0011", name: "USB-C Charging Cable", category: "Electronics", price: 90.89, cost: 52.00, stock: 449, discount: 0.00, sold: 15, warranty: 6 },
  { id: "P0012", name: "Portable Power Bank", category: "Electronics", price: 39.14, cost: 22.00, stock: 213, discount: 0.20, sold: 51, warranty: 24 },
  { id: "P0013", name: "Organic Pasta 500g", category: "Groceries", price: 59.93, cost: 41.00, stock: 356, discount: 0.05, sold: 220, expiry: daysFromToday(25) },
  { id: "P0014", name: "Fresh Orange Juice 1L", category: "Groceries", price: 29.01, cost: 18.50, stock: 19, discount: 0.00, sold: 232, expiry: daysFromToday(60) },
  { id: "P0015", name: "Wireless Mouse", category: "Electronics", price: 25.26, cost: 14.00, stock: 356, discount: 0.15, sold: 257, warranty: 12 },
  { id: "P0016", name: "LED Desk Lamp", category: "Electronics", price: 40.61, cost: 23.50, stock: 74, discount: 0.10, sold: 13, warranty: 18 },
  { id: "P0017", name: "Plush Teddy Bear", category: "Toys", price: 20.68, cost: 11.00, stock: 282, discount: 0.00, sold: 186 },
  { id: "P0018", name: "Noise-Cancelling Headphones", category: "Electronics", price: 24.10, cost: 14.50, stock: 191, discount: 0.05, sold: 29, warranty: 12 },
  { id: "P0019", name: "Denim Jacket", category: "Clothing", price: 81.71, cost: 47.00, stock: 149, discount: 0.20, sold: 145 },
  { id: "P0020", name: "4K Webcam", category: "Electronics", price: 11.00, cost: 6.50, stock: 242, discount: 0.00, sold: 52, warranty: 24 },
];

let employees = [
  { id: "E0001", name: "Sokha Lim", username: "sokha.lim", passwordHash: hashPassword("pass1234"), role: "Employee", status: "Active", created: daysFromToday(-40) },
  { id: "E0002", name: "Dara Chan", username: "dara.chan", passwordHash: hashPassword("dara2026"), role: "Employee", status: "Active", created: daysFromToday(-21) },
  { id: "E0003", name: "Ratha Sok", username: "ratha.sok", passwordHash: hashPassword("ratha777"), role: "Employee", status: "Suspended", created: daysFromToday(-90) },
];

let purchaseOrders = [
  { poNo: "PO1001", productId: "P0016", supplier: "BrightHome Supplies", qty: 60, status: "Ordered", orderDate: daysFromToday(-2), receivedDate: null },
  { poNo: "PO1002", productId: "P0014", supplier: "Fresh Valley Distributors", qty: 120, status: "Received", orderDate: daysFromToday(-6), receivedDate: daysFromToday(-4) },
];
let poCounter = 1003;

let auditLog = [];
function logAudit(user, action, target, details) {
  auditLog.unshift({ ts: new Date().toISOString().slice(0, 16).replace('T', ' '), user: user || 'system', action, target, details: details || '' });
}

let sales = [];
function effectiveDiscount(p) {
  if (CATEGORY_TYPE[p.category] === "perishable") return Math.max(p.discount, 0.15);
  return p.discount;
}
function buildOrder(items, dayOffset, cashier) {
  const grossSubtotal = items.reduce((s, i) => s + i.basePrice * i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const discountTotal = grossSubtotal - subtotal;
  const vat = subtotal * VAT_RATE;
  const total = subtotal + vat;
  const d = new Date(); d.setDate(d.getDate() + dayOffset);
  return {
    orderNo: Math.floor(100000 + Math.random() * 900000),
    timestamp: d.toISOString().slice(0, 16).replace('T', ' '),
    items, grossSubtotal, discountTotal, subtotal, vat, total,
    cashier: cashier || "admin", type: "Sale", refundOf: null, refundedQty: {}
  };
}
(function seedSales() {
  const seeds = [
    { days: -3, cashier: "sokha.lim", lines: [["P0006", 1], ["P0015", 2]] },
    { days: -2, cashier: "admin", lines: [["P0004", 1], ["P0013", 2], ["P0009", 1]] },
    { days: -1, cashier: "dara.chan", lines: [["P0019", 1], ["P0003", 2]] },
    { days: 0, cashier: "admin", lines: [["P0020", 3], ["P0012", 1]] },
  ];
  seeds.forEach(s => {
    const items = s.lines.map(([pid, qty]) => {
      const p = products.find(x => x.id === pid);
      const eff = effectiveDiscount(p);
      return { id: p.id, name: p.name, category: p.category, basePrice: p.price, discount: eff, qty, unitPrice: round2(p.price * (1 - eff)) };
    });
    sales.push(buildOrder(items, s.days, s.cashier));
  });
  logAudit("admin", "Seed", "System", "Demo data loaded");
})();

/* ============================================================
   AUTH
============================================================ */
const CREDENTIALS = {
  Admin: { username: "admin", password: "admin123" },
  Employee: { username: "staff", password: "staff123" },
};
const SUPPORT_CONTACT = { name: "System Administrator", email: "support@retailpro.local", phone: "+1 (555) 013-2025" };

let session = { role: null, username: null, fullName: null };
let selectedRole = "Admin";
let cart = {};
let currentView = "dashboard";
let employeesUnlocked = false;
let sidebarCollapsed = false;
let posFilterCategory = "All";
let posSearch = "";
let invSearch = "";
let salesFilters = { from: "", to: "", cashier: "All", category: "All" };

function setRole(role) {
  selectedRole = role;
  document.getElementById('role-admin-btn').classList.toggle('active', role === 'Admin');
  document.getElementById('role-employee-btn').classList.toggle('active', role === 'Employee');
}

function attemptLogin() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();
  const expected = CREDENTIALS[selectedRole];
  const errBox = document.getElementById('login-error');

  let matched = null;
  if (username === expected.username && password === expected.password) {
    matched = { fullName: selectedRole === "Admin" ? "Admin" : "Staff Member", role: selectedRole, username };
  } else {
    const acct = employees.find(e => e.username.toLowerCase() === username.toLowerCase() && verifyPassword(password, e.passwordHash) && e.role === selectedRole);
    if (acct && acct.status === "Active") matched = { fullName: acct.name, role: acct.role, username: acct.username };
  }

  if (!matched) {
    errBox.style.display = 'block';
    errBox.textContent = `Invalid ${selectedRole} credentials. Try ${expected.username} / ${expected.password}.`;
    return;
  }
  errBox.style.display = 'none';
  session = { role: matched.role, username: matched.username, fullName: matched.fullName };
  logAudit(session.username, "Login", "Auth", `${session.role} signed in`);
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = 'block';
  document.getElementById('user-name').textContent = matched.fullName;
  document.getElementById('user-role').textContent = matched.role === "Admin" ? "Administrator" : "Employee";
  document.getElementById('user-avatar').textContent = matched.fullName[0].toUpperCase();
  navigate("dashboard");
}

function logout() {
  if (session.username) logAudit(session.username, "Logout", "Auth", "");
  session = { role: null, username: null, fullName: null };
  cart = {}; employeesUnlocked = false;
  toggleMobileMenu(false);
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('app-shell').style.display = 'none';
  document.getElementById('login-username').value = '';
  document.getElementById('login-password').value = '';
}

function isMobileView() { return window.innerWidth <= 980; }

function toggleSidebar() {
  if (isMobileView()) { toggleMobileMenu(); return; }
  sidebarCollapsed = !sidebarCollapsed;
  const grid = document.getElementById('app-grid');
  grid.classList.toggle('sidebar-collapsed', sidebarCollapsed);
  document.getElementById('sidebar-toggle-btn').title = sidebarCollapsed ? "Expand menu" : "Collapse menu";
}

function toggleMobileMenu(open) {
  const grid = document.getElementById('app-grid');
  const willOpen = (open === undefined) ? !grid.classList.contains('mobile-nav-open') : open;
  grid.classList.toggle('mobile-nav-open', willOpen);
  const toggleBtn = document.getElementById('sidebar-toggle-btn');
  if (toggleBtn) toggleBtn.textContent = willOpen ? '✕' : '☰';
}

window.addEventListener('resize', () => {
  if (!isMobileView()) toggleMobileMenu(false);
});

function openForgotPassword() {
  showModal(`
    <div style="padding:30px; width:360px;">
      <div style="font-size:30px; margin-bottom:6px;">🔑</div>
      <h3 style="font-size:18px;">Forgot your password?</h3>
      <p style="color:var(--muted); font-size:13px; margin-top:8px; line-height:1.6;">
        Passwords can't be reset from this screen. Contact your system administrator to have it reset for you.
      </p>
      <div class="card" style="padding:14px; margin-top:16px; background:var(--surface-soft);">
        <div style="font-size:13px; font-weight:600;">${SUPPORT_CONTACT.name}</div>
        <div style="font-size:12.5px; color:var(--ink-soft); margin-top:4px;">✉️ ${SUPPORT_CONTACT.email}</div>
        <div style="font-size:12.5px; color:var(--ink-soft); margin-top:2px;">📞 ${SUPPORT_CONTACT.phone}</div>
      </div>
      <button class="btn btn-primary" style="width:100%; margin-top:18px;" onclick="closeModal()">Got it</button>
    </div>
  `);
}

/* ============================================================
   NAVIGATION / SHELL
============================================================ */
const NAV_ITEMS = [
  { key: "dashboard", icon: "🏠", label: "Dashboard", adminOnly: false },
  { key: "pos", icon: "🧾", label: "POS Checkout", adminOnly: false },
  { key: "sales", icon: "📜", label: "Sales History", adminOnly: false },
  { key: "inventory", icon: "📦", label: "Manage Inventory", adminOnly: true },
  { key: "purchase_orders", icon: "📥", label: "Purchase Orders", adminOnly: true },
  { key: "ml", icon: "📈", label: "Demand Predictor", adminOnly: true },
  { key: "employees", icon: "👥", label: "Manage Employees", adminOnly: true },
  { key: "audit", icon: "🗒️", label: "Audit Log", adminOnly: true },
];
const VIEW_TITLES = {
  dashboard: ["Dashboard", "Here's what's happening today"],
  pos: ["POS Checkout", "Ring up a sale"],
  sales: ["Sales History", "Every order — filter, refund, export"],
  inventory: ["Manage Inventory", "Stock, pricing, cost & margin"],
  purchase_orders: ["Purchase Orders", "Restock from suppliers"],
  ml: ["Demand Predictor", "Forecast upcoming demand"],
  employees: ["Manage Employees", "Create logins and reset passwords"],
  audit: ["Audit Log", "Who changed what, and when"],
};

function renderNav() {
  const list = document.getElementById('nav-list');
  let html = '';
  let lastAdminOnly = false;
  NAV_ITEMS.forEach(item => {
    if (item.adminOnly && session.role !== "Admin") return;
    if (item.adminOnly && !lastAdminOnly) { html += `<div class="nav-section-label">Admin Tools</div>`; lastAdminOnly = true; }
    html += `<button class="nav-item ${currentView === item.key ? 'active' : ''}" data-label="${item.label}" onclick="navigate('${item.key}')">
      <span class="ic">${item.icon}</span><span class="lbl">${item.label}</span>
    </button>`;
  });
  list.innerHTML = html;
}

function navigate(key) {
  const item = NAV_ITEMS.find(n => n.key === key);
  if (item && item.adminOnly && session.role !== "Admin") return;
  if (key === "employees") {
    if (employeesUnlocked) { currentView = key; renderAll(); }
    else openPinGate(() => { employeesUnlocked = true; currentView = "employees"; renderAll(); });
    return;
  }
  currentView = key;
  renderAll();
  if (isMobileView()) toggleMobileMenu(false);
  if (key === 'ml') setTimeout(renderForecast, 0);
}

function renderAll() {
  renderNav();
  document.getElementById('topbar-title').textContent = VIEW_TITLES[currentView][0];
  document.getElementById('topbar-sub').textContent = VIEW_TITLES[currentView][1];
  refreshBell();
  const body = document.getElementById('view-body');
  if (currentView === "dashboard") body.innerHTML = renderDashboard();
  else if (currentView === "pos") { body.innerHTML = renderPOS(); renderCart(); }
  else if (currentView === "sales") body.innerHTML = renderSales();
  else if (currentView === "inventory") body.innerHTML = renderInventory();
  else if (currentView === "purchase_orders") body.innerHTML = renderPurchaseOrders();
  else if (currentView === "ml") body.innerHTML = renderML();
  else if (currentView === "employees") body.innerHTML = renderEmployees();
  else if (currentView === "audit") body.innerHTML = renderAudit();
}

/* ============================================================
   ALERTS
============================================================ */
function getAlerts() {
  const low = products.filter(p => p.stock <= LOW_STOCK_THRESHOLD);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const expiring = [], expired = [];
  products.forEach(p => {
    if (!p.expiry) return;
    const exp = new Date(p.expiry); exp.setHours(0, 0, 0, 0);
    const diffDays = Math.round((exp - today) / 86400000);
    if (diffDays < 0) expired.push({ ...p, diffDays });
    else if (diffDays <= EXPIRY_WARNING_DAYS) expiring.push({ ...p, diffDays });
  });
  return { low, expiring, expired };
}
function refreshBell() {
  const { low, expiring, expired } = getAlerts();
  const count = low.length + expiring.length + expired.length;
  const dot = document.getElementById('bell-dot');
  if (count > 0) { dot.style.display = 'flex'; dot.textContent = count; } else dot.style.display = 'none';
}
function openAlerts() {
  const { low, expiring, expired } = getAlerts();
  const section = (title, icon, items, render) => `
    <div style="margin-bottom:16px;">
      <div style="font-size:12.5px; font-weight:700; color:var(--ink-soft); margin-bottom:8px;">${icon} ${title} (${items.length})</div>
      ${items.length === 0 ? `<div style="font-size:12.5px; color:var(--muted); padding:6px 0;">Nothing to show.</div>` : items.map(render).join('')}
    </div>`;
  const html = `
    <div style="padding:24px; width:380px;">
      <h3 style="font-size:17px; margin-bottom:16px;">🔔 Alerts</h3>
      ${section("Low Stock", "📉", low, p => `<div class="quick-row"><span class="qname">${p.name}</span><span class="badge badge-warning">${p.stock} left</span></div>`)}
      ${section("Expiring Soon", "⏳", expiring, p => `<div class="quick-row"><span class="qname">${p.name}</span><span class="badge badge-warning">${p.diffDays === 0 ? 'Today' : p.diffDays + 'd left'}</span></div>`)}
      ${section("Expired", "⚠️", expired, p => `<div class="quick-row"><span class="qname">${p.name}</span><span class="badge badge-danger">Expired</span></div>`)}
      <button class="btn btn-ghost" style="width:100%;" onclick="closeModal()">Close</button>
    </div>`;
  showModal(html);
}

/* ============================================================
   DASHBOARD
============================================================ */
function renderDashboard() {
  const todaysSales = sales.filter(s => s.timestamp.startsWith(daysFromToday(0)) && s.type === 'Sale');
  const todayTotal = todaysSales.reduce((s, o) => s + o.total, 0);
  const { low, expiring, expired } = getAlerts();
  const last7 = [...Array(7)].map((_, i) => {
    const dayOffset = i - 6;
    const label = new Date(new Date().setDate(new Date().getDate() + dayOffset)).toLocaleDateString('en-US', { weekday: 'short' });
    const dayTotal = sales.filter(s => s.timestamp.startsWith(daysFromToday(dayOffset)) && s.type === 'Sale').reduce((s, o) => s + o.total, 0) || Math.round(80 + Math.random() * 260);
    return { label, val: dayTotal };
  });
  const maxVal = Math.max(...last7.map(d => d.val), 1);
  const totalMarginToday = todaysSales.reduce((sum, o) => sum + o.items.reduce((s, i) => {
    const p = products.find(x => x.id === i.id); const cost = p ? p.cost : 0;
    return s + (i.unitPrice - cost) * i.qty;
  }, 0), 0);

  return `
    <div class="stat-grid">
      <div class="card stat-card"><div class="stat-ic" style="background:var(--primary-tint); color:var(--primary-dark);">🧾</div><div class="stat-val mono">$${todayTotal.toFixed(2)}</div><div class="stat-label">Sales Today</div></div>
      <div class="card stat-card"><div class="stat-ic" style="background:var(--success-tint); color:#1F8A5C;">💰</div><div class="stat-val mono">$${totalMarginToday.toFixed(2)}</div><div class="stat-label">Profit Today</div></div>
      <div class="card stat-card"><div class="stat-ic" style="background:var(--warning-tint); color:#A66B18;">📉</div><div class="stat-val">${low.length}</div><div class="stat-label">Low Stock Items</div></div>
      <div class="card stat-card"><div class="stat-ic" style="background:var(--danger-tint); color:#C23A52;">⏳</div><div class="stat-val">${expiring.length + expired.length}</div><div class="stat-label">Expiry Alerts</div></div>
    </div>

    <div class="dash-grid">
      <div class="card panel">
        <div class="panel-head"><h3>Sales — Last 7 Days</h3><span class="badge badge-standard">Demo data</span></div>
        <div class="bar-chart">
          ${last7.map(d => `<div class="bar-col"><div style="font-size:10px; color:var(--muted); font-family:var(--font-mono);">$${Math.round(d.val)}</div><div class="bar" style="height:${Math.max(8, (d.val / maxVal) * 100)}px;"></div><div class="bar-day">${d.label}</div></div>`).join('')}
        </div>
        <div class="panel-head" style="margin-top:24px;"><h3>Recent Orders</h3><button class="btn btn-ghost btn-sm" onclick="navigate('sales')">View all →</button></div>
        <div class="quick-list">
          ${sales.slice(-4).reverse().map(o => `
            <div class="quick-row">
              <span class="qname">${o.type === 'Refund' ? '↩ Refund' : 'Order'} #${o.orderNo}</span>
              <span class="qmeta">${o.items.length} items · ${o.cashier}</span>
              <span class="cell-mono cell-strong" style="${o.type === 'Refund' ? 'color:var(--danger)' : ''}">${o.type === 'Refund' ? '-' : ''}$${Math.abs(o.total).toFixed(2)}</span>
            </div>`).join('') || `<div style="color:var(--muted); font-size:13px;">No orders yet.</div>`}
        </div>
      </div>
      <div class="card panel">
        <div class="panel-head"><h3>Quick Actions</h3></div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <button class="btn btn-primary" onclick="navigate('pos')">🧾 Open POS Checkout</button>
          ${session.role === "Admin" ? `<button class="btn btn-ghost" onclick="navigate('inventory')">📦 Manage Inventory</button>` : ``}
          ${session.role === "Admin" ? `<button class="btn btn-ghost" onclick="navigate('purchase_orders')">📥 Purchase Orders</button>` : ``}
          ${session.role === "Admin" ? `<button class="btn btn-ghost" onclick="navigate('employees')">👥 Manage Employees</button>` : ``}
          <button class="btn btn-ghost" onclick="navigate('sales')">📜 View Sales History</button>
        </div>
        <div class="panel-head" style="margin-top:24px;"><h3>Needs Attention</h3></div>
        <div class="quick-list">
          ${[...low.slice(0, 2).map(p => ({ label: p.name, tag: `${p.stock} left`, cls: 'badge-warning' })),
    ...expiring.slice(0, 2).map(p => ({ label: p.name, tag: p.diffDays === 0 ? 'Expires today' : p.diffDays + 'd left', cls: 'badge-warning' }))]
      .slice(0, 4).map(x => `<div class="quick-row"><span class="qname">${x.label}</span><span class="badge ${x.cls}">${x.tag}</span></div>`).join('')
    || `<div style="color:var(--muted); font-size:13px;">All clear — nothing needs attention.</div>`}
        </div>
      </div>
    </div>
  `;
}

/* ============================================================
   POS CHECKOUT
============================================================ */
function renderPOS() {
  const categories = ["All", ...new Set(products.map(p => p.category))];
  const filtered = products.filter(p => {
    const matchCat = posFilterCategory === "All" || p.category === posFilterCategory;
    const matchSearch = p.name.toLowerCase().includes(posSearch.toLowerCase());
    return matchCat && matchSearch;
  });
  return `
    <div class="pos-grid">
      <div>
        <div class="pos-toolbar"><input class="input" placeholder="🔍 Search products…" value="${posSearch}" oninput="posSearch=this.value; document.getElementById('view-body').innerHTML=renderPOS(); renderCart();"></div>
        <div class="chip-row">${categories.map(c => `<button class="chip ${posFilterCategory === c ? 'active' : ''}" onclick="posFilterCategory='${c}'; document.getElementById('view-body').innerHTML=renderPOS(); renderCart();">${c}</button>`).join('')}</div>
        <div class="product-grid">
          ${filtered.map(p => {
    const eff = effectiveDiscount(p);
    const net = round2(p.price * (1 - eff));
    return `
            <div class="card product-card" onclick="addToCart('${p.id}')">
              <div class="p-top"><div class="p-emoji">${CATEGORY_EMOJI[p.category] || '🏷️'}</div>${eff > 0 ? `<span class="badge badge-success">-${Math.round(eff * 100)}%</span>` : ``}</div>
              <div class="p-name">${p.name}</div>
              <div class="p-stock">${p.stock} in stock</div>
              <div class="p-price-row">
                ${eff > 0 ? `<div><span class="p-strike">$${p.price.toFixed(2)}</span><span class="p-price discounted">$${net.toFixed(2)}</span></div>` : `<span class="p-price">$${p.price.toFixed(2)}</span>`}
                <button class="btn btn-primary btn-icon" onclick="event.stopPropagation(); addToCart('${p.id}')">+</button>
              </div>
            </div>`;
  }).join('') || `<div class="empty-state" style="grid-column:1/-1;"><div class="es-ic">🔍</div>No products match.</div>`}
        </div>
      </div>
      <div class="card cart-panel">
        <div class="cart-head"><h3 style="font-size:15px;">🛒 Current Order</h3><button class="btn-danger-text btn-sm" style="border:none; background:none; font-weight:600;" onclick="clearCart()">Clear</button></div>
        <div class="cart-list scrollbar-thin" id="cart-list"></div>
        <div class="totals-block" id="totals-block"></div>
      </div>
    </div>
  `;
}
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p || p.stock <= 0) { showToast("Out of stock", "⚠️"); return; }
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
}
function changeQty(id, delta) { if (!cart[id]) return; cart[id] += delta; if (cart[id] <= 0) delete cart[id]; renderCart(); }
function removeFromCart(id) { delete cart[id]; renderCart(); }
function clearCart() { cart = {}; renderCart(); }

function renderCart() {
  const listEl = document.getElementById('cart-list');
  const totalsEl = document.getElementById('totals-block');
  if (!listEl) return;
  const ids = Object.keys(cart);
  if (ids.length === 0) {
    listEl.innerHTML = `<div class="cart-empty">🛒<br>Cart is empty — tap a product to add it.</div>`;
    totalsEl.innerHTML = totalsHTML(0, 0, 0, 0, 0) + `<button class="btn btn-primary checkout-btn" disabled>Checkout</button>`;
    return;
  }
  let gross = 0, discountTotal = 0;
  listEl.innerHTML = ids.map(id => {
    const p = products.find(x => x.id === id);
    const qty = cart[id];
    const eff = effectiveDiscount(p);
    const unit = round2(p.price * (1 - eff));
    const lineGross = p.price * qty;
    const lineDiscount = lineGross - unit * qty;
    gross += lineGross; discountTotal += lineDiscount;
    return `
      <div class="cart-line">
        <div class="cl-name">${p.name}</div>
        ${eff > 0 ? `<div class="cl-discount">$${p.price.toFixed(2)} each · -${Math.round(eff * 100)}% · -$${lineDiscount.toFixed(2)} off</div>` : ``}
        <div class="cl-row">
          <div class="qty-stepper"><button onclick="changeQty('${id}',-1)">−</button><span class="qty-val">${qty}</span><button onclick="changeQty('${id}',1)">+</button></div>
          <span class="cl-linetotal">$${(unit * qty).toFixed(2)}</span>
          <button class="cl-remove" onclick="removeFromCart('${id}')">✕</button>
        </div>
      </div>`;
  }).join('');
  const net = gross - discountTotal;
  const vat = net * VAT_RATE;
  const total = net + vat;
  totalsEl.innerHTML = totalsHTML(gross, discountTotal, net, vat, total) + `<button class="btn btn-primary checkout-btn" onclick="checkout()">Checkout · $${total.toFixed(2)}</button>`;
}
function totalsHTML(gross, discount, net, vat, total) {
  return `
    <div class="total-row"><span>Subtotal (before discount)</span><span>$${gross.toFixed(2)}</span></div>
    <div class="total-row discount-row"><span>Discount</span><span>${discount ? '-' : ''}$${discount.toFixed(2)}</span></div>
    <div class="total-row"><span>Subtotal (after discount)</span><span>$${net.toFixed(2)}</span></div>
    <div class="total-row"><span>VAT (${Math.round(VAT_RATE * 100)}%)</span><span>$${vat.toFixed(2)}</span></div>
    <div class="total-row grand"><span>TOTAL</span><span>$${total.toFixed(2)}</span></div>
  `;
}
function checkout() {
  const ids = Object.keys(cart);
  if (ids.length === 0) return;
  const items = ids.map(id => {
    const p = products.find(x => x.id === id);
    const eff = effectiveDiscount(p);
    const qty = cart[id];
    p.stock = Math.max(0, p.stock - qty);
    p.sold += qty;
    return { id: p.id, name: p.name, category: p.category, basePrice: p.price, discount: eff, qty, unitPrice: round2(p.price * (1 - eff)) };
  });
  const order = buildOrder(items, 0, session.username);
  sales.push(order);
  logAudit(session.username, "Sale", `Order #${order.orderNo}`, `${items.length} item(s), $${order.total.toFixed(2)}`);
  cart = {};
  document.getElementById('view-body').innerHTML = renderPOS();
  renderCart();
  refreshBell();
  openReceipt(order);
}

/* ============================================================
   RECEIPT
============================================================ */
function openReceipt(order) {
  const itemsHTML = order.items.map(i => {
    const lineDiscount = (i.basePrice - i.unitPrice) * i.qty;
    return `
      <div class="r-item"><span class="r-iname">${i.qty} × ${i.name}</span><span>$${(i.unitPrice * i.qty).toFixed(2)}</span></div>
      ${i.discount > 0 ? `<div class="r-item-discount">· ${Math.round(i.discount * 100)}% off ($${i.basePrice.toFixed(2)} → $${i.unitPrice.toFixed(2)}, -$${lineDiscount.toFixed(2)})</div>` : ``}
    `;
  }).join('');
  const discountRows = order.discountTotal > 0.001 ? `
      <div class="r-kv"><span>Subtotal (before discount)</span><span>$${order.grossSubtotal.toFixed(2)}</span></div>
      <div class="r-kv disc"><span>Discount</span><span>-$${order.discountTotal.toFixed(2)}</span></div>
      <div class="r-kv"><span>Subtotal (after discount)</span><span>$${order.subtotal.toFixed(2)}</span></div>
    ` : `<div class="r-kv"><span>Subtotal</span><span>$${order.subtotal.toFixed(2)}</span></div>`;
  const html = `
    <div style="padding:30px 30px 22px; display:flex; flex-direction:column; align-items:center;">
      <div class="receipt-box">
        <div class="r-center"><div class="r-store">RetailPro Market</div><div class="r-addr">123 Market Street, Phnom Penh</div></div>
        ${order.type === 'Refund' ? `<div class="r-refund-tag">⟲ REFUND</div>` : ``}
        <div class="r-divider"></div>
        <div style="font-size:11px; display:flex; justify-content:space-between; color:#8a82a0;"><span>Order #${order.orderNo}${order.refundOf ? ` (of #${order.refundOf})` : ''}</span><span>${order.timestamp}</span></div>
        <div style="font-size:10.5px; color:#8a82a0; margin-top:2px;">Cashier: ${order.cashier}</div>
        <div class="r-divider"></div>
        ${itemsHTML}
        <div class="r-divider"></div>
        ${discountRows}
        <div class="r-kv"><span>VAT (${Math.round(VAT_RATE * 100)}%)</span><span>$${order.vat.toFixed(2)}</span></div>
        <div class="r-total-row"><span>TOTAL</span><span>${order.type === 'Refund' ? '-' : ''}$${Math.abs(order.total).toFixed(2)}</span></div>
        <div class="r-barcode"></div>
        <div class="r-thanks">${order.type === 'Refund' ? 'Refund processed.' : 'Thank you for shopping with us! ♥'}</div>
      </div>
      <div style="display:flex; gap:10px; margin-top:22px; width:340px;">
        <button class="btn btn-ghost" style="flex:1;" onclick="window.print()">🖨️ Print</button>
        <button class="btn btn-primary" style="flex:1;" onclick="closeModal()">Done</button>
      </div>
    </div>
  `;
  showModal(html, true);
}

/* ============================================================
   SALES HISTORY — filters, refunds, CSV export
============================================================ */
function renderSales() {
  const cashiers = ["All", ...new Set(sales.map(s => s.cashier))];
  const cats = ["All", ...new Set(products.map(p => p.category))];
  let rows = [...sales].reverse();
  if (salesFilters.from) rows = rows.filter(o => o.timestamp.slice(0, 10) >= salesFilters.from);
  if (salesFilters.to) rows = rows.filter(o => o.timestamp.slice(0, 10) <= salesFilters.to);
  if (salesFilters.cashier !== "All") rows = rows.filter(o => o.cashier === salesFilters.cashier);
  if (salesFilters.category !== "All") rows = rows.filter(o => o.items.some(i => i.category === salesFilters.category));

  const totalRevenue = rows.filter(o => o.type === 'Sale').reduce((s, o) => s + o.total, 0);
  const totalRefunded = rows.filter(o => o.type === 'Refund').reduce((s, o) => s + Math.abs(o.total), 0);

  return `
    <div class="card" style="padding:22px;">
      <div class="filter-row">
        <div class="f-group"><label class="field-label">From</label><input type="date" class="input" value="${salesFilters.from}" onchange="salesFilters.from=this.value; document.getElementById('view-body').innerHTML=renderSales();"></div>
        <div class="f-group"><label class="field-label">To</label><input type="date" class="input" value="${salesFilters.to}" onchange="salesFilters.to=this.value; document.getElementById('view-body').innerHTML=renderSales();"></div>
        <div class="f-group"><label class="field-label">Cashier</label><select class="input" onchange="salesFilters.cashier=this.value; document.getElementById('view-body').innerHTML=renderSales();">${cashiers.map(c => `<option ${salesFilters.cashier === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
        <div class="f-group"><label class="field-label">Category</label><select class="input" onchange="salesFilters.category=this.value; document.getElementById('view-body').innerHTML=renderSales();">${cats.map(c => `<option ${salesFilters.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
        <button class="btn btn-ghost btn-sm" onclick="salesFilters={from:'',to:'',cashier:'All',category:'All'}; document.getElementById('view-body').innerHTML=renderSales();">Reset</button>
        <button class="btn btn-primary btn-sm" style="margin-left:auto;" onclick="exportSalesCSV()">⬇ Export CSV</button>
      </div>

      <div class="toolbar-row" style="margin-bottom:8px;">
        <h3 style="font-size:15.5px;">${rows.length} record${rows.length !== 1 ? 's' : ''}</h3>
        <div style="display:flex; gap:18px; font-size:12.5px; color:var(--ink-soft);">
          <span>Revenue: <b class="mono">$${totalRevenue.toFixed(2)}</b></span>
          <span style="color:var(--danger);">Refunded: <b class="mono">-$${totalRefunded.toFixed(2)}</b></span>
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Order</th><th>Date &amp; Time</th><th>Cashier</th><th>Items</th><th>Discount</th><th>Total</th><th></th></tr></thead>
          <tbody>
            ${rows.map(o => `
              <tr>
                <td class="cell-strong cell-mono">${o.type === 'Refund' ? '↩ ' : ''}#${o.orderNo}</td>
                <td>${o.timestamp}</td>
                <td>${o.cashier}</td>
                <td>${o.items.length} item${o.items.length !== 1 ? 's' : ''}</td>
                <td>${o.discountTotal > 0.001 ? `<span class="badge badge-success">-$${o.discountTotal.toFixed(2)}</span>` : `<span class="badge badge-muted">—</span>`}</td>
                <td class="cell-mono cell-strong" style="${o.type === 'Refund' ? 'color:var(--danger)' : ''}">${o.type === 'Refund' ? '-' : ''}$${Math.abs(o.total).toFixed(2)}</td>
                <td class="row-actions">
                  <button class="btn btn-ghost btn-sm" onclick='openReceipt(${JSON.stringify(o).replace(/'/g, "&apos;")})'>Receipt</button>
                  ${(o.type === 'Sale' && session.role === 'Admin') ? `<button class="btn btn-sm" style="background:var(--danger-tint); color:#C23A52;" onclick="openRefundDialog(${o.orderNo})">Refund</button>` : ``}
                </td>
              </tr>`).join('') || `<tr><td colspan="7"><div class="empty-state"><div class="es-ic">📭</div>No orders match these filters.</div></td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function exportSalesCSV() {
  const header = ["Order No", "Type", "Timestamp", "Cashier", "Product", "Qty", "Unit Price", "Line Total"];
  const lines = [header.join(",")];
  sales.forEach(o => {
    o.items.forEach(i => {
      lines.push([o.orderNo, o.type, o.timestamp, o.cashier, `"${i.name}"`, i.qty, i.unitPrice.toFixed(2), (i.unitPrice * i.qty).toFixed(2)].join(","));
    });
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = "retailpro-sales-export.csv";
  a.click();
  showToast("Sales exported as CSV", "⬇");
}

function openRefundDialog(orderNo) {
  const order = sales.find(o => o.orderNo === orderNo && o.type === 'Sale');
  if (!order) return;
  const rows = order.items.map((i, idx) => {
    const alreadyRefunded = order.refundedQty[i.id] || 0;
    const remaining = i.qty - alreadyRefunded;
    return `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid var(--border);">
        <div><div style="font-weight:600; font-size:13px;">${i.name}</div><div style="font-size:11.5px; color:var(--muted);">$${i.unitPrice.toFixed(2)} each · ${remaining} refundable</div></div>
        <input class="input" style="width:70px;" type="number" min="0" max="${remaining}" value="0" id="refund-qty-${idx}" data-id="${i.id}" data-unit="${i.unitPrice}" data-base="${i.basePrice}" data-disc="${i.discount}" data-name="${i.name}" data-cat="${i.category}">
      </div>`;
  }).join('');
  showModal(`
    <div style="padding:26px; width:420px;">
      <h3 style="font-size:17px;">↩ Refund Order #${orderNo}</h3>
      <p style="font-size:12.5px; color:var(--muted); margin-top:6px;">Enter the quantity to refund for each item. Stock is restored automatically.</p>
      <div style="margin-top:12px;">${rows}</div>
      <div style="display:flex; gap:10px; margin-top:18px;">
        <button class="btn btn-ghost" style="flex:1;" onclick="closeModal()">Cancel</button>
        <button class="btn" style="flex:1; background:var(--danger); color:#fff;" onclick="processRefund(${orderNo})">Process Refund</button>
      </div>
    </div>
  `);
}

function processRefund(orderNo) {
  const order = sales.find(o => o.orderNo === orderNo && o.type === 'Sale');
  if (!order) return;
  const inputs = document.querySelectorAll('[id^="refund-qty-"]');
  const refundItems = [];
  inputs.forEach(inp => {
    const qty = parseInt(inp.value) || 0;
    if (qty <= 0) return;
    const id = inp.dataset.id;
    const alreadyRefunded = order.refundedQty[id] || 0;
    const line = order.items.find(i => i.id === id);
    const remaining = line.qty - alreadyRefunded;
    const actualQty = Math.min(qty, remaining);
    if (actualQty <= 0) return;
    refundItems.push({ id, name: inp.dataset.name, category: inp.dataset.cat, basePrice: parseFloat(inp.dataset.base), discount: parseFloat(inp.dataset.disc), qty: actualQty, unitPrice: parseFloat(inp.dataset.unit) });
  });
  if (refundItems.length === 0) { showToast("Enter at least one quantity to refund", "⚠️"); return; }

  refundItems.forEach(ri => {
    order.refundedQty[ri.id] = (order.refundedQty[ri.id] || 0) + ri.qty;
    const p = products.find(x => x.id === ri.id);
    if (p) p.stock += ri.qty;
  });

  const refundOrder = buildOrder(refundItems, 0, session.username);
  refundOrder.type = "Refund";
  refundOrder.refundOf = orderNo;
  refundOrder.total = -refundOrder.total;
  refundOrder.subtotal = -refundOrder.subtotal;
  refundOrder.vat = -refundOrder.vat;
  refundOrder.discountTotal = -refundOrder.discountTotal;
  refundOrder.grossSubtotal = -refundOrder.grossSubtotal;
  sales.push(refundOrder);

  logAudit(session.username, "Refund", `Order #${orderNo}`, `${refundItems.length} item(s) refunded, -$${Math.abs(refundOrder.total).toFixed(2)}`);
  closeModal();
  document.getElementById('view-body').innerHTML = renderSales();
  refreshBell();
  showToast("Refund processed and stock restored", "✅");
}

/* ============================================================
   INVENTORY — with cost price & profit margin
============================================================ */
function renderInventory() {
  const filtered = products.filter(p => p.name.toLowerCase().includes(invSearch.toLowerCase()));
  return `
    <div class="card" style="padding:22px;">
      <div class="toolbar-row">
        <div class="search-input-wrap"><span class="si">🔍</span><input class="input" placeholder="Search inventory…" value="${invSearch}" oninput="invSearch=this.value; document.getElementById('view-body').innerHTML=renderInventory();"></div>
        <button class="btn btn-primary" onclick="openProductForm()">➕ Add Product</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Product</th><th>Category</th><th>Cost</th><th>Price</th><th>Margin</th><th>Discount</th><th>Stock</th><th>Expiry / Warranty</th><th></th></tr></thead>
          <tbody>
            ${filtered.map(p => {
    const type = CATEGORY_TYPE[p.category];
    const eff = effectiveDiscount(p);
    const extra = type === "perishable" ? (p.expiry ? `Exp. ${p.expiry}` : '—') : type === "electronic" ? `${p.warranty || 0} mo warranty` : '—';
    const netPrice = p.price * (1 - eff);
    const margin = netPrice > 0 ? ((netPrice - p.cost) / netPrice) * 100 : 0;
    return `
              <tr>
                <td class="cell-strong">${p.name}</td>
                <td><span class="badge badge-${type}">${p.category}</span></td>
                <td class="cell-mono">$${p.cost.toFixed(2)}</td>
                <td class="cell-mono">$${p.price.toFixed(2)}</td>
                <td class="cell-mono ${margin >= 0 ? 'margin-pos' : 'margin-neg'}">${margin.toFixed(1)}%</td>
                <td class="cell-mono">${eff > 0 ? Math.round(eff * 100) + '%' : '—'}</td>
                <td>${p.stock <= LOW_STOCK_THRESHOLD ? `<span class="badge badge-warning">${p.stock} low</span>` : p.stock}</td>
                <td style="color:var(--muted); font-size:12.5px;">${extra}</td>
                <td class="row-actions">
                  <button class="btn btn-ghost btn-sm" onclick="openProductForm('${p.id}')">Edit</button>
                  <button class="btn btn-sm" style="background:var(--danger-tint); color:#C23A52;" onclick="deleteProduct('${p.id}')">Delete</button>
                </td>
              </tr>`;
  }).join('') || `<tr><td colspan="9"><div class="empty-state"><div class="es-ic">📦</div>No products match.</div></td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
function openProductForm(id) {
  const p = id ? products.find(x => x.id === id) : null;
  const isEdit = !!p;
  showModal(`
    <div style="padding:26px; width:420px;">
      <h3 style="font-size:17px; margin-bottom:16px;">${isEdit ? 'Edit Product' : 'Add New Product'}</h3>
      <div class="form-row"><label class="field-label">Product Name</label><input class="input" id="pf-name" value="${p ? p.name : ''}" placeholder="e.g. Wireless Earbuds"></div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div class="form-row"><label class="field-label">Category</label><select class="input" id="pf-category">${Object.keys(CATEGORY_TYPE).map(c => `<option value="${c}" ${p && p.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
        <div class="form-row"><label class="field-label">Discount (%)</label><input class="input" id="pf-discount" type="number" value="${p ? Math.round(p.discount * 100) : 0}"></div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px;">
        <div class="form-row"><label class="field-label">Cost Price ($)</label><input class="input" id="pf-cost" type="number" step="0.01" value="${p ? p.cost : ''}"></div>
        <div class="form-row"><label class="field-label">Sale Price ($)</label><input class="input" id="pf-price" type="number" step="0.01" value="${p ? p.price : ''}"></div>
        <div class="form-row"><label class="field-label">Stock</label><input class="input" id="pf-stock" type="number" value="${p ? p.stock : ''}"></div>
      </div>
      <div style="display:flex; gap:10px; margin-top:18px;">
        <button class="btn btn-ghost" style="flex:1;" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" style="flex:1;" onclick="saveProduct('${id || ''}')">${isEdit ? 'Save Changes' : 'Add Product'}</button>
      </div>
    </div>
  `);
}
function saveProduct(id) {
  const name = document.getElementById('pf-name').value.trim();
  const category = document.getElementById('pf-category').value;
  const cost = parseFloat(document.getElementById('pf-cost').value) || 0;
  const price = parseFloat(document.getElementById('pf-price').value);
  const stock = parseInt(document.getElementById('pf-stock').value);
  const discount = parseFloat(document.getElementById('pf-discount').value) / 100;
  if (!name || isNaN(price) || isNaN(stock)) { showToast("Please fill in all fields", "⚠️"); return; }

  if (id) {
    const p = products.find(x => x.id === id);
    Object.assign(p, { name, category, price, cost, stock, discount });
    logAudit(session.username, "Edit Product", p.name, `Updated pricing/stock`);
  } else {
    const nextNum = products.length ? Math.max(...products.map(p => parseInt(p.id.slice(1)))) + 1 : 1;
    const newId = 'P' + String(nextNum).padStart(4, '0');
    const extra = CATEGORY_TYPE[category] === "perishable" ? { expiry: daysFromToday(14) } : CATEGORY_TYPE[category] === "electronic" ? { warranty: 12 } : {};
    products.push({ id: newId, name, category, price, cost, stock, discount, sold: 0, ...extra });
    logAudit(session.username, "Add Product", name, `New product ${newId}`);
  }
  closeModal();
  document.getElementById('view-body').innerHTML = renderInventory();
  showToast(id ? "Product updated" : "Product added", "✅");
}
function deleteProduct(id) {
  const p = products.find(x => x.id === id);
  if (!confirm("Delete this product? This can't be undone.")) return;
  products = products.filter(x => x.id !== id);
  logAudit(session.username, "Delete Product", p ? p.name : id, "");
  document.getElementById('view-body').innerHTML = renderInventory();
  showToast("Product deleted", "🗑️");
}

/* ============================================================
   PURCHASE ORDERS
============================================================ */
function renderPurchaseOrders() {
  return `
    <div class="card" style="padding:22px; margin-bottom:18px;">
      <h3 style="font-size:15.5px; margin-bottom:16px;">Create Purchase Order</h3>
      <div style="display:grid; grid-template-columns:1.4fr 1.2fr 0.8fr; gap:12px;">
        <div><label class="field-label">Product</label><select class="input" id="po-product">${products.map(p => `<option value="${p.id}">${p.name} (${p.stock} in stock)</option>`).join('')}</select></div>
        <div><label class="field-label">Supplier</label><input class="input" id="po-supplier" placeholder="e.g. BrightHome Supplies"></div>
        <div><label class="field-label">Qty to Order</label><input class="input" id="po-qty" type="number" min="1" value="50"></div>
      </div>
      <button class="btn btn-success" style="margin-top:14px;" onclick="createPO()">📥 Create Purchase Order</button>
    </div>
    <div class="card" style="padding:22px;">
      <h3 style="font-size:15.5px; margin-bottom:16px;">All Purchase Orders (${purchaseOrders.length})</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>PO #</th><th>Product</th><th>Supplier</th><th>Qty</th><th>Ordered</th><th>Status</th><th></th></tr></thead>
          <tbody id="po-tbody">${[...purchaseOrders].reverse().map(po => poRowHTML(po)).join('')}</tbody>
        </table>
      </div>
    </div>
  `;
}
function poRowHTML(po) {
  const product = products.find(p => p.id === po.productId);
  return `
    <tr>
      <td class="cell-strong cell-mono">${po.poNo}</td>
      <td>${product ? product.name : po.productId}</td>
      <td>${po.supplier}</td>
      <td class="cell-mono">${po.qty}</td>
      <td>${po.orderDate}</td>
      <td>${po.status === 'Received' ? `<span class="badge badge-success">✔ Received ${po.receivedDate}</span>` : `<span class="badge badge-warning">⏳ Ordered</span>`}</td>
      <td>${po.status === 'Ordered' ? `<button class="btn btn-primary btn-sm" onclick="receivePO('${po.poNo}')">Mark Received</button>` : ``}</td>
    </tr>`;
}
function createPO() {
  const productId = document.getElementById('po-product').value;
  const supplier = document.getElementById('po-supplier').value.trim();
  const qty = parseInt(document.getElementById('po-qty').value);
  if (!supplier) { showToast("Supplier name is required", "⚠️"); return; }
  if (!qty || qty <= 0) { showToast("Enter a quantity greater than 0", "⚠️"); return; }
  const po = { poNo: "PO" + (poCounter++), productId, supplier, qty, status: "Ordered", orderDate: daysFromToday(0), receivedDate: null };
  purchaseOrders.push(po);
  logAudit(session.username, "Create PO", po.poNo, `${qty} units from ${supplier}`);
  document.getElementById('view-body').innerHTML = renderPurchaseOrders();
  showToast(`Purchase order ${po.poNo} created`, "📥");
}
function receivePO(poNo) {
  const po = purchaseOrders.find(x => x.poNo === poNo);
  if (!po || po.status === 'Received') return;
  po.status = 'Received';
  po.receivedDate = daysFromToday(0);
  const product = products.find(p => p.id === po.productId);
  if (product) product.stock += po.qty;
  logAudit(session.username, "Receive PO", po.poNo, `+${po.qty} stock for ${product ? product.name : po.productId}`);
  document.getElementById('po-tbody').innerHTML = [...purchaseOrders].reverse().map(p => poRowHTML(p)).join('');
  refreshBell();
  showToast(`${po.poNo} received — stock updated`, "✅");
}

/* ============================================================
   DEMAND PREDICTOR (mock)
============================================================ */
function renderML() {
  return `
    <div class="card" style="padding:24px;">
      <div class="section-title-row">
        <h3 style="font-size:15.5px;">📈 Forecast Demand</h3>
        <select class="input" style="max-width:240px;" id="ml-product" onchange="renderForecast()">${products.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select>
      </div>
      <p style="font-size:12.5px; color:var(--muted); margin-bottom:6px;">Illustrative demo forecast — not a live model.</p>
      <div id="ml-forecast"></div>
    </div>
  `;
}
function renderForecast() {
  const sel = document.getElementById('ml-product');
  const id = sel ? sel.value : products[0].id;
  const p = products.find(x => x.id === id);
  const base = Math.max(4, Math.round(p.sold / 8));
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const vals = days.map((_, i) => Math.max(1, Math.round(base + Math.sin(i + p.id.length) * base * 0.35 + (i >= 5 ? base * 0.4 : 0))));
  const max = Math.max(...vals);
  document.getElementById('ml-forecast').innerHTML = `
    <div class="forecast-bars">${vals.map((v, i) => `<div class="fb-col"><div class="fb-val">${v}</div><div class="fb-bar" style="height:${(v / max) * 120 + 20}px;"></div><div class="fb-day">${days[i]}</div></div>`).join('')}</div>
    <div style="display:flex; gap:24px; margin-top:20px;">
      <div><div class="stat-label">Current Stock</div><div style="font-weight:700; font-family:var(--font-mono);">${p.stock}</div></div>
      <div><div class="stat-label">Predicted 7-Day Demand</div><div style="font-weight:700; font-family:var(--font-mono);">${vals.reduce((a, b) => a + b, 0)}</div></div>
      <div><div class="stat-label">Suggested Reorder</div><div style="font-weight:700; font-family:var(--font-mono); color:var(--primary-dark);">${Math.max(0, vals.reduce((a, b) => a + b, 0) - p.stock + LOW_STOCK_THRESHOLD)}</div></div>
    </div>
  `;
}

/* ============================================================
   MANAGE EMPLOYEES — password reset instead of plaintext peek
============================================================ */
function openPinGate(onSuccess) {
  showModal(`
    <div style="padding:32px; width:340px; text-align:center;">
      <div style="font-size:32px;">🔐</div>
      <h3 style="font-size:17px; margin-top:6px;">Enter Admin PIN</h3>
      <p style="font-size:12.5px; color:var(--muted); margin-top:6px; line-height:1.6;">This area manages employee logins — enter the 6-digit admin PIN to continue.</p>
      <input class="input mono" id="pin-input" maxlength="6" style="text-align:center; letter-spacing:6px; font-size:20px; margin-top:16px;" placeholder="••••••" onkeydown="if(event.key==='Enter')submitPin()">
      <div id="pin-error" style="color:var(--danger); font-size:12.5px; margin-top:8px; height:16px;"></div>
      <div style="display:flex; gap:10px; margin-top:10px;">
        <button class="btn btn-ghost" style="flex:1;" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" style="flex:1;" onclick="submitPin()">Unlock</button>
      </div>
    </div>
  `);
  window._pinSuccess = onSuccess;
  setTimeout(() => document.getElementById('pin-input')?.focus(), 50);
}
function submitPin() {
  const val = document.getElementById('pin-input').value.trim();
  if (val === ADMIN_PIN) { closeModal(); window._pinSuccess && window._pinSuccess(); }
  else { document.getElementById('pin-error').textContent = "Incorrect PIN. Please try again."; document.getElementById('pin-input').value = ''; document.getElementById('pin-input').focus(); }
}
function renderEmployees() {
  return `
    <div class="card" style="padding:22px; margin-bottom:18px;">
      <h3 style="font-size:15.5px; margin-bottom:16px;">Create New Employee Login</h3>
      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px;">
        <div><label class="field-label">Full Name</label><input class="input" id="ef-name" placeholder="e.g. Sokha Lim"></div>
        <div><label class="field-label">Username</label><input class="input" id="ef-username" placeholder="e.g. sokha.lim"></div>
        <div><label class="field-label">Password</label>
          <div class="pw-peek"><input class="input" id="ef-password" type="password" placeholder="min. 4 characters">
            <button class="eye-btn" onclick="const i=document.getElementById('ef-password'); i.type = i.type==='password'?'text':'password';">👁</button>
          </div>
        </div>
      </div>
      <div style="margin-top:12px; display:flex; align-items:center; gap:16px;">
        <span class="field-label" style="margin:0;">Role:</span>
        <label style="font-size:13px;"><input type="radio" name="ef-role" value="Employee" checked> Employee</label>
        <label style="font-size:13px;"><input type="radio" name="ef-role" value="Admin"> Admin</label>
      </div>
      <button class="btn btn-success" style="margin-top:16px;" onclick="createEmployee()">➕ Create Login</button>
    </div>
    <div class="card" style="padding:22px;">
      <h3 style="font-size:15.5px; margin-bottom:6px;">All Employee Accounts (${employees.length})</h3>
      <p style="font-size:12px; color:var(--muted); margin-bottom:16px;">🔒 Passwords are hashed — they can be reset, never viewed.</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Name</th><th>Username</th><th>Password</th><th>Role</th><th>Status</th><th></th></tr></thead>
          <tbody id="employee-tbody">${employees.map(e => employeeRowHTML(e)).join('')}</tbody>
        </table>
      </div>
    </div>
  `;
}
function employeeRowHTML(e) {
  return `
    <tr>
      <td class="cell-strong">${e.name}</td>
      <td style="color:var(--muted);">${e.username}</td>
      <td><div class="pw-peek">🔒<span class="pw-text">hashed</span></div></td>
      <td><span class="badge badge-standard">${e.role}</span></td>
      <td>${e.status === 'Active' ? `<span class="badge badge-success">● Active</span>` : `<span class="badge badge-muted">○ Suspended</span>`}</td>
      <td class="row-actions">
        <button class="btn btn-ghost btn-sm" onclick="openResetPassword('${e.id}')">Reset Password</button>
        <button class="btn btn-ghost btn-sm" onclick="toggleEmployeeStatus('${e.id}')">${e.status === 'Active' ? 'Suspend' : 'Reactivate'}</button>
        <button class="btn btn-sm" style="background:var(--danger-tint); color:#C23A52;" onclick="deleteEmployee('${e.id}')">🗑</button>
      </td>
    </tr>`;
}
function openResetPassword(id) {
  const e = employees.find(x => x.id === id);
  const generated = Math.random().toString(36).slice(-8);
  showModal(`
    <div style="padding:28px; width:360px;">
      <h3 style="font-size:17px;">Reset Password</h3>
      <p style="font-size:12.5px; color:var(--muted); margin-top:6px;">Set a new password for <b>${e.name}</b>. It'll only be shown once, right here — write it down or share it now.</p>
      <div class="form-row" style="margin-top:14px;"><label class="field-label">New Password</label><input class="input mono" id="rp-password" value="${generated}"></div>
      <div style="display:flex; gap:10px; margin-top:16px;">
        <button class="btn btn-ghost" style="flex:1;" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" style="flex:1;" onclick="confirmResetPassword('${id}')">Set New Password</button>
      </div>
    </div>
  `);
}
function confirmResetPassword(id) {
  const newPw = document.getElementById('rp-password').value.trim();
  if (newPw.length < 4) { showToast("Password must be at least 4 characters", "⚠️"); return; }
  const e = employees.find(x => x.id === id);
  e.passwordHash = hashPassword(newPw);
  logAudit(session.username, "Reset Password", e.name, "");
  closeModal();
  showToast(`Password reset for ${e.name}`, "✅");
}
function toggleEmployeeStatus(id) {
  const e = employees.find(x => x.id === id);
  e.status = e.status === 'Active' ? 'Suspended' : 'Active';
  logAudit(session.username, e.status === 'Active' ? 'Reactivate' : 'Suspend', e.name, "");
  document.getElementById('employee-tbody').innerHTML = employees.map(e => employeeRowHTML(e)).join('');
}
function deleteEmployee(id) {
  const e = employees.find(x => x.id === id);
  if (!confirm("Delete this login? This can't be undone.")) return;
  employees = employees.filter(x => x.id !== id);
  logAudit(session.username, "Delete Employee", e ? e.name : id, "");
  document.getElementById('view-body').innerHTML = renderEmployees();
}
function createEmployee() {
  const name = document.getElementById('ef-name').value.trim();
  const username = document.getElementById('ef-username').value.trim();
  const password = document.getElementById('ef-password').value.trim();
  const role = document.querySelector('input[name="ef-role"]:checked').value;
  if (!name) { showToast("Full name is required", "⚠️"); return; }
  if (username.length < 3) { showToast("Username must be at least 3 characters", "⚠️"); return; }
  if (password.length < 4) { showToast("Password must be at least 4 characters", "⚠️"); return; }
  const taken = employees.some(e => e.username.toLowerCase() === username.toLowerCase()) || Object.values(CREDENTIALS).some(c => c.username.toLowerCase() === username.toLowerCase());
  if (taken) { showToast(`Username '${username}' is already in use`, "⚠️"); return; }
  const nextNum = employees.length ? Math.max(...employees.map(e => parseInt(e.id.slice(1)))) + 1 : 1;
  const emp = { id: 'E' + String(nextNum).padStart(4, '0'), name, username, passwordHash: hashPassword(password), role, status: 'Active', created: daysFromToday(0) };
  employees.push(emp);
  logAudit(session.username, "Create Employee", name, `${role} login '${username}'`);
  document.getElementById('view-body').innerHTML = renderEmployees();
  showToast(`Login created for ${name}`, "✅");
}

/* ============================================================
   AUDIT LOG
============================================================ */
function renderAudit() {
  return `
    <div class="card" style="padding:22px;">
      <h3 style="font-size:15.5px; margin-bottom:4px;">Recent Activity</h3>
      <p style="font-size:12.5px; color:var(--muted); margin-bottom:14px;">Every price change, refund, employee edit and login — newest first.</p>
      <div>
        ${auditLog.slice(0, 80).map(a => `
          <div class="audit-row">
            <div class="audit-ic">${auditIcon(a.action)}</div>
            <div style="flex:1;">
              <div><b>${a.user}</b> — ${a.action} <span style="color:var(--ink-soft);">${a.target}</span></div>
              ${a.details ? `<div class="audit-meta">${a.details}</div>` : ``}
            </div>
            <div class="audit-meta mono" style="white-space:nowrap;">${a.ts}</div>
          </div>`).join('') || `<div class="empty-state"><div class="es-ic">🗒️</div>No activity recorded yet.</div>`}
      </div>
    </div>
  `;
}
function auditIcon(action) {
  const map = { "Sale": "🧾", "Refund": "↩️", "Add Product": "➕", "Edit Product": "✏️", "Delete Product": "🗑️", "Create Employee": "👤", "Reset Password": "🔑", "Suspend": "⏸️", "Reactivate": "▶️", "Delete Employee": "🗑️", "Create PO": "📥", "Receive PO": "✅", "Login": "🔓", "Logout": "🔒", "Seed": "🌱" };
  return map[action] || "•";
}

/* ============================================================
   MODAL / TOAST HELPERS
============================================================ */
function showModal(innerHTML) {
  document.getElementById('modal-root').innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeModal()"><div class="modal-box">${innerHTML}</div></div>`;
}
function closeModal() { document.getElementById('modal-root').innerHTML = ''; }
function showToast(msg, icon) {
  const root = document.getElementById('toast-root');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>${icon || 'ℹ️'}</span><span>${msg}</span>`;
  root.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}
function toggleTheme() {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  document.body.setAttribute('data-theme', next);
  document.getElementById('theme-toggle-btn').textContent = isDark ? '🌙' : '☀️';
  try { localStorage.setItem('retailpro-theme', next); } catch (e) {}
}
(function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('retailpro-theme'); } catch (e) {}
  if (saved === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = '☀️';
  }
})();
