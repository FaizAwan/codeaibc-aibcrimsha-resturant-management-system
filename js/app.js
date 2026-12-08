// Spice Garden main script: menu rendering, deals, filters, cart, reservation, UI effects.
(function () {
  "use strict";

  const CART_KEY = "spiceGarden.cart";
  const RESERVE_KEY = "spiceGarden.reservations";
  const CURRENCY = "Rs";

  // Asian cuisine banner text for each filter.
  const ASIAN_INFO = {
    japanese: {
      title: "Japanese Kitchen",
      desc: "Fresh sushi rolled to order, rich tonkotsu ramen, crisp tempura and teriyaki glazed over live flame."
    },
    chinese: {
      title: "Chinese Wok",
      desc: "Hand-folded dumplings, wok-tossed noodles and fiery Szechuan classics, cooked fast over high heat."
    },
    asian: {
      title: "Japanese & Chinese",
      desc: "Fresh sushi, sizzling teppanyaki, hand-folded dumplings and wok-tossed classics, cooked to order by our Asian chef."
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- Storage helpers ----------
  const load = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  };
  const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  // Cart lines look like { id, qty }. Deal ids start with "deal" and are looked up in DEALS.
  let cart = load(CART_KEY, []);
  const formatPrice = (n) => `${CURRENCY} ${n.toLocaleString("en-PK")}`;

  // Returns a unified product (menu item or deal) so the cart can handle both.
  function findProduct(id) {
    if (String(id).startsWith("deal")) {
      const deal = window.DEALS.find((d) => d.id === id);
      if (!deal) return null;
      return { id: deal.id, name: deal.name, price: deal.price, isDeal: true };
    }
    return window.MENU_ITEMS.find((i) => i.id === id) || null;
  }

  // Shared photo block: real image when available, coloured icon as the fallback.
  // onerror swaps the broken image out for the icon so the layout never breaks.
  function mediaHtml(item, cls) {
    const fallback = `<i class="fa-solid ${item.icon}"></i>`;
    if (!item.image) return `<div class="${cls} ${item.color || ""}">${fallback}</div>`;
    return `
      <div class="${cls} ${item.color || ""}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy"
             onerror="this.parentNode.classList.add('no-photo');this.remove();" />
        <span class="media-fallback">${fallback}</span>
      </div>`;
  }

  // Sweetness tag: shows 1 to 3 small sugar icons on dessert and mithai items.
  function sweetHtml(item) {
    if (!item.sweetness) return "";
    const level = ["", "Lightly sweet", "Sweet", "Very sweet"][item.sweetness];
    const icons = Array.from({ length: item.sweetness }, () => '<i class="fa-solid fa-candy-cane"></i>').join("");
    return `<span class="tag sweet" title="${level}">${icons} ${level}</span>`;
  }

  // Asian tag: shows a small cuisine label on Japanese and Chinese dishes.
  function cuisineHtml(item) {
    if (!item.cuisine) return "";
    const label = item.cuisine === "japanese" ? "Japanese" : "Chinese";
    return `<span class="tag asian">${label}</span>`;
  }

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // ---------- Deals rendering ----------
  function renderDeals() {
    const grid = $("#dealsGrid");
    if (!window.DEALS || !window.DEALS.length) {
      grid.innerHTML = "";
      return;
    }
    grid.innerHTML = window.DEALS.map(
      (deal, idx) => {
        const names = deal.items
          .map((id) => window.MENU_ITEMS.find((i) => i.id === id))
          .filter(Boolean)
          .map((i) => i.name);
        const saving = deal.oldPrice - deal.price;
        return `
        <article class="deal-card" data-aos="fade-up" data-aos-delay="${(idx % 3) * 90}">
          ${mediaHtml(deal, "deal-img")}
          <span class="deal-badge">${escapeHtml(deal.badge)}</span>
          <div class="deal-body">
            <span class="deal-tagline">${escapeHtml(deal.tagline)}</span>
            <h4>${escapeHtml(deal.name)}</h4>
            <p>${escapeHtml(deal.desc)}</p>
            <ul class="deal-items">
              ${names.slice(0, 4).map((n) => `<li><i class="fa-solid fa-check"></i> ${escapeHtml(n)}</li>`).join("")}
            </ul>
            <div class="deal-price-row">
              <div>
                <span class="old-price">${formatPrice(deal.oldPrice)}</span>
                <span class="deal-price">${formatPrice(deal.price)}</span>
              </div>
              <span class="save-tag">Save ${formatPrice(saving)}</span>
            </div>
            <button class="btn btn-primary btn-block" data-add="${deal.id}">
              <i class="fa-solid fa-plus"></i> Add deal to order
            </button>
          </div>
        </article>`;
      }
    ).join("");
  }

  // ---------- Menu rendering ----------
  // "asian" shows both Japanese and Chinese items. Other filters match the category.
  function matchesFilter(item, filter) {
    if (filter === "all") return true;
    if (filter === "asian") return item.cuisine === "japanese" || item.cuisine === "chinese";
    if (filter === "japanese" || filter === "chinese") return item.cuisine === filter;
    return item.category === filter;
  }

  function renderMenu(filter = "all") {
    const grid = $("#menuGrid");
    const items = window.MENU_ITEMS.filter((i) => matchesFilter(i, filter));
    grid.innerHTML = items
      .map(
        (item, idx) => `
        <article class="dish" data-aos="fade-up" data-aos-delay="${(idx % 4) * 80}">
          ${mediaHtml(item, "dish-img")}
          <div class="dish-body">
            <div class="dish-top">
              <h4>${escapeHtml(item.name)}</h4>
              <span class="dish-price">${formatPrice(item.price)}</span>
            </div>
            <p>${escapeHtml(item.desc)}</p>
            <div class="dish-tags">
              ${item.veg ? '<span class="tag">Vegetarian</span>' : '<span class="tag">Non-veg</span>'}
              ${item.spicy ? '<span class="tag spicy"><i class="fa-solid fa-pepper-hot"></i> Spicy</span>' : ""}
              ${sweetHtml(item)}
              ${cuisineHtml(item)}
            </div>
            <button class="btn btn-primary btn-small" data-add="${item.id}">
              <i class="fa-solid fa-plus"></i> Add to order
            </button>
          </div>
        </article>`
      )
      .join("");
  }

  // Shows the Japanese / Chinese banner only for Asian filters.
  function renderAsianBanner(filter) {
    const banner = $("#asianBanner");
    const info = ASIAN_INFO[filter];
    if (!info) {
      banner.hidden = true;
      return;
    }
    $("#asianTitle").textContent = info.title;
    $("#asianDesc").textContent = info.desc;
    banner.hidden = false;
  }

  // ---------- Cart ----------
  function addToCart(id) {
    const product = findProduct(id);
    if (!product) return;
    const line = cart.find((l) => l.id === id);
    if (line) line.qty += 1;
    else cart.push({ id, qty: 1 });
    persistCart();
    toast(`${product.name} added to your order`);
    const btn = $(`[data-add="${id}"]`);
    if (btn) {
      btn.classList.add("added");
      setTimeout(() => btn.classList.remove("added"), 600);
    }
  }

  function changeQty(id, delta) {
    const line = cart.find((l) => l.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) cart = cart.filter((l) => l.id !== id);
    persistCart();
  }

  function cartTotals() {
    let count = 0;
    let total = 0;
    cart.forEach((l) => {
      const product = findProduct(l.id);
      if (!product) return;
      count += l.qty;
      total += product.price * l.qty;
    });
    return { count, total };
  }

  function persistCart() {
    save(CART_KEY, cart);
    renderCart();
  }

  function renderCart() {
    const list = $("#cartItems");
    const { count, total } = cartTotals();
    $("#cartCount").textContent = count;
    $("#cartTotal").textContent = formatPrice(total);

    if (!cart.length) {
      list.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><p>Your order is empty.<br />Add something delicious.</p></div>`;
      return;
    }

    list.innerHTML = cart
      .map((l) => {
        const product = findProduct(l.id);
        if (!product) return "";
        return `
          <div class="cart-item">
            <div>
              <h5>${escapeHtml(product.name)}${product.isDeal ? ' <span class="cart-deal-tag">Deal</span>' : ""}</h5>
              <div class="price">${formatPrice(product.price)}</div>
            </div>
            <div class="qty">
              <button data-dec="${l.id}" aria-label="Decrease">&minus;</button>
              <span>${l.qty}</span>
              <button data-inc="${l.id}" aria-label="Increase">+</button>
            </div>
          </div>`;
      })
      .join("");
  }

  function openCart(open) {
    $("#cartDrawer").classList.toggle("open", open);
    $("#cartOverlay").classList.toggle("open", open);
    $("#cartDrawer").setAttribute("aria-hidden", String(!open));
  }

  // ---------- Reservation ----------
  function setupReservation() {
    const form = $("#reserveForm");
    const msg = $("#reserveMsg");
    const dateInput = $("#rDate");
    dateInput.min = new Date().toISOString().split("T")[0];

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      $$("input, select", form).forEach((field) => {
        const wrap = field.closest(".field");
        const ok = field.hasAttribute("required") ? field.value.trim() !== "" : true;
        wrap.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      });

      if (!valid) {
        msg.textContent = "Please fill in all the required fields.";
        msg.style.color = "var(--chili)";
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      data.id = Date.now();
      data.createdAt = new Date().toISOString();
      const list = load(RESERVE_KEY, []);
      list.push(data);
      save(RESERVE_KEY, list);

      msg.style.color = "var(--herb)";
      msg.textContent = `Thank you, ${data.name}! Your table for ${data.guests} on ${data.date} at ${data.time} is requested.`;
      form.reset();
      dateInput.min = new Date().toISOString().split("T")[0];
    });

    $$("input, select", form).forEach((field) =>
      field.addEventListener("input", () => field.closest(".field").classList.remove("invalid"))
    );
  }

  // ---------- Init ----------
  function init() {
    if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60 });

    $("#year").textContent = new Date().getFullYear();

    renderDeals();
    renderMenu();
    renderCart();
    setupReservation();

    // Navbar on scroll
    const navbar = $("#navbar");
    const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile menu
    const navLinks = $("#navLinks");
    $("#menuToggle").addEventListener("click", () => navLinks.classList.toggle("open"));
    $$("#navLinks a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

    // Filters
    $("#filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderMenu(btn.dataset.filter);
      renderAsianBanner(btn.dataset.filter);
      if (window.AOS) setTimeout(() => AOS.refreshHard(), 50);
    });

    // Add to cart for both menu items and deals (event delegation)
    document.body.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (btn) addToCart(btn.dataset.add);
    });

    // Cart quantity controls
    $("#cartItems").addEventListener("click", (e) => {
      const inc = e.target.closest("[data-inc]");
      const dec = e.target.closest("[data-dec]");
      if (inc) changeQty(inc.dataset.inc, 1);
      if (dec) changeQty(dec.dataset.dec, -1);
    });

    // Cart drawer open/close
    $("#cartToggle").addEventListener("click", () => openCart(true));
    $("#cartClose").addEventListener("click", () => openCart(false));
    $("#cartOverlay").addEventListener("click", () => openCart(false));

    $("#clearCart").addEventListener("click", () => {
      cart = [];
      persistCart();
      toast("Order cleared");
    });

    $("#checkoutBtn").addEventListener("click", () => {
      if (!cart.length) {
        toast("Add some dishes first");
        return;
      }
      const { count, total } = cartTotals();
      cart = [];
      persistCart();
      openCart(false);
      toast(`Order placed: ${count} item(s), ${formatPrice(total)}. Thank you!`);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();