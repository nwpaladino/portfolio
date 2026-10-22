/* Shared header, footer, cart and page rendering for The Food (Kim)ist.
   Each HTML page sets <body data-page="..."> and this script fills it in. */
(function () {
  "use strict";

  const S = window.SITE, P = window.PRODUCTS, C = window.CATEGORIES;
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + Number(n).toFixed(2);
  const priceLabel = (p) => (p.price > 0 ? money(p.price) : "Quote on request");
  const param = (k) => new URLSearchParams(location.search).get(k);
  const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  /* ---------- Drawn macaron (used when a product has no photo) ---------- */
  function macaronSVG([shell, fill] = ["#a3dcae", "#fff"]) {
    return `<svg viewBox="0 0 200 150" aria-hidden="true">
      <ellipse cx="100" cy="136" rx="74" ry="8" fill="#000" opacity=".06"/>
      <path d="M22 92 Q22 120 100 122 Q178 120 178 92 Z" fill="${shell}"/>
      <path d="M22 92 Q100 100 178 92" stroke="#000" stroke-opacity=".08" stroke-width="3" fill="none"/>
      <rect x="26" y="74" width="148" height="20" rx="10" fill="${fill}"/>
      <path d="M24 78 Q24 32 100 30 Q176 32 176 78 Q100 86 24 78 Z" fill="${shell}"/>
      <path d="M24 78 Q100 86 176 78 L176 84 Q100 92 24 84 Z" fill="${shell}" style="filter:brightness(.92)"/>
      <ellipse cx="72" cy="48" rx="26" ry="7" fill="#fff" opacity=".35" transform="rotate(-10 72 48)"/>
    </svg>`;
  }
  const visual = (item) => item.image
    ? `<img src="${esc(item.image)}" alt="${esc(item.name || item.title)}" loading="lazy">`
    : macaronSVG(item.colors);

  /* ---------- Cart (stored in this browser only) ---------- */
  const CART_KEY = "fk_cart_v1";
  const cart = {
    read() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } },
    write(items) { try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch {} updateCount(); },
    add(id, qty, option) {
      const items = cart.read();
      const hit = items.find((i) => i.id === id && i.option === option);
      if (hit) hit.qty += qty; else items.push({ id, qty, option });
      cart.write(items);
    },
    count() { return cart.read().reduce((n, i) => n + i.qty, 0); },
  };
  function updateCount() { document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = cart.count())); }

  function toast(html) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = html; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 3200);
  }

  /* ---------- Header & footer ---------- */
  const icons = {
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    cart: '<svg viewBox="0 0 28 24" fill="currentColor"><path d="M0 1.5h4.2l3.3 13.2h15.2l3.3-10.2H7.4l-.6-2.4h22L24.6 17H5.6L2.3 3.9H0z"/><circle cx="9" cy="21" r="2.2"/><circle cx="21.5" cy="21" r="2.2"/></svg>',
  };

  function header(active) {
    const nav = [["index.html", "Home", "home"], ["macarons.html", "Macarons", "macarons"], ["blog.html", "Blog", "blog"], ["about.html", "About", "about"]];
    return `
    <div class="header-row">
      <div class="social">
        <a href="${esc(S.instagram)}" aria-label="Instagram" target="_blank" rel="noopener">${icons.ig}</a>
        <a href="${esc(S.facebook)}" aria-label="Facebook" target="_blank" rel="noopener">${icons.fb}</a>
        <a href="mailto:${esc(S.email)}" aria-label="Email">${icons.link}</a>
      </div>
      <a class="logo" href="index.html" aria-label="${esc(S.name)} home"><img src="assets/img/logo.png" alt="${esc(S.name)}"></a>
      <div class="header-actions">
        <a class="login-link" href="login.html">Login</a>
        <a class="cart-link" href="cart.html" aria-label="Cart">${icons.cart}<span data-cart-count>0</span></a>
        <a class="btn-order" href="macarons.html">Order Macarons</a>
        <button class="menu-toggle" aria-label="Menu" aria-expanded="false">Menu</button>
      </div>
    </div>
    <nav class="main-nav" aria-label="Main">
      ${nav.map(([h, t, k]) => `<a href="${h}"${k === active ? ' class="active" aria-current="page"' : ""}>${t}</a>`).join("")}
      <a class="mobile-only" href="login.html">Login</a>
    </nav>`;
  }

  function footer() {
    return `<nav>
      <a href="macarons.html">Macarons</a><a href="blog.html">Blog</a><a href="about.html">About</a>
      <a href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a><a href="mailto:${esc(S.email)}">Contact</a>
    </nav>© ${new Date().getFullYear()} ${esc(S.name)} · ${esc(S.tagline)}`;
  }

  /* ---------- Shared pieces ---------- */
  const productCard = (p) => `
    <a class="card" href="product.html?id=${encodeURIComponent(p.id)}">
      <div class="thumb">${visual(p)}${p.soldOut ? '<span class="badge sold">Sold Out</span>' : p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}</div>
      <h3>${esc(p.name)}</h3>
      <div class="price">${priceLabel(p)}</div>
    </a>`;

  const postCover = (post) => post.image ? `<img src="${esc(post.image)}" alt="" loading="lazy">` : macaronSVG(post.colors);

  function newsletterForm(form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // TODO: connect to Mailchimp / Buttondown / Formspree. Not wired yet.
      $(".form-note", form.parentElement).textContent = "Thanks! You're on the list.";
      form.reset();
    });
  }

  /* ---------- Pages ---------- */
  const pages = {
    home() {
      newsletterForm($("#newsletter"));
    },

    macarons() {
      const grid = $("#grid"), filters = $("#filters");
      const cats = [["all", "All"], ...Object.entries(C)];
      let current = param("category") || "all";
      filters.innerHTML = cats.map(([k, v]) => `<button data-cat="${k}">${esc(v)}</button>`).join("");
      function draw() {
        filters.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.cat === current));
        grid.innerHTML = P.filter((p) => current === "all" || p.category === current).map(productCard).join("");
      }
      filters.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        current = b.dataset.cat;
        history.replaceState(null, "", current === "all" ? "macarons.html" : `macarons.html?category=${current}`);
        draw();
      });
      draw();
    },

    product() {
      const p = P.find((x) => x.id === param("id"));
      const root = $("#product");
      if (!p) { root.innerHTML = `<div class="empty"><h1>Product not found</h1><p><a class="btn" href="macarons.html">Back to the shop</a></p></div>`; return; }
      document.title = `${p.name} — ${S.name}`;
      const choices = p.options ? (p.options.choices || window.FLAVORS) : null;
      root.innerHTML = `
        <div class="breadcrumb"><a href="macarons.html">Macarons</a> / <a href="macarons.html?category=${p.category}">${esc(C[p.category])}</a> / ${esc(p.name)}</div>
        <div class="product">
          <div class="gallery">${visual(p)}</div>
          <div>
            <h1>${esc(p.name)}</h1>
            <div class="price">${priceLabel(p)}</div>
            <div class="desc"><p>${esc(p.description)}</p></div>
            <form id="add-form">
              ${choices ? `<div class="field"><label for="opt">${esc(p.options.label)}</label><select id="opt">${choices.map((c) => `<option>${esc(c)}</option>`).join("")}</select></div>` : ""}
              <div class="field"><label for="qty">Quantity</label><input id="qty" type="number" min="1" max="50" value="1"></div>
              <button class="btn" type="submit" ${p.soldOut ? "disabled" : ""}>${p.soldOut ? "Sold Out" : p.price > 0 ? "Add to Cart" : "Request a Quote"}</button>
            </form>
            ${p.details ? `<div class="details"><details open><summary>Details</summary><ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></details>
              <details><summary>Pickup &amp; Delivery</summary><p>${esc(S.pickup)}</p></details></div>` : ""}
          </div>
        </div>`;
      $("#add-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const qty = Math.max(1, Math.min(50, parseInt($("#qty").value, 10) || 1));
        const opt = $("#opt") ? $("#opt").value : null;
        cart.add(p.id, qty, opt);
        toast(`Added to cart <a href="cart.html">View cart</a>`);
      });
      const related = P.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
      if (related.length) $("#related").innerHTML = `<h2>You may also like</h2><div class="grid">${related.map(productCard).join("")}</div>`;
    },

    cart() {
      const root = $("#cart");
      function draw() {
        const items = cart.read().map((i) => ({ ...i, p: P.find((x) => x.id === i.id) })).filter((i) => i.p);
        if (!items.length) { root.innerHTML = `<div class="empty"><p>You have nothing in your shopping cart.</p><a class="btn" href="macarons.html">Continue Shopping</a></div>`; return; }
        const subtotal = items.reduce((s, i) => s + i.p.price * i.qty, 0);
        root.innerHTML = `
          <table class="cart-table">
            <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th></th></tr></thead>
            <tbody>${items.map((i, n) => `
              <tr>
                <td><div class="cart-item"><div class="mini">${visual(i.p)}</div><div><a href="product.html?id=${i.p.id}">${esc(i.p.name)}</a>${i.option ? `<small>${esc(i.option)}</small>` : ""}</div></div></td>
                <td><input type="number" min="1" max="50" value="${i.qty}" data-qty="${n}" aria-label="Quantity" style="width:72px;padding:8px 10px"></td>
                <td>${i.p.price > 0 ? money(i.p.price * i.qty) : "Quote"}</td>
                <td><button class="remove" data-remove="${n}">Remove</button></td>
              </tr>`).join("")}</tbody>
          </table>
          <div class="cart-summary">
            <div class="row total"><span>Subtotal</span><span>${money(subtotal)}</span></div>
            <div class="notice">Online checkout is coming soon. To place an order, email <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>.</div>
            <button class="btn" style="width:100%" id="checkout">Checkout</button>
          </div>`;
      }
      root.addEventListener("click", (e) => {
        const r = e.target.closest("[data-remove]");
        if (r) { const items = cart.read(); items.splice(+r.dataset.remove, 1); cart.write(items); draw(); }
        if (e.target.id === "checkout") {
          const items = cart.read().map((i) => { const p = P.find((x) => x.id === i.id); return p ? `${i.qty} × ${p.name}${i.option ? " (" + i.option + ")" : ""}` : ""; }).filter(Boolean);
          location.href = `mailto:${S.email}?subject=${encodeURIComponent("Macaron order")}&body=${encodeURIComponent("Hi! I'd like to order:\n\n" + items.join("\n") + "\n\nPickup/delivery date:\nName:\nPhone:\n")}`;
        }
      });
      root.addEventListener("change", (e) => {
        const q = e.target.closest("[data-qty]"); if (!q) return;
        const items = cart.read(); items[+q.dataset.qty].qty = Math.max(1, Math.min(50, parseInt(q.value, 10) || 1)); cart.write(items); draw();
      });
      draw();
    },

    blog() {
      $("#posts").innerHTML = window.POSTS.map((post) => `
        <a class="post-card" href="post.html?slug=${encodeURIComponent(post.slug)}">
          <div class="cover" style="background:${post.image ? "var(--soft)" : "linear-gradient(135deg,#eef9f3,#d4f0e2)"}">${postCover(post)}</div>
          <div class="meta">${fmtDate(post.date)}</div>
          <h2>${esc(post.title)}</h2>
          <p>${esc(post.excerpt)}</p>
          <span class="read-more">Read more</span>
        </a>`).join("");
    },

    post() {
      const post = window.POSTS.find((x) => x.slug === param("slug"));
      const root = $("#article");
      if (!post) { root.innerHTML = `<h1>Post not found</h1><p><a href="blog.html">Back to the blog</a></p>`; return; }
      document.title = `${post.title} — ${S.name}`;
      root.innerHTML = `
        <a class="back" href="blog.html">← All posts</a>
        <div class="meta">${fmtDate(post.date)}</div>
        <h1>${esc(post.title)}</h1>
        <div class="cover" style="background:${post.image ? "var(--soft)" : "linear-gradient(135deg,#eef9f3,#d4f0e2)"}">${postCover(post)}</div>
        ${post.body.map((p) => `<p>${esc(p)}</p>`).join("")}`;
    },

    about() {
      const a = window.ABOUT;
      $("#about").innerHTML = `
        <div class="portrait">${a.image ? `<img src="${esc(a.image)}" alt="">` : macaronSVG()}</div>
        <div><h1>${esc(a.heading)}</h1>${a.body.map((p) => `<p>${esc(p)}</p>`).join("")}
        <p><a class="btn" href="macarons.html">Order Macarons</a></p></div>`;
    },

    login() {
      $("#login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        $(".form-note").textContent = "Customer accounts aren't available yet.";
      });
    },
  };

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    const h = document.createElement("header"); h.className = "site-header"; h.innerHTML = header(page);
    document.body.prepend(h);
    const f = document.createElement("footer"); f.className = "site-footer"; f.innerHTML = footer();
    document.body.appendChild(f);
    const toggle = $(".menu-toggle"), nav = $(".main-nav");
    toggle.addEventListener("click", () => { const o = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
    updateCount();
    if (pages[page]) pages[page]();
  });
})();
