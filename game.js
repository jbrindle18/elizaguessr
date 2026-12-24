{
const G = window.GAME, R = G.rounds, N = R.length, MAX = 5000;
const $ = id => document.getElementById(id);
const KEY = 'ww-' + N + '-' + R.map(r => r.img).join('|');
const yMin = G.minYear ?? Math.min(...R.map(r => r.year)) - 6;
const yMax = Math.max(new Date().getFullYear(), ...R.map(r => r.year));
const fmt = n => n.toLocaleString('en-GB');

const yearPts = d => Math.round(MAX * Math.exp(-d / 4));
const placePts = km => km < 0.5 ? MAX : Math.round(MAX * Math.exp(-km / 150));
const fmtKm = km => km < 1 ? Math.round(km * 1000) + ' m' : km < 10 ? km.toFixed(1) + ' km' : fmt(Math.round(km)) + ' km';
function dist(a, b) {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

let st = load() || fresh();
let map = null, guess = null, layers = [];

function fresh() { return { i: 0, res: [], phase: 'intro' }; }
function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
const total = () => st.res.reduce((s, r) => s + r.ys + r.ps, 0);

function show(id) {
  for (const s of ['intro', 'play', 'end']) $(s).hidden = s !== id;
  $('total').textContent = fmt(total());
  $('progress').textContent = id === 'play' ? `Photo ${st.i + 1} of ${N}` : '';
  window.scrollTo(0, 0);
}

function initMap() {
  if (map) return;
  map = L.map('map', { worldCopyJump: true, zoomControl: true }).setView([54.3, -3], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  map.on('click', e => {
    if (st.phase !== 'guess') return;
    guess = e.latlng.wrap();
    clearLayers();
    layers.push(L.marker(guess, { icon: pin('you') }).addTo(map));
    $('submit').disabled = false;
    $('hint').textContent = 'Happy with that? Tap elsewhere to move it.';
  });
}
const pin = c => L.divIcon({ className: 'pin ' + c, iconSize: [22, 22], iconAnchor: [11, 11] });
function clearLayers() { layers.forEach(l => l.remove()); layers = []; }

function startRound() {
  st.phase = 'guess'; save();
  const r = R[st.i];
  show('play');
  initMap();
  $('pic').src = r.img; $('big').src = r.img;
  $('pic').alt = `Photo ${st.i + 1}`;
  $('picLabel').textContent = ''; $('picLabel').hidden = true;
  const y = $('year'); y.min = yMin; y.max = yMax;
  y.value = Math.round((yMin + yMax) / 2); setYear();
  guess = null; clearLayers();
  $('guessbox').hidden = false; $('reveal').hidden = true;
  $('submit').hidden = false; $('submit').disabled = true;
  $('next').hidden = true; $('hint').hidden = false;
  $('hint').textContent = 'Tap the map to drop your pin.';
  map.invalidateSize(); map.setView([54.3, -3], 5);
  if (R[st.i + 1]) new Image().src = R[st.i + 1].img;
}

function setYear() { $('yearOut').textContent = $('year').value; }
function nudge(d) { const y = $('year'); y.value = +y.value + d; setYear(); }

function submit() {
  if (!guess) return;
  const r = R[st.i], yr = +$('year').value;
  const yd = Math.abs(yr - r.year), km = dist(guess, r);
  st.res[st.i] = { yr, lat: guess.lat, lng: guess.lng, yd, km, ys: yearPts(yd), ps: placePts(km) };
  st.phase = 'reveal'; save();
  reveal();
}

function reveal() {
  const r = R[st.i], g = st.res[st.i];
  show('play'); initMap();
  $('pic').src = r.img; $('big').src = r.img;
  $('picLabel').textContent = `${r.place}, ${r.year}`;
  $('picLabel').hidden = false;
  $('guessbox').hidden = true; $('reveal').hidden = false;
  $('submit').hidden = true; $('hint').hidden = true;
  $('next').hidden = false;
  $('next').textContent = st.i + 1 < N ? 'Next photo' : 'See your score';
  $('cap').textContent = r.caption || '';
  $('cap').hidden = !r.caption;
  $('rYear').textContent = g.yd === 0 ? `${r.year}: spot on!` : `You said ${g.yr}, it was ${r.year} (${g.yd} yr off)`;
  $('rYearPts').textContent = '+' + fmt(g.ys);
  $('rPlace').textContent = `${fmtKm(g.km)} from ${r.place}`;
  $('rPlacePts').textContent = '+' + fmt(g.ps);
  clearLayers();
  const a = L.latLng(g.lat, g.lng), b = L.latLng(r.lat, r.lng);
  layers.push(
    L.polyline([a, b], { color: '#1d1512', weight: 3, dashArray: '6 8' }).addTo(map),
    L.marker(a, { icon: pin('you') }).addTo(map),
    L.marker(b, { icon: pin('ans') }).addTo(map).bindTooltip(r.place, { permanent: true, direction: 'top', offset: [0, -10] })
  );
  map.invalidateSize();
  if (g.km < 0.5) map.setView(b, 15); else map.fitBounds(L.latLngBounds(a, b), { padding: [40, 40], maxZoom: 15 });
  $('total').textContent = fmt(total());
}

function next() {
  st.i++;
  if (st.i >= N) { st.phase = 'end'; save(); end(); } else startRound();
}

function verdict(p) {
  return p > 0.85 ? 'Basically lived it.' : p > 0.65 ? 'You really were paying attention.'
    : p > 0.45 ? 'Not bad at all.' : p > 0.25 ? 'Hmm. Were you even there?' : 'Have we met?';
}

function end() {
  show('end');
  const t = total(), max = N * 2 * MAX;
  $('final').textContent = fmt(t);
  $('outOf').textContent = '/ ' + fmt(max);
  $('verdict').textContent = verdict(t / max);
  const rows = $('rows'); rows.textContent = '';
  st.res.forEach((g, i) => {
    const r = R[i], s = g.ys + g.ps, row = document.createElement('div');
    row.className = 'row';
    const img = document.createElement('img'); img.src = r.img; img.alt = '';
    const mid = document.createElement('div');
    const p = document.createElement('p');
    p.textContent = `${r.place}, ${r.year} · ${g.yd === 0 ? 'exact year' : g.yd + ' yr off'} · ${fmtKm(g.km)} away`;
    const m = document.createElement('div'); m.className = 'meter';
    const bar = document.createElement('i'); bar.style.width = (s / (2 * MAX) * 100) + '%';
    m.append(bar); mid.append(p, m);
    const b = document.createElement('b'); b.textContent = fmt(s);
    row.append(img, mid, b); rows.append(row);
  });
}

async function share() {
  const t = total(), text = `${G.title}: ${fmt(t)} / ${fmt(N * 2 * MAX)}\n` +
    st.res.map((g, i) => `Photo ${i + 1}: ${g.yd === 0 ? 'exact year' : g.yd + ' yr off'}, ${fmtKm(g.km)} away`).join('\n');
  const btn = $('share');
  try {
    if (navigator.share) { await navigator.share({ text }); return; }
    await navigator.clipboard.writeText(text);
    btn.textContent = 'Copied: paste it to me';
  } catch (e) {
    if (e.name !== 'AbortError') btn.textContent = 'Couldn’t copy, sorry';
  }
}

// wire up
document.title = G.title;
$('logo').textContent = G.title; $('title').textContent = G.title;
$('start').onclick = () => { st = fresh(); startRound(); };
$('year').oninput = setYear;
$('dec').onclick = () => nudge(-1);
$('inc').onclick = () => nudge(1);
$('submit').onclick = submit;
$('next').onclick = next;
$('share').onclick = share;
$('again').onclick = () => { st = fresh(); save(); $('share').textContent = 'Share my score'; show('intro'); };
$('logo').onclick = () => { st = fresh(); save(); $('share').textContent = 'Share my score'; show('intro'); };
$('zoom').onclick = () => { $('viewer').hidden = false; };
$('viewer').onclick = () => { $('viewer').hidden = true; };
addEventListener('keydown', e => { if (e.key === 'Escape') $('viewer').hidden = true; });

if (st.phase === 'guess') startRound();
else if (st.phase === 'reveal' && st.res[st.i]) reveal();
else if (st.phase === 'end') end();
else show('intro');
}
