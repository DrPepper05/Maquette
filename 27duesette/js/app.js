// Shared chrome (header, footer, bag drawer) and bag state for both pages.
(() => {
  const P = window.PRODUCTS;
  const byId = (id) => P.find((p) => p.id === id);
  const KEY = "duesette-bag";

  const bagIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`;

  // ---------- Header ----------
  document.body.insertAdjacentHTML("afterbegin", `
    <a class="sr-only" href="#main">Sari la conținut</a>
    <div class="announce">Livrare gratuită pentru comenzile de peste 400 lei</div>
    <header class="site-header">
      <div class="wrap">
        <div>
          <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Meniu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>
          </button>
          <nav class="nav" id="nav" aria-label="Principal">
            <a href="index.html#colectie">Colecția</a>
            <a href="index.html#pe-masura">Pe măsuri</a>
            <a href="index.html#lookbook">Lookbook</a>
          </nav>
        </div>
        <a class="wordmark" href="index.html" aria-label="27. Duesette, pagina principală">
          <span class="n">27.</span><span class="w">Duesette</span>
        </a>
        <div class="header-actions">
          <button class="bag-btn" data-open-bag aria-label="Coșul tău">
            ${bagIcon}<span class="lbl">Coș</span><span class="bag-count" aria-live="polite">0</span>
          </button>
        </div>
      </div>
    </header>`);

  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

  // ---------- Footer ----------
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <div class="wrap">
        <div class="cols">
          <div class="footer-brand">
            <a class="wordmark" href="index.html"><span class="n">27.</span><span class="w">Duesette</span></a>
            <p>Corsete structurate, croite la comandă în România.</p>
          </div>
          <div>
            <h3>Magazin</h3>
            <ul><li><a href="index.html#colectie">Toate corsetele</a></li><li><a href="index.html#pe-masura">Comandă pe măsuri</a></li><li><a href="index.html#lookbook">Lookbook</a></li></ul>
          </div>
          <div>
            <h3>Ajutor</h3>
            <ul><li><a href="#">Ghid de mărimi</a></li><li><a href="#">Livrare și retur</a></li><li><a href="#">Întreținere</a></li></ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul><li><a href="https://instagram.com/27.duesette" target="_blank" rel="noopener">Instagram @27.duesette</a></li><li><a href="#">Scrie-ne pe DM</a></li></ul>
          </div>
        </div>
        <div class="legal"><span>© ${new Date().getFullYear()} 27. Duesette</span><span>Termeni · Confidențialitate · ANPC</span></div>
      </div>
    </footer>
    <div class="drawer-backdrop" data-close-bag></div>
    <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="bag-title" inert>
      <header><h2 id="bag-title">Coșul tău</h2><button class="dialog-close" data-close-bag aria-label="Închide coșul">×</button></header>
      <div class="items"></div>
      <footer hidden>
        <div class="total"><span>Subtotal</span><strong class="sub"></strong></div>
        <p class="note">Livrarea se calculează la pasul următor.</p>
        <button class="btn btn-solid" data-checkout>Finalizează comanda</button>
      </footer>
    </aside>`);

  // ---------- Bag ----------
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  let bag = load();
  const save = () => { localStorage.setItem(KEY, JSON.stringify(bag)); render(); };

  const drawer = document.querySelector(".drawer");
  const itemsEl = drawer.querySelector(".items");
  const foot = drawer.querySelector("footer");
  let lastFocus = null;

  function render() {
    const count = bag.reduce((n, i) => n + i.qty, 0);
    document.querySelectorAll(".bag-count").forEach((el) => (el.textContent = count));
    if (!bag.length) {
      itemsEl.innerHTML = `<div class="empty"><p>Coșul e gol deocamdată.</p><a class="btn btn-ghost" href="index.html#colectie" data-close-bag>Vezi colecția</a></div>`;
      foot.hidden = true;
      return;
    }
    itemsEl.innerHTML = bag.map((i, idx) => {
      const p = byId(i.id);
      return `<div class="line-item">
        <img src="${p.img}" alt="">
        <div>
          <div class="nm">${p.name}</div>
          <div class="opt">${p.color} · ${i.size}</div>
          <div class="qty" role="group" aria-label="Cantitate ${p.name}">
            <button data-dec="${idx}" aria-label="Scade cantitatea">−</button><span>${i.qty}</span><button data-inc="${idx}" aria-label="Crește cantitatea">+</button>
          </div>
        </div>
        <div style="display:grid;justify-items:end;gap:.5rem">
          <span>${formatLei(p.price * i.qty)}</span>
          <button class="rm" data-rm="${idx}">Elimină</button>
        </div>
      </div>`;
    }).join("");
    foot.hidden = false;
    foot.querySelector(".sub").textContent = formatLei(bag.reduce((s, i) => s + byId(i.id).price * i.qty, 0));
  }

  function openBag() {
    lastFocus = document.activeElement;
    document.body.classList.add("bag-open");
    drawer.inert = false;
    drawer.querySelector(".dialog-close").focus();
  }
  function closeBag() {
    document.body.classList.remove("bag-open");
    drawer.inert = true;
    lastFocus?.focus();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open-bag],[data-close-bag],[data-inc],[data-dec],[data-rm],[data-checkout]");
    if (!t) return;
    if (t.hasAttribute("data-open-bag")) openBag();
    else if (t.hasAttribute("data-close-bag")) closeBag();
    else if (t.dataset.inc) { bag[+t.dataset.inc].qty++; save(); }
    else if (t.dataset.dec) { const i = bag[+t.dataset.dec]; i.qty > 1 ? i.qty-- : bag.splice(+t.dataset.dec, 1); save(); }
    else if (t.dataset.rm) { bag.splice(+t.dataset.rm, 1); save(); }
    else if (t.hasAttribute("data-checkout")) { t.textContent = "Checkout-ul nu e activ în demo"; }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("bag-open")) closeBag(); });

  window.Bag = {
    add(id, size, qty = 1) {
      const hit = bag.find((i) => i.id === id && i.size === size);
      hit ? (hit.qty += qty) : bag.push({ id, size, qty });
      save();
      openBag();
    },
  };

  // ---------- Product card markup ----------
  window.cardHTML = (p) => `
    <a class="card" href="product.html?id=${p.id}" data-family="${p.family}">
      <div class="card-media">
        <img src="${p.img}" alt="Corset ${p.name}, ${p.color.toLowerCase()}" loading="lazy">
        ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ""}
      </div>
      <div class="card-body">
        <span class="card-name">${p.name}</span>
        <span class="card-price">${formatLei(p.price)}</span>
        <span class="card-meta"><span class="dot" style="background:${p.swatch}"></span>${p.color}</span>
      </div>
    </a>`;

  render();
})();
