const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width: 1000px)');
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const noise = (i, k) => { const v = Math.sin(i * 91.7 + k * 47.3) * 43758.5; return v - Math.floor(v); };
const STOPS = [[255, 214, 102], [255, 150, 66], [240, 84, 82], [158, 58, 128]]; // sun, orange, coral, plum
const tint = (t, white = 0) => {
  const p = Math.max(0, Math.min(.999, t)) * 3, i = p | 0, f = p - i;
  return `rgb(${STOPS[i].map((v, k) => { const c = v + (STOPS[i + 1][k] - v) * f; return Math.round(c + ([255, 244, 205][k] - c) * white); }).join(',')})`;
};

/* ---------- the network ----------
   Points are [across, down]. across: 0..1 is the picture area left of the headline; down: 0..1 is the first screen.
   Anything below 0 or above 1 is off the screen. The two "exit" lines carry on down the page. */
const line = (points, thick = 3, bright = .62, exit = false) => ({ points, thick, bright, exit });
function network() {
  const A = [.25, .33, 4.6], B = [.17, .76, 3.6], C = [.74, .52, 5.4], D = [.64, .13, 2.6], E = [.57, .9, 2.8];
  const lines = [
    line([[-.14, .17], A]), line([[-.14, .52], A], 3, .5), line([[-.14, .6], B], 3, .5), line([[-.14, .95], B]),
    line([[.5, -.12], A], 3, .5), line([B, [.3, 1.14]], 3, .62, true),
    line([A, C], 4, .72), line([B, C]), line([A, E], 3, .45), line([B, D], 3, .42),
    line([D, C]), line([E, C]), line([D, [.76, -.14]]), line([E, [.66, 1.14]], 3, .62, true),
  ];
  return { lines, nodes: [A, B, C, D, E] };
}

// walk a path given in pixels and report every square of the grid that it covers
function raster(points, thick, unit, put) {
  let along = 0;
  for (let p = 1; p < points.length; p++) {
    const [x0, y0] = points[p - 1], [x1, y1] = points[p];
    const length = Math.hypot(x1 - x0, y1 - y0), flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
    // exactly one square per column (or row): clean stepped lines without holes
    const [from, to] = flat ? [x0, x1] : [y0, y1], first = Math.floor(from / unit), last = Math.floor(to / unit), step = Math.sign(last - first) || 1;
    for (let n = first; ; n += step) {
      const f = to === from ? 0 : Math.max(0, Math.min(1, ((n + .5) * unit - from) / (to - from)));
      const col = flat ? n : Math.floor((x0 + (x1 - x0) * f) / unit), row = flat ? Math.floor((y0 + (y1 - y0) * f) / unit) : n;
      for (let t = 0; t < thick; t++) put(col + (flat ? 0 : t - (thick >> 1)), row + (flat ? t - (thick >> 1) : 0), along + length * f);
      if (n === last) break;
    }
    along += length;
  }
  return along;
}

/* ---------- the first screen ---------- */
const canvas = $('#blocks'), ctx = canvas.getContext('2d'), first = $('.first');
let W = 0, H = 0, unit = 20, art = 600, routes = [];
const colourAt = (x, y) => ((y / H) * .8 + (1 - x / art) * .35) / 1.1;
function heroSquares() {
  const { lines, nodes } = network(), grid = new Map(), margin = unit * 2;
  const put = (col, row, extra) => {
    const x = (col + .5) * unit, y = (row + .5) * unit;
    if (x < -margin || y < -margin || x > W + margin || y > H + margin) return;
    const key = col + ',' + row;
    if (!grid.has(key) || extra.node) grid.set(key, { x, y, s: unit - 3, ...extra });
  };
  routes = lines.map((l, route) => raster(l.points.map(([u, v]) => [u * art, v * H]), l.thick, unit, (c, r, along) => put(c, r, { bright: l.bright, route, along })));
  // a neuron: a solid core, a dark gap, and a ring around it
  nodes.forEach(([u, v, radius], n) => {
    const cx = Math.floor(u * art / unit), cy = Math.floor(v * H / unit), reach = Math.ceil(radius) + 1;
    for (let dx = -reach; dx <= reach; dx++) for (let dy = -reach; dy <= reach; dy++) {
      const r = Math.hypot(dx, dy);
      if (r > radius + .35) continue;
      if (radius > 2.9 && r > radius - 2.1 && r <= radius - .85) grid.delete((cx + dx) + ',' + (cy + dy));
      else put(cx + dx, cy + dy, { bright: 1, node: n + 1, route: -1, along: 0 });
    }
  });
  const mark = $('.bar .logo').getBoundingClientRect(), pane = canvas.getBoundingClientRect(), air = unit * 1.2;
  return [...grid.values()].filter(c => !(c.x > mark.left - pane.left - air && c.x < mark.right - pane.left + air && c.y > mark.top - pane.top - air && c.y < mark.bottom - pane.top + air));
}

let blocks = [], clock = 0, heroFrame = 0, pointer = null;
function build(snap) {
  const targets = heroSquares();
  blocks = targets.map((t, i) => {
    const old = snap && blocks[i];
    return calm || old
      ? { t, x: t.x, y: t.y, a: t.bright, vx: 0, vy: 0, wait: 0 }
      : { t, x: t.x - 120 - noise(i, 6) * 260, y: t.y + (noise(i, 7) - .5) * 200, a: 0, vx: 0, vy: 0, wait: Math.max(0, t.x / art * 30 + noise(i, 9) * 10) };
  });
  paint();
}
function paint() {
  ctx.clearRect(0, 0, W, H);
  for (const b of blocks) {
    if (b.a < .02 || b.y - b.t.s / 2 > H - 4) continue; // no slivers along the bottom edge
    const t = b.t;
    let glow = 0;
    if (!calm && t.route >= 0) { // a signal running along each line
      const length = routes[t.route] + 380, head = (clock * 3.6 + noise(t.route, 12) * length) % length, behind = head - t.along;
      if (behind > 0 && behind < 170) glow = 1 - behind / 170;
    }
    if (!calm && t.node) glow = Math.max(0, Math.sin(clock / 30 + t.node * 1.7)) ** 8 * .55;
    ctx.globalAlpha = Math.min(1, b.a + glow);
    ctx.fillStyle = tint(colourAt(b.x, b.y), glow * .72);
    ctx.fillRect(b.x - t.s / 2, b.y - t.s / 2, t.s, t.s);
  }
  ctx.globalAlpha = 1;
}
function tick() {
  clock++;
  for (const b of blocks) {
    if (b.wait > 0) { b.wait--; continue; }
    let { x, y } = b.t;
    if (pointer) {
      const dx = x - pointer.x, dy = y - pointer.y, d = Math.hypot(dx, dy) || 1, reach = 100;
      if (d < reach) { x += dx / d * (reach - d) * .55; y += dy / d * (reach - d) * .55; }
    }
    b.vx = (b.vx + (x - b.x) * .05) * .76; b.vy = (b.vy + (y - b.y) * .05) * .76;
    b.x += b.vx; b.y += b.vy;
    b.a += (b.t.bright - b.a) * .08;
  }
  paint();
  heroFrame = requestAnimationFrame(tick);
}
function resize() {
  const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
  if (!r.width || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
  const again = W > 0;
  W = r.width; H = r.height;
  canvas.width = W * d; canvas.height = H * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  art = narrow.matches ? W : W * .55;
  unit = Math.max(10, Math.min(30, Math.round(art / 36)));
  build(again);
  relay();
}

/* ---------- the line down the page: thick bands that never run straight ---------- */
const main = $('main'), svg = $('#wire');
let cells = [];

// an S-shaped curve from a to b; bend pushes the middle sideways, so even a drop straight down is curved
function curve(a, b, bend = 0, wave = 0) {
  const dy = b[1] - a[1], c = [a[0] + bend, a[1] + dy * .55], d = [b[0] + bend, b[1] - dy * .55];
  const n = Math.max(8, Math.ceil((Math.abs(b[0] - a[0]) + Math.abs(dy) + Math.abs(bend)) / (unit * .4)));
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    const [x, y] = [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * c[k] + 3 * u * t * t * d[k] + t * t * t * b[k]);
    return [x, y + Math.sin(t * Math.PI * 2) * Math.sin(t * Math.PI) * wave];
  });
}

function layWire() {
  if (!W) return;
  const origin = canvas.getBoundingClientRect().top + scrollY; // the grid starts where the first picture starts
  const shift = origin - (main.getBoundingClientRect().top + scrollY);
  const box = el => {
    const r = el.getBoundingClientRect(), top = r.top + scrollY - origin;
    return { left: r.left, right: r.right, cx: r.left + r.width / 2, w: r.width, top, bottom: top + r.height, cy: top + r.height / 2 };
  };
  const small = narrow.matches, width = main.clientWidth, form = box($('#task'));
  const exits = network().lines.filter(l => l.exit).map(l => l.points.map(([u, v]) => [u * art, v * H]));
  const low = Math.max(...exits.map(e => e.at(-1)[1]));
  const steps = $$('.steps li').map(li => box($('.node', li)));
  const jobs = $$('.work li').map(li => box(li));
  const build = box($('.build')), end = box($('.end h2'));

  const bands = [], nodes = []; // each band: [points, half width in squares]
  const fat = small ? 1.7 : 2.7;
  const join = (list, half = fat) => bands.push([list, half]);
  const off = side => side < 0 ? -unit * 6 : width + unit * 6;
  const left = width * (small ? .085 : .23), right = width - left;
  const rows = $$('.work li').map(li => box(li)), opening = box($('.jobs .opening'));

  let way = [], from;
  const to = (point, bend = 0) => { way = way.concat(curve(from, point, bend)); from = point; };

  if (small) {
    // the same for the three steps
    const items = $$('.steps li').map(li => box(li));
    way = []; from = [off(1), items[0].top - 66];
    items.forEach((step, i) => {
      const onRight = i % 2 === 0, x = onRight ? right : left;
      to([x, step.top + (width > 620 ? -44 : 6)]); // on tablets it settles into its lane before the words start
      to([x, step.bottom + (width > 620 ? 40 : -6)], onRight ? 9 : -9);
      nodes.push([x + (onRight ? 6 : -6), step.cy, 2.2]);
    });
    to([off(-1), from[1] + 104]);
    join(way);
    // and across, just before the last question
    const top = box($('.about')).bottom - unit * 3, bottom = end.top - unit * 2.5;
    join(curve([off(1), top], [off(-1), bottom]));
    nodes.push([width * .5, (top + bottom) / 2, 2.4]);
  } else {
    let path = curve([off(-1), build.top - 20], [steps[0].cx, steps[0].cy], unit * 2);
    path = path.concat(curve([steps[0].cx, steps[0].cy], [steps[1].cx, steps[1].cy], -unit * 5));
    path = path.concat(curve([steps[1].cx, steps[1].cy], [steps[2].cx, steps[2].cy], -unit * 5));
    const under = [steps[2].cx - unit * 2, steps[2].bottom + 110];
    path = path.concat(curve([steps[2].cx, steps[2].cy], under, -unit * 3), curve(under, [off(-1), build.bottom + 40], 0, unit));
    join(path);
    steps.forEach((n, i) => nodes.push([n.cx, n.cy, 2.6 + i * .8]));
    const back = [off(1), end.top - 70], mid = [width * .83, end.cy + 30];
    join(curve(back, mid, -unit * 4).concat(curve(mid, [off(1), form.bottom + 70], -unit * 7)), fat);
    nodes.push([mid[0], mid[1], 4.2]);
  }

  const grid = new Map(), s = unit - 3, mainTop = main.getBoundingClientRect().top, paper = $('.build').getBoundingClientRect();
  const put = (col, row, along, exit, node) => {
    const x = (col + .5) * unit, y = (row + .5) * unit + shift;
    if (y < 4 - s / 2 || x < -unit || x > width + unit) return;
    const key = col + ',' + row, had = grid.get(key);
    if (!had || (node && !had.node)) grid.set(key, { x, y, along: had ? had.along : along, exit, node, down: (row + .5) * unit });
  };
  // distance along the line is simply how far down the page it is, so it lights where you are reading
  bands.forEach(([points, half, exit], b) => {
    points.forEach(([x, y], i) => {
      const r = half + (exit ? 0 : Math.sin(i / 9 + b) * .35); // the band swells and narrows
      const cx = x / unit - .5, cy = y / unit - .5;
      for (let c = Math.ceil(cx - r); c <= cx + r; c++) for (let w = Math.ceil(cy - r); w <= cy + r; w++)
        if (Math.hypot(c - cx, w - cy) <= r) put(c, w, (w + .5) * unit, !!exit);
    });
  });
  for (const [x, y, radius] of nodes) {
    const cx = Math.floor(x / unit), cy = Math.floor(y / unit), reach = Math.ceil(radius) + 1;
    for (let dx = -reach; dx <= reach; dx++) for (let dy = -reach; dy <= reach; dy++) {
      const r = Math.hypot(dx, dy), col = cx + dx, row = cy + dy;
      if (r > radius + .35) continue;
      if (r > radius - 2 && r <= radius - .9) grid.delete(col + ',' + row);
      else put(col, row, (row + .5) * unit, false, true);
    }
  }

  // between the network and the first section: only loose squares, thinning out
  const dotsTo = opening.top - 28, lastRow = Math.floor(dotsTo / unit);
  for (let row = Math.ceil(H / unit); row < lastRow; row++) {
    const fade = 1 - (row * unit - H) / Math.max(1, dotsTo - H);
    for (let col = 0; col * unit < (small ? width : art * .8); col++) {
      if (noise(col * 31 + row, 5) < .11 * fade) put(col, row, row * unit, noise(col + row * 17, 8) < .5);
    }
  }

  const start = low, finish = form.bottom + 120;
  svg.textContent = '';
  cells = [...grid.values()].map(c => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    el.setAttribute('x', c.x - s / 2); el.setAttribute('y', c.y - s / 2);
    el.setAttribute('width', s); el.setAttribute('height', s);
    svg.append(el);
    // the colour travels from plum, where the busywork comes in, to sun, where you answer
    const hue = c.exit ? .93 : .95 - .93 * Math.max(0, Math.min(1, (c.down - start) / (finish - start)));
    return { ...c, el, light: c.y > paper.top - mainTop && c.y < paper.bottom - mainTop, hue, state: -1 };
  });
  draw();
}
function draw() {
  for (const c of cells) {
    c.el.setAttribute('fill', tint(c.hue));
    c.el.setAttribute('opacity', c.exit ? .66 : .85);
  }
}
let pending = 0;
function relay() { cancelAnimationFrame(pending); pending = requestAnimationFrame(layWire); }

new ResizeObserver(resize).observe(canvas);
new ResizeObserver(relay).observe(main);
document.fonts.ready.then(relay);
resize();
if (!calm) {
  new IntersectionObserver(([e]) => { cancelAnimationFrame(heroFrame); heroFrame = e.isIntersecting ? requestAnimationFrame(tick) : 0; }).observe(canvas);
  first.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); pointer = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  first.addEventListener('pointerleave', () => pointer = null);
}

/* the small menu appears once the first screen has gone by */
const dock = $('.dock');
new IntersectionObserver(([e]) => dock.classList.toggle('show', !e.isIntersecting), { rootMargin: '-90px 0px 0px 0px' }).observe(first);

/* ---------- the end of the line: one button, and the address to copy ---------- */
const said = $('#said');
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('contact@maquette.ro'); said.textContent = 'Address copied.'; }
  catch { said.textContent = 'Copying is blocked here. Press and hold the address instead.'; }
});
document.fonts.addEventListener('loadingdone', relay);
