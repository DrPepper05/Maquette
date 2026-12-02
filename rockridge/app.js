/* Rockridge magazin — catalog, coș, comandă (fără backend: comanda se salvează local) */
(() => {
  const A = "assets/";
  const RACK_GALLERY = ["raft-complet.jpg", "detaliu-logo.jpg", "detaliu-suruburi.jpg"];

  const racks = [
    { id: "hilux", model: "Hilux", name: "Platformă Rockridge Hilux", fit: "Toyota Hilux Mk7, 2005–2015, cabină dublă", price: 4390, size: "142 × 128 cm", weight: 24 },
    { id: "landcruiser", model: "Land Cruiser", name: "Platformă Rockridge Land Cruiser", fit: "Toyota Land Cruiser J120 / J150, 2003–2023", price: 4890, size: "188 × 128 cm", weight: 31 },
    { id: "pathfinder", model: "Pathfinder", name: "Platformă Rockridge Pathfinder", fit: "Nissan Pathfinder R51, 2005–2014", price: 4490, size: "172 × 126 cm", weight: 28 },
    { id: "discovery2", model: "Discovery 2", name: "Platformă Rockridge Discovery 2", fit: "Land Rover Discovery 2, 1998–2004, prindere în jgheab", price: 4690, size: "196 × 130 cm", weight: 33 },
    { id: "amarok", model: "Amarok", name: "Platformă Rockridge Amarok", fit: "Volkswagen Amarok, 2010–2022, cabină dublă", price: 4390, size: "142 × 132 cm", weight: 24 },
    { id: "t3", model: "Transporter T3", name: "Platformă Rockridge Transporter T3", fit: "Volkswagen T3, 1979–1992, prindere în jgheab", price: 4990, size: "220 × 134 cm", weight: 36 },
    { id: "raptor", model: "Ranger Raptor", name: "Platformă Rockridge Ranger Raptor", fit: "Ford Ranger Raptor, 2019–prezent", price: 4590, size: "146 × 132 cm", weight: 25 },
  ].map(r => ({ ...r, kind: "rack", img: "raft-complet.jpg",
    desc: `Platformă cu deflector frontal integrat și traverse din aluminiu cu canal în T. Dimensiuni ${r.size}, ${r.weight} kg. Se prinde în punctele originale, cu tot setul de picioare și șuruburi inclus.` }));

  const accessories = [
    { id: "led", name: "Suport bară LED frontală", fit: "Pentru bare de 32–42″, prindere în deflector", price: 390, img: "canistre-led.jpg", pos: "20% 30%" },
    { id: "canistre", name: "Suport canistre, set de 2", fit: "Canistre metalice de 20 l, cu închidere cu lacăt", price: 590, img: "canistre-led.jpg", pos: "60% 25%" },
    { id: "cort", name: "Set prindere cort de pavilion", fit: "Plăci și șuruburi pentru majoritatea corturilor cu șine", price: 290, img: "detaliu-suruburi.jpg", pos: "50% 50%" },
    { id: "lopata", name: "Suport lopată și plăci de nisip", fit: "Prindere laterală, cu benzi de cauciuc", price: 340, img: "raft-complet.jpg", pos: "20% 60%" },
  ].map(a => ({ ...a, kind: "acc" }));

  const all = [...racks, ...accessories];
  const byId = id => all.find(p => p.id === id);
  const lei = n => n.toLocaleString("ro-RO") + " lei";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- catalog ---------- */
  const grid = $("[data-grid]");
  const chipsEl = $("[data-chips]");
  let filter = "all";

  chipsEl.innerHTML = [`<button class="chip" type="button" data-filter="all" aria-pressed="true">Toate</button>`]
    .concat(racks.map(r => `<button class="chip" type="button" data-filter="${r.id}" aria-pressed="false">${esc(r.model)}</button>`)).join("");

  function renderGrid() {
    const list = filter === "all" ? racks : racks.filter(r => r.id === filter);
    grid.innerHTML = list.map(r => `
      <article class="card">
        <button class="card__img" type="button" data-open="${r.id}" aria-label="Detalii ${esc(r.name)}">
          <img src="${A + r.img}" alt="" width="1480" height="1030">
          <span class="card__badge">${esc(r.model)}</span>
        </button>
        <div class="card__body">
          <h3 class="card__title">${esc(r.name)}</h3>
          <p class="price">${lei(r.price)}</p>
          <p class="card__fit">${esc(r.fit)}</p>
        </div>
        <div class="card__actions">
          <button class="btn btn--ghost" type="button" data-open="${r.id}">Detalii</button>
          <button class="btn btn--red" type="button" data-add="${r.id}">Adaugă în coș</button>
        </div>
      </article>`).join("");
  }
  function setFilter(f) {
    filter = f;
    chipsEl.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.filter === f)));
    renderGrid();
  }
  chipsEl.addEventListener("click", e => { const b = e.target.closest("[data-filter]"); if (b) setFilter(b.dataset.filter); });
  renderGrid();

  $("[data-acc]").innerHTML = accessories.map(a => `
    <article class="acc">
      <div class="acc__img"><img src="${A + a.img}" alt="" style="object-position:${a.pos}"></div>
      <div><h3>${esc(a.name)}</h3><p>${esc(a.fit)}</p></div>
      <div class="acc__buy"><p class="price">${lei(a.price)}</p>
      <button class="btn btn--dark" type="button" data-add="${a.id}">Adaugă în coș</button></div>
    </article>`).join("");

  /* hero vehicle picker */
  const pickSel = $("#picker-model");
  pickSel.insertAdjacentHTML("beforeend", racks.map(r => `<option value="${r.id}">${esc(r.fit.split(",")[0])}</option>`).join(""));
  $("[data-picker]").addEventListener("submit", e => {
    e.preventDefault();
    if (!pickSel.value) { pickSel.focus(); return; }
    setFilter(pickSel.value);
    $("#platforme").scrollIntoView();
    grid.querySelector("[data-open]")?.focus({ preventScroll: true });
  });

  /* ---------- product dialog ---------- */
  const pd = $("[data-pd]");
  let current = null;
  function pdPrice() {
    let t = current.price;
    t += +pd.querySelector('input[name="montaj"]:checked').value;
    pd.querySelectorAll('[data-pd-addons] input:checked').forEach(i => t += byId(i.value).price);
    $("[data-pd-price]", pd).textContent = lei(t);
  }
  function setImg(src) {
    $("[data-pd-img]", pd).src = A + src;
    pd.querySelectorAll(".pd__thumbs button").forEach(b => b.setAttribute("aria-current", String(b.dataset.src === src)));
  }
  function openProduct(id) {
    current = byId(id);
    $("[data-pd-title]", pd).textContent = current.name;
    $("[data-pd-fit]", pd).textContent = current.fit;
    $("[data-pd-desc]", pd).textContent = current.desc;
    $("[data-pd-img]", pd).alt = `Randare ${current.name}`;
    $("[data-pd-thumbs]", pd).innerHTML = RACK_GALLERY.map((s, i) =>
      `<button type="button" data-src="${s}" aria-label="Imaginea ${i + 1}"><img src="${A + s}" alt=""></button>`).join("");
    $("[data-pd-addons]", pd).innerHTML = `<legend>Adaugă accesorii</legend>` + accessories.map(a =>
      `<label><input type="checkbox" value="${a.id}"> ${esc(a.name)} <span>+${lei(a.price)}</span></label>`).join("");
    pd.querySelector('input[name="montaj"][value="0"]').checked = true;
    setImg(RACK_GALLERY[0]);
    pdPrice();
    pd.showModal();
  }
  pd.addEventListener("change", pdPrice);
  $("[data-pd-thumbs]", pd).addEventListener("click", e => { const b = e.target.closest("[data-src]"); if (b) setImg(b.dataset.src); });
  pd.addEventListener("click", e => { if (e.target === pd) pd.close(); });
  $("[data-pd-add]", pd).addEventListener("click", () => {
    const montaj = +pd.querySelector('input[name="montaj"]:checked').value;
    add(current.id, montaj ? { montaj } : null);
    pd.querySelectorAll('[data-pd-addons] input:checked').forEach(i => add(i.value, null, true));
    pd.close();
  });

  /* ---------- cart ---------- */
  const KEY = "rockridge-cos";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }
  cart = cart.filter(l => byId(l.id));
  const save = () => { localStorage.setItem(KEY, JSON.stringify(cart)); renderCart(); };
  const lineKey = (id, opt) => id + (opt?.montaj ? ":montaj" : "");
  const unit = l => byId(l.id).price + (l.opt?.montaj || 0);
  const subtotal = () => cart.reduce((s, l) => s + unit(l) * l.qty, 0);
  const shipping = () => (subtotal() >= 1000 || !cart.length ? 0 : 39);

  const toastEl = $("[data-toast]");
  let tt;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove("show"), 2600); }

  function add(id, opt, quiet) {
    const k = lineKey(id, opt);
    const l = cart.find(x => x.key === k);
    l ? l.qty++ : cart.push({ key: k, id, opt, qty: 1 });
    save();
    const btn = $(".cart-btn"); btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    if (!quiet) toast(`Adăugat în coș: ${byId(id).name}`);
  }

  const cartDlg = $("[data-cart]");
  function summaryHTML() {
    const ship = shipping();
    return `<dl class="sum">
      <dt>Produse</dt><dd>${lei(subtotal())}</dd>
      <dt>Transport</dt><dd>${ship ? lei(ship) : "gratuit"}</dd>
      <dt class="total">Total</dt><dd class="total-v">${lei(subtotal() + ship)}</dd></dl>`;
  }
  function renderCart() {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = n);
    $(".cart-btn").setAttribute("aria-label", `Deschide coșul, ${n} produse`);
    const body = $("[data-cart-body]"), foot = $("[data-cart-foot]");
    if (!cart.length) {
      body.innerHTML = `<div class="cart-empty"><p>Coșul e gol. Alege platforma pentru mașina ta și adaugă accesoriile de care ai nevoie.</p>
        <button class="btn btn--dark" type="button" data-goto="#platforme">Vezi platformele</button></div>`;
      foot.hidden = true; return;
    }
    foot.hidden = false;
    body.innerHTML = cart.map(l => { const p = byId(l.id); return `
      <div class="line">
        <div class="line__img"><img src="${A + p.img}" alt=""></div>
        <div>
          <h3>${esc(p.name)}</h3>
          <p class="line__meta">${l.opt?.montaj ? "Cu montaj în atelier" : esc(p.fit)}</p>
          <span class="qty" role="group" aria-label="Cantitate ${esc(p.name)}">
            <button type="button" data-dec="${l.key}" aria-label="Scade cantitatea">−</button><span>${l.qty}</span><button type="button" data-inc="${l.key}" aria-label="Crește cantitatea">+</button>
          </span><button type="button" class="link-btn" data-rm="${l.key}">Elimină</button>
        </div>
        <p class="line__price">${lei(unit(l) * l.qty)}</p>
      </div>`; }).join("");
    const left = 1000 - subtotal();
    foot.innerHTML = summaryHTML() +
      (left > 0 ? `<p class="line__meta">Mai adaugă produse de ${lei(left)} pentru transport gratuit.</p>` : "") +
      `<button class="btn btn--red" type="button" data-checkout-open>Continuă spre comandă</button>`;
  }
  cartDlg.addEventListener("click", e => {
    const t = e.target;
    if (t === cartDlg) return cartDlg.close();
    const k = t.dataset.inc || t.dataset.dec || t.dataset.rm;
    if (k) {
      const l = cart.find(x => x.key === k);
      if (t.dataset.inc) l.qty++;
      else if (t.dataset.dec) l.qty = Math.max(0, l.qty - 1);
      else l.qty = 0;
      cart = cart.filter(x => x.qty > 0); save();
    }
    if (t.dataset.goto) { cartDlg.close(); $(t.dataset.goto).scrollIntoView(); }
    if (t.hasAttribute("data-checkout-open")) { cartDlg.close(); openCheckout(); }
  });

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"); if (a) add(a.dataset.add);
    const o = e.target.closest("[data-open]"); if (o) openProduct(o.dataset.open);
    if (e.target.closest("[data-open-cart]")) cartDlg.showModal();
  });

  /* ---------- checkout ---------- */
  const co = $("[data-checkout]"), form = $("[data-co-form]");
  const judete = ["Alba","Arad","Argeș","Bacău","Bihor","Bistrița-Năsăud","Botoșani","Brăila","Brașov","București","Buzău","Călărași","Caraș-Severin","Cluj","Constanța","Covasna","Dâmbovița","Dolj","Galați","Giurgiu","Gorj","Harghita","Hunedoara","Ialomița","Iași","Ilfov","Maramureș","Mehedinți","Mureș","Neamț","Olt","Prahova","Sălaj","Satu Mare","Sibiu","Suceava","Teleorman","Timiș","Tulcea","Vâlcea","Vaslui","Vrancea"];
  $("[data-judete]").insertAdjacentHTML("beforeend", judete.map(j => `<option>${j}</option>`).join(""));

  function openCheckout() {
    form.hidden = false; $("[data-co-done]").hidden = true;
    $("[data-co-sum]").innerHTML = summaryHTML() + `<button class="btn btn--red" type="submit">Trimite comanda</button>`;
    co.showModal();
  }
  $("[data-co-close]").addEventListener("click", () => { co.close(); cartDlg.showModal(); });
  co.addEventListener("click", e => { if (e.target === co) co.close(); });

  const MSG = { nume: "numele", tel: "telefonul", email: "e-mailul", adresa: "adresa", oras: "localitatea", judet: "județul", termeni: "acordul cu termenii" };
  form.addEventListener("input", e => e.target.removeAttribute("aria-invalid"));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const bad = [...form.elements].filter(el => el.willValidate && !el.checkValidity());
    form.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
    bad.forEach(el => el.setAttribute("aria-invalid", "true"));
    if (bad.length) {
      $("[data-co-err]").textContent = "Completează " + bad.map(el => MSG[el.name]).join(", ") + ".";
      bad[0].focus(); return;
    }
    $("[data-co-err]").textContent = "";
    const d = Object.fromEntries(new FormData(form));
    const nr = "RR-" + Date.now().toString().slice(-6);
    const orders = JSON.parse(localStorage.getItem("rockridge-comenzi") || "[]");
    orders.push({ nr, ...d, cart, total: subtotal() + shipping(), data: new Date().toISOString() });
    localStorage.setItem("rockridge-comenzi", JSON.stringify(orders));
    $("[data-co-msg]").textContent = `Numărul comenzii este ${nr}. Te sunăm în cel mult o zi lucrătoare la ${d.tel} ca să confirmăm detaliile și data livrării.` +
      (d.plata === "transfer" ? ` Proforma pleacă pe ${d.email}.` : "");
    cart = []; save(); form.reset();
    form.hidden = true; $("[data-co-done]").hidden = false;
  });

  renderCart();
})();
