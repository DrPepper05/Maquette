{
  const L = window.LUC;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let lang = store.get('luc-lang') === 'en' ? 'en' : 'ro';
  const tx = o => (o && typeof o === 'object') ? (o[lang] ?? o.ro) : o;
  const ui = k => tx(L.ui[k]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mm = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const dec = v => lang === 'ro' ? String(v).replace('.', ',') : String(v);
  const total = p => p.items.reduce((a, it) => a + it.n, 0);
  const cat = id => tx(L.cats.find(c => c.id === id));

  /* ---------- Elevation drawings (DIN-style opening symbols, true scale k px/mm) ---------- */
  function elev(s, k, dims) {
    const n = v => Math.round(v * 10) / 10;
    const px = v => v / k;
    const box = s.box || 0, W = s.w, H = s.h + box;
    const pl = px(2), pt = px(2), pr = px(dims ? 40 : 2), pb = dims ? px(34) : 0;
    const vw = W + pl + pr, vh = H + pt + pb;
    const X = pl, Y = pt + box;
    const F = 62, M = 76, S = 58;
    const r = (x, y, w, h, c) => `<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/>`;
    const sym = (t, x1, y1, x2, y2) => {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      let d = '';
      if (t === 't-l' || t === 'tt-l' || t === 'door-l') d += `M${n(x2)} ${n(y1)}L${n(x1)} ${n(my)}L${n(x2)} ${n(y2)}`;
      if (t === 't-r' || t === 'tt-r' || t === 'door-r') d += `M${n(x1)} ${n(y1)}L${n(x2)} ${n(my)}L${n(x1)} ${n(y2)}`;
      if (t === 'k' || t.startsWith('tt')) d += `M${n(x1)} ${n(y1)}L${n(mx)} ${n(y2)}L${n(x2)} ${n(y1)}`;
      if (t === 'p') d += `M${n(x1)} ${n(y2)}L${n(mx)} ${n(y1)}L${n(x2)} ${n(y2)}`;
      let out = d ? `<path class="sy" d="${d}"/>` : '';
      if (t === 's-l' || t === 's-r') {
        const len = (x2 - x1) * 0.28, dir = t === 's-l' ? -1 : 1;
        const a = mx - dir * len, b = mx + dir * len, h = Math.min((x2 - x1) * 0.07, 110);
        out += `<path class="ar" d="M${n(a)} ${n(my)}H${n(b)}M${n(b - dir * h)} ${n(my - h * 0.6)}L${n(b)} ${n(my)}L${n(b - dir * h)} ${n(my + h * 0.6)}M${n(a)} ${n(my - h * 0.7)}V${n(my + h * 0.7)}"/>`;
      }
      return out;
    };
    const handle = (t, x1, y1, x2, y2) => {
      const hw = 26, hh = 150, my = (y1 + y2) / 2, mx = (x1 + x2) / 2;
      if (t === 't-l' || t === 'tt-l' || t === 's-l') return r(x2 - S / 2 - hw / 2, my - hh / 2, hw, hh, 'hd');
      if (t === 't-r' || t === 'tt-r' || t === 's-r') return r(x1 + S / 2 - hw / 2, my - hh / 2, hw, hh, 'hd');
      if (t === 'k') return r(mx - hh / 2, y1 + S / 2 - hw / 2, hh, hw, 'hd');
      if (t === 'p') return r(mx - hh / 2, y2 - S / 2 - hw / 2, hh, hw, 'hd');
      return '';
    };
    const cell = (x1, y1, x2, y2, t) => {
      const w = x2 - x1, h = y2 - y1;
      if (t === 'f') return r(x1, y1, w, h, 'gl') + r(x1, y1, w, h, 'ln');
      let c = r(x1, y1, w, h, 'sa') + r(x1, y1, w, h, 'ln');
      if (t.startsWith('door')) {
        const left = t === 'door-l', sw = w * 0.14;
        const gx = left ? x1 + S + w * 0.14 : x2 - S - w * 0.14 - sw;
        c += r(gx, y1 + h * 0.12, sw, h * 0.66, 'gl') + r(gx, y1 + h * 0.12, sw, h * 0.66, 'ln');
        c += r(left ? x2 - S - 34 : x1 + S, y1 + h * 0.3, 34, h * 0.36, 'hd');
        return c + sym(t, x1 + S / 2, y1 + S / 2, x2 - S / 2, y2 - S / 2);
      }
      const g = [x1 + S, y1 + S, x2 - S, y2 - S];
      c += r(g[0], g[1], g[2] - g[0], g[3] - g[1], 'gl') + r(g[0], g[1], g[2] - g[0], g[3] - g[1], 'ln');
      return c + sym(t, ...g) + handle(t, x1, y1, x2, y2);
    };

    let o = '';
    if (box) o += r(X, pt, W, box, 'bx') + r(X, pt, W, box, 'ln');
    if (s.frameless) {
      const rail = 50;
      o += r(X, Y, W, rail, 'fr') + r(X, Y + s.h - rail, W, rail, 'fr');
      let cx = X;
      s.parts.forEach(p => {
        o += r(cx + 6, Y + rail, p.w - 12, s.h - 2 * rail, 'gl') + r(cx + 6, Y + rail, p.w - 12, s.h - 2 * rail, 'ln');
        o += sym(p.t, cx + 6, Y + rail, cx + p.w - 6, Y + s.h - rail);
        cx += p.w;
      });
      o += r(X, Y, W, s.h, 'ln');
    } else {
      o += r(X, Y, W, s.h, 'fr');
      let cx = X;
      s.parts.forEach((p, i) => {
        const a = cx + (i === 0 ? F : M / 2), b = cx + p.w - (i === s.parts.length - 1 ? F : M / 2);
        const t = Y + F, btm = Y + s.h - F;
        if (p.top) {
          const split = Y + p.top.h;
          o += cell(a, t, b, split - M / 2, p.top.t) + cell(a, split + M / 2, b, btm, p.t);
        } else o += cell(a, t, b, btm, p.t);
        cx += p.w;
      });
      if (s.shutter) {
        const sh = s.h * s.shutter;
        o += r(X + 14, Y, W - 28, sh, 'bx');
        let d = '';
        for (let y = Y + 46; y < Y + sh - 10; y += 46) d += `M${n(X + 14)} ${n(y)}H${n(X + W - 14)}`;
        o += `<path class="sl" d="${d}"/>` + r(X + 14, Y + sh - 22, W - 28, 22, 'fr');
      }
      o += r(X, Y, W, s.h, 'ln');
    }

    if (dims) {
      const fs = px(12), tk = px(4);
      const yD = Y + s.h + px(12), xD = X + W + px(12);
      o += `<path class="dm" d="M${n(X)} ${n(Y + s.h + px(3))}V${n(yD + px(5))}M${n(X + W)} ${n(Y + s.h + px(3))}V${n(yD + px(5))}M${n(X)} ${n(yD)}H${n(X + W)}M${n(X - tk)} ${n(yD + tk)}L${n(X + tk)} ${n(yD - tk)}M${n(X + W - tk)} ${n(yD + tk)}L${n(X + W + tk)} ${n(yD - tk)}"/>`;
      o += `<text x="${n(X + W / 2)}" y="${n(yD + px(17))}" font-size="${n(fs)}" text-anchor="middle">${mm(W)}</text>`;
      o += `<path class="dm" d="M${n(X + W + px(3))} ${n(pt)}H${n(xD + px(5))}M${n(X + W + px(3))} ${n(pt + H)}H${n(xD + px(5))}M${n(xD)} ${n(pt)}V${n(pt + H)}M${n(xD - tk)} ${n(pt + tk)}L${n(xD + tk)} ${n(pt - tk)}M${n(xD - tk)} ${n(pt + H + tk)}L${n(xD + tk)} ${n(pt + H - tk)}"/>`;
      const tX = xD + px(16), tY = pt + H / 2;
      o += `<text x="${n(tX)}" y="${n(tY)}" font-size="${n(fs)}" text-anchor="middle" transform="rotate(-90 ${n(tX)} ${n(tY)})">${mm(H)}</text>`;
    }
    return `<svg class="el" width="${n(vw * k)}" height="${n(vh * k)}" viewBox="0 0 ${n(vw)} ${n(vh)}" aria-hidden="true" focusable="false">${o}</svg>`;
  }

  /* ---------- Static text (RO lives in the HTML, EN in data.js) ---------- */
  const orig = new Map();
  const origAttr = new Map();
  function applyStatic() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => {
      if (!orig.has(el)) orig.set(el, el.textContent);
      const v = L.en[el.dataset.i18n];
      el.textContent = lang === 'en' && v != null ? v : orig.get(el);
    });
    $$('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':');
        if (!origAttr.has(el)) origAttr.set(el, {});
        const saved = origAttr.get(el);
        if (!(attr in saved)) saved[attr] = el.getAttribute(attr);
        const v = L.en[key];
        el.setAttribute(attr, lang === 'en' && v != null ? v : saved[attr]);
      });
    });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.title = ui('docTitle');
  }

  /* ---------- Portfolio ---------- */
  let filter = 'all';
  const visible = () => L.projects.filter(p => filter === 'all' || p.cat === filter);
  const filtersEl = $('#filters'), worksEl = $('#works');

  function renderFilters() {
    const counts = { all: L.projects.length };
    L.projects.forEach(p => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    filtersEl.innerHTML = L.cats.map(c =>
      `<button type="button" class="fbtn" data-f="${c.id}" aria-pressed="${c.id === filter}">${esc(tx(c))}<span>${counts[c.id] || 0}</span></button>`
    ).join('');
  }

  function renderWorks() {
    const list = visible();
    worksEl.classList.toggle('big3', list.length % 3 === 0);
    worksEl.classList.toggle('big2', list.length % 2 === 1);
    worksEl.innerHTML = list.map((p, i) => `
      <li style="view-transition-name:w-${p.id}">
        <button type="button" class="work" data-id="${p.id}">
          <span class="work__img"><img src="img/${p.id}-800.webp" srcset="img/${p.id}-800.webp 800w, img/${p.id}-1600.webp 1600w"
            sizes="${i === 0 ? '(min-width: 600px) 66vw, 100vw' : '(min-width: 980px) 33vw, (min-width: 600px) 50vw, 100vw'}"
            alt="" width="800" height="600" loading="lazy" decoding="async"></span>
          <span class="work__cap">
            <span class="work__name">${esc(tx(p.name))}</span>
            <span class="work__n">${mm(total(p))} ${esc(ui('units'))}</span>
            <span class="work__meta">${esc(p.place)}, ${p.year}</span>
          </span>
        </button>
      </li>`).join('');
  }

  filtersEl.addEventListener('click', e => {
    const b = e.target.closest('.fbtn');
    if (!b || b.dataset.f === filter) return;
    filter = b.dataset.f;
    $$('.fbtn', filtersEl).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (document.startViewTransition && !reduce.matches) document.startViewTransition(renderWorks);
    else renderWorks();
  });

  /* ---------- Product line-up (one shared scale) ---------- */
  function renderLineup() {
    $('#lineup').innerHTML = L.products.map(p => `
      <li class="prod">
        <div class="prod__fig">${elev(p.s, 0.08, false)}</div>
        <h3>${esc(tx(p.name))}</h3>
        <p>${esc(tx(p.text))}</p>
        <p class="prod__spec">${esc(tx(p.spec))}</p>
      </li>`).join('');
  }

  /* ---------- Project sheet dialog ---------- */
  const dlg = $('#proj'), body = $('#proj-body');
  let seq = [], cur = 0, skipRestore = false;

  function renderProject() {
    const p = L.projects.find(x => x.id === seq[cur]);
    const k = Math.max(0.035, Math.min(0.1, ...p.items.map(it => Math.min(150 / (it.s.h + (it.s.box || 0)), 220 / it.s.w))));
    $('#proj-count').textContent = ui('count').replace('{i}', cur + 1).replace('{n}', seq.length);
    body.innerHTML = `
      <div class="proj__top">
        <figure class="proj__img"><img src="img/${p.id}-1600.webp" srcset="img/${p.id}-800.webp 800w, img/${p.id}-1600.webp 1600w"
          sizes="(min-width: 760px) 60vw, 100vw" alt="${esc(tx(p.alt))}" width="1600" height="1067"></figure>
        <div class="proj__info">
          <p class="proj__meta"><span>${esc(cat(p.cat))}</span><span>${esc(p.place)}</span><span>${p.year}</span></p>
          <h2 id="proj-title">${esc(tx(p.name))}</h2>
          <p>${esc(tx(p.desc))}</p>
          <dl class="spec">
            <div><dt>${esc(ui('sys'))}</dt><dd>${esc(tx(p.sys))}</dd></div>
            <div><dt>${esc(ui('glass'))}</dt><dd>${esc(tx(p.glass))}</dd></div>
            <div><dt>Uw</dt><dd>${dec(p.uw)} W/m²K</dd></div>
            <div><dt>${esc(ui('color'))}</dt><dd>${esc(tx(p.color))}</dd></div>
            <div><dt>${esc(ui('unitsT'))}</dt><dd>${mm(total(p))}</dd></div>
            <div><dt>${esc(ui('fit'))}</dt><dd>${esc(tx(p.fit))}</dd></div>
          </dl>
          <div class="proj__cta"><a class="btn btn--oak" href="#contact" data-quote="${p.id}">${esc(ui('quote'))}</a><small>${esc(ui('quoteNote'))}</small></div>
        </div>
      </div>
      <section class="sched" aria-labelledby="sched-h" style="--fig-h:${Math.ceil(Math.max(...p.items.map(it => (it.s.h + (it.s.box || 0)) * k)) + 40)}px">
        <h3 id="sched-h">${esc(ui('sched'))}</h3>
        <p>${esc(ui('schedNote'))}</p>
        <ul>${p.items.map(it => `
          <li>
            <div class="sched__fig">${elev(it.s, k, true)}</div>
            <p class="sched__cap"><b>${it.c}</b> ${esc(tx(it.name))}
              <span>${mm(it.s.w)} × ${mm(it.s.h + (it.s.box || 0))} mm, ${mm(it.n)} ${esc(ui('pcs'))}</span></p>
          </li>`).join('')}</ul>
      </section>`;
    body.scrollTop = 0;
  }

  function openProject(id) {
    if (!L.projects.some(p => p.id === id)) return;
    seq = visible().map(p => p.id);
    if (!seq.includes(id)) seq = L.projects.map(p => p.id);
    cur = seq.indexOf(id);
    renderProject();
    if (!dlg.open) { dlg.showModal(); document.documentElement.classList.add('is-locked'); }
    try { history.replaceState(null, '', '#lucrare-' + id); } catch (e) { /* sandboxed */ }
  }
  const step = d => { cur = (cur + d + seq.length) % seq.length; renderProject(); try { history.replaceState(null, '', '#lucrare-' + seq[cur]); } catch (e) { /* sandboxed */ } };

  worksEl.addEventListener('click', e => { const b = e.target.closest('.work'); if (b) openProject(b.dataset.id); });
  $('#proj-prev').addEventListener('click', () => step(-1));
  $('#proj-next').addEventListener('click', () => step(1));
  $('#proj-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('is-locked');
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* sandboxed */ }
    if (skipRestore) { skipRestore = false; return; }
    const tile = $(`.work[data-id="${seq[cur]}"]`);
    if (tile) tile.focus({ preventScroll: false });
  });
  body.addEventListener('click', e => {
    const a = e.target.closest('[data-quote]');
    if (!a) return;
    e.preventDefault();
    prefill(L.projects.find(p => p.id === a.dataset.quote));
    skipRestore = true;
    dlg.close();
    $('#contact').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
    $('#f-name').focus({ preventScroll: true });
  });

  const fromHash = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('lucrare-')) openProject(h.slice(8));
  };
  window.addEventListener('hashchange', fromHash);

  /* ---------- Header ---------- */
  const top = $('#top'), nav = $('#nav'), menu = $('.menu');
  const onScroll = () => top.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const setMenu = open => { nav.classList.toggle('is-open', open); menu.setAttribute('aria-expanded', String(open)); };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menu.focus(); } });

  const links = new Map($$('a', nav).map(a => [a.getAttribute('href').slice(1), a]));
  const sections = $$('main > section[id]');
  const markCurrent = () => {
    const line = innerHeight * 0.4;
    const hit = sections.find(s => { const b = s.getBoundingClientRect(); return b.top <= line && b.bottom > line; });
    links.forEach((a, id) => { if (hit && id === hit.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  const spy = new IntersectionObserver(markCurrent, { rootMargin: '-40% 0px -59% 0px' });
  sections.forEach(s => spy.observe(s));

  /* ---------- Hero markup: draw once the photo is in ---------- */
  const shot = $('#shot'), heroImg = $('.shot__stage img');
  const drawn = () => shot.classList.add('is-drawn');
  if (reduce.matches) drawn();
  else if (heroImg.complete) requestAnimationFrame(() => requestAnimationFrame(drawn));
  else { heroImg.addEventListener('load', drawn, { once: true }); heroImg.addEventListener('error', drawn, { once: true }); setTimeout(drawn, 2500); }

  /* ---------- Quote form ---------- */
  const form = $('#quote'), sent = $('#sent');
  const fName = $('#f-name'), fTel = $('#f-tel'), fMail = $('#f-mail'), fOk = $('#f-ok'), fMsg = $('#f-msg'), fFiles = $('#f-files');
  let tried = false;

  const rules = [
    [fName, () => fName.value.trim().length >= 2],
    [fTel, () => fTel.value.replace(/\D/g, '').length >= 9],
    [fMail, () => !fMail.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fMail.value.trim())],
    [fOk, () => fOk.checked]
  ];
  const validate = () => {
    let first = null;
    rules.forEach(([el, ok]) => {
      const good = ok();
      el.closest('.field').classList.toggle('has-err', !good);
      el.setAttribute('aria-invalid', String(!good));
      if (good) el.removeAttribute('aria-describedby');
      else el.setAttribute('aria-describedby', el.id.replace('f-', 'e-'));
      if (!good && !first) first = el;
    });
    return first;
  };

  const saveDraft = () => {
    const d = {};
    new FormData(form).forEach((v, key) => {
      if (key === 'files' || key === 'ok') return;
      d[key] = key === 'need' ? [...(d[key] || []), v] : v;
    });
    store.set('luc-draft', JSON.stringify(d));
  };
  const restoreDraft = () => {
    let d;
    try { d = JSON.parse(store.get('luc-draft') || 'null'); } catch (e) { d = null; }
    if (!d) return;
    Object.entries(d).forEach(([key, v]) => {
      $$(`[name="${key}"]`, form).forEach(el => {
        if (el.type === 'radio') el.checked = el.value === v;
        else if (el.type === 'checkbox') el.checked = [].concat(v).includes(el.value);
        else el.value = v;
      });
    });
  };

  function prefill(p) {
    const line = ui('similar').replace('{p}', tx(p.name));
    if (!fMsg.value.includes(line)) fMsg.value = line + (fMsg.value ? '\n' + fMsg.value : '');
    const kind = $(`input[name="kind"][value="${p.cat}"]`, form);
    if (kind) kind.checked = true;
    const col = $(`input[name="color"][value="${p.col}"]`, form);
    if (col) col.checked = true;
    if (!sent.hidden) { sent.hidden = true; form.hidden = false; }
    saveDraft();
  }

  form.addEventListener('input', () => { saveDraft(); if (tried) validate(); });
  form.addEventListener('change', () => { saveDraft(); if (tried) validate(); });

  const fileList = $('#files'), drop = $('.drop');
  const size = b => b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${dec((b / 1048576).toFixed(1))} MB`;
  fFiles.addEventListener('change', () => {
    fileList.innerHTML = [...fFiles.files].map(f => `<li><span>${esc(f.name)}</span><small>${size(f.size)}</small></li>`).join('');
  });
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, () => drop.classList.add('is-over')));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, () => drop.classList.remove('is-over')));

  let summaryText = '';
  form.addEventListener('submit', e => {
    e.preventDefault();
    tried = true;
    const bad = validate();
    if (bad) { bad.focus(); return; }
    const label = el => el.textContent.replace(/\s+/g, ' ').trim();
    const picked = name => $$(`input[name="${name}"]:checked`, form).map(i => label(i.closest('label'))).join(', ');
    const rows = [
      [label($('[data-i18n="f.name"]')), fName.value.trim()],
      [label($('[data-i18n="f.tel"]')), fTel.value.trim()],
      [label($('[data-i18n="f.mail"]')), fMail.value.trim()],
      [label($('[data-i18n="f.city"]')), $('#f-city').value.trim()],
      [label($('[data-i18n="f.kind"]')), picked('kind')],
      [label($('[data-i18n="f.need"]')), picked('need')],
      [label($('[data-i18n="f.color"]')), picked('color')],
      [label($('[data-i18n="f.count"]')), $('#f-count').value],
      [label($('[data-i18n="f.msg"]')), fMsg.value.trim()],
      [label($('[data-i18n="f.files"]')), [...fFiles.files].map(f => f.name).join(', ')]
    ].filter(([, v]) => v);
    $('#sent-sum').innerHTML = rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    summaryText = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
    $('#copy-status').textContent = '';
    form.hidden = true;
    sent.hidden = false;
    sent.focus();
  });
  $('#edit').addEventListener('click', () => { sent.hidden = true; form.hidden = false; fName.focus(); });
  $('#copy').addEventListener('click', () => {
    const status = $('#copy-status');
    const fail = () => { status.textContent = ui('copyFail'); };
    try { navigator.clipboard.writeText(summaryText).then(() => { status.textContent = ui('copied'); }, fail); } catch (e) { fail(); }
  });

  /* ---------- Language ---------- */
  function setLang(l) {
    if (l === lang) return;
    lang = l;
    store.set('luc-lang', l);
    applyStatic();
    renderFilters();
    renderWorks();
    renderLineup();
    if (dlg.open) renderProject();
    if (tried) validate();
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- Start ---------- */
  applyStatic();
  renderFilters();
  renderWorks();
  renderLineup();
  restoreDraft();
  fromHash();
}
