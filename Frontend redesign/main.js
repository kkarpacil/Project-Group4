(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LIMIT = { sugar: 50, fat: 67, salt: 5 };
const LABEL = { sugar: 'Gula', fat: 'Lemak', salt: 'Garam' };
const KEYS = Object.keys(LIMIT);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let memory = store.get('cheegie-history', []);
let user = store.get('cheegie-user', '');
let current = null, picked = '', editing = false, cat = 'all';

const fmt = n => n == null ? 'tidak ada data' : (+n.toFixed(n < 1 ? 2 : 1)).toLocaleString('id-ID') + ' g';
const amount = (p, k, portion) => p[k] == null ? null : p[k] * portion / 100;
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids); return n;
}
function toast(t) {
  const n = $('#toast'); n.textContent = t; n.classList.add('on');
  clearTimeout(toast.t); toast.t = setTimeout(() => n.classList.remove('on'), 2600);
}

/* splash */
const splash = $('#splash');
const closeSplash = () => { clearInterval(loading); splash.classList.add('out'); setTimeout(() => splash.hidden = true, 750); };
splash.onclick = closeSplash;
splash.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') closeSplash(); };
const assets = [...new Set([...PRODUCTS.map(p => p.img), 'images/nomor-barcode-produk.webp', 'images/product-not-found.webp'])];
let loaded = 0;
assets.forEach(src => { const i = new Image(); i.onload = i.onerror = () => loaded++; i.src = src; });
const began = Date.now(), least = reduce ? 400 : 1600;
const loading = setInterval(() => {
  const t = Date.now() - began;
  // ikuti gambar yang sudah termuat, tapi jangan menahan lebih dari 6 detik
  const pct = t > 6000 ? 100 : Math.floor(Math.min(loaded / assets.length, t / least) * 100);
  $('#load-fill').style.width = pct + '%';
  $('#load-num').textContent = pct + '%';
  if (pct >= 100) { clearInterval(loading); setTimeout(closeSplash, 250); }
}, 60);

/* mata mengikuti kursor */
addEventListener('pointermove', e => {
  $$('.eye b').forEach(p => {
    const r = p.parentElement.getBoundingClientRect();
    if (!r.width) return;
    const dx = e.clientX - r.left - r.width/2, dy = e.clientY - r.top - r.height/2;
    const d = Math.min(r.width * .11, Math.hypot(dx, dy) / 12), a = Math.atan2(dy, dx);
    p.style.translate = `${Math.cos(a)*d}px ${Math.sin(a)*d}px`;
  });
  if (reduce) return;
  $$('.fl').forEach(f => {
    const k = +f.dataset.depth * 22;
    f.style.translate = `${(e.clientX/innerWidth - .5)*k}px ${(e.clientY/innerHeight - .5)*k}px`;
  });
});

/* sendok */
const spoon = '<svg viewBox="0 0 40 100" aria-hidden="true"><path d="M20 3C9 3 4 13 4 24s7 19 12 21v44a4 4 0 0 0 8 0V45c5-2 12-10 12-21S31 3 20 3Z" fill="#FFFDE9" stroke="#170B0D" stroke-width="3"/><ellipse cx="20" cy="22" rx="10" ry="13" fill="#FFF000"/></svg>';
$$('.spoons').forEach(s => s.innerHTML = spoon.repeat(+s.dataset.n));

/* katalog */
PRODUCTS.forEach(p => {
  const a = el('a', { className: 'card', href: '#detail' },
    el('img', { src: p.img, alt: '', loading: 'lazy' }),
    el('h3', { textContent: p.name }), el('span', { textContent: 'Cek gizi' }));
  a.dataset.id = p.id;
  a.onclick = () => openProduct(p);
  if (!reduce) {
    a.onpointermove = e => {
      if (e.pointerType !== 'mouse') return;
      const r = a.getBoundingClientRect();
      a.style.transform = `rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*14}deg)`;
    };
    a.onpointerleave = () => a.style.transform = '';
  }
  $('#grid').append(a);
});
function filter() {
  const q = $('#search').value.trim().toLowerCase(); let n = 0;
  $$('.card').forEach(c => {
    const p = PRODUCTS.find(x => x.id === c.dataset.id);
    c.hidden = !(p.name.toLowerCase().includes(q) && (cat === 'all' || p.cat === cat));
    if (!c.hidden) n++;
  });
  $('#no-result').hidden = n > 0;
  window.ScrollTrigger?.refresh();
}
$('#search').oninput = filter;
$$('.chips button').forEach(b => b.onclick = () => {
  cat = b.dataset.cat;
  $$('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
  filter();
});

/* detail */
function openProduct(p) {
  current = p;
  $('#d-img').src = p.img; $('#d-img').alt = p.name;
  $('#d-tag').textContent = p.cat === 'mie' ? 'Mi instan' : p.cat;
  $('#d-name').textContent = p.name;
  $('#d-desc').textContent = p.desc;
  const unit = p.unit === 'ml' ? 'mililiter' : 'gram';
  $$('.u').forEach(n => n.textContent = unit);
  $$('.us').forEach(n => n.textContent = p.unit);
  chosen = 'sugar'; setMode('porsi', false);
  const chart = $('#d-chart'); chart.replaceChildren();
  KEYS.forEach(k => {
    const b = el('button', { type: 'button', className: 'col' }, el('span'), el('i'), el('span', { textContent: LABEL[k].toUpperCase() }), el('small'));
    b.dataset.k = k;
    b.onclick = () => { chosen = k; paint(); };
    chart.append(b);
  });
  const quick = p.id
    ? [[p.size / 4, '¼ kemasan'], [p.size / 2, '½ kemasan'], [p.size, '1 kemasan'], [p.size * 2, '2 kemasan']]
    : [50, 100, 150, 200].map(v => [v, `${v} ${p.unit}`]);
  $('#presets').replaceChildren(...quick.map(([v, t]) => {
    const b = el('button', { type: 'button', textContent: t });
    b.dataset.v = Math.round(v);
    b.onclick = () => setPortion(Math.round(v));
    return b;
  }));
  $('#portion-range').max = Math.max(500, p.size * 2);
  setPortion(p.size);
}

let chosen = 'sugar', mode = 'porsi';
// ukuran sendok mengikuti batas harian di beranda: 4 sdm gula, 5 sdm lemak, 1 sdt garam
const SPOON = { sugar: [4, 'sendok makan'], fat: [5, 'sendok makan'], salt: [1, 'sendok teh'] };
const spoonIcon = '<svg viewBox="0 0 40 100"><path d="M20 3C9 3 4 13 4 24s7 19 12 21v44a4 4 0 0 0 8 0V45c5-2 12-10 12-21S31 3 20 3Z" fill="currentColor" stroke="#170B0D" stroke-width="3"/></svg>';
function setMode(m, redraw = true) {
  mode = m;
  $$('.seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
  if (redraw) paint();
}
$$('.seg button').forEach(b => b.onclick = () => setMode(b.dataset.mode));
function paint() {
  if (!current) return;
  const x = Math.max(0, Number($('#portion').value) || 0), base = mode === 'porsi' ? x : 100;
  const what = mode === 'porsi' ? `porsi ${x} ${current.unit}` : `100 ${current.unit}`;
  $$('#d-chart .col').forEach(c => {
    const k = c.dataset.k, v = amount(current, k, base), pct = v == null ? null : v / LIMIT[k] * 100;
    const [value, bar, , small] = c.children;
    value.textContent = v == null ? '?' : fmt(v);
    small.textContent = pct == null ? 'tidak ada data' : Math.round(pct) + '%';
    bar.style.setProperty('--h', (pct ? Math.max(8, Math.min(100, pct)) : 0) + '%');
    bar.classList.toggle('over', pct > 100);
    c.setAttribute('aria-pressed', k === chosen);
  });
  $('#d-basis').textContent = `Angka untuk ${what}. Tabung penuh berarti batas harian. Ketuk tabung untuk melihat sendoknya.`;

  const v = amount(current, chosen, base), [daily, spoonName] = SPOON[chosen], row = $('#spoon-row');
  row.replaceChildren();
  if (v == null) $('#spoon-text').textContent = `Data ${LABEL[chosen].toLowerCase()} produk ini tidak ada.`;
  else {
    const n = v / (LIMIT[chosen] / daily);
    $('#spoon-text').textContent = `${LABEL[chosen]} dalam ${what}: sekitar ${n.toLocaleString('id-ID', { maximumFractionDigits: 1 })} ${spoonName}, dari jatah harian ${daily}.` + (n > 8 ? ' Gambar dibatasi 8 sendok.' : '');
    for (let i = 0; i < Math.min(8, Math.max(daily, Math.ceil(n))); i++) {
      const s = el('span', { className: i < daily ? 'sp' : 'sp extra' });
      s.innerHTML = spoonIcon + spoonIcon;
      s.lastChild.style.clipPath = `inset(0 ${100 - Math.max(0, Math.min(1, n - i)) * 100}% 0 0)`;
      row.append(s);
    }
  }

  const known = KEYS.filter(k => current[k] != null).map(k => [k, amount(current, k, x) / LIMIT[k] * 100]).sort((a, b) => b[1] - a[1]);
  const over = known.filter(([, pct]) => pct > 100).map(([k]) => LABEL[k].toLowerCase());
  $('#d-verdict').textContent = !(x > 0) || !known.length ? 'Pilih porsi dulu.'
    : over.length ? `Porsi ini sudah melewati batas harian ${over.join(' dan ')}.`
    : `Paling banyak terpakai: ${LABEL[known[0][0]].toLowerCase()}, ${Math.round(known[0][1])}% dari batas harian.`;
  $$('#presets button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === x));
}
function setPortion(v, from) {
  if (from !== 'num') $('#portion').value = v;
  $('#portion-range').value = v;
  const x = Number(v);
  $('#d-live').textContent = current && x > 0
    ? `${x} ${current.unit} berisi ` + KEYS.map(k => `${LABEL[k].toLowerCase()} ${fmt(amount(current, k, x))}`).join(', ') + '.'
    : 'Isi porsi lebih dari 0.';
  paint();
}
$('#portion').oninput = e => setPortion(e.target.value, 'num');
$('#portion-range').oninput = e => setPortion(e.target.value);
$('#check').onclick = () => {
  const x = Number($('#portion').value);
  if (!(x > 0 && x <= 5000)) return toast('Isi porsi antara 1 dan 5000.');
  current.portion = x;
  location.hash = 'result';
};

/* hasil */
function renderResult() {
  const p = current;
  $('#r-name').textContent = p.name;
  $('#r-portion').textContent = `Porsi ${p.portion} ${p.unit}`;
  const box = $('#rings'); box.replaceChildren();
  KEYS.forEach(k => {
    const v = amount(p, k, p.portion), pct = v == null ? 0 : Math.round(v / LIMIT[k] * 100);
    const num = el('b', { textContent: v == null ? '?' : '0%' });
    const ring = el('div', { className: 'ring' }, num);
    ring.style.setProperty('--c', { sugar: '#C90045', fat: '#913CFF', salt: '#536DB0' }[k]);
    let extra = k === 'salt' && v != null ? ` (natrium ±${Math.round(v / 2.5 * 1000)} mg)` : '';
    box.append(el('div', {}, ring, el('p', { textContent: `${LABEL[k]}: ${fmt(v)}${extra}` })));
    if (v == null) return;
    let t0;
    const step = t => {
      t0 ??= t; const q = reduce ? 1 : Math.min(1, (t - t0) / 900), now = pct * (1 - (1-q)**3);
      ring.style.setProperty('--p', Math.min(100, now)); num.textContent = Math.round(now) + '%';
      if (q < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  picked = iso(new Date()); month = new Date(); month.setDate(1); calendar();
}
let month = new Date();
function calendar() {
  const y = month.getFullYear(), m = month.getMonth();
  $('#month').textContent = month.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  const days = $('#days'); days.replaceChildren();
  for (let i = 0; i < (new Date(y, m, 1).getDay() + 6) % 7; i++) days.append(el('span'));
  for (let d = 1; d <= new Date(y, m+1, 0).getDate(); d++) {
    const key = iso(new Date(y, m, d));
    const b = el('button', { type: 'button', textContent: d });
    b.setAttribute('aria-pressed', key === picked);
    b.onclick = () => { picked = key; calendar(); };
    days.append(b);
  }
}
$('#prev').onclick = () => { month.setMonth(month.getMonth()-1); calendar(); };
$('#next').onclick = () => { month.setMonth(month.getMonth()+1); calendar(); };
function persist() { store.set('cheegie-history', memory); $('#history-count').textContent = memory.length; }
$('#save').onclick = () => {
  const { name, unit, portion, sugar, fat, salt } = current;
  memory.unshift({ name, unit, portion, sugar, fat, salt, date: picked, note: '' });
  persist(); toast('Tersimpan ke riwayat'); location.hash = 'history';
};

/* riwayat */
function renderHistory() {
  const today = $('#today'); today.replaceChildren();
  const list = $('#history-list'); list.replaceChildren();
  const now = memory.filter(h => h.date === iso(new Date()));
  if (now.length) {
    today.append(el('p', { className: 'muted', textContent: 'Total hari ini dibanding batas harian' }));
    KEYS.forEach(k => {
      const sum = now.reduce((s, h) => s + (amount(h, k, h.portion) ?? 0), 0), pct = Math.round(sum / LIMIT[k] * 100);
      const fill = el('i'); fill.style.width = Math.min(100, pct) + '%';
      const partial = now.some(h => h[k] == null) ? ' (sebagian data tidak ada)' : '';
      today.append(el('div', { className: 'meter' }, `${LABEL[k]} ${fmt(sum)}, ${pct}%${partial}`, el('div', {}, fill)));
    });
  }
  if (!memory.length) list.append(el('p', { className: 'empty', textContent: 'Belum ada catatan. Pilih produk, hitung porsinya, lalu simpan.' }));
  memory.forEach((h, i) => {
    const card = el('article', { className: 'hcard' },
      el('h3', { textContent: h.name }),
      el('p', { textContent: `${h.date}, porsi ${h.portion} ${h.unit}` }),
      el('p', { textContent: KEYS.map(k => `${LABEL[k]} ${fmt(amount(h, k, h.portion))}`).join(' | ') }));
    if (h.note) card.append(el('p', { textContent: 'Catatan: ' + h.note }));
    if (editing) {
      const por = el('input', { type: 'number', min: 1, value: h.portion });
      const note = el('input', { value: h.note || '', maxLength: 120 });
      const ok = el('button', { type: 'button', textContent: 'Simpan perubahan' });
      const del = el('button', { type: 'button', textContent: 'Hapus' });
      ok.onclick = () => {
        if (!(+por.value > 0)) return toast('Porsi harus lebih dari 0.');
        h.portion = +por.value; h.note = note.value.trim(); persist(); renderHistory(); toast('Perubahan tersimpan');
      };
      del.onclick = () => { memory.splice(i, 1); persist(); renderHistory(); toast('Catatan dihapus'); };
      card.append(el('div', { className: 'edit-row' }, el('label', {}, 'Porsi', por), el('label', {}, 'Catatan', note), ok, del));
    }
    list.append(card);
  });
}
$('#edit').onclick = e => {
  editing = !editing;
  e.target.textContent = editing ? 'Selesai' : 'Ubah';
  e.target.setAttribute('aria-pressed', editing);
  renderHistory();
};

/* barcode */
$('#scan-form').onsubmit = async e => {
  e.preventDefault();
  const code = $('#barcode').value.trim(), msg = $('#scan-msg'), btn = $('#scan-submit');
  const say = t => { msg.textContent = t; msg.hidden = false; };
  if (!/^\d{8,14}$/.test(code)) return say('Barcode harus 8 sampai 14 angka.');
  say('Sedang mencari produk...'); btn.disabled = true;
  try {
    const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json`);
    if (res.status === 404) return location.hash = 'notfound';
    if (!res.ok) throw new Error(res.status);
    const data = await res.json(), pr = data.product, n = pr?.nutriments || {};
    const num = v => v == null || !Number.isFinite(+v) ? null : +v;
    const v = { sugar: num(n.sugars_100g), fat: num(n.fat_100g), salt: num(n.salt_100g) };
    if (data.status !== 1 || !pr || KEYS.every(k => v[k] == null)) return location.hash = 'notfound';
    const ml = /\d\s*(ml|cl|l)\b/i.test(pr.quantity || '');
    openProduct({ ...v, name: pr.product_name || 'Produk tanpa nama', desc: pr.brands || 'Merek tidak tersedia.',
      img: pr.image_url || 'images/product-not-found.webp', unit: ml ? 'ml' : 'g', size: 100, cat: ml ? 'minuman' : 'produk' });
    msg.hidden = true; location.hash = 'detail';
  } catch {
    say(/claude/.test(location.hostname)
      ? 'Pratinjau ini tidak bisa menghubungi Open Food Facts. Pencarian barcode jalan setelah situs di-hosting sendiri. Untuk sekarang, pilih produk dari daftar.'
      : 'Pencarian gagal. Periksa koneksi internet lalu coba lagi.');
  } finally { btn.disabled = false; }
};

/* daftar */
function greet() {
  if (!user) return;
  $('#hello-name').textContent = user;
  $('#display-username').textContent = user.toUpperCase();
  $('#nav-user').textContent = user.slice(0, 12);
}
$('#register-form').onsubmit = e => {
  e.preventDefault();
  user = $('#username').value.trim(); if (!user) return toast('Username belum diisi.');
  store.set('cheegie-user', user); e.target.reset(); greet(); location.hash = 'home';
};

/* router */
const views = ['home','register','detail','result','history','scan','notfound'];
let wantScroll = null, shown = '';
function route() {
  let h = location.hash.slice(1) || 'home';
  if (h === 'katalog') { h = 'home'; wantScroll = 'katalog'; }
  if (!views.includes(h) || (h === 'detail' && !current) || (h === 'result' && !current?.portion)) h = 'home';
  views.forEach(v => $('#view-' + v).hidden = v !== h);
  $('#fab').hidden = h === 'scan';
  $('.tabs').dataset.on = h === 'register' ? '' : h === 'history' ? '1' : '0';
  $$('.tabs a').forEach((a, i) => String(i) === $('.tabs').dataset.on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  // halaman baru masuk searah dengan posisi tabnya
  if (shown && shown !== h && !reduce) $('#view-' + h).animate(
    h === 'home' ? [{ opacity: 0 }, { opacity: 1 }] // tanpa geser: pin ScrollTrigger diukur saat ini
     : [{ opacity: 0, translate: h === 'history' ? '48px 0' : shown === 'history' ? '-48px 0' : '0 24px' }, { opacity: 1, translate: '0 0' }],
    { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)' });
  shown = h;
  if (h === 'result') renderResult();
  if (h === 'history') renderHistory();
  scrollTo(0, 0);
  if (h === 'home') {
    window.ScrollTrigger?.refresh();
    if (wantScroll) { $('#' + wantScroll).scrollIntoView(); wantScroll = null; }
  }
}
$$('[data-scroll]').forEach(a => a.onclick = e => {
  e.preventDefault();
  if ($('#view-home').hidden) { wantScroll = a.dataset.scroll; location.hash = 'home'; }
  else $('#' + a.dataset.scroll).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
});
$$('[data-go]').forEach(b => b.onclick = () => location.hash = b.dataset.go);
addEventListener('hashchange', route);

/* scroll: parallax dan adegan GGL */
function motion() {
  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  // bilah alamat HP yang muncul-hilang jangan membuat adegan melompat
  ScrollTrigger.config({ ignoreMobileResize: true });
  const hero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  $$('.fl').forEach(f => gsap.to(f, { y: () => -220 * f.dataset.depth, ease: 'none', scrollTrigger: { ...hero } }));
  gsap.to('.hero-copy', { y: 110, ease: 'none', scrollTrigger: { ...hero } });

  const box = $('#ggl'), panels = $$('.ggl-panel');
  if (innerHeight >= 560) {
    box.classList.add('pinned');
    gsap.set(panels.slice(1), { autoAlpha: 0 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'top top', end: '+=2200', pin: true, scrub: .5 } });
    panels.forEach((p, i) => {
      if (i) tl.to(panels[i-1], { autoAlpha: 0, y: -60, duration: .4 })
        .to(box, { '--bg': p.dataset.bg, duration: .4 }, '<')
        .fromTo(p, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: .4 });
      tl.from(p.querySelectorAll('.spoons svg'), { y: -140, rotation: -50, autoAlpha: 0, stagger: .2, ease: 'back.out(1.6)', duration: .5 })
        .to({}, { duration: .5 });
    });
  }
  ScrollTrigger.batch('.card', { start: 'top 95%', once: true,
    onEnter: els => gsap.from(els, { scale: .7, rotation: i => i % 2 ? 5 : -5, stagger: .06, duration: .45, ease: 'back.out(2)', clearProps: 'transform' }) });
}

greet(); persist(); motion(); route();
})();
