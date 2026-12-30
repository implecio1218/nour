// Nour : application hors ligne (Coran, adhkar, douas, omra…)
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('nour.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('nour.' + k, JSON.stringify(v)); } catch {} },
};

const IC = {"bell": "<svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z\"/><path d=\"M10 20.5a2 2 0 0 0 4 0\"/></svg>", "sun": "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6\"/></svg>", "moon": "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z\"/></svg>", "beads": "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"4.5\" r=\"1.8\"/><circle cx=\"17.3\" cy=\"6.7\" r=\"1.8\"/><circle cx=\"19.5\" cy=\"12\" r=\"1.8\"/><circle cx=\"17.3\" cy=\"17.3\" r=\"1.8\"/><circle cx=\"6.7\" cy=\"6.7\" r=\"1.8\"/><circle cx=\"4.5\" cy=\"12\" r=\"1.8\"/><circle cx=\"6.7\" cy=\"17.3\" r=\"1.8\"/><path d=\"M12 19.5v2.5\"/></svg>", "compass": "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 6.5l2.6 5.5h-5.2z\" fill=\"currentColor\"/><path d=\"M12 17.5l-2.6-5.5h5.2z\" opacity=\".4\"/></svg>", "quran": "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5V19\"/></svg>", "hands": "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.5 21H6.8L3 16.5V9.5a1.5 1.5 0 0 1 3 0V14\"/><path d=\"M6 14l2.8-4.6a1.6 1.6 0 0 1 2.7 1.7L10.5 13v8\"/><path d=\"M13.5 21h3.7l3.8-4.5V9.5a1.5 1.5 0 0 0-3 0V14\"/><path d=\"M18 14l-2.8-4.6a1.6 1.6 0 0 0-2.7 1.7l1 1.9v8\"/></svg>", "sprout": "<svg aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 21v-9\"/><path d=\"M12 12c0-4 3-7 8-7 0 4-3 7-8 7z\"/><path d=\"M12 14c0-3-2.5-5.5-7-5.5 0 3 2.5 5.5 7 5.5z\"/></svg>"};
const I = {
  book: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5V19"/></svg>',
  target: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
  gear: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
  back: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
  play: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l14 8-14 8z"/></svg>',
  pause: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  rep: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 014-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 01-4 4H4"/></svg>',
  close: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  more: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  bm: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  bmo: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  search: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  dl: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  copy: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/></svg>',
  text: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7V5h12v2M10 5v14M7 19h6M14 13h6M17 13v6"/></svg>',
  chk: '<svg class="chk" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  prev: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
  next: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
};

/* ---------- data ---------- */
let SURAHS = [];
const qcache = new Map();
async function surahs() {
  if (!SURAHS.length) SURAHS = await (await fetch('data/surahs.json')).json();
  return SURAHS;
}
async function surah(n) {
  if (!qcache.has(n)) qcache.set(n, fetch(`data/q/${n}.json`).then((r) => r.json()).then((d) => d.v));
  return qcache.get(n);
}

/* ---------- settings ---------- */
const APP_V = '214';
const FRESH = store.get('settings', null) == null;
const S = Object.assign({ ar: true, ph: true, fr: true, size: 1, last: null, bms: [] }, store.get('settings', {}));
if (S.welcomed === undefined) { S.welcomed = !FRESH || (navigator.webdriver && !window.__welcome); }
const save = () => store.set('settings', S);
if (S.acc === undefined) { S.acc = S.nom === 'Hafid'; save(); }
if (S.nom) { delete S.nom; save(); }
function applySize() {
  const k = S.size;
  document.documentElement.style.setProperty('--ar', `${Math.round(26 * k)}px`);
  document.documentElement.style.setProperty('--tx', `${Math.round(16 * k)}px`);
}
applySize();

function toast(msg) {
  const t = $('#toast'); t.innerHTML = `<i></i><span>${esc(String(msg))}</span>`; t.classList.remove('on'); void t.offsetWidth; t.classList.add('on');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), Math.min(4200, 1800 + String(msg).length * 30));
}

/* ---------- audio ---------- */
const pad = (n) => String(n).padStart(3, '0');
const RECITERS = {
  alafasy: { n: 'Mishary Alafasy', d: 'Voix claire et posée, la plus écoutée', f: 'Alafasy_128kbps' },
  husary_m: { n: 'Al-Husary, version enseignement', d: 'Lent et très articulé : parfait pour apprendre et répéter', f: 'Husary_Muallim_128kbps', learn: 1 },
  minshawi_t: { n: 'Al-Minshawi, version enseignement', d: 'Lent, pensé pour l’apprentissage', f: 'Minshawy_Teacher_128kbps', learn: 1 },
  husary: { n: 'Al-Husary', d: 'Le tajwid de référence, rythme régulier', f: 'Husary_128kbps', learn: 1 },
  sudais: { n: 'As-Sudais', d: 'Imam de la Mosquée sacrée', f: 'Abdurrahmaan_As-Sudais_192kbps' },
  shuraim: { n: 'Ash-Shuraym', d: 'Ancien imam de la Mosquée sacrée', f: 'Saood_ash-Shuraym_128kbps' },
};
const recK = () => (S.rec && RECITERS[S.rec] ? S.rec : 'alafasy');
const recHosts = (k = recK()) => (k === 'alafasy'
  ? [(s, a) => `https://raw.githubusercontent.com/quran-by-verses/mishary-alafasy-128/main/verses/${pad(s)}${pad(a)}.mp3`, (s, a) => `https://everyayah.com/data/Alafasy_128kbps/${pad(s)}${pad(a)}.mp3`]
  : [(s, a) => `https://everyayah.com/data/${RECITERS[k].f}/${pad(s)}${pad(a)}.mp3`]);
const AUDIO_CACHE = 'nour-audio-v1';
const audioKey = (s, a, k = recK()) => `/audio/${k}/${pad(s)}${pad(a)}.mp3`;

async function cachedAudio(s, a) {
  if (!('caches' in window)) return null;
  try {
    const c = await caches.open(AUDIO_CACHE);
    const r = await c.match(audioKey(s, a));
    return r ? URL.createObjectURL(await r.blob()) : null;
  } catch { return null; }
}
async function fetchAudio(s, a) {
  let err;
  for (const h of recHosts()) {
    try {
      const r = await fetch(h(s, a), { mode: 'cors' });
      if (r.ok) return r;
      err = new Error(r.status);
    } catch (e) { err = e; }
  }
  throw err;
}
let AIDX = {};
function audioIndex(k = recK()) {
  if (!AIDX[k]) AIDX[k] = (async () => {
    const per = {}; let total = 0; if (!('caches' in window)) return { per, total };
    try { const c = await caches.open(AUDIO_CACHE); const pre = `/audio/${k}/`;
      for (const r of await c.keys()) { const pth = new URL(r.url).pathname; if (pth.startsWith(pre)) { const sn = +pth.slice(pre.length, pre.length + 3); per[sn] = (per[sn] || 0) + 1; total++; } } } catch {}
    return { per, total };
  })();
  return AIDX[k];
}
async function hasSurahAudio(n) { return (await audioIndex()).per[n] || 0; }

const D = {
  el: new Audio(), btn: null,
  play(src, btn) {
    if (this.btn === btn && !this.el.paused) { this.stop(); return; }
    this.stop(); P.el.pause();
    this.btn = btn;
    const go = (u) => { this.el.src = u; this.el.play().catch(() => toast('Audio indisponible')); };
    if ('caches' in window) caches.open('nour-duas-audio-v2').then((c) => c.match(src, { ignoreSearch: true })).then((r) => (r ? r.blob().then((b) => go(URL.createObjectURL(b))) : go(src))).catch(() => go(src));
    else go(src);
    if (btn) { btn.innerHTML = I.pause; btn.setAttribute('aria-label', 'Pause'); }
  },
  stop() { this.el.pause(); if (this.btn) { this.btn.innerHTML = I.play; this.btn.setAttribute('aria-label', 'Écouter'); } this.btn = null; },
};
D.el.addEventListener('ended', () => D.stop());
const stopAudio = () => { D.stop(); if (P.s) { P.el.pause(); P.queue = null; } };
const P = {
  el: new Audio(), s: 0, a: 0, n: 0, playing: false, repeat: false, url: null, name: '', queue: null,
  playList(list) { if (!list.length) return; this.queue = list.slice(1); this.repeat = false; this.load(list[0][0], list[0][1], true, true); },
  async load(s, a, autoplay = true, inList = false) {
    try { if (typeof QA !== 'undefined' && QA.el && !QA.el.paused) QA.el.pause(); } catch {}
    if (!inList) this.queue = null;
    D.stop();
    const ss = await surahs();
    this.s = s; this.a = a; this.n = ss[s - 1].v; this.name = ss[s - 1].tr;
    if (this.url) { URL.revokeObjectURL(this.url); this.url = null; }
    const local = await cachedAudio(s, a);
    this.url = local;
    this.el.src = local || recHosts()[0](s, a);
    this.el.dataset.fallback = local ? '' : '1';
    if (!this.queue) { S.last = { s, a }; save(); markRead(s, a); }
    renderPlayer(); markCurrent();
    if (autoplay) this.el.play().catch(() => { this.playing = false; renderPlayer(); });
  },
  toggle() { if (!this.s) return; this.el.paused ? this.el.play() : this.el.pause(); },
  next() {
    if (this.queue) { if (this.queue.length) { const [s, a] = this.queue.shift(); this.load(s, a, true, true); } else { this.queue = null; this.el.pause(); } return; }
    if (this.a < this.n) this.load(this.s, this.a + 1); else if (this.s < 114) { const ns = this.s + 1; this.load(ns, 1).then(() => toast('Sourate suivante : ' + this.name)); if (route.name === 'read' && route.s === ns - 1) location.hash = '#/coran/' + ns; } else { this.el.pause(); toast('Fin du Coran. Qu’Allah l’accepte.'); }
  },
  prev() { if (this.a > 1) this.load(this.s, this.a - 1); },
  stop() { this.el.pause(); this.s = 0; renderPlayer(); markCurrent(); },
};
P.el.preload = 'auto';
P.el.addEventListener('play', () => { P.playing = true; renderPlayer(); });
P.el.addEventListener('pause', () => { P.playing = false; renderPlayer(); });
P.el.addEventListener('ended', () => { if (P.repeat) { P.el.currentTime = 0; P.el.play(); } else P.next(); });
P.el.addEventListener('timeupdate', () => { const i = $('#player .bar i'); if (i && P.el.duration) i.style.width = `${(100 * P.el.currentTime) / P.el.duration}%`; });
P.el.addEventListener('error', () => {
  if (P.el.dataset.fallback === '1') { P.el.dataset.fallback = '2'; P.el.src = (recHosts()[1] || recHosts()[0])(P.s, P.a); P.el.play().catch(() => {}); return; }
  P.playing = false; renderPlayer();
  toast(navigator.onLine ? 'Audio indisponible pour ce verset' : 'Hors ligne : télécharge l’audio de cette sourate');
});
if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => P.toggle());
  navigator.mediaSession.setActionHandler('pause', () => P.toggle());
  navigator.mediaSession.setActionHandler('nexttrack', () => P.next());
  navigator.mediaSession.setActionHandler('previoustrack', () => P.prev());
}

function renderPlayer() {
  const el = $('#player');
  if (!P.s) { el.hidden = true; document.body.classList.remove('has-player'); return; }
  el.hidden = false; document.body.classList.add('has-player');
  el.innerHTML = `
    <button class="pp" aria-label="${P.playing ? 'Pause' : 'Lecture'}">${P.playing ? I.pause : I.play}</button>
    <div class="info"><b>${esc(P.name)}</b><small>Verset ${P.a}/${P.n} · Alafasy${P.url ? ' · hors ligne' : ''}</small><div class="bar"><i></i></div></div>
    <button class="sm" data-k="prev" aria-label="Verset précédent">${I.prev}</button>
    <button class="sm" data-k="rep" aria-label="Répéter le verset" aria-pressed="${P.repeat}">${I.rep}</button>
    <button class="sm" data-k="next" aria-label="Verset suivant">${I.next}</button>`;
  el.querySelector('.pp').onclick = () => P.toggle();
  el.querySelectorAll('.sm').forEach((b) => (b.onclick = () => {
    const k = b.dataset.k;
    if (k === 'prev') P.prev(); else if (k === 'next') P.next(); else { P.repeat = !P.repeat; renderPlayer(); toast(P.repeat ? 'Verset en boucle' : 'Lecture continue'); }
  }));
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: `${P.name} · ${P.a}`, artist: 'Mishary Alafasy' });
}
function markCurrent() {
  document.querySelectorAll('.v.cur').forEach((v) => v.classList.remove('cur'));
  if (!P.s || route.name !== 'read' || route.s !== P.s) return;
  const v = document.getElementById('v' + P.a);
  if (v) { v.classList.add('cur'); if (P.playing || !P.el.paused) v.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
}

/* ---------- sheet ---------- */
function sheet(html, onmount) {
  const sh = $('#sheet');
  sh.innerHTML = `<div class="panel" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  sh.hidden = false;
  sh.onclick = (e) => { if (e.target === sh) closeSheet(); };
  onmount && onmount(sh.querySelector('.panel'));
}
function closeSheet() { $('#sheet').hidden = true; $('#sheet').innerHTML = ''; }

/* ---------- Avant le départ ---------- */
const CK = [
  ['papiers', 'Papiers et Nusuk', '#5ab0ff', [
    ['pass', 'Passeports valides', 'Au moins 6 mois après la date du retour'],
    ['visa', 'Visas dans Nusuk', 'Omra ou tourisme, imprimés et en capture d’écran'],
    ['permis', 'Créneau de omra réservé dans Nusuk', 'Le QR code est contrôlé à l’entrée de la Mosquée sacrée'],
    ['rawdah', 'Permis Rawdah pour Médine', 'Gratuit, dans Nusuk, horaires séparés hommes et femmes'],
    ['vacc', 'Vaccins demandés vérifiés', 'Sur le site officiel Nusuk ou auprès de ton agence'],
    ['billets', 'Billets, hôtels, assurance', 'Hors ligne aussi : captures ou PDF dans le téléphone'],
    ['argent', 'Carte bancaire et un peu de riyals', 'Pour le taxi et les petits achats'],
  ]],
  ['ihram', 'Ihram', '#e8c26a', [
    ['tenue', 'Deux tenues d’ihram', 'Une de rechange, plus une ceinture ou pochette'],
    ['sansp', 'Savon et soins sans parfum', 'Le parfum est interdit une fois en état d’ihram'],
    ['sandales', 'Sandales confortables', 'Beaucoup de marche sur le marbre'],
    ['ciseaux', 'Petits ciseaux', 'Pour couper les cheveux à la fin de la omra'],
  ]],
  ['elle', 'Fauteuil roulant', '#c98cff', [
    ['fauteuil', 'Fauteuil vérifié ou réservé sur place', 'Pneus, freins, repose-pieds'],
    ['medic', 'Médicaments et ordonnances', 'En double, dans le bagage à main'],
    ['coussin', 'Coussin et vêtements amples', 'Pour les longues prières assise'],
    ['chariot', 'Voiturette électrique pour le tawaf et le sa’i', 'Réservable en ligne sur la plateforme officielle de la Présidence des deux Mosquées saintes, ou sur place'],
    ['ascens', 'Accès fauteuil repérés', 'Les agents indiquent les portes avec rampe et ascenseur'],
  ]],
  ['tel', 'Téléphone', '#3dd6c0', [
    ['charge', 'Chargeur et batterie externe', 'Nour, GPS et traducteur consomment'],
    ['sim', 'eSIM ou forfait pour l’Arabie saoudite', 'Le traducteur, Nour en ligne et la carte en ont besoin'],
    ['ecout', 'Écouteurs', 'Pour écouter les douas pendant le tawaf et le sa’i'],
  ]],
];
async function ckLive() {
  const [aud, taf, had] = await Promise.all([audioCount().catch(() => 0), tafCount(), hadHave()]);
  let he = 0; try { he = (await (await caches.open(HE_CACHE)).keys()).length; } catch {}
  const R = remPrefs(); const bak = store.get('bakT', 0); const hotel = (S.places || []).some((p) => p.ic === 'hotel');
  return [
    ['n_perso', 'Mes douas personnelles écrites', (S.perso || []).length ? `${S.perso.length} douas prêtes pour le tawaf et le sa’i` : 'Tes demandes à toi, à relire pendant les rites', !!(S.perso || []).length, '#/douas/perso'],
    ['n_aud', 'Coran à écouter sans internet', aud ? `${aud} sourates téléchargées` : 'Dans Réglages, un toucher pour télécharger', aud >= 30, '#/reglages'],
    ['n_rem', 'Rappels activés', R.on ? (R.pr ? `Avant chaque prière : ${R.pr} min` : 'Active aussi « Avant chaque prière »') : 'Adhkar et prières, à l’heure de La Mecque', !!(R.on && R.pr), '#/reglages?r=1'],
    ['n_bak', 'Sauvegarde complète faite', bak ? `Le ${new Date(bak).toLocaleDateString('fr-FR')}` : 'Tes douas et réglages, si le téléphone casse', !!bak && Date.now() - bak < 30 * 864e5, '#/reglages'],
    ['n_hot', 'Hôtel enregistré dans « Me repérer »', hotel ? 'Fait' : 'À faire en arrivant, devant l’hôtel', hotel, '#/porte?open=add'],
  ];
}
async function viewDepart() {
  const live = await ckLive(); const C = S.check || {};
  const CKS = CK.filter(([g]) => g !== 'elle' || S.acc);
  const all = CKS.flatMap(([, , , it]) => it.map(([k]) => !!C[k])).concat(live.map((x) => x[3]));
  const done = all.filter(Boolean).length, tot = all.length, pc = Math.round((100 * done) / tot);
  const item = (k, t, s, on, href, col, auto) => `<${auto ? 'a' : 'button'} class="ckit ${on ? 'on' : ''}" ${auto ? `href="${href}"` : `data-k="${k}"`} style="--c:${col}"><span class="ckbox">${on ? CHECK : ''}</span><span class="ckt"><b>${esc(t)}</b><small>${esc(s)}</small></span>${auto ? `<span class="ckgo">${on ? 'Prêt' : 'Régler'}</span>` : ''}</${auto ? 'a' : 'button'}>`;
  $('#view').innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/omra" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Avant le départ</h1><small class="muted">Coche au fur et à mesure, tout reste sur ton téléphone</small></div></div></div>
    <div class="ckhero"><svg viewBox="0 0 120 120" class="ckring"><circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,.08)" stroke-width="12" fill="none"/><circle cx="60" cy="60" r="50" stroke="url(#ckg)" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="${(314 * pc) / 100} 314" transform="rotate(-90 60 60)" class="ckarc"/><defs><linearGradient id="ckg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ff0dd"/><stop offset="1" stop-color="#e8c26a"/></linearGradient></defs></svg>
      <div class="ckpc"><b>${pc}<small>%</small></b><span>${done} / ${tot}</span></div>
      <p>${pc === 100 ? 'Tout est prêt. Qu’Allah facilite votre voyage.' : pc >= 70 ? 'Presque prêt, il reste quelques points.' : 'Une chose après l’autre, tu as le temps.'}</p></div>
    <section class="ckgrp" style="--c:#e8c26a"><h3><span class="ckdot"></span>Nour prêt<small>vérifié tout seul</small></h3>${live.map(([k, t, s, on, href]) => item(k, t, s, on, href, '#e8c26a', true)).join('')}</section>
    ${CKS.map(([g, title, col, it]) => `<section class="ckgrp" style="--c:${col}"><h3><span class="ckdot"></span>${title}<small>${it.filter(([k]) => C[k]).length}/${it.length}</small></h3>${it.map(([k, t, s]) => item(k, t, s, !!C[k], '', col, false)).join('')}</section>`).join('')}
    <button class="act" id="ckreset" style="margin:6px 0 30px;color:var(--mute)">Tout décocher</button>`;
  document.querySelectorAll('.ckit[data-k]').forEach((b) => (b.onclick = () => {
    const k = b.dataset.k; S.check = { ...(S.check || {}), [k]: !(S.check || {})[k] }; save(); try { navigator.vibrate && navigator.vibrate(S.check[k] ? [8, 40, 8] : 6); } catch {}
    const y = window.scrollY; viewDepart().then(() => { window.scrollTo(0, y); const nb = document.querySelector(`.ckit[data-k="${k}"]`); if (nb && S.check[k]) nb.classList.add('pop'); });
  }));
  $('#ckreset').onclick = () => { if (confirm('Tout décocher ?')) { S.check = {}; save(); viewDepart(); } };
}

/* ---------- Traducteur ---------- */
const TR_L = {
  ar: { n: 'Arabe', own: 'العربية', g: 'ع', sr: 'ar-SA', tts: 'ar', rtl: 1, talk: 'تكلّم', you: 'Lui / Elle' },
  en: { n: 'Anglais', own: 'English', g: 'En', sr: 'en-US', tts: 'en', talk: 'Speak', you: 'Lui / Elle' },
  ur: { n: 'Ourdou', own: 'اردو', g: 'اُ', sr: 'ur-PK', tts: 'ur', rtl: 1, talk: 'بولیں', you: 'Lui / Elle' },
  id: { n: 'Indonésien', own: 'Indonesia', g: 'Id', sr: 'id-ID', tts: 'id', talk: 'Bicara', you: 'Lui / Elle' },
  tr: { n: 'Turc', own: 'Türkçe', g: 'Tr', sr: 'tr-TR', tts: 'tr', talk: 'Konuşun', you: 'Lui / Elle' },
  bn: { n: 'Bengali', own: 'বাংলা', g: 'বা', sr: 'bn-BD', tts: 'bn', talk: 'বলুন', you: 'Lui / Elle' },
};
const TR_FR = { n: 'Français', own: 'Français', g: 'Fr', sr: 'fr-FR', tts: 'fr' };
const TR_PH = [
  ['Je ne parle pas arabe.', 'لا أتكلم العربية.', 'Lâ atakallamou l-‘arabiyya.', 'I don’t speak Arabic.'],
  ['Parlez lentement, s’il vous plaît.', 'تكلّم ببطء من فضلك.', 'Takallam bi-bout’ min fadlik.', 'Please speak slowly.'],
  ['Je suis perdu, pouvez-vous m’aider ?', 'أنا تائه، هل يمكنك مساعدتي؟', 'Anâ tâ’ih, hal youmkinouka mousâ‘adatî ?', 'I am lost. Can you help me?'],
  ['Je suis avec une personne en fauteuil roulant. Où est l’ascenseur ?', 'معي شخص على كرسي متحرك. أين المصعد؟', 'Ma‘î chakhṣoun ‘alâ koursiyyin moutaḥarrik. Ayna l-miṣ‘ad ?', 'I am with someone in a wheelchair. Where is the elevator?'],
  ['Laissez passer, s’il vous plaît : nous avons un fauteuil roulant.', 'افسحوا الطريق من فضلكم، معنا كرسي متحرك.', 'Ifsahoû t-tarîq min fadlikoum, ma‘anâ koursiyyoun moutaharrik.', 'Please make way, we have a wheelchair.'],
  ['Où sont les toilettes ?', 'أين دورة المياه؟', 'Ayna dawratou l-miyâh ?', 'Where is the toilet?'],
  ['Où est l’entrée des femmes ?', 'أين مدخل النساء؟', 'Ayna madkhalou n-nisâ’ ?', 'Where is the women’s entrance?'],
  ['Où puis-je trouver de l’eau de Zamzam ?', 'أين أجد ماء زمزم؟', 'Ayna ajidou mâ’a Zamzam ?', 'Where can I find Zamzam water?'],
  ['Emmenez-moi à cet hôtel, s’il vous plaît.', 'من فضلك، خذني إلى هذا الفندق.', 'Min fadlik, khoudhnî ilâ hâdhâ l-founduq.', 'Please take me to this hotel.'],
  ['Combien ça coûte ?', 'بكم هذا؟', 'Bikam hâdhâ ?', 'How much is this?'],
  ['Où est la pharmacie ?', 'أين الصيدلية؟', 'Ayna s-saydaliyya ?', 'Where is the pharmacy?'],
  ['Cette personne a besoin d’un médecin.', 'هذا الشخص يحتاج إلى طبيب.', 'Hâdhâ ch-chakhṣou yaḥtâjou ilâ ṭabîb.', 'This person needs a doctor.'],
  ['Où est l’hôpital le plus proche ?', 'أين أقرب مستشفى؟', 'Ayna aqrabou moustachfâ ?', 'Where is the nearest hospital?'],
  ['Appelez une ambulance !', 'اتصل بالإسعاف!', 'Ittasil bi-l-is‘âf !', 'Call an ambulance!'],
  ['Merci, qu’Allah vous récompense.', 'جزاك الله خيرًا.', 'Jazâka Llâhou khayran.', 'May Allah reward you.'],
];
let TR_LOG = []; let TR_REC = null;
const trLang = () => TR_L[S.trl] || TR_L.ar;
const trSide = (who) => (who === 'me' ? TR_FR : trLang());
const TR_MALE = /\b(male|homme|masculin|man)\b|maged|tarik|naayf|hamed|hamdan|fahed|shakir|zayd|daniel|thomas|david|george|guy|ryan|arthur|oliver|henri|paul|mathieu|nicolas|asad|salman|ardi|ahmet|tolga|bashkar|pradeep|-arc-|-arz-|#male/i;
const TR_FEM = /\bfemale\b|femme|feminin|woman|hoda|zariyah|salma|laila|amina|zeynep|filiz|gadis|damayanti|uzma|tanishaa|amelie|denise|julie|hortense|samantha|karen|zira|siri.?female|-ard-|#female/i;
function trVoices(code) { try { return speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(code)); } catch { return []; } }
function trVoice(code) {
  const vs = trVoices(code); if (!vs.length) return null;
  const pick = (S.trVoice || {})[code]; const chosen = pick && vs.find((v) => v.voiceURI === pick); if (chosen) return chosen;
  const net = (v) => /network|online|natural|neural|enhanced|premium/i.test(`${v.name} ${v.voiceURI}`) || v.localService === false;
  const male = (v) => TR_MALE.test(`${v.name} ${v.voiceURI}`) && !TR_FEM.test(v.name);
  return vs.find((v) => male(v) && net(v)) || vs.find(net) || vs.find(male) || vs[0];
}
const AZ_VOICE = { ar: 'ar-SA-HamedNeural', fr: 'fr-FR-HenriNeural', en: 'en-US-GuyNeural', ur: 'ur-PK-AsadNeural', id: 'id-ID-ArdiNeural', tr: 'tr-TR-AhmetNeural', bn: 'bn-BD-PradeepNeural' };
let AZ_AUDIO = null;
async function azSpeak(text, code, btn) {
  const r = await fetch(PUSH_URL + '/tts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: S.azKey, region: S.azReg || 'westeurope', voice: AZ_VOICE[code] || AZ_VOICE.ar, text }) }).catch(() => { throw new Error('Pas de connexion internet'); });
  if (r.status === 401) throw new Error('Clé ou région refusée par Azure : vérifie-les.');
  if (!r.ok) throw new Error('Le service de voix ne répond pas, réessaie.');
  const url = URL.createObjectURL(await r.blob()); try { AZ_AUDIO && AZ_AUDIO.pause(); } catch {}
  const au = new Audio(url); AZ_AUDIO = au; if (btn) { btn.classList.add('on'); au.onended = au.onerror = au.onpause = () => btn.classList.remove('on'); }
  await au.play();
}
function trSpeak(text, code, btn) {
  if (S.azKey && navigator.onLine) { azSpeak(text, code, btn).catch(() => trSpeak2(text, code, btn)); return; }
  trSpeak2(text, code, btn);
}
function trSpeak2(text, code, btn) {
  try {
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); const v = trVoice(code); if (v) u.voice = v; u.lang = v ? v.lang : code; u.rate = code === 'fr' ? 1 : 0.92; u.pitch = 1;
    if (btn) { btn.classList.add('on'); u.onend = u.onerror = () => btn.classList.remove('on'); }
    speechSynthesis.speak(u); if (!v && code !== 'fr') toast('Voix absente du téléphone pour cette langue : montre l’écran');
  } catch { toast('Lecture vocale indisponible'); }
}
async function trTranslate(text, from, to) {
  const sys = `Tu es un interprète professionnel qui aide un pèlerin musulman francophone pendant sa omra à La Mecque et à Médine. Traduis fidèlement le message de la langue « ${from.n} » vers la langue « ${to.n} ».
Règles : sens exact, ton poli et naturel, phrases courtes faciles à lire à l'oral. Pour l'arabe, utilise un arabe standard simple, compréhensible par un Saoudien, avec les voyelles seulement si elles aident à la lecture. Garde les noms propres (portes, hôtels, lieux saints) tels quels. N'ajoute rien, n'explique rien, ne réponds pas au message : traduis-le seulement. Si le message est incompréhensible, traduis ce qui est compréhensible.
Réponds uniquement avec un objet JSON, sans texte autour : {"t":"la traduction","p":"${to.rtl || to === TR_L.bn ? 'la prononciation en lettres latines, simple, pour un francophone' : ''}","b":"${to === TR_FR ? '' : 'la retraduction littérale de ta traduction en français, pour vérifier le sens'}"}`;
  const out = await callClaude(sys, text, 700);
  const m = out.match(/\{[\s\S]*\}/); if (!m) throw new Error('Réponse illisible, réessaie');
  const j = JSON.parse(m[0]); if (!j.t) throw new Error('Réponse vide, réessaie'); return j;
}
function trBubble(e, k) {
  const L = e.who === 'me' ? trLang() : TR_FR; const from = e.who === 'me' ? 'Toi' : 'Lui / Elle';
  if (e.err) return `<div class="trb ${e.who} err"><div class="trsrc">${esc(e.src)}</div><div class="trerr">${esc(e.err)}</div><button class="trretry" data-k="${k}">Réessayer</button></div>`;
  if (!e.t) return `<div class="trb ${e.who} wait"><div class="trsrc">${esc(e.src)}</div><div class="trdots"><i></i><i></i><i></i></div></div>`;
  return `<div class="trb ${e.who}" data-k="${k}"><div class="trsrc"><span>${from}</span>${esc(e.src)}</div>
    <div class="trout" lang="${L === TR_FR ? 'fr' : S.trl || 'ar'}" dir="${L.rtl ? 'rtl' : 'ltr'}">${esc(e.t)}</div>
    ${e.p ? `<div class="trpron">${esc(e.p)}</div>` : ''}
    ${e.b ? `<div class="trback"><span>✓ Sens vérifié</span>${esc(e.b)}</div>` : ''}
    <div class="tracts"><button class="trplay" data-k="${k}" aria-label="Écouter">${I.play}<span>Écouter</span></button><button class="trshow" data-k="${k}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg><span>Montrer</span></button></div></div>`;
}
function trShow(text, L, pron) {
  const ov = document.createElement('div'); ov.className = 'trfull'; let flip = !L.rtl ? false : false;
  ov.innerHTML = `<div class="trfin"><div class="trftxt" dir="${L.rtl ? 'rtl' : 'ltr'}">${esc(text)}</div>${pron ? `<div class="trfpr">${esc(pron)}</div>` : ''}</div>
    <div class="trfbar"><button id="trflip">↻ Tourner pour lui</button><button id="trfx">Fermer</button></div>`;
  document.body.appendChild(ov); try { navigator.wakeLock && navigator.wakeLock.request('screen').then((w) => (ov._wl = w)).catch(() => {}); } catch {}
  const fit = () => { const t = ov.querySelector('.trftxt'); let s = 64; t.style.fontSize = s + 'px'; while (s > 22 && (t.scrollHeight > innerHeight * 0.62 || t.scrollWidth > innerWidth * 0.9)) { s -= 3; t.style.fontSize = s + 'px'; } };
  requestAnimationFrame(fit);
  ov.querySelector('#trflip').onclick = () => { flip = !flip; ov.querySelector('.trfin').classList.toggle('flip', flip); };
  ov.querySelector('#trfx').onclick = () => { try { ov._wl && ov._wl.release(); } catch {} ov.remove(); };
}
async function trRun(src, who) {
  const from = trSide(who), to = who === 'me' ? trLang() : TR_FR; const e = { who, src }; TR_LOG.push(e); trDraw();
  try { Object.assign(e, await trTranslate(src, from, to)); delete e.err; }
  catch (er) { e.err = er.message || 'Erreur, réessaie'; }
  if (route.name !== 'traduire') return; trDraw();
  if (e.t && (who === 'me' ? S.trAuto !== false : S.trAuto2 !== false)) { const b = document.querySelector(`.trplay[data-k="${TR_LOG.length - 1}"]`); trSpeak(e.t, to.tts, b); }
}
function trListen(who) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast('La dictée n’est pas disponible ici : écris ta phrase'); $('#trin')?.focus(); return; }
  if (TR_REC) { TR_REC.stop(); return; }
  try { speechSynthesis.cancel(); } catch {}
  const L = trSide(who); const r = new SR(); r.lang = L.sr; r.interimResults = true; r.continuous = false; TR_REC = r;
  const btn = $(`#trmic-${who}`); const live = $('#trlive'); let fin = '', cur = '';
  btn.classList.add('on'); document.body.classList.add('trrec'); live.hidden = false; live.className = 'trlive ' + who;
  live.innerHTML = `<span class="nwave"><i></i><i></i><i></i><i></i></span><span id="trlt" dir="${L.rtl ? 'rtl' : 'ltr'}">${who === 'me' ? 'Je t’écoute…' : esc(L.talk) + '…'}</span>`;
  try { navigator.vibrate && navigator.vibrate(15); } catch {}
  r.onresult = (ev) => { cur = ''; for (let k = ev.resultIndex; k < ev.results.length; k++) { if (ev.results[k].isFinal) fin += ev.results[k][0].transcript; else cur += ev.results[k][0].transcript; } const t = $('#trlt'); if (t) t.textContent = (fin + ' ' + cur).trim() || '…'; };
  const done = () => { TR_REC = null; btn.classList.remove('on'); document.body.classList.remove('trrec'); live.hidden = true; };
  r.onend = () => { done(); const txt = (fin || cur).trim(); if (txt) trRun(txt, who); };
  r.onerror = (ev) => { done(); toast(ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? 'Autorise le micro pour Nour' : ev.error === 'no-speech' ? 'Je n’ai rien entendu, réessaie' : ev.error === 'network' ? 'La dictée a besoin d’internet' : ev.error === 'language-not-supported' ? 'Langue non reconnue par la dictée du téléphone : écris la phrase' : 'Dictée interrompue, réessaie'); };
  try { r.start(); } catch { done(); }
}
function trDraw() {
  const L = trLang(); const box = $('#trlog'); if (!box) return;
  box.innerHTML = TR_LOG.length ? TR_LOG.map(trBubble).join('') : `<div class="trempty"><div class="trglobe"><b>Fr</b><i>⇄</i><b dir="auto">${esc(L.g)}</b></div><h2>Parlez, je traduis</h2><p>Appuie sur <b>Moi</b> et parle en français : la phrase est traduite en ${L.n.toLowerCase()} et lue à voix haute. Puis tends le téléphone : la personne appuie sur <b>${esc(L.talk)}</b> et parle dans sa langue.</p></div>`;
  const cl = $('#trclear'); if (cl) cl.hidden = !TR_LOG.length;
  box.querySelectorAll('.trplay').forEach((b) => (b.onclick = () => { const e = TR_LOG[+b.dataset.k]; trSpeak(e.t, (e.who === 'me' ? trLang() : TR_FR).tts, b); }));
  box.querySelectorAll('.trshow').forEach((b) => (b.onclick = () => { const e = TR_LOG[+b.dataset.k]; trShow(e.t, e.who === 'me' ? trLang() : TR_FR, e.p); }));
  box.querySelectorAll('.trretry').forEach((b) => (b.onclick = () => { const e = TR_LOG.splice(+b.dataset.k, 1)[0]; trRun(e.src, e.who); }));
  const last = box.lastElementChild; if (last && TR_LOG.length) last.scrollIntoView({ block: 'end', behavior: 'smooth' });
}
function trPhrases() {
  const ar = (S.trl || 'ar') === 'ar';
  sheet(`<div class="trph"><span class="kicker">Sans réseau</span><h2 style="margin:4px 0 2px">Phrases utiles</h2><p class="muted" style="margin:0 0 12px">${ar ? 'En arabe, vérifiées. Touche pour l’écouter ou la montrer en grand.' : 'En anglais, compris par presque tout le personnel. Touche pour l’écouter ou la montrer en grand.'}</p>
    ${TR_PH.map((p, k) => `<button class="trphr" data-k="${k}"><b>${esc(p[0])}</b>${ar ? `<span class="trpa" lang="ar" dir="rtl">${esc(p[1])}</span><small>${esc(p[2])}</small>` : `<span class="trpe">${esc(p[3])}</span>`}</button>`).join('')}</div>`, (pn) => {
    pn.querySelectorAll('.trphr').forEach((b) => (b.onclick = () => { const p = TR_PH[+b.dataset.k]; if (ar) { trSpeak(p[1], 'ar'); trShow(p[1], TR_L.ar, p[2]); } else { trSpeak(p[3], 'en'); trShow(p[3], TR_L.en, ''); } }));
  });
}
async function viewTraduire() {
  const L = trLang(); const can = aiOK() && navigator.onLine;
  $('#view').innerHTML = `<div class="trwrap">
    <div class="trtop"><a class="icon-btn" href="#/" id="trback" aria-label="Retour">${I.back}</a>
      <button class="trpair" id="trpair"><span class="trme">Français</span><span class="trsw">⇄</span><span class="trother"><b>${esc(L.n)}</b><small dir="auto">${esc(L.own)}</small></span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button>
      <button class="icon-btn" id="trclear" aria-label="Effacer" ${TR_LOG.length ? '' : 'hidden'}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button></div>
    ${can ? '' : `<div class="trwarn">${!aiOK() ? 'La traduction utilise ta clé Claude : ajoute-la dans Réglages. En attendant, les phrases utiles marchent sans clé.' : 'Pas de réseau : la traduction libre reviendra avec la connexion. Les phrases utiles marchent hors ligne.'}</div>`}
    <div class="trlog" id="trlog"></div>
    <div class="trlive" id="trlive" hidden></div>
    <div class="trdock">
      <form class="trtype" id="trform"><input id="trin" placeholder="Ou écris en français…" autocomplete="off" aria-label="Phrase à traduire"><button aria-label="Traduire">${I.back.replace('M15 5l-7 7 7 7', 'M9 5l7 7-7 7')}</button></form>
      <div class="trmics">
        <button class="trmic me" id="trmic-me"><span class="trring"></span><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><b>Moi</b><small>Français</small></button>
        <button class="trphb" id="trph" aria-label="Phrases utiles"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/></svg><small>Phrases</small></button>
        <button class="trmic you" id="trmic-you"><span class="trring"></span><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><b dir="auto">${esc(L.talk)}</b><small>${esc(L.n)}</small></button>
      </div></div></div>`;
  trDraw(); try { speechSynthesis.getVoices(); } catch {}
  const need = () => { if (!aiOK()) { toast('Ajoute ta clé Claude dans Réglages pour traduire'); return false; } if (!navigator.onLine) { toast('Pas de réseau : utilise les phrases utiles'); return false; } return true; };
  $('#trmic-me').onclick = () => need() && trListen('me');
  $('#trmic-you').onclick = () => need() && trListen('you');
  $('#trph').onclick = trPhrases;
  $('#trback').onclick = (e) => { if (history.length > 1) { e.preventDefault(); history.back(); } };
  $('#trclear').onclick = () => { try { speechSynthesis.cancel(); } catch {} const b = $('#trlog'); b.classList.add('nwipe'); setTimeout(() => { TR_LOG = []; b.classList.remove('nwipe'); trDraw(); }, 300); };
  $('#trform').onsubmit = (e) => { e.preventDefault(); const v = $('#trin').value.trim(); if (!v || !need()) return; $('#trin').value = ''; $('#trin').blur(); trRun(v, 'me'); };
  $('#trpair').onclick = () => sheet(`<span class="kicker">Traduire vers</span><h2 style="margin:4px 0 14px">Quelle langue parle la personne ?</h2><div class="trlangs">${Object.entries(TR_L).map(([k, l]) => `<button data-l="${k}" class="${(S.trl || 'ar') === k ? 'on' : ''}"><span class="trg" dir="auto">${esc(l.g)}</span><b>${l.n}</b><small dir="auto">${esc(l.own)}</small></button>`).join('')}</div>
    <label class="trauto"><input type="checkbox" id="trau" ${S.trAuto !== false ? 'checked' : ''}> Lire à voix haute automatiquement</label>
    <h3 style="margin:18px 0 6px;font-size:16px">Voix en ${esc(trLang().n.toLowerCase())}</h3><p class="muted" style="margin:0 0 8px;font-size:13px">Écoute et garde celle qui sonne le plus naturel. Les voix viennent de ton téléphone.</p>
    <div class="trvs">${(() => { const vs = trVoices(trLang().tts); const cur = trVoice(trLang().tts); return vs.length ? vs.map((v, k) => `<button class="trv ${cur && v.voiceURI === cur.voiceURI ? 'on' : ''}" data-v="${k}"><span class="trvp">${I.play}</span><span style="flex:1;min-width:0;text-align:left"><b>Voix ${k + 1}${/network|online|natural|neural/i.test(v.name + v.voiceURI) || v.localService === false ? ' · haute qualité' : ''}</b><small>${esc(v.name)}</small></span>${cur && v.voiceURI === cur.voiceURI ? '<span class="trvok">✓</span>' : ''}</button>`).join('') : '<p class="muted">Aucune voix installée pour cette langue sur le téléphone : la phrase s’affiche en grand à la place.</p>'; })()}</div>`, (pn) => {
    const vs = trVoices(trLang().tts); const sample = { ar: 'السلام عليكم، كيف حالك؟', en: 'Hello, how are you?', ur: 'السلام علیکم، آپ کیسے ہیں؟', id: 'Halo, apa kabar?', tr: 'Merhaba, nasılsınız?', bn: 'আসসালামু আলাইকুম, কেমন আছেন?' }[S.trl || 'ar'];
    pn.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { const v = vs[+b.dataset.v]; if (!v) return; S.trVoice = { ...(S.trVoice || {}), [trLang().tts]: v.voiceURI }; save(); pn.querySelectorAll('.trv').forEach((x) => { x.classList.toggle('on', x === b); x.querySelector('.trvok')?.remove(); }); b.insertAdjacentHTML('beforeend', '<span class="trvok">✓</span>'); try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(sample); u.voice = v; u.lang = v.lang; u.rate = 0.92; speechSynthesis.speak(u); } catch {} }));
    pn.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => { S.trl = b.dataset.l; save(); closeSheet(); viewTraduire(); }));
    pn.querySelector('#trau').onchange = (e) => { S.trAuto = S.trAuto2 = e.target.checked; save(); };
  });
}

/* ---------- router ---------- */
let route = {};
const TABS = [
  ["#/", "Accueil", "<svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path class=\"tf\" d=\"M4.5 20V11.2L12 5l7.5 6.2V20z\"/><path d=\"M4.5 20V11.2L12 5l7.5 6.2V20H4.5z\"/><path d=\"M10 20v-3.6a2 2 0 0 1 4 0V20\"/><path d=\"M3 20h18\"/></svg>"],
  ["#/coran", "Coran", "<svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path class=\"tf\" d=\"M3.5 5.8C6.3 5.3 9.2 5.8 12 7.6c2.8-1.8 5.7-2.3 8.5-1.8v8.6c-2.8-.5-5.7 0-8.5 1.8-2.8-1.8-5.7-2.3-8.5-1.8z\"/><path d=\"M3.5 5.8C6.3 5.3 9.2 5.8 12 7.6c2.8-1.8 5.7-2.3 8.5-1.8v8.6c-2.8-.5-5.7 0-8.5 1.8-2.8-1.8-5.7-2.3-8.5-1.8z\"/><path d=\"M12 7.6v8.6M7.5 20.5l9-4.3M16.5 20.5l-9-4.3\"/></svg>"],
  ["#/omra", "Omra", "<svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path class=\"tf\" d=\"M4 8.3l8-3.6 8 3.6v8.9l-8 3.6-8-3.6z\"/><path d=\"M4 8.3l8-3.6 8 3.6v8.9l-8 3.6-8-3.6z\"/><path d=\"M4 8.3l8 3.6 8-3.6M12 11.9v8.9\"/><path class=\"tb\" d=\"M4 11.2l8 3.6 8-3.6\"/></svg>"],
  ["#/douas", "Douas", "<svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path class=\"tf\" d=\"M11 20.5H8.3c-2.2 0-3.8-1.8-3.8-4V9.8a1.4 1.4 0 0 1 2.8 0V6.6a1.4 1.4 0 0 1 2.8 0v4.9L11 13zM13 20.5h2.7c2.2 0 3.8-1.8 3.8-4V9.8a1.4 1.4 0 0 0-2.8 0V6.6a1.4 1.4 0 0 0-2.8 0v4.9L13 13z\"/><path d=\"M11 20.5H8.3c-2.2 0-3.8-1.8-3.8-4V9.8a1.4 1.4 0 0 1 2.8 0v3M7.3 9.8V6.6a1.4 1.4 0 0 1 2.8 0v4.9L11 13v7.5\"/><path d=\"M13 20.5h2.7c2.2 0 3.8-1.8 3.8-4V9.8a1.4 1.4 0 0 0-2.8 0v3M16.7 9.8V6.6a1.4 1.4 0 0 0-2.8 0v4.9L13 13v7.5\"/></svg>"],
  ["#/routine", "Routine", "<svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path class=\"tf\" d=\"M12 2.8l2.6 2.6h3.6v3.6l2.6 2.6-2.6 2.6v3.6h-3.6L12 21.2l-2.6-2.6H5.8v-3.6L3.2 12.4l2.6-2.6V5.4h3.6z\"/><path d=\"M12 2.8l2.6 2.6h3.6v3.6l2.6 2.6-2.6 2.6v3.6h-3.6L12 21.2l-2.6-2.6H5.8v-3.6L3.2 12.4l2.6-2.6V5.4h3.6z\"/><path d=\"M8.6 12.4l2.3 2.3 4.6-4.7\"/></svg>"],
];
function renderTabs() {
  const cur = '#/' + (location.hash.split('/')[1] || '');
  $('#tabs').innerHTML = TABS.map(([h, l, i]) => `<a href="${h}" ${h === cur || (h === '#/' && cur === '#/') ? 'aria-current="page"' : ''}>${i}${l}</a>`).join('');
}
async function go() {
  const h = location.hash || '#/';
  if (!S.welcomed && !h.startsWith('#/bienvenue') && !h.startsWith('#restore=') && !h.startsWith('#import=') && !h.startsWith('#move=') && !/^#\/groupe\?(j|lien)=/.test(h)) { location.replace('#/bienvenue'); return; }
  if (window.__nourUpdate && (h === '#/' || h === '#')) { location.reload(); return; }
  if (h.startsWith('#move=')) {
    try { const b = JSON.parse(await zip(unb64u(h.slice(6)), true)); if (b.app !== 'nour') throw 0;
      for (const [k, v] of Object.entries(b.data || {})) if (k.startsWith('nour.')) localStorage.setItem(k, v);
      localStorage.setItem('nour.pushsig', '""'); localStorage.setItem('nour.moved', JSON.stringify({ at: Date.now(), key: !!b.hadKey })); location.replace(location.pathname + '#/'); location.reload(); }
    catch { toast('Transfert illisible : réessaie depuis l’ancienne adresse'); location.replace('#/'); }
    return;
  }
  if (h.startsWith('#restore=')) {
    try { const b = JSON.parse(await zip(unb64u(h.slice(9)), true)); if (b.app !== 'nour') throw 0; history.replaceState(null, '', '#/'); route = { name: 'home' }; await viewHome(); renderTabs(); bakAsk(b); }
    catch { toast('Lien de sauvegarde illisible'); location.replace('#/'); }
    return;
  }
  if (h.startsWith('#import=')) {
    try {
      const b = h.slice(8).replace(/-/g, '+').replace(/_/g, '/');
      const list = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b), (c) => c.charCodeAt(0))));
      const cur = (await perso()) || []; const ids = new Set(cur.map((x) => x.id));
      const add = list.filter((x) => x && x.t && !ids.has(x.id)); S.perso = [...cur, ...add]; save();
      toast(add.length ? `${add.length} douas personnelles importées` : 'Tes douas sont déjà là');
    } catch { toast('Lien d’import illisible'); }
    location.replace('#/douas/perso'); return;
  }
  const p = h.slice(2).split('?')[0].split('/');
  document.body.dataset.r = p[0] === 'douas' && p[1] === 'perso' ? 'perso' : p[0] === 'coran' && p[1] === 'cherche' ? 'qsearch' : p[0] === 'coran' && p[1] ? 'read' : (p[0] || 'home');
  const q = new URLSearchParams(h.split('?')[1] || '');
  document.body.classList.remove('reading', 'sunmode'); if (route.name === 'continu') keepAwake(false);
  D.stop(); if (P.queue) { P.el.pause(); P.queue = null; }
  if (CAR.on && !h.startsWith('#/voiture')) { carStop(); keepAwake(false); }
  if (!h.startsWith('#/porte')) navStop();
  if (!h.startsWith('#/porte') && !/^#\/preparer\?c=/.test(h)) { P3.on = false; document.body.classList.remove('p3open'); if (P3.gl) { try { P3.gl.destroy(); } catch {} P3.gl = null; } }
  if (!h.startsWith('#/kaaba') && typeof kbStop === 'function') kbStop();
  if (!h.startsWith('#/omra/run') && typeof autoStop === 'function') autoStop();
  closeSheet(); if (typeof closeNour === 'function' && document.getElementById('nour')) closeNour();
  if (p[0] === 'coran' && p[1] === 'cherche') { route = { name: 'qsearch' }; await viewQSearch(q.get('q') || ''); }
  else if (p[0] === 'hifz') { route = { name: 'hifz' }; await viewHifz(+q.get('s') || 1, +q.get('a') || 1); }
  else if (p[0] === 'coran' && p[1]) { route = { name: 'read', s: +p[1], a: +(q.get('a') || 0) }; await viewRead(route.s, route.a); }
  else if (p[0] === 'coran') { route = { name: 'coran', tab: q.get('t') || 's' }; await viewCoran(route.tab); }
  else if (p[0] === 'voiture') { route = { name: 'voiture' }; await viewCar(q.get('m') || adWin(new Date()).m); }
  else if (p[0] === 'adhkar') { route = { name: 'adhkar' }; await viewAdhkar(q.get('m') || adWin(new Date()).m); }
  else if (p[0] === 'douas' && p[1] === 'perso') { route = { name: 'douas' }; await viewPerso(); window.scrollTo(0, 0); }
  else if (p[0] === 'douas') { route = { name: 'douas' }; await viewDouas(p, q.get('q')); window.scrollTo(0, 0); }
  else if (p[0] === 'rite') { route = { name: 'rite' }; await viewRite(q.get('m') || 'o'); }
  else if (p[0] === 'omra' && p[1] === 'run') { route = { name: 'omrarun' }; await viewOmraRun(q.get('m') || 'o'); }
  else if (p[0] === 'omra') { route = { name: 'omra' }; keepAwake(false); await viewOmra(); }
  else if (p[0] === 'roqya') { route = { name: 'roqya' }; await viewRoqya(p); window.scrollTo(0, 0); }
  else if (p[0] === 'tasbih') { route = { name: 'tasbih' }; await viewTasbih(p[1]); }
  else if (p[0] === 'continu') { route = { name: 'continu' }; await viewContinu(q.get('b') ? decodeURIComponent(q.get('b')) : '#/douas'); }
  else if (p[0] === 'hadiths') { route = { name: 'hadiths' }; await viewHadiths(p, q.get('q')); window.scrollTo(0, 0); }
  else if (p[0] === 'apprendre' && p[1] === 'qduas') { route = { name: 'apprendre' }; await viewQDuas(); window.scrollTo(0, 0); }
  else if (p[0] === 'apprendre' && p[1] === 'sourates') { route = { name: 'apprendre' }; await viewSourates(); window.scrollTo(0, 0); }
  else if (p[0] === 'apprendre' && p[1] === 'vocab') { route = { name: 'apprendre' }; await viewVocab(); window.scrollTo(0, 0); }
  else if (p[0] === 'apprendre' && p[1] === 'quiz') { route = { name: 'apprendre' }; await viewQuiz(); window.scrollTo(0, 0); }
  else if (p[0] === 'apprendre') { route = { name: 'apprendre' }; await viewApprendre(); }
  else if (p[0] === 'noms') { route = { name: 'noms' }; await viewNoms(p[1] ? +p[1] : null); window.scrollTo(0, 0); }
  else if (p[0] === 'nawawi') { route = { name: 'nawawi' }; await viewNawawi(p[1] ? +p[1] : null); window.scrollTo(0, 0); }
  else if (p[0] === 'acte') { history.replaceState(null, '', '#/'); route = { name: 'home' }; await viewHome(); await deeds(); if (DEEDS.byId.get(+p[1])) deedSheet(+p[1]); }
  else if (p[0] === 'depart') { route = { name: 'depart' }; await viewDepart(); window.scrollTo(0, 0); }
  else if (p[0] === 'ecoute') { route = { name: 'ecoute' }; await viewEcoute(); window.scrollTo(0, 0); }
  else if (p[0] === 'play') { route = { name: 'play' }; await viewPlay(); window.scrollTo(0, 0); }
  else if (p[0] === 'groupe') { route = { name: 'groupe' }; await viewGroupe(q); window.scrollTo(0, 0); }
  else if (p[0] === 'fajr') { route = { name: 'fajr' }; await viewFajr(); window.scrollTo(0, 0); }
  else if (p[0] === 'bienvenue') { route = { name: 'bienvenue' }; await viewBienvenue(); }
  else if (p[0] === 'explorer') { route = { name: 'explorer' }; await viewExplorer(); window.scrollTo(0, 0); }
  else if (p[0] === 'kaaba') { route = { name: 'kaaba' }; await viewKaaba(); window.scrollTo(0, 0); }
  else if (p[0] === 'traduire') { route = { name: 'traduire' }; await viewTraduire(); }
  else if (p[0] === 'reperes') { location.replace('#/porte?open=' + (q.get('open') || 'lieux')); return; }
  else if (p[0] === 'porte') { route = { name: 'porte' }; await viewPorte(q); window.scrollTo(0, 0); }
  else if (p[0] === 'preparer') { route = { name: 'preparer' }; await viewPreparer(q); window.scrollTo(0, 0); }
  else if (p[0] === 'reglages') { route = { name: 'reglages' }; if (q.get('n')) S.radvOpen = true; await viewReglages(); if (q.get('r')) $('#remset')?.scrollIntoView({ block: 'center' }); if (q.get('n')) $('#nomin')?.focus(); }
  else if (p[0] === 'prieres') { route = { name: 'prieres' }; await viewPrieres(); }
  else if (p[0] === 'routine') { route = { name: 'routine' }; await viewRoutine(p, q); }
  else if (!p[0]) { route = { name: 'home' }; await viewHome(); }
  else { route = { name: p[0] }; viewSoon(p[0]); }
  renderTabs(); renderPlayer(); try { showTip(); } catch {}
}
window.addEventListener('hashchange', go);

/* ---------- Prise en main : bienvenue, index de tout ce que fait Nour, astuces au premier passage ---------- */
const WGOALS = [
  ['prepa', 'Je prépare ma omra', 'Checklist, guide à réviser, douas à écrire', 'kaaba'],
  ['omra', 'Je suis en omra', 'Le pas-à-pas, le tawaf, le sa’i, le groupe', 'tawaf'],
  ['jour', 'Ma pratique de chaque jour', 'Coran, adhkar, prières', 'book'],
];
const W_ART = {
  kaaba: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22l18-6 18 6v28l-18 6-18-6z" fill="#1a1f2e"/><path d="M14 28l18-6 18 6" fill="none" stroke="#e8c26a" stroke-width="3"/><rect x="35" y="36" width="5" height="10" rx="1" fill="#e8c26a"/></svg>',
  tawaf: '<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="44" rx="26" ry="9" fill="none" stroke="#7ff0dd" stroke-width="2.5" stroke-dasharray="3 5"/><path d="M22 24l10-4 10 4v20l-10 4-10-4z" fill="#1a1f2e"/><path d="M22 28l10-4 10 4" fill="none" stroke="#e8c26a" stroke-width="2.5"/><path d="M52 40l4 3-5 1" fill="none" stroke="#7ff0dd" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  book: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 20c-6-4-13-5-20-4v30c7-1 14 0 20 4 6-4 13-5 20-4V16c-7-1-14 0-20 4z" fill="#1a1f2e" stroke="#c98cff" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 20v30" stroke="#c98cff" stroke-width="2.5"/><circle cx="48" cy="14" r="5" fill="#e8c26a"/></svg>',
};
async function viewBienvenue() {
  let k = 0;
  const kaaba = `<svg class="wkaaba" viewBox="0 0 200 120" aria-hidden="true"><defs><linearGradient id="wkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f3f"/><stop offset="1" stop-color="#0d1018"/></linearGradient><radialGradient id="wkl" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#e8c26a" stop-opacity=".35"/><stop offset="1" stop-color="#e8c26a" stop-opacity="0"/></radialGradient></defs><ellipse cx="100" cy="98" rx="96" ry="22" fill="url(#wkl)"/><ellipse cx="100" cy="100" rx="78" ry="14" fill="none" stroke="#e8c26a" stroke-opacity=".3" stroke-dasharray="2 5"/><ellipse cx="100" cy="100" rx="58" ry="10" fill="none" stroke="#7ff0dd" stroke-opacity=".45" stroke-dasharray="2 4"/><path d="M70 42l30-8 30 8v52l-30 8-30-8z" fill="url(#wkg)"/><path d="M70 52l30-8 30 8" fill="none" stroke="#e8c26a" stroke-width="3"/><path d="M70 42l30-8 30 8" fill="none" stroke="#e8c26a" stroke-opacity=".5"/><rect x="104" y="66" width="8" height="18" rx="1" fill="#e8c26a" opacity=".85"/></svg>`;
  const done = () => { S.welcomed = true; if (!S.goal) S.goal = 'jour'; save(); location.replace('#/'); };
  const draw = () => {
    const scr = [
      `<div class="wsc w0"><div class="wscene"><span class="wmoon">${NOUR_ICON(46)}</span><div class="k3s"><div class="k3ring"><b></b><b></b><b></b><b></b><b></b><b></b></div><div class="k3ring k3r2"><b></b><b></b><b></b><b></b></div><div class="k3"><i class="kf"></i><i class="kb"></i><i class="kl"></i><i class="kr"></i><i class="kt"></i></div></div><i class="k3glow"></i></div>
        <h1>As-salâmou ‘alaykoum</h1><p>Ton compagnon pour la omra et pour chaque jour.</p>
        <div class="wchips"><span>📖 Sourcé</span><span>📴 Sans internet</span><span>🤍 Sans pub</span></div></div>`,
      `<div class="wsc w1"><span class="kicker">Une seule question</span><h1>Qu’est-ce qui t’amène&nbsp;?</h1>
        <div class="wgo">${WGOALS.map(([id, t, s, a]) => `<button data-g="${id}" aria-pressed="${S.goal === id}"><span class="wga">${W_ART[a]}</span><span class="wgt"><b>${t}</b><small>${s}</small></span><span class="wgc">›</span></button>`).join('')}</div>
        <label class="wacc"><input type="checkbox" id="wacc" ${S.acc ? 'checked' : ''}><i></i><span>J’accompagne une personne en fauteuil roulant</span></label></div>`,
      `<div class="wsc w2"><div class="wcomp"><i class="wring"></i><i class="wring r2"></i>${IC.compass.replace(/width="24" height="24"/, 'width="78" height="78"')}</div><h1>Les heures de prière, là où tu es</h1><p>Et la direction de la qibla. Ta position reste sur ton téléphone.</p></div>`,
    ][k];
    window.scrollTo(0, 0); $('#view').innerHTML = `<div class="welc2 s${k}"><div class="hstars" aria-hidden="true"></div>
      <div class="wtop">${k ? '<button class="wback" id="wprev" aria-label="Retour">‹</button>' : '<span></span>'}<div class="wdots">${[0, 1, 2].map((n) => `<i class="${n === k ? 'on' : n < k ? 'ok' : ''}"></i>`).join('')}</div><button class="wskip" id="wskip">Passer</button></div>
      ${scr}
      <div class="wnav2">${k === 0 ? '<button class="bigbtn wgob" id="wnext">Commencer</button>' : k === 2 ? '<button class="bigbtn wgob" id="wpos">Activer ma position</button><button class="ghost" id="wlater">Plus tard</button>' : ''}</div></div>`;
    document.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { S.goal = b.dataset.g; save(); document.querySelectorAll('[data-g]').forEach((x) => x.setAttribute('aria-pressed', x === b)); buzz(12); setTimeout(() => { k = 2; draw(); }, 260); }));
    const ac = $('#wacc'); if (ac) ac.onchange = () => { S.acc = ac.checked; save(); buzz(8); };
    const n = $('#wnext'); if (n) n.onclick = () => { k = 1; draw(); };
    const p = $('#wprev'); if (p) p.onclick = () => { k--; draw(); };
    $('#wskip').onclick = done;
    const l = $('#wlater'); if (l) l.onclick = done;
    const w = $('#wpos'); if (w) w.onclick = async () => { w.disabled = true; w.textContent = 'Un instant…'; const pos = await getPos().catch(() => null); if (pos) { w.textContent = 'C’est prêt ✓'; buzz([20, 40, 20]); setTimeout(done, 600); } else { w.disabled = false; w.textContent = 'Réessayer'; toast('Position refusée : tu pourras l’activer plus tard dans Prières'); } };
  };
  draw();
}
const FEATS = [
  ['Omra', [
    ['#/omra/run?m=o', 'Guide de la omra pas à pas', 'De l’ihram à la coupe des cheveux, une étape par écran'],
    ['#/kaaba', 'Me situer autour de la Kaaba', 'Repères du tawaf, ta position avec la boussole'],
    ['#/omra/run?m=t', 'Tawaf hors omra', '7 tours, compteur automatique'],
    ['#/omra/run?m=m', 'Visite de Médine', 'Mosquée du Prophète ﷺ, Rawdah, salam, Quba, Baqî‘'],
    ['#/depart', 'Avant le départ', 'La checklist : papiers, ihram, téléphone'],
    ['#/continu', 'Douas en continu', 'Pour le tawaf et le sa’i, l’une après l’autre'],
    ['#/porte', 'Me repérer', 'Carte 3D, portes, mes lieux, « je suis perdu »'],
    ['#/traduire', 'Traduire', 'Arabe, anglais, ourdou… à voix haute'],
    ['#/groupe', 'Mon groupe', 'Rendez-vous, se retrouver dans la foule, qui fait quoi'],
  ]],
  ['Chaque jour', [
    ['#/adhkar', 'Adhkar du matin et du soir', 'Avec compteur et audio'],
    ['#/voiture', 'Mode voiture', 'Les adhkar récités à voix haute, sans toucher l’écran'],
    ['#/prieres', 'Prières et qibla', 'Horaires selon ton lieu, boussole'],
    ['#/tasbih', 'Tasbih', 'Compteurs, chacun avec sa source'],
    ['#/fajr', 'Fajr', 'Ta série, ton réveil, les relances jusqu’à la prière'],
    ['#/routine', 'Ma routine', 'Des actions régulières, suivies jour par jour'],
  ]],
  ['Coran', [
    ['#/coran', 'Lire le Coran', 'Arabe, phonétique, français, audio, tafsir'],
    ['#/coran/cherche', 'Chercher dans le Coran', 'Par mot ou par sens'],
    ['#/ecoute', 'Écouter le Coran', 'Plus de 200 récitateurs, en voiture, hors ligne, à la voix'],
    ['#/hifz', 'Mémoriser', 'Verset par verset, avec répétition'],
  ]],
  ['Douas et protection', [
    ['#/douas', 'Toutes les douas', 'La Citadelle du musulman, Coran et Sunna'],
    ['#/douas/perso', 'Mes douas', 'Tes douas personnelles, en français'],
    ['#/roqya', 'Roqya légiférée', 'Séance guidée selon la situation'],
  ]],
  ['Apprendre', [
    ['#/hadiths', 'Recueils de hadiths', 'Les 6 grands recueils, hors ligne'],
    ['#/nawawi', 'Les 40 hadiths de Nawawi', 'Un par jour'],
    ['#/noms', 'Les 99 noms d’Allah', 'Chaque nom avec sa preuve'],
    ['#/apprendre', 'Quiz et révisions', 'Pour retenir'],
  ]],
  ['Réglages', [['#/reglages', 'Réglages', 'Rappels, voix, accompagnement, sauvegarde']]],
];
async function viewExplorer() {
  $('#view').innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Tout ce que fait Nour</h1><small class="muted">Chaque fonction, en une ligne</small></div></div>
    <div class="search" style="margin-top:12px"><input id="xq" type="search" placeholder="Chercher une fonction : tawaf, qibla, mémoriser…" autocomplete="off"></div></div>
    <div id="xl" class="xlist"></div>`;
  const draw = (q) => {
    const n = nrm(q || '');
    $('#xl').innerHTML = FEATS.map(([g, L]) => { const M = L.filter(([, t, s]) => !n || nrm(t + ' ' + s).includes(n)); return M.length ? `<h3 class="xh">${g}</h3>${M.map(([h, t, s]) => `<a class="srow" href="${h}"><span class="mid"><b>${t}</b><small>${s}</small></span><span class="chev">›</span></a>`).join('')}` : ''; }).join('')
      || `<div class="empty">Rien trouvé.<br><button class="ghost" id="xnour">Demander à Nour</button></div>`;
    const xn = $('#xnour'); if (xn) xn.onclick = () => openNour();
  };
  draw(''); $('#xq').oninput = (e) => draw(e.target.value);
}
const TIPS = {
  home: 'Astuce : le bouton rond en bas à droite, c’est Nour. Demande-lui une doua, un acte, une situation : il ouvre le bon écran.',
  coran: 'Astuce : touche un verset pour l’écouter, le marquer ou lire son explication.',
  douas: 'Astuce : « Douas en continu » enchaîne les douas pendant le tawaf et le sa’i, sans rien toucher.',
  omra: 'Astuce : « Commencer ma omra » suffit. Ensuite, le gros bouton en bas te guide jusqu’à la fin.',
  routine: 'Astuce : commence par 2 ou 3 actions. Peu, mais régulièrement.',
  tasbih: 'Astuce : touche n’importe où sur le grand cercle pour compter ; le téléphone vibre à chaque fois.',
  adhkar: 'Astuce : touche la carte pour compter. Elle passe seule au dhikr suivant.',
  reperes: 'Astuce : enregistre ton hôtel et ta porte de sortie dès ton arrivée. La flèche te ramène même sans internet.',
  traduire: 'Astuce : appuie sur le micro et parle français, Nour traduit et lit la phrase à voix haute.',
  ecoute: 'Astuce : touche « Parler à Nour » et dis « Mets Yâ-Sîn par Al-Muaiqly ». Les boutons du volant marchent aussi.',
  groupe: 'Astuce : invite tes proches avec « Inviter », le lien s’envoie par WhatsApp. Chacun choisit ce qu’il partage.',
  kaaba: 'Astuce : la Kaaba est toujours à ta gauche pendant le tawaf ; si la boussole hésite, touche le repère que tu vois.',
};
function showTip() {
  const n = route && route.name; const t = TIPS[n]; S.tips = S.tips || {};
  if (!t || S.tips[n] || !S.welcomed) return;
  const v = $('#view'); if (!v || v.querySelector('.tipbar')) return;
  const el = document.createElement('div'); el.className = 'tipbar'; el.innerHTML = `<span class="tipi">💡</span><span style="flex:1">${esc(t)}</span><button aria-label="Compris">Compris</button>`;
  const first = v.firstElementChild; if (first && first.nextSibling) v.insertBefore(el, first.nextSibling); else v.appendChild(el);
  el.querySelector('button').onclick = () => { S.tips[n] = 1; save(); el.classList.add('out'); setTimeout(() => el.remove(), 250); };
}

/* ---------- views ---------- */
function hijri() {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(new Date());
    const g = (t) => +(parts.find((x) => x.type === t) || {}).value;
    const M = ['mouharram', 'safar', 'rabî‘ al-awwal', 'rabî‘ ath-thânî', 'joumâdâ al-oûlâ', 'joumâdâ ath-thâniya', 'rajab', 'cha‘bân', 'ramadân', 'chawwâl', 'dhou l-qa‘da', 'dhou l-hijja'];
    const d = g('day'), m = g('month'); if (!d || !m || m > 12) return '';
    return `${d} ${M[m - 1]}`;
  } catch { return ''; }
}
function greg() { return new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' }).format(new Date()); }

function inKSA() { const p = store.get('pos', null); const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return ''; } })(); return tz === 'Asia/Riyadh' || !!(p && p.lat > 16 && p.lat < 32.2 && p.lng > 34.5 && p.lng < 55.7); }
function skyNow() {
  if (window.__sky) return window.__sky;
  const now = new Date(); const pos = store.get('pos', null); let T = null;
  try { if (pos) T = prayerTimes(now, pos.lat, pos.lng, S.ptm || autoMethod(pos), !!S.hanafi); } catch {}
  const at = (h, m = 0) => { const d = new Date(now); d.setHours(h, m, 0, 0); return d; };
  const F = T ? T.fajr : at(5, 45), R = T ? T.sunrise : at(7, 15), M = T ? T.maghrib : at(17, 30), I2 = T ? T.isha : at(19);
  if (now >= F && now < new Date(+R + 25 * 60000)) return 'dawn';
  if (now >= new Date(+R + 25 * 60000) && now < new Date(+M - 35 * 60000)) return 'day';
  if (now >= new Date(+M - 35 * 60000) && now < I2) return 'dusk';
  return 'night';
}
function skyArt(k, moon) {
  if (k === 'night') return moon;
  const low = k !== 'day';
  return `<svg class="hmoon hsun ${low ? 'low' : ''}" viewBox="0 0 160 160" aria-hidden="true"><defs><radialGradient id="hsg" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#fffbe6"/><stop offset=".55" stop-color="${low ? '#ffc46b' : '#ffe08a'}"/><stop offset="1" stop-color="${low ? '#ff8a4c' : '#f7b733'}"/></radialGradient><radialGradient id="hsh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${low ? '#ffb070' : '#fff1b8'}" stop-opacity=".55"/><stop offset="1" stop-color="#fff1b8" stop-opacity="0"/></radialGradient></defs>
    <circle cx="80" cy="80" r="78" fill="url(#hsh)"/><g class="hrays" stroke="${low ? '#ffd29a' : '#fff1b8'}" stroke-width="3" stroke-linecap="round" opacity="${low ? '.5' : '.75'}">${Array.from({ length: 12 }, (_, n) => { const r = (n * 30 * Math.PI) / 180; return `<line x1="${80 + 46 * Math.cos(r)}" y1="${80 + 46 * Math.sin(r)}" x2="${80 + (n % 2 ? 58 : 66) * Math.cos(r)}" y2="${80 + (n % 2 ? 58 : 66) * Math.sin(r)}"/>`; }).join('')}</g>
    <circle cx="80" cy="80" r="36" fill="url(#hsg)"/></svg>`;
}
async function viewHome() {
  const SKY = skyNow();
  const ss = await surahs();
  const last = S.last && ss[S.last.s - 1];
  $('#view').innerHTML = `
    <section class="hero sky-${SKY}"><div class="pat"></div>${SKY === 'day' ? '' : '<div class="hstars" aria-hidden="true"></div>'}${SKY === 'day' ? '<div class="hcloud" aria-hidden="true"></div>' : ''}${skyArt(SKY, `<svg class="hmoon" viewBox="0 0 160 160" aria-hidden="true"><defs><radialGradient id="hmg" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#fff4cf"/><stop offset="1" stop-color="#e8c26a"/></radialGradient></defs><circle cx="80" cy="80" r="74" fill="#f6dc95" opacity=".06"/><path d="M98 28a56 56 0 1 0 34 92A48 48 0 1 1 98 28z" fill="url(#hmg)" opacity=".9"/><g fill="#fff4cf"><circle cx="34" cy="38" r="1.6"/><circle cx="142" cy="30" r="1.2"/><circle cx="24" cy="112" r="1.1"/><circle cx="128" cy="140" r="1.4"/></g></svg>`)}
      <span class="hdate" style="font-size:13px;font-weight:600;color:#d9cfe6">${esc(greg())}${hijri() ? ' · ' + esc(hijri()) : ''}</span>
      <a class="hgear" href="#/reglages" aria-label="Réglages">${I.gear}</a><a class="hgear hgr" id="hgr" href="#/groupe" aria-label="Mon groupe">${hgrInner()}<i class="hgrb" id="hgrb" hidden></i></a><a class="hgear hpin" href="#/porte" aria-label="Me repérer"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg></a><a class="hgear htr" href="#/traduire" aria-label="Traduire"><i class="htring"></i><span lang="ar">ع</span><b class="htb">⇄</b></a><h1>As-salâmou ‘alaykoum</h1>
      <a id="hprayer" class="hpl" href="#/prieres"><span class="hplt">Que ta journée soit bénie.</span></a>
    </section>
${inKSA() ? `<div class="trip"><span class="kicker" style="color:#7ff0dd">En voyage</span><div class="tripr"><a href="#/traduire"><span class="trhg"><b>ع</b></span><b>Traduire</b></a><a href="#/porte"><span class="trpi">${plIcon('rdv', 20)}</span><b>Me repérer</b></a><a href="#/omra"><span class="trpi">${TABS[2][2].replace(/width="25" height="25"/, 'width="20" height="20"')}</span><b>Ma omra</b></a></div></div>` : ''}
    <div id="hinstall"></div>
    <div id="hgrp"></div>
    <div id="hfajr"></div>
    <div id="hday" class="hday"><div class="dayc skel"></div></div>
    <div id="hqa" class="hcq"></div>
    <div class="tiles3">
      <a class="t3" href="#/adhkar" style="--c:#e8c26a"><span class="t3i">${adWin(new Date()).m === 'matin' ? IC.sun : IC.moon}</span><b>Adhkar</b><small>${adWin(new Date()).m === 'matin' ? 'du matin' : 'du soir'}</small></a>
      <a class="t3" href="#/tasbih" style="--c:#3dd6c0"><span class="t3i">${IC.beads}</span><b>Tasbih</b><small>Compteurs</small></a>
      <a class="t3" href="#/prieres" style="--c:#e8c26a"><span class="t3i">${IC.compass}</span><b>Prières</b><small>et qibla</small></a>
    </div>
    <div id="homex" class="homex"></div>`;
  homeExtras(); homePrayer(); homeDay(); homeRem(); try { homeGroupe(); } catch {} try { homeEcoute(); } catch {} try { homeFajr(); fajrSync().then(() => route.name === 'home' && homeFajr()); } catch {}
  const ab = $('#askbar'); if (ab) ab.onclick = () => openNour();
  homeInstall();
}

function routineSummary() {
  const ids = Object.keys(S.routine || {}).map(Number);
  if (!ids.length) return 'Bonnes actions';
  const d = new Date(); const k = dkey(d);
  const ts = ids.filter((id) => (S.routine[id].d || []).includes(d.getDay()));
  const dn = ts.filter((id) => (LOG.d[k] || []).includes(id)).length;
  return ts.length ? `${dn} sur ${ts.length} aujourd'hui` : 'Rien de prévu aujourd’hui';
}
function viewSoon(name) {
  const lbl = { omra: 'Omra pas à pas', douas: 'Douas', routine: 'Bonnes actions', adhkar: 'Adhkar' }[name] || 'Bientôt';
  $('#view').innerHTML = `<div class="soonpage"><h1>${esc(lbl)}</h1><p class="muted">Cette partie arrive dans les prochains blocs.</p><a href="#/coran" style="font-weight:800">Ouvrir le Coran</a></div>`;
}

const JUZ_START = [[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ'’\-\s]/g, '').toLowerCase();

async function viewCoran(tab) {
  const ss = await surahs();
  const last = S.last && ss[S.last.s - 1];
  $('#view').innerHTML = `
    <div class="top">
      <div style="display:flex;align-items:center;gap:10px"><h1 style="flex:1">Coran</h1><a class="icon-btn qhp" href="#/ecoute" aria-label="Écouter le Coran (récitateurs, voiture)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="7" rx="2"/><rect x="16.5" y="14" width="4.5" height="7" rx="2"/></svg></a></div>
      <label class="search">${I.search}<input id="q" type="search" placeholder="Sourate, numéro, ou un mot du Coran" autocomplete="off" aria-label="Chercher une sourate"></label>
      <div class="seg" role="tablist" style="grid-template-columns:repeat(3,minmax(0,1fr));--acc:var(--blue)">
        <button role="tab" data-t="s" aria-selected="${tab === 's'}">Sourates</button>
        <button role="tab" data-t="j" aria-selected="${tab === 'j'}">Juz'</button>
        <button role="tab" data-t="b" aria-selected="${tab === 'b'}">Marque-pages</button>
      </div>
    </div>
    ${last ? `<a class="resume" href="#/coran/${S.last.s}?a=${S.last.a}"><span style="flex:1"><span class="kicker" style="color:#8fc8ff">Reprendre</span><b style="display:block;font-size:16px;margin-top:2px">${esc(last.tr)} · verset ${S.last.a}</b></span>${I.play}</a>` : ''}
    <div id="khat"></div>
    <div class="list" id="lst"></div>`;
  khCard();
  document.querySelectorAll('.seg [role=tab]').forEach((b) => (b.onclick = () => { location.replace(`#/coran?t=${b.dataset.t}`); }));
  const row = (s) => `<a class="srow" href="#/coran/${s.n}"><span class="num"><span>${s.n}</span></span><span class="mid"><b>${esc(s.tr)}</b><small>${esc(s.fr)} · ${s.v} versets · ${s.p === 'M' ? 'Mecquoise' : 'Médinoise'}${S.hifz && S.hifz[s.n] && S.hifz[s.n].length ? ` · <b class="hzb">${S.hifz[s.n].length >= s.v ? 'Apprise ✓' : `${S.hifz[s.n].length} appris`}</b>` : ''}</small></span><span class="arn" lang="ar">${esc(s.ar)}</span></a>`;
  const lst = $('#lst');
  const draw = () => {
    const q = norm($('#q').value || '');
    if (tab === 'b') {
      const b = S.bms.slice().sort((x, y) => y.t - x.t);
      lst.innerHTML = b.length ? b.map((m) => `<a class="srow" href="#/coran/${m.s}?a=${m.a}"><span class="num" style="color:var(--gold);background:rgba(232,194,106,.14)"><span>${I.bm}</span></span><span class="mid"><b>${esc(ss[m.s - 1].tr)} · ${m.a}</b><small>${esc(ss[m.s - 1].fr)}</small></span></a>`).join('')
        : `<div class="empty">Aucun marque-page.<br>Dans un verset, touche ••• puis « Marque-page ».</div>`;
      return;
    }
    let list = ss;
    if (q) list = ss.filter((s) => String(s.n) === q || norm(s.tr).includes(q) || norm(s.fr).includes(q));
    if (tab === 'j' && !q) {
      lst.innerHTML = JUZ_START.map(([s, a], i) => `<div class="jhead">Juz' ${i + 1}</div><a class="srow" href="#/coran/${s}?a=${a}"><span class="num"><span>${i + 1}</span></span><span class="mid"><b>${esc(ss[s - 1].tr)} · ${a}</b><small>${esc(ss[s - 1].fr)}</small></span><span class="arn">${esc(ss[s - 1].ar)}</span></a>`).join('');
      return;
    }
    const raw = ($('#q').value || '').trim();
    const ft = raw.length >= 2 ? `<a class="qft" href="#/coran/cherche?q=${encodeURIComponent(raw)}">${I.search}<span>Chercher « ${esc(raw)} » dans tous les versets</span></a>` : '';
    lst.innerHTML = ft + (list.length ? list.map(row).join('') : (ft ? '' : `<div class="empty">Aucune sourate trouvée.</div>`));
  };
  $('#q').oninput = draw;
  draw();
}

async function viewRead(n, a) {
  const ss = await surahs();
  const s = ss[n - 1];
  if (!s) { location.replace('#/coran'); return; }
  document.body.classList.add('reading');
  $('#view').innerHTML = `
    <header class="rhead" id="rh">
      <div class="row">
        <a class="icon-btn glass" href="#/coran" aria-label="Retour à la liste">${I.back}</a>
        <div class="t"><b>${esc(s.tr)}</b><small>${esc(s.fr)} · ${s.n} · ${s.v} versets</small></div>
        <span class="arn" lang="ar">${esc(s.ar)}</span>
        <button class="icon-btn glass" id="ropt" aria-label="Options de la sourate">${I.more}</button>
      </div>
      <div class="seg" role="group" aria-label="Affichage" style="grid-template-columns:repeat(3,minmax(0,1fr));--acc:var(--blue)">
        <button data-k="ar" aria-pressed="${S.ar}">${I.chk}Arabe</button>
        <button data-k="ph" aria-pressed="${S.ph}">${I.chk}Phonétique</button>
        <button data-k="fr" aria-pressed="${S.fr}">${I.chk}Français</button>
      </div>
    </header>
    ${n !== 1 && n !== 9 ? '<div class="basmala" lang="ar" aria-label="Bismillâhi r-rahmâni r-rahîm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>' : ''}
    <div class="verses${S.vnum ? '' : ' vflow'}" id="vs"><div class="empty">Chargement…</div></div>`;
  $('#rh .seg').querySelectorAll('button').forEach((b) => (b.onclick = () => toggleShow(b.dataset.k)));
  $('#ropt').onclick = () => surahSheet(n);
  const v = await surah(n);
  if (route.name !== 'read' || route.s !== n) return;
  const bms = new Set(S.bms.filter((b) => b.s === n).map((b) => b.a));
  $('#vs').innerHTML = v.map((r, i) => {
    const k = i + 1;
    return `<article class="v${bms.has(k) ? ' bmk' : ''}" id="v${k}" data-a="${k}">
      <div class="vh"><span class="vn">VERSET ${k}${bms.has(k) ? `<span class="bm" aria-label="Marque-page">${I.bm}</span>` : ''}</span>
        <span style="display:flex;gap:6px;align-items:center"><button class="vtaf" aria-label="Explication du verset ${k}">${I.book}<span>Explication</span></button><button class="vmore" aria-label="Actions du verset ${k}">${I.more}</button></span></div>
      <div class="ar" lang="ar">${esc(r[0])} <span aria-hidden="true">${arNum(k)}</span></div>
      <div class="ph"><span class="vfn" aria-hidden="true">${k}</span>${esc(r[1]).replace(/-/g, '\u2011')}</div>
      <div class="fr"><span class="vfn" aria-hidden="true">${k}</span>${esc(r[2])}</div>
      ${r[4] ? '<span class="sajda">Verset de prosternation</span>' : ''}
    </article>`;
  }).join('') + `<div class="eos">${n > 1 ? `<a href="#/coran/${n - 1}">← ${esc(ss[n - 2].tr)}</a>` : ''}${n < 114 ? `<a href="#/coran/${n + 1}">${esc(ss[n].tr)} →</a>` : ''}</div>`;
  applyShow(); applyDv();
  $('#vs').onclick = (e) => {
    const art = e.target.closest('.v'); if (!art) return;
    const k = +art.dataset.a;
    if (e.target.closest('.vmore')) { verseSheet(n, k, v[k - 1]); return; }
    if (e.target.closest('.vtaf')) { tafsirSheet(n, k); return; }
    verseBar(n, k, v[k - 1]);
  };
  // compact header on scroll
  const rh = $('#rh');
  const onScroll = () => rh.classList.toggle('compact', window.scrollY > 260);
  window.onscroll = onScroll;
  const target = a || (S.last && S.last.s === n ? 0 : 0);
  if (target > 1) { const el = document.getElementById('v' + target); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); } }
  else window.scrollTo(0, 0);
  if (!P.s || P.s !== n) { S.last = { s: n, a: target || 1 }; save(); }
  markCurrent();
  // remember reading position
  const io = new IntersectionObserver((ents) => {
    for (const en of ents) if (en.isIntersecting && !P.playing) { S.last = { s: n, a: +en.target.dataset.a }; save(); markRead(n, +en.target.dataset.a); }
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.v').forEach((el) => io.observe(el));
  khThread(n, s).catch(() => {});
}
/* le fil de la part du jour, dans la lecture */
function khPart() { const st = khState(); if (!st || st.finished) return null; const from = st.done + 1, to = Math.max(st.target, Math.min(604, st.done + Math.ceil(st.per))); if (from > to) return null; return { from, to, a: pageStart(from), z: pageEnd(to) }; }
async function khThread(n, s) {
  if (!S.plan) return; await pagesData(); const p = khPart(); if (!p || n < p.a.s || n > p.z.s || route.name !== 'read' || route.s !== n) return;
  const f = n === p.a.s ? p.a.a : 1, l = n === p.z.s ? p.z.a : s.v, abs = (ss, aa) => VCUM[ss - 1] + aa, A0 = abs(p.a.s, p.a.a), T = abs(p.z.s, p.z.a) - A0 + 1, last = n === p.z.s;
  const rh = $('#rh'), vf = document.getElementById('v' + f), vl = document.getElementById('v' + l); if (!rh || !vf || !vl) return;
  for (let k = f; k <= l; k++) { const el = document.getElementById('v' + k); if (el) el.classList.add('khp'); }
  rh.insertAdjacentHTML('beforeend', `<div class="khfil" id="khfil"><span class="khfl"><i></i></span><small></small></div>`);
  if (f > 1 || n === p.a.s) vf.insertAdjacentHTML('beforebegin', `<div class="khmk start"><span>Ta part du jour commence ici</span></div>`);
  const nx = SURAHS && SURAHS[n];
  vl.insertAdjacentHTML('afterend', last ? `<div class="khmk end" id="khend"><span class="khorn">۞</span><b>Fin de ta part du jour</b><small>Pages ${p.from} à ${p.to}</small><button class="act" id="khfin">${CHECK} C’est lu</button></div>` : `<a class="khmk start go" id="khend" href="#/coran/${n + 1}"><span>Ta part continue${nx ? ' · ' + esc(nx.tr) : ''} →</span></a>`);
  const fil = $('#khfil'), bar = fil.querySelector('i'), txt = fil.querySelector('small'); let cur = f - 1, fin = false; const nS = p.z.s - p.a.s + 1, pos = nS >= 3 ? `sourate ${n - p.a.s + 1} sur ${nS} · ` : '';
  const paint = () => { const done = Math.max(0, abs(n, cur) - A0 + 1), left = T - done; bar.style.width = Math.min(100, (100 * done) / T) + '%';
    txt.textContent = fin ? 'Part du jour lue' : cur >= l ? (last ? 'Tu arrives au bout de ta part' : pos + 'suite dans la sourate suivante') : cur < f ? `Ta part du jour · ${T} versets · p. ${p.from}${p.to > p.from ? '–' + p.to : ''}` : (pos ? pos.charAt(0).toUpperCase() + pos.slice(1) : 'Ta part du jour · ') + `encore ${left} verset${left > 1 ? 's' : ''}`;
    fil.classList.toggle('full', cur >= l && last); };
  const io2 = new IntersectionObserver((ents) => { if (!fil.isConnected) return io2.disconnect(); let ch = false; for (const en of ents) if (en.isIntersecting) { const k = +en.target.dataset.a; if (k > cur) { cur = k; ch = true; } }
    if (ch) { for (let k = f; k <= Math.min(cur, l); k++) { const el = document.getElementById('v' + k); if (el) el.classList.add('khr'); } paint(); } }, { rootMargin: '-45% 0px -50% 0px' });
  for (let k = f; k <= l; k++) { const el = document.getElementById('v' + k); if (el) io2.observe(el); }
  const ioE = new IntersectionObserver((ents) => { if (ents.some((e) => e.isIntersecting)) { $('#khend') && $('#khend').classList.add('seen'); if (cur < l) { cur = l; for (let k = f; k <= l; k++) { const el = document.getElementById('v' + k); if (el) el.classList.add('khr'); } } paint(); try { navigator.vibrate && navigator.vibrate(18); } catch {} ioE.disconnect(); } }, { rootMargin: '0px 0px -30% 0px' });
  ioE.observe($('#khend'));
  const b = $('#khfin'); if (b) b.onclick = () => { S.plan.done = p.to; S.plan.log = Object.assign(S.plan.log || {}, { [today()]: 1 }); save(); fin = true; paint(); const e = $('#khend'); e.classList.add('done'); e.querySelector('b').textContent = p.to >= 604 ? 'Khatma terminée' : 'Part du jour lue'; e.querySelector('small').textContent = 'Qu’Allah l’accepte de toi.'; b.remove(); toast(p.to >= 604 ? 'Khatma terminée, qu’Allah l’accepte' : 'Bien, qu’Allah te récompense'); };
  paint();
}
function toggleShow(k) {
  if (S[k] && [S.ar, S.ph, S.fr].filter(Boolean).length === 1) { toast('Garde au moins un affichage'); return; }
  S[k] = !S[k]; save();
  document.querySelectorAll(`[data-k="${k}"][aria-pressed],[data-v="${k}"]`).forEach((b) => b.setAttribute('aria-pressed', S[k]));
  applyShow();
}
function applyShow() {
  const st = document.getElementById('showst') || Object.assign(document.head.appendChild(document.createElement('style')), { id: 'showst' });
  st.textContent = `${S.ar ? '' : '.v .ar{display:none}'}${S.ph ? '' : '.v .ph{display:none}'}${S.fr ? '' : '.v .fr{display:none}'}${S.ar ? '' : S.ph ? '.v .ph .vfn{display:inline-grid}' : '.v .fr .vfn{display:inline-grid}'}${S.ar ? '' : ' .noar-hint{}'}`;
  document.getElementById('vs')?.classList.toggle('noar', !S.ar); document.getElementById('vs')?.classList.toggle('noph', !S.ph);
}
const dvGet = () => Object.assign({ ar: true, ph: true, fr: true }, S.dv || {});
function applyDv() {
  const st = document.getElementById('dvst') || Object.assign(document.head.appendChild(document.createElement('style')), { id: 'dvst' });
  const v = dvGet(); st.textContent = ['ar', 'ph', 'fr'].filter((k) => !v[k]).map((k) => `.dcard .${k}{display:none}` + ({ ar: '.ofm .ar', ph: '.ofm .oph', fr: '.ofm .ofr' })[k] + '{display:none}').join('');
}
function dvMenu(btn) {
  document.querySelectorAll('.dvmenu').forEach((m) => m.remove());
  const v = dvGet(); const m = document.createElement('div'); m.className = 'dvmenu'; m.setAttribute('role', 'menu');
  const L = [['ar', 'ع', 'Arabe'], ['ph', 'Ph', 'Phonétique'], ['fr', 'Fr', 'Français']];
  const draw = () => { const w = dvGet(); m.innerHTML = `<span class="dvt">Afficher</span>${L.map(([k, s, n]) => `<button data-dv="${k}" aria-pressed="${w[k]}" title="${n}"><b ${k === 'ar' ? 'lang="ar"' : ''}>${s}</b><small>${n}</small></button>`).join('')}`; };
  draw(); document.body.appendChild(m);
  const r = btn.getBoundingClientRect(); m.style.top = `${Math.min(window.innerHeight - 90, r.bottom + 8)}px`; m.style.right = `${Math.max(10, window.innerWidth - r.right)}px`;
  m.onclick = (e) => { const b = e.target.closest('[data-dv]'); if (!b) return; const w = dvGet(); w[b.dataset.dv] = !w[b.dataset.dv]; if (!w.ar && !w.ph && !w.fr) { toast('Garde au moins une langue'); return; } S.dv = w; save(); applyDv(); draw(); buzz(8); };
  setTimeout(() => { const off = (e) => { if (!m.contains(e.target)) { m.classList.add('out'); setTimeout(() => m.remove(), 180); document.removeEventListener('pointerdown', off, true); } }; document.addEventListener('pointerdown', off, true); }, 0);
}
function dvSeg() { const v = dvGet(); return `<div class="dvseg" role="group" aria-label="Langues affichées">${[['ar', 'ع', 'Arabe'], ['ph', 'Ph', 'Phonétique'], ['fr', 'Fr', 'Français']].map(([k, s, n]) => `<button data-dv="${k}" aria-pressed="${v[k]}" aria-label="${n}"${k === 'ar' ? ' lang="ar"' : ''}>${s}</button>`).join('')}</div>`; }
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('.dvseg [data-dv]'); if (!b) return; e.stopPropagation(); e.preventDefault();
  const w = dvGet(); const k = b.dataset.dv; w[k] = !w[k]; if (!w.ar && !w.ph && !w.fr) { toast('Garde au moins une langue'); return; }
  S.dv = w; save(); applyDv(); buzz(8); document.querySelectorAll(`.dvseg [data-dv="${k}"]`).forEach((x) => x.setAttribute('aria-pressed', w[k]));
}, true);
const arNum = (n) => '۝' + String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

function verseSheet(n, k, r) {
  const isBm = S.bms.some((b) => b.s === n && b.a === k);
  sheet(`<h2>Verset ${k}</h2><p class="muted" style="margin:0 0 4px;font-size:14px">${esc(SURAHS[n - 1].tr)}</p>
    <button class="act primary" data-k="play">${I.play}Écouter à partir d'ici</button>
    <button class="act" data-k="loop">${I.rep}Répéter ce verset en boucle</button>
    <button class="act" data-k="bm">${isBm ? I.bm : I.bmo}${isBm ? 'Retirer le marque-page' : 'Marque-page'}</button>
    <button class="act" data-k="taf">${I.book}Explication (tafsir)</button>
    <button class="act" data-k="hifz">${I.rep}Mémoriser à partir d'ici</button>
    <button class="act" data-k="copy">${I.copy}Copier le verset</button>`, (p) => {
    p.onclick = async (e) => {
      const b = e.target.closest('.act'); if (!b) return;
      const k2 = b.dataset.k;
      if (k2 === 'taf') { tafsirSheet(n, k); return; }
      if (k2 === 'hifz') { closeSheet(); location.hash = `#/hifz?s=${n}&a=${k}`; return; }
      if (k2 === 'play') { P.repeat = false; P.load(n, k); }
      if (k2 === 'loop') { P.repeat = true; P.load(n, k); toast('Verset en boucle'); }
      if (k2 === 'bm') {
        if (isBm) S.bms = S.bms.filter((x) => !(x.s === n && x.a === k)); else S.bms.push({ s: n, a: k, t: Date.now() });
        save(); toast(isBm ? 'Marque-page retiré' : 'Marque-page ajouté');
        const vn = document.querySelector(`#v${k} .vn`); if (vn) vn.innerHTML = `VERSET ${k}${!isBm ? `<span class="bm">${I.bm}</span>` : ''}`;
      }
      if (k2 === 'copy') {
        const txt = `${r[0]}\n${r[1]}\n${r[2]}\n(Coran ${n}:${k})`;
        try { await navigator.clipboard.writeText(txt); toast('Copié'); } catch { toast('Copie impossible'); }
      }
      closeSheet();
    };
  });
}

/* Toucher un verset : barre d'actions discrète (lecture continue sans encombrement) */
function verseBar(n, k, r) {
  const old = document.querySelector('.v.sel'); const same = old && +old.dataset.a === k;
  document.querySelectorAll('.v.sel').forEach((x) => x.classList.remove('sel')); $('#vbar')?.remove();
  if (same) return;
  const art = document.getElementById('v' + k); if (!art) return; art.classList.add('sel'); buzz(6);
  const isBm = S.bms.some((b) => b.s === n && b.a === k); const playing = P.s === n && P.a === k && P.playing;
  const bar = document.createElement('div'); bar.id = 'vbar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', `Verset ${k}`);
  bar.innerHTML = `<span class="vbn">${k}</span>
    <button data-b="play">${playing ? '❚❚' : I.play}<small>${playing ? 'Pause' : 'Écouter'}</small></button>
    <button data-b="taf">${I.book}<small>Explication</small></button>
    <button data-b="bm" aria-pressed="${isBm}">${I.bm}<small>${isBm ? 'Retirer' : 'Signet'}</small></button>
    <button data-b="more">${I.more}<small>Plus</small></button>`;
  document.body.appendChild(bar);
  const close = () => { art.classList.remove('sel'); bar.remove(); window.removeEventListener('scroll', onSc); };
  let y0 = scrollY; const onSc = () => { if (Math.abs(scrollY - y0) > 220) close(); }; window.addEventListener('scroll', onSc, { passive: true });
  bar.onclick = (e) => {
    const b = e.target.closest('[data-b]'); if (!b) return; const a = b.dataset.b;
    if (a === 'play') { if (P.s === n && P.a === k) P.toggle(); else P.load(n, k); close(); }
    if (a === 'taf') { close(); tafsirSheet(n, k); }
    if (a === 'more') { close(); verseSheet(n, k, r); }
    if (a === 'bm') {
      const had = S.bms.some((x) => x.s === n && x.a === k);
      if (had) S.bms = S.bms.filter((x) => !(x.s === n && x.a === k)); else S.bms.push({ s: n, a: k, t: Date.now() });
      save(); art.classList.toggle('bmk', !had); const vn = art.querySelector('.vn'); if (vn) vn.innerHTML = `VERSET ${k}${!had ? `<span class="bm">${I.bm}</span>` : ''}`;
      toast(had ? 'Marque-page retiré' : 'Marque-page ajouté'); close();
    }
  };
}
async function surahSheet(n) {
  const s = SURAHS[n - 1];
  sheet(`<h2>${esc(s.tr)}</h2><p class="muted" style="margin:0 0 6px;font-size:14px">${esc(s.fr)}</p>
    <button class="act primary" data-k="play">${I.play}Écouter toute la sourate</button>
    <div class="seg" role="group" aria-label="Affichage" style="grid-template-columns:repeat(3,minmax(0,1fr));--acc:var(--blue);margin-top:10px">
      <button data-v="ar" aria-pressed="${S.ar}">${I.chk}Arabe</button><button data-v="ph" aria-pressed="${S.ph}">${I.chk}Phonétique</button><button data-v="fr" aria-pressed="${S.fr}">${I.chk}Français</button>
    </div>
    <button class="act" data-k="rec">${I.play}<span style="flex:1">Récitateur : ${esc(RECITERS[recK()].n)}</span></button>
    <button class="act" data-k="dl" id="sdl">${I.dl}<span style="flex:1">Audio hors ligne…</span></button>
    <div id="dlp" hidden><div class="prog"><i></i></div><small class="muted" id="dlt"></small></div>
    <button class="act" data-k="vnum" aria-pressed="${!!S.vnum}">${I.chk}<span style="flex:1">Numéros et boutons sur chaque verset</span><small class="muted">${S.vnum ? 'Affichés' : 'Masqués'}</small></button>
    <div class="act" style="cursor:default">${I.text}<span style="flex:1">Taille du texte</span></div>
    <div class="range"><span style="font-size:13px">A</span><input id="sz" type="range" min="0.85" max="1.5" step="0.05" value="${S.size}" aria-label="Taille du texte"><span style="font-size:20px;font-weight:800">A</span></div>
    <button class="act" data-k="all">${I.dl}<span style="flex:1">Télécharger tout le Coran (≈ 1,3 Go)</span></button>
    <p class="muted" style="font-size:12.5px;line-height:1.5;margin:14px 2px 0">Texte : mushaf de Médine, lecture Hafs. Traduction : Muhammad Hamidullah. La phonétique est une aide à la lecture : l'arabe et la récitation font foi.</p>
    <p class="muted" style="font-size:12.5px;line-height:1.6;margin:8px 2px 0"><b style="color:var(--ink2)">Lire la phonétique :</b> â, î, oû = voyelle longue · ' = petit arrêt dans la gorge · kh = j espagnol · gh = r grasseyé · dh = th anglais (the) · h = souffle.</p>`, (p) => {
    p.querySelector('#sz').oninput = (e) => { S.size = +e.target.value; save(); applySize(); };
    hasSurahAudio(n).then((have) => { const b = p.querySelector('#sdl'); if (!b) return; const full = have >= s.v; b.disabled = full; b.querySelector('span').textContent = full ? 'Audio disponible hors ligne' : `Télécharger l'audio (${have}/${s.v})`; });
    p.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => toggleShow(b.dataset.v)));
    p.onclick = async (e) => {
      const b = e.target.closest('button.act'); if (!b || b.disabled) return;
      if (b.dataset.k === 'play') { P.repeat = false; P.load(n, 1); closeSheet(); }
      if (b.dataset.k === 'vnum') { S.vnum = !S.vnum; save(); closeSheet(); $('#vs')?.classList.toggle('vflow', !S.vnum); toast(S.vnum ? 'Numéros et boutons affichés' : 'Lecture continue'); return; }
      if (b.dataset.k === 'rec') { recSheet(() => surahSheet(n)); }
      if (b.dataset.k === 'dl') { b.disabled = true; await downloadSurahs([n], p); }
      if (b.dataset.k === 'all') { b.disabled = true; await downloadSurahs(SURAHS.map((x) => x.n), p); }
    };
  });
}

function recSheet(after) {
  sheet(`<span class="kicker" style="color:var(--blue)">Récitateur</span><h2 style="margin-top:4px">Qui récite ?</h2>
    ${Object.entries(RECITERS).map(([k, r]) => `<button class="act recopt" data-r="${k}" aria-pressed="${recK() === k}"><span class="cchk">${recK() === k ? '✓' : ''}</span><span style="flex:1;min-width:0"><b style="display:block">${esc(r.n)}${r.learn ? ' <i class="rtag">Apprentissage</i>' : ''}</b><small class="muted" style="font-weight:500">${esc(r.d)}</small></span><span class="rprev" data-p="${k}" role="button" aria-label="Écouter un extrait">${I.play}</span></button>`).join('')}
    <p class="muted" style="font-size:12.5px;margin:12px 2px 0">L’audio hors ligne se télécharge pour chaque récitateur séparément, dans les Réglages.</p>`, (p) => {
    const ex = new Audio();
    p.querySelectorAll('.rprev').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); ex.src = recHosts(b.dataset.p)[0](1, 2); ex.play().catch(() => toast('Extrait indisponible hors ligne')); }));
    p.querySelectorAll('.recopt').forEach((b) => (b.onclick = () => { ex.pause(); S.rec = b.dataset.r; save(); closeSheet(); toast(RECITERS[S.rec].n); if (P.s) P.load(P.s, P.a, !P.el.paused); if (after) after(); }));
  });
}
/* ---------- recherche dans tout le Coran ---------- */
const stripAr = (t) => t.replace(/[ؐ-ًؚ-ٰٟۖ-ࣰۭ-ࣲ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
async function viewQSearch(q) {
  const view = $('#view'); const ss = await surahs();
  view.innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/coran" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Chercher dans le Coran</h1><small class="muted">Français, phonétique ou arabe</small></div></div>
    <label class="search">${I.search}<input id="qs" type="search" value="${esc(q)}" placeholder="Ex. : patience, miséricorde, sabr" autocomplete="off" aria-label="Mot à chercher"></label></div><div class="list" id="qres"></div>`;
  const inp = $('#qs'); inp.onkeydown = (e) => { if (e.key === 'Enter') location.replace(`#/coran/cherche?q=${encodeURIComponent(inp.value.trim())}`); };
  inp.onsearch = () => inp.onkeydown({ key: 'Enter' });
  const box = $('#qres');
  if (q.trim().length < 2) { box.innerHTML = '<div class="empty">Écris au moins 2 lettres.</div>'; inp.focus(); return; }
  box.innerHTML = '<div class="empty"><span class="ndots"><i></i><i></i><i></i></span></div>';
  const isAr = /[؀-ۿ]/.test(q); const nq = isAr ? stripAr(q) : norm(q);
  const all = await Promise.all(ss.map((s) => surah(s.n)));
  const res = [];
  all.forEach((v, i) => v.forEach((r, j) => { const hay = isAr ? stripAr(r[0]) : norm(r[2] + ' ' + r[1]); if (hay.includes(nq)) res.push([i + 1, j + 1, r]); }));
  const hl = (t) => {
    if (isAr) return esc(t);
    let ns = ''; const map = [];
    for (let i = 0; i < t.length; i++) { const c = norm(t[i]); for (let j = 0; j < c.length; j++) { ns += c[j]; map.push(i); } }
    const k = ns.indexOf(nq); if (k < 0) return esc(t.length > 180 ? t.slice(0, 180) + '…' : t);
    const s0 = map[k], e0 = map[k + nq.length - 1] + 1; const a = Math.max(0, s0 - 70), z = Math.min(t.length, e0 + 110);
    return (a ? '…' : '') + esc(t.slice(a, s0)) + '<mark>' + esc(t.slice(s0, e0)) + '</mark>' + esc(t.slice(e0, z)) + (z < t.length ? '…' : '');
  };
  box.innerHTML = `<p class="muted" style="margin:4px 6px 10px;font-size:13px">${res.length} verset${res.length > 1 ? 's' : ''}${res.length > 150 ? ', les 150 premiers affichés' : ''}</p>` + (res.slice(0, 150).map(([s, a, r]) => `<a class="qhit" href="#/coran/${s}?a=${a}"><span class="kicker" style="color:var(--blue)">${esc(ss[s - 1].tr)} ${s}:${a}</span>${isAr ? `<span class="ar" lang="ar" style="font-size:22px;line-height:1.9">${esc(r[0])}</span>` : `<span>${hl(norm(r[2]).includes(nq) ? r[2] : r[1])}</span>`}</a>`).join('') || '<div class="empty">Aucun verset trouvé. Essaie un autre mot.</div>');
}

/* ---------- mémorisation ---------- */
async function viewHifz(n, a) {
  const ss = await surahs(); const v = await surah(n); const s = ss[n - 1];
  if (!S.hifz) S.hifz = {}; const known = new Set(S.hifz[n] || []);
  let rep = S.hifzRep || 5, hide = false, count = 0, playing = false;
  document.body.classList.add('reading');
  const view = $('#view');
  const el = new Audio(); P.el.pause();
  const stopAll = () => { playing = false; el.pause(); el.onended = null; };
  const draw = () => {
    const r = v[a - 1];
    view.innerHTML = `<div class="otop"><a class="icon-btn" href="#/coran/${n}?a=${a}" aria-label="Retour">${I.back}</a><span style="flex:1;min-width:0"><b style="display:block;font-size:16px">Mémoriser · ${esc(s.tr)}</b><small class="muted">${known.size} / ${s.v} versets appris</small></span></div>
      <div class="contbar"><i style="width:${(100 * known.size) / s.v}%"></i></div>
      <div class="hzwrap">
        <span class="kicker" style="color:var(--blue)">Verset ${a} sur ${s.v}${known.has(a) ? ' · ✓ appris' : ''}</span>
        <div class="ar hzar ${hide ? 'hid' : ''}" lang="ar" id="hzar">${esc(r[0])} <span aria-hidden="true">${arNum(a)}</span></div>
        ${hide ? '<p class="muted" style="text-align:center;font-size:13px;margin:-4px 0 10px">Récite de mémoire, puis touche le texte pour vérifier</p>' : ''}
        <div class="ph ${hide ? 'hid' : ''}">${esc(r[1])}</div>
        <div class="fr">${esc(r[2])}</div>
        <div class="hzrow"><span class="muted" style="font-size:13px">Répéter</span>${[3, 5, 10, 20].map((x) => `<button class="hzr ${rep === x ? 'on' : ''}" data-r="${x}">${x}×</button>`).join('')}</div>
        <button class="act primary hzplay" id="hzplay" style="background:var(--blue);color:#06121f">${playing ? I.pause : I.play}<span style="flex:1">${playing ? `Écoute ${count} / ${rep}` : `Écouter ${rep} fois`}</span></button>
        <div class="rrow2"><button class="act" id="hzhide">${hide ? 'Afficher le texte' : 'Masquer le texte'}</button><button class="act" id="hzok" style="color:${known.has(a) ? 'var(--mute)' : 'var(--green)'}">${known.has(a) ? 'Retirer « appris »' : '✓ Je le connais'}</button></div>
        <p class="muted" style="font-size:12.5px;margin:10px 2px 0">Récitateur : ${esc(RECITERS[recK()].n)}. ${RECITERS[recK()].learn ? '' : 'Pour apprendre, choisis Al-Husary version enseignement dans le menu de la sourate.'}</p>
      </div>
      <div class="odock"><button class="oback" id="hzprev" ${a > 1 ? '' : 'disabled'} aria-label="Verset précédent">${I.back}</button><button class="onext" id="hznext" style="--c:var(--blue)">${a < s.v ? 'Verset suivant' : 'Fin de la sourate'}<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
    view.querySelectorAll('.hzr').forEach((b) => (b.onclick = () => { rep = +b.dataset.r; S.hifzRep = rep; save(); draw(); }));
    $('#hzhide').onclick = () => { hide = !hide; draw(); };
    $('#hzar').onclick = () => { if (hide) { $('#hzar').classList.toggle('hid'); } };
    $('#hzok').onclick = () => { known.has(a) ? known.delete(a) : known.add(a); S.hifz[n] = [...known]; save(); draw(); };
    $('#hzprev').onclick = () => { stopAll(); a--; count = 0; draw(); };
    $('#hznext').onclick = () => { stopAll(); if (a < s.v) { a++; count = 0; draw(); } else location.hash = `#/coran/${n}`; };
    $('#hzplay').onclick = async () => {
      if (playing) { stopAll(); draw(); return; }
      playing = true; count = 1; D.stop(); P.el.pause();
      const local = await cachedAudio(n, a); el.src = local || recHosts()[0](n, a);
      el.onended = () => { if (!playing) return; if (count < rep) { count++; el.currentTime = 0; el.play(); draw(); } else { stopAll(); draw(); } };
      el.play().catch(() => { stopAll(); toast('Audio indisponible'); draw(); }); draw();
    };
  };
  const leave = () => { stopAll(); window.removeEventListener('hashchange', leave); };
  window.addEventListener('hashchange', leave);
  draw();
}

/* ---------- apprendre : 99 noms d'Allah et 40 hadiths de Nawawi ---------- */
let NOMS = null, NAWA = null;
async function noms() { if (!NOMS) NOMS = await (await fetch('data/noms.json')).json(); return NOMS; }
async function nawa() { if (!NAWA) NAWA = await (await fetch('data/nawawi.json')).json(); return NAWA; }
async function viewNoms(i) {
  const D = await noms(); const L = D.names; if (!S.nomsOk) S.nomsOk = [];
  const ok = new Set(S.nomsOk); const view = $('#view');
  if (i == null) {
    view.innerHTML = `<section class="nhero"><a class="icon-btn glass" href="#/apprendre" aria-label="Retour">${I.back}</a>
      <span class="kicker" style="color:#f2d68c;margin-top:14px;display:block">Al-Asmâ’ al-Husnâ</span><h1>Les plus beaux noms d’Allah</h1>
      <div class="nprog"><span class="dring" style="--p:${ok.size / L.length}"><b>${ok.size}<small>/${L.length}</small></b></span><p>« ${esc(D.intro.h.replace(/^.*?« |»\s*$/g, ''))} »<span>${esc(D.intro.ref)}</span></p></div></section>
      <div class="ngrid">${L.map((x, k) => `<a class="ncard ${ok.has(k) ? 'ok' : ''}" href="#/noms/${k + 1}"><span class="nar">${esc(x.ar)}</span><b>${esc(x.t)}</b><small>${esc(x.fr)}</small>${ok.has(k) ? '<i>✓</i>' : ''}</a>`).join('')}</div>
      <p class="muted" style="font-size:12.5px;line-height:1.5;padding:14px 20px 0">${esc(D.intro.src)} Les noms d’Allah ne se limitent pas à 99.</p>`;
    return;
  }
  const k = i - 1; const x = L[k]; if (!x) { location.replace('#/noms'); return; }
  let src = '';
  if (x.q) { const v = await surah(x.q[0]); const r = v[x.q[1] - 1]; src = `<div class="dcard showall" style="margin-top:14px"><span class="kicker" style="color:var(--blue)">Dans le Coran · ${esc(SURAHS[x.q[0] - 1].tr)} ${x.q[0]}:${x.q[1]}</span><div class="ar" lang="ar">${esc(r[0])} ${arNum(x.q[1])}</div><div class="fr">${esc(r[2])}</div><div class="dfoot"><button class="dplay" id="nplay" aria-label="Écouter">${I.play}</button><button class="vtaf" id="ntaf">${I.book}<span>Explication du verset</span></button></div></div>`; }
  else src = `<div class="hsrc" style="margin-top:14px"><span class="kicker" style="color:var(--gold)">Dans la Sunna</span><p style="margin-top:6px">${esc(x.h)}</p><span>${esc(x.ref)}</span></div>`;
  view.innerHTML = `<div class="otop"><a class="icon-btn" href="#/noms" aria-label="Retour">${I.back}</a><span style="flex:1"><b style="display:block">Nom ${i} sur ${L.length}</b><small class="muted">${ok.size} appris</small></span></div>
    <div class="nfull"><span class="nbig">${esc(x.ar)}</span><h1>${esc(x.t)}</h1><p class="nmean">${esc(x.fr)}</p>${src}
      <button class="act ${ok.has(k) ? '' : 'primary'}" id="nok" style="${ok.has(k) ? '' : 'background:var(--green);color:#06130d'}">${ok.has(k) ? 'Retirer de mes noms appris' : `${CHECK} Je le connais et je le comprends`}</button></div>
    <div class="odock"><button class="oback" id="nprev" ${k ? '' : 'disabled'} aria-label="Nom précédent">${I.back}</button><button class="onext" id="nnext" style="--c:var(--gold)">${k < L.length - 1 ? 'Nom suivant' : 'Retour à la liste'}<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
  document.body.classList.add('reading');
  $('#nok').onclick = () => { ok.has(k) ? ok.delete(k) : ok.add(k); S.nomsOk = [...ok]; save(); if (ok.has(k)) { toast(ok.size === L.length ? 'Tous les noms appris, qu’Allah t’en fasse profiter' : `${ok.size} noms appris`); try { navigator.vibrate && navigator.vibrate([20, 40, 20]); } catch {} } viewNoms(i); };
  $('#nprev').onclick = () => location.replace(`#/noms/${i - 1}`);
  $('#nnext').onclick = () => location.replace(k < L.length - 1 ? `#/noms/${i + 1}` : '#/noms');
  const t = $('#ntaf'); if (t) t.onclick = () => tafsirSheet(x.q[0], x.q[1]);
  const pl = $('#nplay'); if (pl) pl.onclick = () => P.playList([[x.q[0], x.q[1]]]);
}
async function viewNawawi(i) {
  const D = await nawa(); const L = D.h; if (!S.nawaOk) S.nawaOk = [];
  const ok = new Set(S.nawaOk); const view = $('#view');
  if (i == null) {
    view.innerHTML = `<section class="nhero hw"><a class="icon-btn glass" href="#/apprendre" aria-label="Retour">${I.back}</a>
      <span class="kicker" style="color:#9fe7dc;margin-top:14px;display:block">L’imam An-Nawawî</span><h1>Les 40 hadiths</h1>
      <div class="nprog"><span class="dring" style="--p:${ok.size / L.length}"><b>${ok.size}<small>/${L.length}</small></b></span><p>Les fondements de la religion en quelques paroles du Prophète ﷺ. Lis-en un par jour.</p></div></section>
      <div class="list">${L.map((h, k) => `<a class="hwrow ${ok.has(k) ? 'ok' : ''}" href="#/nawawi/${k + 1}"><span class="hwn">${ok.has(k) ? '✓' : h.n}</span><b>${esc(h.t)}</b></a>`).join('')}</div>
      <p class="muted" style="font-size:12.5px;line-height:1.5;padding:14px 20px 0">${esc(D.src)}</p>`;
    return;
  }
  const k = i - 1; const h = L[k]; if (!h) { location.replace('#/nawawi'); return; }
  view.innerHTML = `<div class="otop"><a class="icon-btn" href="#/nawawi" aria-label="Retour">${I.back}</a><span style="flex:1"><b style="display:block">Hadith ${h.n} sur ${L.length}</b><small class="muted">${ok.size} lus</small></span></div>
    <div class="nfull" style="text-align:left"><span class="kicker" style="color:var(--teal)">Hadith ${h.n}</span><h1 style="text-align:left;font-size:24px">${esc(h.t)}</h1>
      <div class="dcard showall" style="margin-top:12px"><div class="fr" style="font-size:17px;line-height:1.7;color:var(--ink)">${esc(h.fr)}</div></div>
      <details class="rsrc"><summary>Le texte arabe</summary><div class="ar" lang="ar" style="font-size:24px;line-height:2;margin-top:8px">${esc(h.ar)}</div></details>
      <button class="act ${ok.has(k) ? '' : 'primary'}" id="hok" style="${ok.has(k) ? '' : 'background:var(--teal);color:#06201c'}">${ok.has(k) ? 'Retirer de mes hadiths lus' : `${CHECK} Je l’ai lu et médité`}</button></div>
    <div class="odock"><button class="oback" id="hprev" ${k ? '' : 'disabled'} aria-label="Hadith précédent">${I.back}</button><button class="onext" id="hnext" style="--c:var(--teal)">${k < L.length - 1 ? 'Hadith suivant' : 'Retour à la liste'}<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
  document.body.classList.add('reading');
  $('#hok').onclick = () => { ok.has(k) ? ok.delete(k) : ok.add(k); S.nawaOk = [...ok]; save(); if (ok.has(k)) toast(`${ok.size} hadiths lus sur 42`); viewNawawi(i); };
  $('#hprev').onclick = () => location.replace(`#/nawawi/${i - 1}`);
  $('#hnext').onclick = () => location.replace(k < L.length - 1 ? `#/nawawi/${i + 1}` : '#/nawawi');
}
async function viewApprendre() {
  const nOk = (S.nomsOk || []).length, hOk = (S.nawaOk || []).length;
  $('#view').innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Apprendre</h1><small class="muted">Connaître Allah et Son Messager ﷺ</small></div></div></div>
    <div class="list">
      <a class="learnc" href="#/hadiths" style="--c:#e8a66a"><span class="lar">كتب الحديث</span><b>Les recueils de hadiths</b><small>Al-Bukhârî, Muslim, Abou Daoud, At-Tirmidhî, An-Nasâ’î, Ibn Mâjah · recherche par mot ou phrase</small></a>
      <a class="learnc" href="#/noms" style="--c:#e8c26a"><span class="lar">الأسماء الحسنى</span><b>Les 99 noms d’Allah</b><small>Chaque nom avec son verset ou son hadith · ${nOk} / 99 appris</small><span class="lbar"><i style="width:${nOk / 99 * 100}%"></i></span></a>
      <a class="learnc" href="#/nawawi" style="--c:#3dd6c0"><span class="lar">الأربعون النووية</span><b>Les 40 hadiths de Nawawi</b><small>Les fondements de la religion · ${hOk} / 42 lus</small><span class="lbar"><i style="width:${hOk / 42 * 100}%"></i></span></a>
      <a class="learnc" href="#/apprendre/qduas" style="--c:#ff8fb1"><span class="lar">أدعية القرآن</span><b>Les douas du Coran</b><small>Les invocations des prophètes, à dire en sujoud et pendant le tawaf · ${(S.qdOk || []).length} apprises</small></a>
      <a class="learnc" href="#/apprendre/sourates" style="--c:#a9b8ff"><span class="lar">فضائل السور</span><b>Les sourates à connaître</b><small>Leur mérite authentique, puis les écouter et les mémoriser</small></a>
      <a class="learnc" href="#/apprendre/vocab" style="--c:#2bb673"><span class="lar">كلمات القرآن</span><b>Comprendre le Coran</b><small>Les 156 mots qui font près de 2 mots sur 3 du Coran · quiz · ${(S.vocOk || []).length} / 156 sus</small><span class="lbar"><i style="width:${((S.vocOk || []).length / 156) * 100}%"></i></span></a>
    </div>`;
}

/* ---------- Apprendre : douas du Coran, sourates, vocabulaire ---------- */
async function viewQDuas() {
  const H = await hisn(); const ch = H.chap.get(1001); const L = ch.i.map((id) => H.byId.get(id)).filter(Boolean);
  if (!S.qdOk) S.qdOk = []; const ok = new Set(S.qdOk);
  $('#view').innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/apprendre" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Les douas du Coran</h1><small class="muted" id="qdc">${ok.size} / ${L.length} apprises</small></div></div>${showSeg('#ff8fb1')}</div>
    <div class="list"><p class="muted" style="font-size:13.5px;line-height:1.5;margin:0 4px 12px">Les invocations que le Coran rapporte des prophètes et des croyants. Touche lecture pour l’écouter avec la récitation du Coran, puis « Je la connais » quand tu la sais par cœur.</p>
    ${L.map((it) => `<div class="qdw">${duaCard(it, { kicker: 'Coran', col: '#ff8fb1' })}<button class="qdok ${ok.has(it.id) ? 'on' : ''}" data-id="${it.id}">${ok.has(it.id) ? '✓ Apprise' : 'Je la connais'}</button></div>`).join('')}</div>`;
  bindSeg($('#view')); bindCards($('#view'));
  $('#view').querySelectorAll('.qdok').forEach((b) => (b.onclick = () => { const id = +b.dataset.id; ok.has(id) ? ok.delete(id) : ok.add(id); S.qdOk = [...ok]; save(); b.classList.toggle('on', ok.has(id)); b.textContent = ok.has(id) ? '✓ Apprise' : 'Je la connais'; $('#qdc').textContent = `${ok.size} / ${L.length} apprises`; if (ok.has(id)) toast(`${ok.size} douas du Coran apprises`); }));
}
async function viewSourates() {
  const D = await (await fetch('data/sourates.json')).json(); const ss = await surahs();
  const rng = (x) => x.a || [1, ss[x.s - 1].v];
  $('#view').innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/apprendre" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Les sourates à connaître</h1><small class="muted">Leur mérite, prouvé par la Sunna</small></div></div></div>
    <div class="list">${D.s.map((x, k) => { const [a1, a2] = rng(x); const sr = ss[x.s - 1];
      return `<article class="surc"><div class="surh"><span class="surn">${x.s}</span><span style="flex:1;min-width:0"><b>${esc(x.t)}</b><small class="muted">${esc(sr.tr)}${x.a ? ` · versets ${a1}${a2 > a1 ? `-${a2}` : ''}` : ` · ${sr.v} versets`}</small></span><span class="surar">${esc(sr.ar)}</span></div>
        <span class="surtag">${esc(x.tag)}</span><p class="surm">${esc(x.m)}</p><span class="dref">${esc(x.r)}</span>
        <div class="surb"><button class="act" data-k="${k}" data-a="play">${I.play}Écouter</button><a class="act" href="#/coran/${x.s}?a=${a1}">${I.book}Lire</a><a class="act" href="#/hifz?s=${x.s}&a=${a1}">Mémoriser</a></div></article>`; }).join('')}
    <p class="muted" style="font-size:12.5px;line-height:1.5;padding:4px 6px 0">Seuls les mérites rapportés par des hadiths authentiques ou bons sont cités. Beaucoup de « mérites » de sourates qui circulent reposent sur des récits faibles ou inventés.</p></div>`;
  $('#view').querySelectorAll('[data-a=play]').forEach((b) => (b.onclick = () => { const x = D.s[+b.dataset.k]; const [a1, a2] = rng(x); const l = []; for (let a = a1; a <= a2; a++) l.push([x.s, a]); P.playList(l); }));
}
let VOC = null;
async function vocab() { if (!VOC) VOC = await (await fetch('data/vocab.json')).json(); return VOC; }
async function vocSheet(k) {
  const L = await vocab(); const w = L[k]; const [s, a, wi] = w.ex; const v = await surah(s); const ss = await surahs();
  const words = v[a - 1][0].split(' ');
  const arHtml = words.map((x, i) => (i === wi - 1 ? `<mark>${esc(x)}</mark>` : esc(x))).join(' ');
  sheet(`<span class="kicker" style="color:var(--green)">Revient ${w.n} fois dans le Coran</span>
    <div class="vbig" lang="ar">${esc(w.ar)}</div><p class="vph">${esc(w.ph)}</p><h2 style="margin:2px 0 12px">${esc(w.fr)}</h2>
    <div class="dcard showall"><span class="kicker" style="color:var(--blue)">Exemple · ${esc(ss[s - 1].tr)} ${s}:${a}</span><div class="ar vex" lang="ar">${arHtml}</div><div class="fr">${esc(v[a - 1][2])}</div>
    <div class="dfoot"><button class="dplay" id="vplay" aria-label="Écouter">${I.play}</button><span class="dref">Traduction Hamidullah</span></div></div>`,
    (p) => { p.querySelector('#vplay').onclick = () => P.playList([[s, a]]); });
}
async function viewVocab() {
  const L = await vocab(); if (!S.vocOk) S.vocOk = []; const ok = new Set(S.vocOk);
  $('#view').innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/apprendre" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Comprendre le Coran</h1><small class="muted">${ok.size} / ${L.length} mots sus · record du quiz : ${S.vocBest || 0} / 10</small></div></div></div>
    <div class="list"><a class="vquiz" href="#/apprendre/quiz"><span class="vqi">?</span><span style="flex:1"><b>Lancer un quiz</b><small>10 questions, 2 minutes. Un mot réussi 2 fois devient « su ».</small></span>${I.play}</a>
    <p class="muted" style="font-size:13.5px;line-height:1.5;margin:4px 4px 12px">Ces ${L.length} mots, classés du plus fréquent au moins fréquent, représentent près de 2 mots sur 3 du Coran (sans compter les petits mots attachés : « wa », « bi », les pronoms…). Touche un mot pour voir un verset où il apparaît.</p>
    <div class="vlist">${L.map((w, k) => `<button class="vrow ${ok.has(k) ? 'ok' : ''}" data-k="${k}"><span class="vn">${k + 1}</span><span class="vtx"><b>${esc(w.fr)}</b><small>${esc(w.ph)} · ${w.n} fois</small></span><span class="var" lang="ar">${esc(w.ar)}</span></button>`).join('')}</div></div>`;
  $('#view').querySelectorAll('.vrow').forEach((b) => (b.onclick = () => vocSheet(+b.dataset.k)));
}
async function viewQuiz() {
  const L = await vocab(); if (!S.vocOk) S.vocOk = []; if (!S.vocHit) S.vocHit = {};
  const ok = new Set(S.vocOk); const pool = L.map((_, k) => k);
  const weight = (k) => (ok.has(k) ? 1 : 4) * (k < 60 ? 2 : 1);
  const pick = () => { const tot = pool.reduce((t, k) => t + weight(k), 0); let r = Math.random() * tot; for (const k of pool) { r -= weight(k); if (r <= 0) return k; } return pool[0]; };
  const qs = []; while (qs.length < 10) { const k = pick(); if (!qs.includes(k)) qs.push(k); }
  let i = 0, score = 0, streak = 0; const view = $('#view');
  const draw = () => {
    if (i >= 10) {
      const best = Math.max(S.vocBest || 0, score); const isBest = score > (S.vocBest || 0); S.vocBest = best; save();
      view.innerHTML = `<div class="qend"><span class="dring" style="--p:${score / 10}"><b>${score}<small>/10</small></b></span><h1>${score >= 9 ? 'Excellent, mâ châ’ Allah' : score >= 6 ? 'Très bien' : 'Continue, ça rentre'}</h1>
        <p class="muted">${isBest ? 'Nouveau record ! ' : ''}${ok.size} / ${L.length} mots sus. Chaque mot compris rend ta prière plus présente.</p>
        <button class="act primary" id="qagain" style="background:var(--green);color:#06130d">Rejouer</button><a class="act" href="#/apprendre/vocab">Voir tous les mots</a></div>`;
      $('#qagain').onclick = () => viewQuiz(); return;
    }
    const k = qs[i]; const w = L[k]; const rev = i % 3 === 2;
    const others = []; while (others.length < 3) { const j = Math.floor(Math.random() * L.length); if (j !== k && !others.includes(j) && L[j].fr !== w.fr) others.push(j); }
    const opts = [k, ...others].sort(() => Math.random() - 0.5);
    view.innerHTML = `<div class="otop"><a class="icon-btn" href="#/apprendre/vocab" aria-label="Quitter">${I.back}</a><div class="qbar"><i style="width:${(i / 10) * 100}%"></i></div><span class="qsc">${streak >= 3 ? '🔥' + streak : score}</span></div>
      <div class="qq"><span class="kicker" style="color:var(--green)">${rev ? 'Quel mot arabe veut dire…' : 'Que veut dire ce mot ?'}</span>
      ${rev ? `<h1 class="qfr">${esc(w.fr)}</h1>` : `<div class="vbig" lang="ar">${esc(w.ar)}</div><p class="vph">${esc(w.ph)}</p>`}
      <div class="qopts">${opts.map((j) => `<button class="qopt ${rev ? 'ar' : ''}" data-j="${j}" ${rev ? 'lang="ar"' : ''}>${esc(rev ? L[j].ar : L[j].fr)}</button>`).join('')}</div>
      <p class="muted qinfo" style="text-align:center;font-size:13px">Ce mot revient ${w.n} fois dans le Coran</p></div>`;
    view.querySelectorAll('.qopt').forEach((b) => (b.onclick = () => {
      if (view.querySelector('.qopt.good')) return;
      const j = +b.dataset.j; const good = j === k;
      view.querySelector(`.qopt[data-j="${k}"]`).classList.add('good'); if (!good) b.classList.add('bad');
      if (good) { score++; streak++; S.vocHit[k] = (S.vocHit[k] || 0) + 1; if (S.vocHit[k] >= 2 && !ok.has(k)) { ok.add(k); S.vocOk = [...ok]; toast(`Mot su : ${w.fr}`); } try { navigator.vibrate && navigator.vibrate(15); } catch {} }
      else { streak = 0; S.vocHit[k] = 0; }
      save(); setTimeout(() => { i++; draw(); }, good ? 650 : 1500);
    }));
  };
  draw();
}

/* ---------- Recueils de hadiths (hors ligne, recherche) ---------- */
const HAD_CACHE = 'nour-hadith-v1';
let HMETA = null; const HMEM = new Map();
const HORDER = ['bukhari', 'muslim', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah'];
const HSHORT = { bukhari: 'Al-Bukhârî', muslim: 'Muslim', abudawud: 'Abou Daoud', tirmidhi: 'At-Tirmidhî', nasai: 'An-Nasâ’î', ibnmajah: 'Ibn Mâjah' };
async function hadMeta() { if (!HMETA) HMETA = await (await fetch('data/hadith_books.json')).json(); return HMETA; }
async function hadHave() { try { const c = await caches.open(HAD_CACHE); return new Set((await c.keys()).map((k) => new URL(k.url).pathname.split('/').pop().replace('.json', ''))); } catch { return new Set(); } }
async function hadBook(b, net = false) {
  if (HMEM.has(b)) { const d = HMEM.get(b); HMEM.delete(b); HMEM.set(b, d); return d; }
  let d = null;
  try { const c = await caches.open(HAD_CACHE); const r = await c.match(`hadith/${b}.json`); if (r) d = await r.json(); } catch {}
  if (!d && net) { const r = await fetch(`hadith/${b}.json`, { cache: 'no-store' }); if (!r.ok) throw new Error(r.status); const t = await r.text(); try { const c = await caches.open(HAD_CACHE); await c.put(`hadith/${b}.json`, new Response(t, { headers: { 'Content-Type': 'application/json' } })); } catch {} d = JSON.parse(t); }
  if (d) { HMEM.set(b, d); while (HMEM.size > 3) HMEM.delete(HMEM.keys().next().value); }
  return d;
}
const hNum = (n) => { const i = Math.floor(n); const sub = Math.round((n - i) * 100); return sub ? `${i} ${String.fromCharCode(96 + sub)}` : String(i); };
const hGradeCls = (g) => (!g ? '' : /faible|invent/i.test(g) ? 'bad' : /bon|bonne/i.test(g) ? 'mid' : 'ok');
function hadCard(d, i, rx) {
  const x = d.h[i]; const [n, sec, ar, fr, g] = x; const fav = (S.hfav || []).includes(`${d.b}:${n}`);
  const mark = (t, cut) => {
    let s = t; let pre = '', post = '';
    if (cut && rx && rx.length && s.length > 700) { let at = -1; for (const r of rx) { r.lastIndex = 0; const m = r.exec(s); if (m && (at < 0 || m.index < at)) at = m.index; } if (at > 280) { s = s.slice(at - 220); s = s.slice(s.indexOf(' ') + 1); pre = '… '; } if (s.length > 560) { s = s.slice(0, 520); s = s.slice(0, s.lastIndexOf(' ')); post = ' …'; } }
    let h = esc(s); if (rx) for (const r of rx) { r.lastIndex = 0; h = h.replace(r, (m) => `<mark>${m}</mark>`); } return pre + h + post; };
  const grade = g || (d.b === 'bukhari' || d.b === 'muslim' ? 'Authentique' : '');
  return `<article class="hcard" data-b="${d.b}" data-i="${i}"><div class="htop"><span class="kicker">${esc(HSHORT[d.b])} · ${n ? 'n° ' + hNum(n) : 'Introduction'}</span>${grade ? `<span class="hgrade ${hGradeCls(grade)}">${esc(grade)}</span>` : ''}</div>
    <small class="hsec">${esc(d.s[sec] || '')}</small>
    ${fr ? `<p class="hfr">${mark(fr, true)}</p>${rx && fr.length > 700 ? '<button class="hall" data-h="all">Lire le hadith en entier</button>' : ''}<details class="har"><summary>Texte arabe</summary><p lang="ar">${mark(ar)}</p></details>` : `<p class="hfr" lang="ar" dir="rtl" style="font-family:Quran,serif;font-size:21px;line-height:1.9">${mark(ar)}</p><small class="muted">Pas de traduction française disponible pour ce recueil.</small>`}
    <div class="dfoot"><span class="dref">${esc(HSHORT[d.b])} n° ${hNum(n)}</span>${HEM && HEM[`${d.b}:${Math.floor(n)}`] ? `<button class="hexp" data-h="exp" aria-label="Explication des savants">${I.book}Explication</button>` : ''}<button class="dfav" data-h="copy" aria-label="Copier">⧉</button><button class="dfav ${fav ? 'on' : ''}" data-h="fav" aria-label="Favori">${fav ? STAR : STARO}</button></div></article>`;
}
function hadBind(root) {
  root.onclick = async (e) => {
    const b = e.target.closest('[data-h]'); if (!b) return; const card = b.closest('.hcard'); const d = await hadBook(card.dataset.b); const x = d.h[+card.dataset.i];
    if (b.dataset.h === 'exp') { nourHadith(d.b, x[0]); return; }
    if (b.dataset.h === 'all') { card.querySelector('.hfr').innerHTML = esc(x[3]); b.remove(); return; }
    if (b.dataset.h === 'copy') { try { await navigator.clipboard.writeText(`${x[3] || x[2]}\n(${HSHORT[d.b]} n° ${hNum(x[0])})`); toast('Hadith copié'); } catch { toast('Copie impossible'); } }
    if (b.dataset.h === 'fav') { const k = `${d.b}:${x[0]}`; S.hfav = S.hfav || []; const on = S.hfav.includes(k); S.hfav = on ? S.hfav.filter((z) => z !== k) : [...S.hfav, k]; save(); b.classList.toggle('on', !on); b.innerHTML = on ? STARO : STAR; toast(on ? 'Retiré des favoris' : 'Ajouté aux favoris'); }
  };
}
const HSTOP = new Set('le la les de des du et a à au aux un une en que qui pour dans sur il elle ils ne pas par se ce son sa ses est été avec lui leur mais ou où'.split(' '));
function hadRegexes(q) {
  const out = []; const ph = [...q.matchAll(/"([^"]+)"/g)].map((m) => m[1]); let rest = q.replace(/"[^"]+"/g, ' ');
  const arab = /[؀-ۿ]/;
  const AR_M = '[\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u0640]*';
  const arPat = (w) => w.replace(/[ً-ٰٟـ]/g, '').split('').map((c) => (c === ' ' ? '\\s+' : (/[اأإآٱ]/.test(c) ? '[اأإآٱ]' : /[يى]/.test(c) ? '[يى]' : /[ةه]/.test(c) ? '[ةه]' : c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) + AR_M)).join('');
  const AC = { a: '[aàâä]', e: '[eéèêë]', i: '[iîï]', o: '[oôö]', u: '[uùûü]', c: '[cç]', y: '[yÿ]' };
  const frPat = (w) => w.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().split('').map((c) => (c === ' ' ? '[\\s\\u2019\'-]+' : c === "'" || c === '’' ? "['’]" : AC[c] || c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('');
  const mk = (w) => (arab.test(w) ? new RegExp(arPat(w), 'g') : new RegExp(`(?<![\\p{L}])${frPat(w)}`, 'giu'));
  for (const p of ph) out.push(mk(p.trim()));
  for (const w of rest.split(/[\s,;.!?]+/)) { const t = w.trim(); if (t.length < 2 || HSTOP.has(t.toLowerCase())) continue; out.push(mk(t)); }
  return out;
}
async function hadSearch(q, onBook) {
  const have = await hadHave(); const books = HORDER.filter((b) => have.has(b));
  const num = q.trim().match(/^(?:([a-zàâéèîôû’' -]+?)\s+)?(?:n°\s*)?(\d{1,5})$/i);
  const rx = num ? null : hadRegexes(q); let total = 0;
  for (const b of books) {
    if (num && num[1] && !norm(HSHORT[b] + b).includes(norm(num[1]).slice(0, 4))) continue;
    const d = await hadBook(b); if (!d) continue; const hits = [];
    for (let i = 0; i < d.h.length && hits.length < 300; i++) {
      const x = d.h[i];
      if (num) { if (Math.floor(x[0]) === +num[2]) hits.push(i); continue; }
      if (!rx.length) break;
      let okAll = true; for (const r of rx) { r.lastIndex = 0; const s = /[؀-ۿ]/.test(r.source) ? x[2] : x[3]; r.lastIndex = 0; if (!r.test(s)) { okAll = false; break; } }
      if (okAll) hits.push(i);
    }
    total += hits.length; onBook(d, hits, rx);
  }
  return { total, books: books.length };
}
async function hadDownload(btn, list) {
  const meta = await hadMeta(); const todo = list || meta.map((m) => m.b); let k = 0;
  for (const b of todo) { k++; if (btn) btn.querySelector('span').textContent = `Téléchargement ${k} / ${todo.length} : ${HSHORT[b]}…`; try { await hadBook(b, true); } catch { toast('Réseau indisponible : réessaie en wifi'); return false; } }
  return true;
}
async function viewHadiths(p, q) {
  const meta = await hadMeta(); const have = await hadHave(); const view = $('#view'); await heMap();
  const top = (title, sub, back) => `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="${back}" aria-label="Retour">${I.back}</a><div style="flex:1;min-width:0"><h1>${esc(title)}</h1>${sub ? `<small class="muted">${esc(sub)}</small>` : ''}</div></div>
    <form id="hsf" class="search" role="search">${I.search}<input id="hq" type="search" enterkeyhint="search" placeholder="Mots ou phrase : intention, « sourire », 527…" value="${esc(q || '')}" autocomplete="off" aria-label="Chercher dans les hadiths"></form></div>`;
  const bindSearch = () => { $('#hsf').onsubmit = (e) => { e.preventDefault(); const v = $('#hq').value.trim(); if (v) location.hash = `#/hadiths?q=${encodeURIComponent(v)}`; }; };
  if (!have.size && !p[1]) {
    const mb = meta.reduce((t, m) => t + m.mb, 0).toFixed(0);
    view.innerHTML = top('Recueils de hadiths', 'Al-Bukhârî, Muslim et les Sunan', '#/apprendre') + `<div class="list"><div class="hdl"><h2>Les 6 grands recueils, hors ligne</h2><p>Plus de 34 000 hadiths en arabe, presque tous traduits en français, avec le jugement d’Al-Albânî pour les Sunan. Une fois téléchargés, ils se consultent et se cherchent sans réseau.</p>
      <button class="act primary" id="hdlall" style="background:var(--gold);color:#14120c">${I.dl}<span>Tout télécharger (${mb} Mo, en wifi)</span></button></div>${hadNote()}</div>`;
    bindSearch(); $('#hdlall').onclick = async (e) => { const b = e.currentTarget; b.disabled = true; if (await hadDownload(b)) { toast('Recueils disponibles hors ligne'); viewHadiths(p, q); } else b.disabled = false; };
    return;
  }
  if (q) {
    view.innerHTML = top('Recherche', 'Recherche en cours…', '#/hadiths') + '<div class="list" id="hres"></div>';
    bindSearch(); const res = $('#hres'); hadBind(res); let shown = 0; const all = [];
    const t0 = performance.now();
    const out = await hadSearch(q, (d, hits, rx) => { for (const i of hits) all.push([d, i, rx]); if (shown < 30) { const add = hits.slice(0, 30 - shown); res.insertAdjacentHTML('beforeend', add.map((i) => hadCard(d, i, rx)).join('')); shown += add.length; } });
    const sub = view.querySelector('.top small'); if (sub) sub.textContent = `${out.total >= 300 ? 'Plus de ' : ''}${out.total} hadith${out.total > 1 ? 's' : ''} trouvé${out.total > 1 ? 's' : ''} dans ${out.books} recueil${out.books > 1 ? 's' : ''}`;
    if (!out.total) res.innerHTML = `<div class="empty">Aucun hadith trouvé. Essaie un autre mot, ou une phrase plus courte.</div>${hadTips()}`;
    const more = () => { if (shown >= all.length) return; const add = all.slice(shown, shown + 30); res.insertAdjacentHTML('beforeend', add.map(([d, i, rx]) => hadCard(d, i, rx)).join('')); shown += add.length; mb.hidden = shown >= all.length; res.after(mb); };
    const mb = document.createElement('button'); mb.className = 'act hmore'; mb.textContent = 'Voir plus de résultats'; mb.onclick = more; mb.hidden = shown >= all.length; res.after(mb);
    console.log('hsearch ms', Math.round(performance.now() - t0));
    return;
  }
  if (!p[1]) {
    const miss = meta.filter((m) => !have.has(m.b));
    view.innerHTML = top('Recueils de hadiths', `${meta.filter((m) => have.has(m.b)).reduce((t, m) => t + m.n, 0).toLocaleString('fr-FR')} hadiths hors ligne`, '#/apprendre') + `<div class="list">
      ${(S.hfav || []).length ? `<a class="hbook fav" href="#/hadiths/fav"><span class="hbi">${STAR}</span><span style="flex:1"><b>Mes hadiths favoris</b><small class="muted">${S.hfav.length} hadith${S.hfav.length > 1 ? 's' : ''}</small></span></a>` : ''}
      ${meta.map((m) => `<a class="hbook ${have.has(m.b) ? '' : 'off'}" href="#/hadiths/${m.b}"><span class="hbi">${{ bukhari: 'خ', muslim: 'م', abudawud: 'د', tirmidhi: 'ت', nasai: 'س', ibnmajah: 'ق' }[m.b]}</span><span style="flex:1;min-width:0"><b>${esc(m.t)}</b><small class="muted">${m.n.toLocaleString('fr-FR')} hadiths${m.fr ? '' : ' · arabe seulement'}${have.has(m.b) ? '' : ' · non téléchargé'}</small></span>${I.back.replace('<svg', '<svg style="transform:scaleX(-1)"')}</a>`).join('')}
      ${!store.get('heAll', 0) ? `<button class="act" id="hedl">${I.dl}<span>Télécharger les explications des savants (≈ 1 800 hadiths, hors ligne)</span></button>` : ''}
      ${miss.length ? `<button class="act" id="hdlmiss">${I.dl}<span>Télécharger les ${miss.length} recueils manquants</span></button>` : ''}
      ${hadTips()}${hadNote()}</div>`;
    const hd = $('#hedl'); if (hd) hd.onclick = async (e) => { const bt = e.currentTarget; bt.disabled = true; await heDownloadAll(bt); toast('Explications disponibles hors ligne'); viewHadiths(p, q); };
    bindSearch(); const dm = $('#hdlmiss'); if (dm) dm.onclick = async (e) => { e.currentTarget.disabled = true; if (await hadDownload(e.currentTarget, miss.map((m) => m.b))) viewHadiths(p, q); };
    return;
  }
  if (p[1] === 'fav') {
    view.innerHTML = top('Mes hadiths favoris', '', '#/hadiths') + '<div class="list" id="hres"></div>'; bindSearch(); const res = $('#hres'); hadBind(res);
    for (const k of S.hfav || []) { const [b, n] = k.split(':'); const d = await hadBook(b); if (!d) continue; const i = d.h.findIndex((x) => String(x[0]) === n); if (i >= 0) res.insertAdjacentHTML('beforeend', hadCard(d, i)); }
    return;
  }
  const b = p[1]; let d = await hadBook(b);
  if (!d) { view.innerHTML = top(HSHORT[b] || 'Recueil', 'À télécharger', '#/hadiths') + `<div class="list"><button class="act primary" id="hdl1" style="background:var(--gold);color:#14120c">${I.dl}<span>Télécharger ce recueil</span></button></div>`; bindSearch(); $('#hdl1').onclick = async (e) => { e.currentTarget.disabled = true; if (await hadDownload(e.currentTarget, [b])) viewHadiths(p, q); }; return; }
  if (p[2] == null) {
    const cnt = d.s.map(() => 0); d.h.forEach((x) => cnt[x[1]]++);
    view.innerHTML = top(d.t, `${d.h.length.toLocaleString('fr-FR')} hadiths · ${d.s.length} livres`, '#/hadiths') + `<div class="list">${d.s.map((t, k) => (cnt[k] ? `<a class="hchap" href="#/hadiths/${b}/${k}"><span class="hcn">${k}</span><span style="flex:1;min-width:0"><b>${esc(t)}</b><small class="muted">${cnt[k]} hadiths</small></span></a>` : '')).join('')}</div>`;
    bindSearch(); return;
  }
  const sec = +p[2]; const idx = []; d.h.forEach((x, i) => x[1] === sec && idx.push(i));
  view.innerHTML = top(d.s[sec] || '', `${d.t} · ${idx.length} hadiths`, `#/hadiths/${b}`) + '<div class="list" id="hres"></div>';
  bindSearch(); const res = $('#hres'); hadBind(res); let shown = 0;
  const mb = document.createElement('button'); mb.className = 'act hmore'; mb.textContent = 'Voir les suivants';
  const more = () => { const add = idx.slice(shown, shown + 25); res.insertAdjacentHTML('beforeend', add.map((i) => hadCard(d, i)).join('')); shown += add.length; mb.hidden = shown >= idx.length; };
  mb.onclick = more; res.after(mb); more();
}
const hadTips = () => `<div class="htips"><b>Pour chercher</b><span>Un ou plusieurs mots : <em>prière nuit</em> (les hadiths qui contiennent les deux)</span><span>Une phrase exacte entre guillemets : <em>"le sourire"</em></span><span>Un numéro : <em>527</em> ou <em>Muslim 2702</em></span><span>En arabe aussi : <em>الصلاة على وقتها</em></span></div>`;
const hadNote = () => `<details class="hnote"><summary>À propos des textes et des traductions</summary><p>Textes arabes et traduction française collective (projet hadith-api), sans valeur d’édition officielle : en cas de doute, le texte arabe fait foi. Al-Bukhârî et Muslim sont authentiques ; pour les Sunan, le jugement affiché est celui d’Al-Albânî. Numérotation habituelle (Muslim : celle de Fouad ‘Abd al-Bâqî). Le bouton « Explication » apparaît sur les hadiths expliqués par l’Encyclopédie HadeethEnc (explications rédigées et relues par des savants).</p></details>`;
async function hadOpenRef(txt) {
  const m = txt.match(/(Al-Bukh[âa]r[îi]|Bukh[âa]r[îi]|Muslim|Abou Daoud|Ab[ûu] D[âa]w[ûu]d|An-Nas[âa][’']?[îi]|Nas[âa][’']?[îi]|Ibn M[âa]jah|At-Tirmidh[îi]|Tirmidh[îi])\s*(?:n°\s*)?(\d{1,5})(?!\s*\/|\d)/i);
  if (!m) return false;
  const k = norm(m[1]); const b = k.includes('bukh') ? 'bukhari' : k.includes('muslim') ? 'muslim' : k.includes('daoud') || k.includes('dawud') ? 'abudawud' : k.includes('nas') ? 'nasai' : k.includes('majah') ? 'ibnmajah' : 'tirmidhi';
  const d = await hadBook(b); await heMap(); if (!d) { toast('Télécharge les recueils dans Apprendre › Hadiths pour lire la source'); return true; }
  const i = d.h.findIndex((x) => Math.floor(x[0]) === +m[2]); if (i < 0) return false;
  sheet(`<div id="hsh">${hadCard(d, i)}</div>`, (pn) => hadBind(pn.querySelector('#hsh'))); return true;
}
document.addEventListener('click', (e) => { const r = e.target.closest('.dref, .hsrc span, .src-ref'); if (r && !r.closest('.hcard')) hadOpenRef(r.textContent); });

/* ---------- tafsir Al-Mukhtasar (QuranEnc, traduction française) ---------- */
const TAF_CACHE = 'nour-tafsir-v1';
const TAF_KEY = 'french_mokhtasar';
async function tafSura(n, net = true) {
  const key = `/tafsir/${n}.json`;
  try { const c = await caches.open(TAF_CACHE); const r = await c.match(key); if (r) return await r.json(); } catch {}
  if (!net) return null;
  const r = await fetch(`https://quranenc.com/api/v1/translation/sura/${TAF_KEY}/${n}`);
  if (!r.ok) throw new Error(r.status);
  const j = await r.json(); const list = (j.result || []).map((x) => [x.translation || '', x.footnotes || '']);
  try { const c = await caches.open(TAF_CACHE); await c.put(key, new Response(JSON.stringify(list), { headers: { 'Content-Type': 'application/json' } })); } catch {}
  return list;
}
async function tafsirSheet(n, k) {
  const ss = await surahs(); const v = await surah(n);
  const draw = (body) => sheet(`<span class="kicker" style="color:var(--gold)">Explication · Al-Mukhtasar</span><h2 style="margin-top:4px">${esc(ss[n - 1].tr)} ${n}:${k}</h2>
    <div class="ar tafar" lang="ar">${esc(v[k - 1][0])}</div><p class="taffr">${esc(v[k - 1][2])}</p>
    <div class="tafbody">${body}</div>
    <div class="tafnav"><button class="act" id="tprev" ${k > 1 ? '' : 'disabled'}>${I.back} Verset ${k - 1 || ''}</button><button class="act" id="tnext" ${k < ss[n - 1].v ? '' : 'disabled'}>Verset ${k < ss[n - 1].v ? k + 1 : ''} ${I.back.replace('M15 5l-7 7 7 7', 'M9 5l7 7-7 7')}</button></div>
    <p class="muted tafsrc">Source : « Al-Mukhtasar fî tafsîr al-Qur’ân al-Karîm », Markaz Tafsîr (Riyad), traduction française publiée par QuranEnc.com. Une aide pour comprendre : le texte arabe du Coran fait foi.</p>`, (p) => {
    p.querySelector('#tprev').onclick = () => tafsirSheet(n, k - 1);
    p.querySelector('#tnext').onclick = () => tafsirSheet(n, k + 1);
  });
  let list = await tafSura(n, false);
  if (!list) { draw('<p class="muted"><span class="ndots"><i></i><i></i><i></i></span></p>'); try { list = await tafSura(n); } catch { draw(`<p class="muted">${navigator.onLine ? 'Explication indisponible pour le moment, réessaie.' : 'Hors ligne : télécharge le tafsir dans les Réglages pour le lire sans réseau.'}</p>`); return; } }
  const [t, f] = list[k - 1] || ['', ''];
  draw(`${t.split(/\n+/).map((x) => `<p>${esc(x)}</p>`).join('')}${f ? `<p class="tafnote">${esc(f)}</p>` : ''}`);
}
async function tafCount() { try { const c = await caches.open(TAF_CACHE); return (await c.keys()).length; } catch { return 0; } }
async function tafDownload(btn) {
  const c = await caches.open(TAF_CACHE); const have = new Set((await c.keys()).map((k) => new URL(k.url).pathname));
  const todo = []; for (let n = 1; n <= 114; n++) if (!have.has(`/tafsir/${n}.json`)) todo.push(n);
  let done = 114 - todo.length, fail = 0;
  const upd = () => { btn.querySelector('span').textContent = `Téléchargement… ${done} / 114 sourates`; };
  upd();
  const w = async () => { while (todo.length) { const n = todo.shift(); try { await tafSura(n); } catch { fail++; } done++; upd(); } };
  await Promise.all([w(), w(), w()]);
  toast(fail ? `${fail} sourates à reprendre : touche à nouveau` : 'Tafsir disponible hors ligne');
}

let downloading = false;
async function downloadSurahs(list, panel) {
  if (downloading) { toast('Téléchargement déjà en cours'); return; }
  if (!('caches' in window)) { toast('Stockage hors ligne indisponible ici'); return; }
  downloading = true;
  try { await navigator.storage?.persist?.(); } catch {}
  const c = await caches.open(AUDIO_CACHE);
  const have = new Set((await c.keys()).map((k) => new URL(k.url).pathname));
  const jobs = [];
  for (const n of list) for (let a = 1; a <= SURAHS[n - 1].v; a++) if (!have.has(audioKey(n, a))) jobs.push([n, a]);
  const box = panel && panel.querySelector('#dlp');
  const total = jobs.length; let done = 0, failed = 0;
  const upd = () => {
    if (!box) return; box.hidden = false;
    box.querySelector('i').style.width = `${total ? (100 * done) / total : 100}%`;
    box.querySelector('#dlt').textContent = `${done} / ${total} versets${failed ? ` · ${failed} échecs` : ''}`;
  };
  upd();
  const worker = async () => {
    while (jobs.length) {
      const [n, a] = jobs.shift();
      try { const r = await fetchAudio(n, a); await c.put(audioKey(n, a), new Response(await r.blob(), { headers: { 'Content-Type': 'audio/mpeg' } })); }
      catch { failed++; }
      done++; upd();
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  downloading = false; AIDX = {};
  toast(failed ? `Terminé avec ${failed} échecs : relance pour compléter` : 'Audio disponible hors ligne');
}


/* ---------- adhkar & douas (Citadelle du Musulman) ---------- */
let HISN = null;
async function hisn() {
  if (!HISN) {
    const d = await (await fetch('data/hisn.json')).json();
    d.byId = new Map(d.items.map((x) => [x.id, x]));
    d.chap = new Map(d.chapters.map((c) => [c.n, c]));
    HISN = d;
  }
  return HISN;
}
if (!S.favs) S.favs = [];
const today = () => new Date().toISOString().slice(0, 10);
const nl2 = (t) => esc(t).replace(/\n/g, '<br>');
const nbh = (t) => esc(t).replace(/-/g, '‑');
const STAR = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>';
const STARO = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>';
const ic = (d) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const SEC_ICON = {
  perso: ic('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  coran: ic('<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z"/><path d="M12 6v13.5"/>'),
  sunna: ic('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
  besoins: ic('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>'),
  matsoir: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  nuit: ic('<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>'),
  jour: ic('<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>'),
  priere: ic('<path d="M5 21V11a7 7 0 0114 0v10"/><path d="M3 21h18M12 4V2M9 21v-5a3 3 0 016 0v5"/>'),
  epreuve: ic('<path d="M7 16a4 4 0 01-.5-8A6 6 0 0118 8a4 4 0 01-1 8z"/><path d="M11 13l-2 4h4l-2 4"/>'),
  protec: ic('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>'),
  malade: ic('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>'),
  repas: ic('<path d="M4 11h16a8 8 0 01-16 0z"/><path d="M9 4c0 2 2 2 2 4M14 4c0 2 2 2 2 4"/>'),
  social: ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.5c2.6.2 4.4 2 5 5"/>'),
  voyage: ic('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
  hajj: ic('<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/>'),
  nature: ic('<path d="M7 15a4 4 0 01-.5-8A6 6 0 0118 7a4 4 0 01-1 8z"/><path d="M8 19v2M12 18v3M16 19v2"/>'),
  dhikr: ic('<circle cx="12" cy="5" r="2"/><circle cx="18" cy="9" r="2"/><circle cx="18" cy="16" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="6" cy="16" r="2"/><circle cx="6" cy="9" r="2"/>'),
};
const SEC_COL = { coran: '#e8c26a', sunna: '#3dd6c0', besoins: '#3dd6c0', matsoir: '#e8c26a', nuit: '#e8c26a', jour: '#3dd6c0', priere: '#3dd6c0', epreuve: '#e8c26a', protec: '#e8c26a', malade: '#3dd6c0', repas: '#3dd6c0', social: '#e8c26a', voyage: '#e8c26a', hajj: '#3dd6c0', nature: '#3dd6c0', dhikr: '#e8c26a' };

function showSeg(acc) {
  return ''; // remplacé par les pastilles ع · Ph · Fr sur chaque carte
  return `<div class="seg" role="group" aria-label="Affichage" style="grid-template-columns:repeat(3,minmax(0,1fr));--acc:${acc}">
    <button data-k="ar" aria-pressed="${S.ar}">${I.chk}Arabe</button><button data-k="ph" aria-pressed="${S.ph}">${I.chk}Phonétique</button><button data-k="fr" aria-pressed="${S.fr}">${I.chk}Français</button></div>`;
}
function bindSeg(root) { root.querySelectorAll('.seg [data-k]').forEach((b) => (b.onclick = () => toggleShow(b.dataset.k))); }
function playItem(it, btn) {
  try { if (QA.el && !QA.el.paused) QA.el.pause(); } catch {}
  if (it.au) D.play(it.au, btn);
  else if (it.q) { const l = []; for (const [s, a1, a2] of it.q) for (let a = a1; a <= a2; a++) l.push([s, a]); P.playList(l); }
}
function duaCard(it, opts = {}) {
  const fav = S.favs.includes(it.id);
  const canPlay = it.au || it.q;
  return `<article class="dcard" data-id="${it.id}"${it.ev && it.ar === it.ev.ar ? ' data-soir="1"' : ''}>
    <div class="dtop"><span class="kicker" style="color:${opts.col || 'var(--purple)'}">${esc(opts.kicker || '')}</span>${it.n > 1 ? `<span class="cnt">× ${it.n}</span>` : ''}${dvSeg()}</div>
    ${it.t ? `<h3 class="dtitle">${esc(it.t)}</h3>` : ''}
    ${it.soir && opts.soir ? `<p class="dnote soir">${esc(it.soir)}</p>` : ''}
    ${it.note ? `<p class="dnote">${nl2(it.note)}</p>` : ''}
    <div class="ar" lang="ar">${esc(it.ar.replace(/[«»]/g, ''))}</div>
    ${it.ph ? `<div class="ph">${nbh(it.ph)}</div>` : ''}
    <div class="fr">${nl2(it.fr)}${it.frp ? ' <em class="muted">(traduction abrégée dans la source)</em>' : ''}</div>
    <div class="dfoot">
      ${canPlay ? `<button class="dplay" data-act="play" aria-label="Écouter">${I.play}</button>` : `<span class="noau">${it.noEvAu ? 'Pas d’enregistrement de la version du soir' : 'Pas d’enregistrement'}</span>`}
      <span class="dref">${esc(it.ref)}${it.trn ? ' · traduction : Nour' : ''}</span>
      ${it.mr || it.mt ? `<button class="dinfo" data-act="merit" aria-label="Récompense mentionnée par le Prophète ﷺ">i</button>` : ''}
      <button class="dfav ${fav ? 'on' : ''}" data-act="fav" aria-label="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}">${fav ? STAR : STARO}</button>
    </div></article>`;
}
async function meritSheet(it) {
  const D2 = await deeds();
  const srcs = [...(it.mt || []), ...(it.mr || []).flatMap((id) => D2.byId.get(id).s.filter((x) => !x.r.startsWith('Coran')))].filter((x, i, A) => A.findIndex((y) => y.r === x.r) === i);
  sheet(`<span class="kicker" style="color:var(--gold)">Récompense</span><h2 style="margin-top:4px">Ce qu'a dit le Prophète ﷺ</h2>
    ${srcs.map((x) => `<div class="hsrc${x.ar ? ' tr' : ''}">${x.ar ? `<p class="hsar" lang="ar" dir="rtl">${esc(x.ar)}</p>` : ''}<p>${esc(x.fr)}</p><span>${esc(x.r)}</span></div>`).join('')}`);
}
function bindCards(root) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const card = b.closest('.dcard'); const id = +card.dataset.id; const it = adItem(HISN.byId.get(id), card.dataset.soir === '1');
    if (b.dataset.act === 'play') playItem(it, b);
    if (b.dataset.act === 'merit') meritSheet(it);
    if (b.dataset.act === 'fav') {
      const on = S.favs.includes(id);
      S.favs = on ? S.favs.filter((x) => x !== id) : [...S.favs, id]; save();
      b.classList.toggle('on', !on); b.innerHTML = on ? STARO : STAR; toast(on ? 'Retiré des favoris' : 'Ajouté aux favoris');
    }
  });
}

/* Adhkar du matin / du soir */
function adoneHtml(mode, done, total, extra = '') {
  const matin = mode === 'matin'; const streak = typeof dayStreak === 'function' ? dayStreak() : 0;
  const stars = Array.from({ length: 14 }, (_, k) => `<i style="--x:${(k * 37) % 100}%;--d:${(k % 5) * 0.35}s;--s:${0.6 + (k % 3) * 0.3}"></i>`).join('');
  return `<div class="adone ${mode}"><div class="glow"></div><div class="astars">${stars}</div>
    <div class="abadge"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="abr"/><path d="M38 62l15 15 30-33" class="abk"/></svg></div>
    <span class="kicker adk">${matin ? 'Ton bouclier du jour est posé' : 'Ton bouclier de la nuit est posé'}</span>
    <h1>Adhkar du ${matin ? 'matin' : 'soir'} terminés</h1>
    <p>Qu’Allah les accepte de toi${matin ? ' et te protège aujourd’hui' : ' et te garde cette nuit'}.</p>
    <div class="achips"><span><b>${done}/${total}</b>adhkar</span>${streak ? `<span><b>${streak} j</b>de suite</span>` : ''}<span><b>${matin ? 'Soir' : 'Matin'}</b>${matin ? 'après le ‘Asr' : 'après Fajr'}</span></div>
    ${extra}
    <a class="bigbtn shine" href="#/"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg>Retour à l’accueil</a>`;
}
async function viewAdhkar(mode) {
  const H = await hisn();
  const ids = adIds(H, mode);
  const key = `adhkar.${today()}.${mode}`;
  const st = Object.assign({ i: 0, c: {} }, store.get(key, {}));
  const saveSt = () => store.set(key, st);
  const matin = mode === 'matin';
  document.body.classList.add('reading');
  const draw = () => {
    const done = ids.filter((id) => (st.c[id] || 0) >= H.byId.get(id).n).length;
    if (st.i >= ids.length) {
      $('#view').innerHTML = adoneHtml(mode, done, ids.length) + `<button class="ghost" id="again">Revoir depuis le début</button><button class="ghost" id="again0">Tout remettre à zéro</button></div>`;
      $('#again').onclick = () => { st.i = 0; saveSt(); draw(); };
      $('#again0').onclick = () => { st.i = 0; st.c = {}; saveSt(); draw(); toast('Remis à zéro'); };
      return;
    }
    const id = ids[st.i]; const it = H.byId.get(id); const c = st.c[id] || 0;
    $('#view').innerHTML = `
      <header class="ahead ${mode}">
        <div class="row"><a class="icon-btn glass" href="#/" aria-label="Fermer">${I.close}</a>
          <div class="t"><b>Adhkar du ${matin ? 'matin' : 'soir'}</b><small>${matin ? "De l'aube au lever du soleil, et jusqu'au midi" : "De l'après-midi ('asr) à la nuit"}</small></div>
          <a class="carbtn" href="#/voiture?m=${mode}" aria-label="Mode voiture">${CAR_IC}</a><button class="acount" id="alist" aria-label="Liste et remise à zéro">${st.i + 1} / ${ids.length} <span aria-hidden="true">▾</span></button></div>
        <div class="segbar" aria-hidden="true">${ids.map((x, k) => `<i class="${(st.c[x] || 0) >= H.byId.get(x).n ? 'ok' : k === st.i ? 'cur' : ''}"></i>`).join('')}</div>
        <div class="seg msw ${matin ? 'am' : 'pm'}" role="tablist" style="grid-template-columns:repeat(2,minmax(0,1fr))"><i class="mswk" aria-hidden="true"></i>
          <button role="tab" data-m="matin" aria-selected="${matin}"><span class="mswi">${IC.sun}</span>Matin</button><button role="tab" data-m="soir" aria-selected="${!matin}"><span class="mswi">${IC.moon}</span>Soir</button></div>
      </header>
      <div class="abody">${duaCard(adItem(it, !matin), { kicker: `Dhikr ${st.i + 1}`, col: matin ? '#f2d68c' : '#a9b8ff', soir: !matin })}</div>
      <div class="adock">
        <button class="anav" id="prev" aria-label="Dhikr précédent" ${st.i ? '' : 'disabled'}>${I.back}</button>
        <button class="tap ${c >= it.n ? 'full' : ''}" id="tap" style="--p:${Math.min(1, c / it.n)};--acc:${matin ? '#f2d68c' : '#a9b8ff'}" aria-label="Compter : ${c} sur ${it.n}"><i class="tring"></i><i class="tsh"></i>${c >= it.n ? `<svg class="tchk" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>` : `<b>${c}</b>`}<span>${c >= it.n ? 'Al-hamdou li-Llâh · touche pour continuer' : `sur ${it.n} · touche pour compter`}</span></button>
        <button class="anav" id="next" aria-label="Dhikr suivant" style="transform:scaleX(-1)">${I.back}</button>
      </div>`;
    document.querySelectorAll('.ahead [data-m]').forEach((b) => (b.onclick = () => { const sw = b.closest('.msw'); if (b.getAttribute('aria-selected') === 'true') return; buzz(8); if (sw) { sw.classList.toggle('am', b.dataset.m === 'matin'); sw.classList.toggle('pm', b.dataset.m !== 'matin'); sw.querySelectorAll('[data-m]').forEach((x) => x.setAttribute('aria-selected', x === b)); } setTimeout(() => location.replace('#/adhkar?m=' + b.dataset.m), sw ? 320 : 0); }));
    bindCards($('.abody'));
    $('#prev').onclick = () => { if (st.i) { st.i--; stopAudio(); saveSt(); draw(); } };
    $('#next').onclick = () => { st.i++; stopAudio(); saveSt(); draw(); };
    $('#alist').onclick = () => sheet(`<h2 style="margin:0 0 4px">Adhkar du ${matin ? 'matin' : 'soir'}</h2><p class="muted" style="margin:0 0 12px">${done} sur ${ids.length} terminés aujourd’hui</p>
      <div class="cltop"><button class="act primary" id="azero" style="background:${matin ? '#f2d68c' : '#a9b8ff'};color:#14120c"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg><span style="flex:1">Tout remettre à zéro</span></button>
      ${st.c[id] ? `<button class="act" id="aone" style="margin-top:8px">Remettre ce dhikr à zéro (${st.c[id]} / ${it.n})</button>` : ''}</div>
      <div class="clist">${ids.map((x, k) => { const y = H.byId.get(x); const cc = st.c[x] || 0; return `<button class="cli ${k === st.i ? 'cur' : ''} ${cc >= y.n ? 'done' : ''}" data-k="${k}"><span class="cln">${k + 1}</span><span class="clt">${esc((y.t || y.ph || y.fr || '').replace(/\s+/g, ' ').slice(0, 70))}</span><small class="muted" style="flex:none;margin-left:6px">${cc}/${y.n}</small></button>`; }).join('')}</div>`, (p) => {
      p.querySelector('#azero').onclick = () => { st.i = 0; st.c = {}; saveSt(); closeSheet(); stopAudio(); draw(); toast('Remis à zéro'); try { navigator.vibrate && navigator.vibrate(15); } catch {} };
      const one = p.querySelector('#aone'); if (one) one.onclick = () => { st.c[id] = 0; saveSt(); closeSheet(); draw(); };
      p.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => { st.i = +b.dataset.k; saveSt(); closeSheet(); stopAudio(); draw(); }));
      setTimeout(() => p.querySelector('.cli.cur')?.scrollIntoView({ block: 'center' }), 60);
    });
    $('#tap').onclick = () => {
      if (Date.now() < ADH_LOCK) return; // juste après la dernière répétition : un appui lancé dans le rythme ne compte pas sur l'invocation suivante
      const cur = st.c[id] || 0;
      if (cur >= it.n) { st.i++; stopAudio(); saveSt(); draw(); return; }
      st.c[id] = cur + 1; saveSt();
      const end = st.c[id] >= it.n;
      try { navigator.vibrate && navigator.vibrate(end ? (it.n >= 3 ? [140, 90, 140, 90, 260] : [70, 60, 70]) : 16); } catch {}
      if (end) { if (it.n >= 3) ADH_LOCK = Date.now() + 1500; draw(); setTimeout(() => { if (route.name === 'adhkar' && ids[st.i] === id) { st.i++; stopAudio(); saveSt(); draw(); } }, it.n >= 3 ? 900 : 650); }
      else { const t = $('#tap'); t.querySelector('b').textContent = st.c[id]; t.style.setProperty('--p', st.c[id] / it.n); t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); }
    };
  };
  draw();
}

const CAR_IC = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16.5V12l1.8-4.6A2 2 0 0 1 8.7 6h6.6a2 2 0 0 1 1.9 1.4L19 12v4.5"/><path d="M4 12h16v4.5H4z"/><circle cx="7.5" cy="14.3" r=".6" fill="currentColor"/><circle cx="16.5" cy="14.3" r=".6" fill="currentColor"/><path d="M6 16.5V19M18 16.5V19"/></svg>';
/* ---------- Mode voiture : adhkar en audio continu, sans toucher l'écran ---------- */
const CAR = { el: null, on: false, q: [], k: 0 }; window.__car = CAR;
function carStop() { CAR.on = false; if (CAR.el) { CAR.el.pause(); CAR.el.src = ''; } CAR.q = []; try { navigator.mediaSession.playbackState = 'none'; } catch {} }
async function carUrl(u) {
  if (Array.isArray(u)) { const loc = await cachedAudio(u[0], u[1]); return loc || recHosts()[0](u[0], u[1]); }
  try { const c = await caches.open('nour-duas-audio-v2'); const r = await c.match(u, { ignoreSearch: true }); if (r) return URL.createObjectURL(await r.blob()); } catch {}
  return u;
}
async function viewCar(mode, started) {
  const H = await hisn(); const matin = mode === 'matin';
  const ids = adIds(H, mode).filter((id) => { const x = adItem(H.byId.get(id), !matin); return x.au || x.q; });
  const items = ids.map((id) => adItem(H.byId.get(id), !matin)); const col = matin ? '#f2d68c' : '#a9b8ff';
  const skipped = matin ? 0 : adIds(H, mode).filter((id) => !ids.includes(id)).length;
  const view = $('#view'); document.body.classList.add('reading');
  if (!started) {
    carStop();
    const full = S.carFull !== false;
    const dur = full ? '≈ 25 min' : '≈ 10 min';
    view.innerHTML = `<section class="cscene ${matin ? 'am' : 'pm'}">
        <div class="csky"></div><div class="cstars"></div><div class="corb">${matin ? '' : '<i></i>'}</div>
        <div class="chills"></div>
        <div class="croad3"><div class="cplane"><i class="cl"></i></div></div><div class="cglow"></div>
        <a class="icon-btn cback" href="#/adhkar?m=${mode}" aria-label="Retour">${I.back}</a>
        <div class="ctx"><span class="kicker">Mode voiture</span><h1>Les adhkar<br>en roulant</h1><p>Tu écoutes, tu répètes. Mains sur le volant.</p></div>
      </section>
      <div class="cbody" style="--c:${col}">
        <div class="cmodes">
          <button data-m="matin" aria-pressed="${matin}" style="--k:#f2d68c"><span class="cmi">${IC.sun}</span><b>Matin</b><small>De l’aube à midi</small></button>
          <button data-m="soir" aria-pressed="${!matin}" style="--k:#a9b8ff"><span class="cmi">${IC.moon}</span><b>Soir</b><small>De ‘Asr à la nuit</small></button>
        </div>
        <div class="cchips"><span><b>${items.length}</b> adhkar</span><span><b>${dur}</b></span><span>🎧 Boutons du volant</span></div>
        <div class="crep"><span>Répétitions</span><div><button data-f="1" aria-pressed="${full}">Toutes</button><button data-f="0" aria-pressed="${!full}">10 max</button></div></div>
        <p class="cnote">Nour récite chaque dhikr autant de fois qu’il faut le dire, puis passe seul au suivant.</p>
        <button class="cgo" id="cargo"><span class="cgoi">${I.play}</span><span><b>Démarrer</b><small>Adhkar du ${matin ? 'matin' : 'soir'}</small></span></button>
        <div class="cqa2" id="cqa"></div>
      </div>`;
    view.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => location.replace(`#/voiture?m=${b.dataset.m}`)));
    view.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { S.carFull = b.dataset.f === '1'; save(); viewCar(mode); }));
    $('#cargo').onclick = () => viewCar(mode, true);
    carEcoute();
    return;
  }
  stopAudio(); keepAwake(true);
  const reps = (it) => (S.carFull === false ? Math.min(it.n || 1, 10) : it.n || 1);
  const key = `adhkar.${today()}.${mode}`; const st = Object.assign({ i: 0, c: {} }, store.get(key, {}));
  if (!CAR.el) { CAR.el = new Audio(); CAR.el.addEventListener('ended', () => CAR.on && setTimeout(() => CAR.on && carNext(), CAR.gap || 350)); }
  CAR.on = true; CAR.i = 0; CAR.r = 0; CAR.p = 0; CAR.paused = false;
  const draw = () => {
    const it = items[CAR.i]; if (!it) return;
    view.innerHTML = `<div class="carv" style="--c:${col}">
      <div class="otop"><button class="icon-btn" id="carx" aria-label="Arrêter">${I.close}</button><span style="flex:1;text-align:center"><b>Dhikr ${CAR.i + 1} / ${items.length}</b></span><span style="width:44px"></span></div>
      <div class="segbar" aria-hidden="true">${items.map((x, k) => `<i class="${k < CAR.i ? 'ok' : k === CAR.i ? 'cur' : ''}"></i>`).join('')}</div>
      <div class="carbody"><span class="carrep">${CAR.r + 1}<small> / ${reps(it)}</small></span>
        <p class="carph ${(it.ph || '').length > 180 ? 'long' : ''}">${nbh(it.ph || '')}</p>${!matin && it.soir ? `<p class="dnote soir">${esc(it.soir)}</p>` : ''}<p class="carfr">${esc(it.fr)}</p></div>
      <div class="cardock"><button class="anav" id="carp" aria-label="Précédent">${I.back}</button><button class="carpl" id="carpp" aria-label="${CAR.paused ? 'Reprendre' : 'Pause'}">${CAR.paused ? I.play : I.pause}</button><button class="anav" id="carn" aria-label="Suivant" style="transform:scaleX(-1)">${I.back}</button></div></div>`;
    $('#carx').onclick = () => { carStop(); keepAwake(false); location.replace(`#/adhkar?m=${mode}`); };
    $('#carp').onclick = () => carJump(-1); $('#carn').onclick = () => carJump(1);
    $('#carpp').onclick = () => carToggle();
    try { navigator.mediaSession.metadata = new MediaMetadata({ title: (it.ph || '').slice(0, 80), artist: `Adhkar du ${matin ? 'matin' : 'soir'} · ${CAR.i + 1}/${items.length}`, album: 'Nour' }); } catch {}
  };
  const tracks = (it) => (it.au ? [it.au] : it.q.flatMap(([s, a1, a2]) => Array.from({ length: a2 - a1 + 1 }, (_, j) => [s, a1 + j])));
  const playCur = async () => { const it = items[CAR.i]; const t = tracks(it); const u = await carUrl(t[CAR.p]); if (!CAR.on) return; CAR.gap = CAR.p < t.length - 1 ? 150 : 700; CAR.el.src = u; CAR.el.play().catch(() => { CAR.paused = true; draw(); }); try { navigator.mediaSession.playbackState = 'playing'; } catch {} };
  const finish = () => { const it = items[CAR.i]; st.c[it.id] = Math.max(st.c[it.id] || 0, it.n || 1); st.i = Math.max(st.i, H.chap.get(28).i.indexOf(it.id) + 1); store.set(key, st); };
  window.carNext = () => {
    const it = items[CAR.i]; const t = tracks(it);
    if (CAR.p < t.length - 1) { CAR.p++; playCur(); return; }
    CAR.p = 0;
    if (CAR.r < reps(it) - 1) { CAR.r++; if (route.name === 'voiture') { const e = $('.carrep'); if (e) e.innerHTML = `${CAR.r + 1}<small> / ${reps(it)}</small>`; } playCur(); return; }
    finish(); CAR.r = 0; CAR.i++;
    if (CAR.i >= items.length) { carStop(); keepAwake(false); try { navigator.vibrate && navigator.vibrate([40, 80, 40]); } catch {}
      if (route.name === 'voiture') view.innerHTML = adoneHtml(mode, items.length, items.length + skipped, skipped ? `<p class="muted" style="font-size:14px">${skipped} adhkar du soir n’ont pas d’enregistrement dans leur forme du soir : lis-les une fois arrêté.</p>` : '') + '</div>'; return; }
    if (route.name === 'voiture') draw(); playCur();
  };
  window.carJump = (d) => { CAR.i = Math.max(0, Math.min(items.length - 1, CAR.i + d)); CAR.r = 0; CAR.p = 0; CAR.paused = false; draw(); playCur(); };
  window.carToggle = () => { if (CAR.el.paused) { CAR.paused = false; CAR.el.play().catch(() => {}); } else { CAR.paused = true; CAR.el.pause(); } const b = $('#carpp'); if (b) b.innerHTML = CAR.paused ? I.play : I.pause; try { navigator.mediaSession.playbackState = CAR.paused ? 'paused' : 'playing'; } catch {} };
  try {
    navigator.mediaSession.setActionHandler('play', () => CAR.on && carToggle());
    navigator.mediaSession.setActionHandler('pause', () => CAR.on && carToggle());
    navigator.mediaSession.setActionHandler('nexttrack', () => CAR.on && carJump(1));
    navigator.mediaSession.setActionHandler('previoustrack', () => CAR.on && carJump(-1));
  } catch {}
  draw(); playCur();
}

/* Bibliothèque de douas */
async function viewDouas(p, q) {
  const H = await hisn();
  const top = (title, sub, back) => `<div class="top">
      <div style="display:flex;align-items:center;gap:10px">${back ? `<a class="icon-btn" href="${back}" aria-label="Retour">${I.back}</a>` : ''}<div style="flex:1;min-width:0"><h1>${esc(title)}</h1>${sub ? `<small class="muted">${esc(sub)}</small>` : ''}</div></div>
      <label class="search">${I.search}<input id="q" type="search" placeholder="Chercher : peur, dette, voyage, pluie…" value="${esc(q || '')}" autocomplete="off" aria-label="Chercher une doua"></label>
      ${p[1] === 'c' || p[1] === 'fav' || q ? showSeg('var(--purple)') : ''}
    </div>`;
  const view = $('#view');
  const secOf = (n) => H.sections.find((s) => s.c.includes(n));
  if (q) {
    const nq = norm(q);
    const res = H.items.filter((it) => norm(it.fr + ' ' + (it.ph || '') + ' ' + H.chap.get(it.c).t).includes(nq)).slice(0, 60);
    view.innerHTML = top('Recherche', `${res.length} résultat${res.length > 1 ? 's' : ''}`, '#/douas') + `<div class="list">${res.map((it) => duaCard(it, { kicker: H.chap.get(it.c).t, col: SEC_COL[secOf(it.c).k] })).join('') || '<div class="empty">Rien trouvé. Essaie un autre mot.</div>'}</div>`;
  } else if (p[1] === 'fav') {
    const res = S.favs.map((id) => H.byId.get(id)).filter(Boolean);
    view.innerHTML = top('Mes favoris', `${res.length} doua${res.length > 1 ? 's' : ''}`, '#/douas') + `<div class="list">${res.map((it) => duaCard(it, { kicker: H.chap.get(it.c).t, col: SEC_COL[secOf(it.c).k] })).join('') || '<div class="empty">Touche l’étoile d’une doua pour la retrouver ici.</div>'}</div>`;
  } else if (p[1] === 's') {
    const sec = H.sections.find((s) => s.k === p[2]); if (!sec) { location.replace('#/douas'); return; }
    if (sec.c.length === 1) { location.replace(`#/douas/c/${sec.c[0]}`); return; }
    view.innerHTML = top(sec.t, `${sec.c.length} chapitres`, '#/douas') + `<div class="list">${sec.c.map((n) => { const c = H.chap.get(n); return `<a class="srow" href="#/douas/c/${n}"><span class="num" style="color:${SEC_COL[sec.k]};background:color-mix(in srgb,${SEC_COL[sec.k]} 16%,transparent)"><span>${c.i.length}</span></span><span class="mid"><b style="font-size:15px">${esc(c.t)}</b></span></a>`; }).join('')}</div>`;
  } else if (p[1] === 'c') {
    const c = H.chap.get(+p[2]); if (!c) { location.replace('#/douas'); return; }
    const sec = secOf(c.n);
    view.innerHTML = top(c.t, sec.t, sec.c.length === 1 ? '#/douas' : `#/douas/s/${sec.k}`) + `<div class="list">${c.i.map((id, k) => duaCard(H.byId.get(id), { kicker: c.i.length > 1 ? `${k + 1} / ${c.i.length}` : '', col: SEC_COL[sec.k] })).join('')}</div>`;
  } else {
    const fav = S.favs.length;
    view.innerHTML = top('Douas', 'La Citadelle du Musulman · Coran et Sunna') + `
      <div class="quick">
        <a href="#/adhkar?m=matin" class="qk" style="--c:#f2d68c">☀︎<b>Adhkar du matin</b></a>
        <a href="#/adhkar?m=soir" class="qk" style="--c:#a9b8ff">☾<b>Adhkar du soir</b></a>
        <a href="#/douas/fav" class="qk" style="--c:var(--gold)">${STAR}<b>Favoris${fav ? ` · ${fav}` : ''}</b></a>
      </div>
      <div class="d3">
        <a href="#/continu?b=%23%2Fdouas" class="d3c" style="--c:var(--gold)"><span class="sico">${I.play}</span><b>En continu</b><small>Tawaf, sa'i, nuit</small></a>
        <a href="#/roqya" class="d3c" style="--c:var(--teal)"><span class="sico">${SEC_ICON.protec}</span><b>Roqya</b><small>Légiférée</small></a>
        <a href="#/douas/perso" class="d3c" style="--c:var(--gold)"><span class="sico">${SEC_ICON.perso}</span><b>Mes douas</b><small>${(S.perso || []).length || 10} personnelles</small></a>
      </div>
      <div class="secgrid">${H.sections.map((s) => `<a href="#/douas/s/${s.k}" class="sec" style="--c:${SEC_COL[s.k]}"><span class="sico">${SEC_ICON[s.k] || ''}</span><b>${esc(s.t)}</b><small>${s.c.reduce((n, x) => n + H.chap.get(x).i.length, 0)} douas</small></a>`).join('')}</div>
      <p class="muted" style="font-size:12.5px;line-height:1.5;padding:14px 20px 0">Source : « La Citadelle du Musulman » (Hisn al-Mouslim) de Sa'îd Al-Qahtânî, avec la référence de chaque invocation. Les passages du Coran sont ceux du mushaf de Médine.</p>`;
  }
  bindSeg(view); bindCards(view);
  const qi = $('#q');
  if (qi) {
    qi.onkeydown = (e) => { if (e.key === 'Enter') location.hash = qi.value.trim() ? `#/douas?q=${encodeURIComponent(qi.value.trim())}` : '#/douas'; };
    qi.onsearch = qi.onkeydown.bind(null, { key: 'Enter' });
    if (q) { qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); }
  }
}


/* ---------- bonnes actions & routine ---------- */
let DEEDS = null;
async function deeds() {
  if (!DEEDS) { const d = await (await fetch('data/deeds.json')).json(); d.byId = new Map(d.deeds.map((x) => [x.id, x])); d.cat = new Map(d.cats.map((c) => [c.k, c.t])); DEEDS = d; }
  return DEEDS;
}
if (!S.routine) S.routine = {};
const LOG = Object.assign({ d: {}, m: {}, t: {} }, store.get('log', {}));
const saveLog = () => store.set('log', LOG);
const DAYS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const DAYS_L = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const FREQ = { j: 'Chaque jour', h: 'Chaque semaine', m: 'Chaque mois', a: "Dans l'année", o: "À l'occasion" };
const CAT_COL = { priere: '#2bb673', vendredi: '#e8c26a', coran: '#5ab0ff', dhikr: '#c98cff', jeune: '#ff9c7a', aumone: '#f2b46b', famille: '#ff8fb1', entraide: '#3dd6c0', caractere: '#8fa8ff', science: '#7fd1ff', hajj: '#e8c26a' };
const dkey = (d) => { const z = new Date(d); z.setMinutes(z.getMinutes() - z.getTimezoneOffset()); return z.toISOString().slice(0, 10); };
const mkey = (d) => dkey(d).slice(0, 7);
const SPROUT = '<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 12c0-4 3-7 8-7 0 4-3 7-8 7z"/><path d="M12 14c0-3-2.5-5.5-7-5.5 0 3 2.5 5.5 7 5.5z"/></svg>';
const CHECK = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const PLUS = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';

function scheduled(id, date) {
  const r = S.routine[id]; if (!r) return false;
  const dd = DEEDS.byId.get(id); if (!dd) return false;
  if (dd.f === 'j' || dd.f === 'h') return (r.d || []).includes(date.getDay());
  return false;
}
function doneOn(id, date) { return (LOG.d[dkey(date)] || []).includes(id); }
function toggleDone(id, date) {
  const k = dkey(date); const l = LOG.d[k] || (LOG.d[k] = []);
  const i = l.indexOf(id); if (i >= 0) l.splice(i, 1); else l.push(id);
  saveLog(); return i < 0;
}
function streak(id) {
  let n = 0; const d = new Date();
  if (!doneOn(id, d)) d.setDate(d.getDate() - 1);
  for (let k = 0; k < 400; k++) {
    if (scheduled(id, d)) { if (doneOn(id, d)) n++; else break; }
    d.setDate(d.getDate() - 1);
  }
  return n;
}
function defaultDays(dd) { return dd.f === 'j' ? [0, 1, 2, 3, 4, 5, 6] : dd.d && dd.d.length ? dd.d.slice() : [5]; }

function deedSheet(id) {
  const dd = DEEDS.byId.get(id); const inR = !!S.routine[id];
  let days = inR ? (S.routine[id].d || []).slice() : defaultDays(dd);
  const dayPick = dd.f === 'j' || dd.f === 'h';
  sheet(`<span class="kicker" style="color:${CAT_COL[dd.c]}">${esc(DEEDS.cat.get(dd.c))} · ${FREQ[dd.f]}</span>
    <h2 style="margin-top:4px">${esc(dd.t)}</h2>
    ${dd.s.map((x) => `<div class="hsrc"><p>${esc(x.fr)}</p><span>${esc(x.r)}</span>${x.ar ? `<details><summary>Texte arabe</summary><div class="ar" lang="ar" style="font-size:21px;line-height:1.9">${esc(x.ar)}</div></details>` : ''}</div>`).join('')}
    ${dayPick ? `<p class="kicker" style="margin:16px 2px 8px;color:var(--mute)">Les jours où je la fais</p><div class="daypick">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button data-d="${d}" aria-pressed="${days.includes(d)}">${DAYS[d]}</button>`).join('')}</div>` : ''}
    <button class="act primary" id="rt" style="background:${inR ? 'var(--card2)' : 'var(--green)'};color:${inR ? 'var(--ink)' : '#06130d'}">${inR ? 'Retirer de ma routine' : PLUS + 'Ajouter à ma routine'}</button>
    ${inR && dayPick ? '<button class="act" id="sv">Enregistrer les jours</button>' : ''}`, (p) => {
    p.querySelectorAll('.daypick button').forEach((b) => (b.onclick = () => {
      const d = +b.dataset.d; days = days.includes(d) ? days.filter((x) => x !== d) : [...days, d]; b.setAttribute('aria-pressed', days.includes(d));
    }));
    p.querySelector('#rt').onclick = () => {
      if (inR) { delete S.routine[id]; toast('Retirée de ta routine'); }
      else { if (dayPick && !days.length) { toast('Choisis au moins un jour'); return; } S.routine[id] = { d: dayPick ? days : null, t: Date.now() }; toast('Ajoutée à ta routine'); }
      save(); closeSheet(); go();
    };
    const sv = p.querySelector('#sv');
    if (sv) sv.onclick = () => { if (!days.length) { toast('Choisis au moins un jour'); return; } S.routine[id].d = days; save(); toast('Jours enregistrés'); closeSheet(); go(); };
  });
}

async function viewRoutine(p, q) {
  await deeds();
  const view = $('#view');
  if (p[1] === 'cat') return viewCatalogue(q);
  const sel = q.get('j') != null ? +q.get('j') : null;
  const now = new Date();
  const base = new Date(now); const wd = (now.getDay() + 6) % 7; base.setDate(now.getDate() - wd);
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(base); d.setDate(base.getDate() + i); return d; });
  const day = sel != null ? week[sel] : now;
  const isToday = dkey(day) === dkey(now);
  const ids = Object.keys(S.routine).map(Number).filter((id) => DEEDS.byId.has(id));
  const todays = ids.filter((id) => scheduled(id, day));
  const monthly = ids.filter((id) => DEEDS.byId.get(id).f === 'm');
  const other = ids.filter((id) => ['a', 'o'].includes(DEEDS.byId.get(id).f));
  const done = todays.filter((id) => doneOn(id, day)).length;
  const pct = todays.length ? done / todays.length : 0;
  const ring = `<svg viewBox="0 0 96 96" width="88" height="88" role="img" aria-label="${done} sur ${todays.length}"><circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="8"/><circle cx="48" cy="48" r="40" fill="none" stroke="#7fe0ad" stroke-width="8" stroke-linecap="round" stroke-dasharray="251" stroke-dashoffset="${251 * (1 - pct)}" transform="rotate(-90 48 48)" style="transition:stroke-dashoffset .5s"/><text x="48" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Jakarta,sans-serif">${done}/${todays.length}</text></svg>`;
  const row = (id, d, kind) => {
    const dd = DEEDS.byId.get(id); const ok = kind === 'm' ? (LOG.m[mkey(d)] || []).includes(id) : kind === 'o' ? false : doneOn(id, d);
    const st = kind === 'd' ? streak(id) : 0; const cnt = LOG.t[id] || 0;
    return `<div class="rrow ${ok ? 'ok' : ''}" data-id="${id}" data-k="${kind}">
      <button class="rchk" aria-label="${kind === 'o' ? 'Je l’ai fait' : ok ? 'Décocher' : 'Cocher'} : ${esc(dd.t)}" style="--c:${CAT_COL[dd.c]}">${kind === 'o' ? PLUS : ok ? CHECK : ''}</button>
      <button class="rbody" aria-label="Voir les sources : ${esc(dd.t)}"><b>${esc(dd.t)}</b><small><i style="background:${CAT_COL[dd.c]}"></i>${esc(DEEDS.cat.get(dd.c))}${st > 1 ? ` · <span class="streak">${SPROUT} ${st} jours d'affilée</span>` : ''}${kind === 'o' && cnt ? ` · fait ${cnt} fois` : ''}</small></button>
    </div>`;
  };
  view.innerHTML = `
    <section class="rhero">
      <div class="row"><div style="flex:1"><span class="kicker" style="color:#9fe7c4">${isToday ? "Aujourd'hui" : DAYS_L[day.getDay()]}</span><h1>Ma routine</h1>
        <p>${todays.length ? (done === todays.length ? 'Tout est fait, qu’Allah accepte.' : `${todays.length - done} action${todays.length - done > 1 ? 's' : ''} à faire`) : 'Choisis quelques actions régulières.'}</p></div>${ring}</div>
      <div class="week">${week.map((d, i) => { const ts = ids.filter((id) => scheduled(id, d)); const dn = ts.filter((id) => doneOn(id, d)).length; const isSel = dkey(d) === dkey(day); return `<a href="#/routine?j=${i}" class="wd ${isSel ? 'sel' : ''} ${dkey(d) === dkey(now) ? 'now' : ''}" aria-label="${DAYS_L[d.getDay()]} : ${dn} sur ${ts.length}"><span>${DAYS[d.getDay()]}</span><b>${d.getDate()}</b><i style="--p:${ts.length ? dn / ts.length : 0}"></i></a>`; }).join('')}</div>
    </section>
    <div class="rlist">
      ${todays.length ? todays.map((id) => row(id, day, 'd')).join('') : (ids.length ? `<div class="empty">Aucune action prévue ${isToday ? "aujourd'hui" : 'ce jour-là'}.<br>Mieux vaut peu, mais régulièrement.</div>` : `<div class="rstart"><span class="kicker" style="color:#9fe7c4">Pour commencer</span><b>5 actions simples pour démarrer</b><ul><li>Prier à l’heure</li><li>Le dhikr du matin et du soir</li><li>Lire le Coran chaque jour</li><li>Sourate Al-Moulk chaque soir</li><li>Demander pardon 100 fois par jour</li></ul><button class="bigbtn" id="starter2" style="background:var(--green);color:#06130d">${PLUS} Les ajouter</button><small class="muted">Tu peux les modifier ou en choisir d’autres dans le catalogue.</small></div>`)}
      ${monthly.length ? `<h3 class="rh">Ce mois-ci</h3>${monthly.map((id) => row(id, now, 'm')).join('')}` : ''}
      ${other.length ? `<h3 class="rh">Dans l'année et à l'occasion</h3>${other.map((id) => row(id, now, 'o')).join('')}` : ''}
    </div>
    <p class="rquote">« L'action la plus aimée d'Allah est celle qui est faite régulièrement, même si elle est petite. » <span>Al-Bukhârî n° 6464</span></p>
    <div class="rcta">
      <a class="bigbtn" href="#/routine/cat" style="background:var(--green);color:#06130d">${PLUS} Catalogue des bonnes actions</a>
      ${!ids.length ? '<button class="ghost" id="starter" hidden>Commencer avec 5 actions simples</button>' : ''}
    </div>`;
  view.querySelectorAll('.rrow').forEach((r) => {
    const id = +r.dataset.id; const k = r.dataset.k;
    r.querySelector('.rbody').onclick = () => deedSheet(id);
    r.querySelector('.rchk').onclick = () => {
      if (k === 'd') { const on = toggleDone(id, day); try { navigator.vibrate && navigator.vibrate(on ? 15 : 5); } catch {} }
      else if (k === 'm') { const mk = mkey(now); const l = LOG.m[mk] || (LOG.m[mk] = []); const i = l.indexOf(id); i >= 0 ? l.splice(i, 1) : l.push(id); saveLog(); }
      else { LOG.t[id] = (LOG.t[id] || 0) + 1; saveLog(); toast('Notée, qu’Allah l’accepte'); }
      viewRoutine(p, q);
    };
  });
  const st = $('#starter'); const st2 = $('#starter2'); if (st2 && st) st2.onclick = () => st.click();
  if (st) st.onclick = () => { for (const id of [1, 40, 30, 33, 46]) S.routine[id] = { d: [0, 1, 2, 3, 4, 5, 6], t: Date.now() }; save(); toast('5 actions ajoutées : tu peux les modifier'); viewRoutine(p, q); };
}

function excerpt(t) {
  const i = t.indexOf('«'); let x = i >= 0 && i < t.length - 40 ? t.slice(i) : t;
  return x.length > 190 ? x.slice(0, 190).replace(/\s\S*$/, '') + '…' : x;
}
let CATQ = '';
async function viewCatalogue(q) {
  const cat = q.get('c') || ''; const fq = q.get('f') || '';
  const inF = (d) => (!cat || d.c === cat) && (!fq || d.f === fq || (fq === 'm' && ['m', 'a', 'o'].includes(d.f)));
  const list = DEEDS.deeds;
  const url = (c, f) => `#/routine/cat?c=${c}&f=${f}`;
  $('#view').innerHTML = `
    <div class="top">
      <div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/routine" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Catalogue</h1><small class="muted">Coran et Sunna · ${DEEDS.deeds.length} actions sourcées</small></div></div>
      <label class="search catq">${I.search}<input id="catq" type="search" placeholder="Chercher : sourate Al-Kahf, jeûne, parents…" autocomplete="off" value="${esc(CATQ || '')}"><button class="catx" id="catx" aria-label="Effacer" ${CATQ ? '' : 'hidden'}>✕</button></label>
      <div class="chips" id="catchips"><a href="${url('', fq)}" class="${!cat ? 'on' : ''}">Tout</a>${DEEDS.cats.map((c) => `<a href="${url(c.k, fq)}" class="${cat === c.k ? 'on' : ''}" style="--c:${CAT_COL[c.k]}">${esc(c.t)}</a>`).join('')}</div>
      <div class="seg" role="tablist" style="grid-template-columns:repeat(4,minmax(0,1fr));--acc:var(--green)">
        ${[['', 'Tout'], ['j', 'Chaque jour'], ['h', 'Semaine'], ['m', 'Mois et +']].map(([k, l]) => `<button role="tab" data-f="${k}" aria-selected="${fq === k || (k === 'm' && ['m', 'a', 'o'].includes(fq))}">${l}</button>`).join('')}
      </div>
    </div>
    <div class="list">${list.map((d) => { const inR = !!S.routine[d.id]; const ex = d.s.find((x) => !x.r.startsWith('Coran')) || d.s[0]; return `
      <article class="ccard" data-id="${d.id}" data-q="${esc(norm2([d.t, DEEDS.cat.get(d.c), ...d.s.map((x) => x.r + ' ' + x.fr)].join(' ')))}" ${inF(d) ? '' : 'hidden'}>
        <div class="cc-top"><span><span class="kicker" style="color:${CAT_COL[d.c]}">${esc(DEEDS.cat.get(d.c))} · ${FREQ[d.f]}${d.d && d.d.length ? ' (' + d.d.map((x) => DAYS_L[x]).join(', ') + ')' : ''}</span><b>${esc(d.t)}</b></span>
          <button class="cadd ${inR ? 'on' : ''}" aria-label="${inR ? 'Dans ma routine' : 'Ajouter à ma routine'}">${inR ? CHECK : PLUS}</button></div>
        <p>${esc(excerpt(ex.fr))}</p>
        <span class="cref">${esc(d.s.map((x) => x.r).join(' · '))}</span>
      </article>`; }).join('')}<div class="empty" id="catnone" hidden>Aucune action trouvée.</div></div>
    <p class="muted" style="font-size:12.5px;line-height:1.5;padding:14px 20px 0">Chaque fiche cite le texte du hadith ou du verset. Hadiths : Al-Bukhârî, Muslim, Abou Daoud, An-Nasâ'î, Ibn Mâjah (traduction française), avec le jugement d'Al-Albânî pour les Sunan. Conseil : commence par 3 à 5 actions, ajoute-en une quand elles sont devenues naturelles.</p>`;
  document.querySelectorAll('.seg [data-f]').forEach((b) => (b.onclick = () => { CATQ = ''; location.replace(url(cat, b.dataset.f === 'm' ? 'm' : b.dataset.f)); }));
  const runQ = () => {
    const v = norm2(CATQ || '').trim(); const toks = v.split(/\s+/).filter((t) => t.length > 1);
    let n = 0; $('#view').querySelectorAll('.ccard').forEach((c) => { const d = DEEDS.byId.get(+c.dataset.id); const ok = toks.length ? toks.every((t) => c.dataset.q.includes(t)) : inF(d); c.hidden = !ok; if (ok) n++; });
    $('#catnone').hidden = n > 0; $('#catx').hidden = !v; document.querySelector('.top .seg')?.classList.toggle('dim', !!toks.length); $('#catchips')?.classList.toggle('dim', !!toks.length);
  };
  $('#catq').oninput = (e) => { CATQ = e.target.value; runQ(); };
  $('#catx').onclick = (e) => { e.preventDefault(); CATQ = ''; $('#catq').value = ''; runQ(); $('#catq').focus(); };
  runQ();
  $('#view').querySelectorAll('.ccard').forEach((c) => {
    const id = +c.dataset.id;
    c.onclick = (e) => {
      if (e.target.closest('.cadd')) {
        const dd = DEEDS.byId.get(id);
        if (S.routine[id]) { deedSheet(id); return; }
        if (dd.f === 'h' && !(dd.d && dd.d.length)) { deedSheet(id); return; }
        S.routine[id] = { d: dd.f === 'j' || dd.f === 'h' ? defaultDays(dd) : null, t: Date.now() }; save();
        const b = c.querySelector('.cadd'); b.classList.add('on'); b.innerHTML = CHECK; toast('Ajoutée à ta routine');
        return;
      }
      deedSheet(id);
    };
  });
}


/* ---------- mes douas personnelles ---------- */
async function perso() {
  if (!S.perso) { try { S.perso = await (await fetch('data/perso_seed.json')).json(); } catch { S.perso = []; } save(); }
  return S.perso;
}
async function viewPerso() {
  const list = await perso();
  $('#view').innerHTML = `<div class="top">
      <div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/douas" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Mes douas</h1><small class="muted">En français, à toi de les écrire et de les modifier</small></div></div></div>
    <div class="list">
      <button class="act primary" id="padd" style="background:var(--gold);color:#14120c">${PLUS}Nouvelle doua</button>
      ${list.map((p, i) => `<article class="dcard pcard" data-i="${i}"><h3 class="dtitle">${esc(p.t || 'Sans titre')}</h3><div class="fr" style="color:var(--ink);font-size:var(--tx)">${nl2(p.x)}</div>
        <div class="dfoot"><span class="dref">Doua personnelle</span><button class="dfav" data-a="up" aria-label="Monter">↑</button><button class="dfav" data-a="ed" aria-label="Modifier">✎</button></div></article>`).join('') || '<div class="empty">Écris ici tes propres invocations : pour ta famille, ton travail, ta santé…</div>'}
    </div>
    <p class="muted" style="font-size:12.5px;line-height:1.5;padding:14px 20px 0">Tu peux invoquer Allah dans ta langue avec tes propres mots. Ces douas restent sur ton téléphone.</p>`;
  $('#padd').onclick = () => persoEdit(-1);
  $('#view').querySelectorAll('.pcard').forEach((c) => {
    const i = +c.dataset.i;
    c.querySelector('[data-a=ed]').onclick = () => persoEdit(i);
    c.querySelector('[data-a=up]').onclick = () => { if (i > 0) { const l = S.perso; [l[i - 1], l[i]] = [l[i], l[i - 1]]; save(); viewPerso(); } };
  });
}
function persoEdit(i) {
  const p = i >= 0 ? S.perso[i] : { t: '', x: '' };
  sheet(`<h2>${i >= 0 ? 'Modifier la doua' : 'Nouvelle doua'}</h2>
    <label class="flabel">Titre<input id="pt" value="${esc(p.t)}" placeholder="Ex. : Pour mes enfants"></label>
    <label class="flabel">Ta doua<textarea id="px" rows="7" placeholder="Ô Allah…">${esc(p.x)}</textarea></label>
    <button class="act primary" id="psave" style="background:var(--gold);color:#14120c">${CHECK} Enregistrer</button>
    ${i >= 0 ? '<button class="act" id="pdel" style="color:#ff9c7a">Supprimer cette doua</button>' : ''}`, (pn) => {
    pn.querySelector('#psave').onclick = () => {
      const t = pn.querySelector('#pt').value.trim(), x = pn.querySelector('#px').value.trim();
      if (!x) { toast('Écris ta doua'); return; }
      if (i >= 0) S.perso[i] = { ...p, t, x }; else S.perso.push({ id: 'u' + Date.now(), t, x });
      save(); closeSheet(); toast('Enregistrée'); viewPerso();
    };
    const d = pn.querySelector('#pdel');
    if (d) d.onclick = () => { if (d.dataset.ok) { S.perso.splice(i, 1); save(); closeSheet(); toast('Supprimée'); viewPerso(); } else { d.dataset.ok = 1; d.textContent = 'Touche encore pour confirmer'; } };
  });
}

/* ---------- ma journée : objectifs du jour, prochaine action, régularité ---------- */
function markRead(s, a) { const k = `qr.${today()}`; const l = store.get(k, []); const id = s * 1000 + a; if (!l.includes(id)) { l.push(id); if (l.length < 2000) store.set(k, l); } }
const GOALS = [['matin', 'Adhkar du matin'], ['soir', 'Adhkar du soir'], ['coran', 'Coran'], ['istighfar', '100 istighfar'], ['priere', 'Tasbih après les prières'], ['routine', 'Ma routine']];
const adIds = (H, mode) => H.chap.get(28).i.filter((id) => (mode === 'matin' ? id !== 107 : ![1003, 1004].includes(id)));
const adItem = (it, soir) => (soir && it.ev ? { ...it, ...it.ev, au: it.ev.au || null, q: null, noEvAu: !it.ev.au && !!(it.au || it.q) } : it);
function adDone(H, mode, date) { const ids = adIds(H, mode); const st = store.get(`adhkar.${date}.${mode}`, { c: {} }); const n = ids.filter((id) => ((st.c || {})[id] || 0) >= H.byId.get(id).n).length; return [n, ids.length]; }
async function dayGoals(date = today()) {
  const H = await hisn(); await deeds(); const on = S.goals || {};
  const G = [];
  const add = (k, o) => { if (on[k] !== false) G.push({ k, ...o }); };
  const W0 = adWin(new Date()); const mPast = date === today() && W0.m === 'soir';
  const [am, at] = adDone(H, 'matin', date); add('matin', { t: 'Adhkar du matin', ico: IC.sun, done: am >= at, prog: am / at, href: '#/adhkar?m=matin', sub: am >= at ? 'Faits' : mPast && !am ? 'Demain, dès Fajr' : `${am} / ${at}` });
  const [sm, stt] = adDone(H, 'soir', date); add('soir', { t: 'Adhkar du soir', ico: IC.moon, done: sm >= stt, prog: sm / stt, href: '#/adhkar?m=soir', sub: sm >= stt ? 'Faits' : `${sm} / ${stt}` });
  const kst = typeof khState === 'function' ? khState() : null;
  if (kst && !kst.finished) { await pagesData(); const ok = kst.done >= kst.target || (S.plan.log || {})[date]; add('coran', { t: 'Ta part de Coran', ico: IC.quran, done: !!ok, prog: ok ? 1 : Math.max(0, 1 - (kst.target - kst.done) / Math.max(1, Math.ceil(kst.per))), href: '#/coran', sub: ok ? 'Lue' : `${Math.max(0, kst.target - kst.done)} pages` }); }
  else { const n = store.get(`qr.${date}`, []).length; add('coran', { t: 'Lire du Coran', ico: IC.quran, done: n >= 10, prog: Math.min(1, n / 10), href: S.last ? `#/coran/${S.last.s}?a=${S.last.a}` : '#/coran/1', sub: n >= 10 ? `${n} versets lus` : `${n} / 10 versets` }); }
  const ist = ['istighfar', 'rabbighfir', 'hayyqayyoum'].reduce((a, k) => a + store.get(`tas.d.${date}.${k}`, 0), 0); add('istighfar', { t: '100 istighfar', ico: IC.hands, done: ist >= 100, prog: Math.min(1, ist / 100), href: '#/tasbih/istighfar', sub: `${Math.min(ist, 100)} / 100` });
  const pr = store.get(`tas.done.${date}.priere`, 0); add('priere', { t: 'Tasbih après les prières', ico: IC.beads, done: pr >= 5, prog: Math.min(1, pr / 5), href: '#/tasbih/priere', sub: `${Math.min(pr, 5)} / 5 prières` });
  const d = new Date(date + 'T12:00'); const rids = Object.keys(S.routine).map(Number).filter((id) => scheduled(id, d));
  if (rids.length) { const rd = rids.filter((id) => doneOn(id, d)).length; add('routine', { t: 'Ma routine', ico: IC.sprout, done: rd >= rids.length, prog: rd / rids.length, href: '#/routine', sub: `${rd} / ${rids.length}` }); }
  const pct = G.length ? G.reduce((a, g) => a + (g.done ? 1 : g.prog * 0.6), 0) / G.length : 0;
  if (date === today()) { const hist = store.get('jours', {}); hist[date] = Math.round(pct * 100); store.set('jours', hist); }
  return { G, pct };
}
function dayStreak() { const h = store.get('jours', {}); let n = 0; const d = new Date(); if ((h[dkey(d)] || 0) < 50) d.setDate(d.getDate() - 1); for (let k = 0; k < 400; k++) { if ((h[dkey(d)] || 0) >= 50) n++; else break; d.setDate(d.getDate() - 1); } return n; }
function nextAction(G) {
  const W = adWin(new Date()); const by = (k) => G.find((g) => g.k === k && !g.done);
  if (W.open && by(W.m)) { const tm = (W.label.match(/\((\d\d:\d\d)\)/) || [])[1]; return { g: by(W.m), why: tm ? `${W.best ? 'meilleur moment ' : ''}jusqu’à ${tm}` : '' }; }
  const pos = store.get('pos', null);
  if (pos && by('priere')) { const T = prayerTimes(new Date(), pos.lat, pos.lng, S.ptm || autoMethod(pos), !!S.hanafi); const now = new Date(); for (const k of ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']) if (now >= T[k] && now - T[k] < 45 * 60000) return { g: by('priere'), why: `Juste après ${PNAMES[k]}` }; }
  for (const k of ['coran', 'istighfar', 'routine', 'priere', 'matin', 'soir']) { const g = by(k); if (g && !(k === 'matin' && !W.open && W.m !== 'matin') && !(k === 'soir' && W.m !== 'soir')) return { g, why: '' }; }
  return null;
}
async function homeDay() {
  const box = $('#hday'); if (!box) return;
  const { G, pct } = await dayGoals(); const na = nextAction(G); const nDone = G.filter((g) => g.done).length;
  const hist = store.get('jours', {}); const wk = []; for (let k = 6; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); wk.push([DAYS[d.getDay()][0], hist[dkey(d)] || 0, k === 0]); }
  const stk = dayStreak();
  let qh = ''; try { if (qaHabitNow() && !(QA.el && !QA.el.paused && QA.rec)) { const p = store.get('qa.pos', null); const SS = await surahs(); if (p && p.rec) { const sn = p.queue[p.qi]; qh = `${SS[sn - 1].tr} · ${p.rec.name}`; } else qh = 'Là où tu t’étais arrêté'; } } catch {}
  box.innerHTML = `<div class="dayc">
    <div class="daytop"><button class="dring" id="dring" style="--p:${pct}" aria-expanded="${!!S.dayOpen}" aria-label="Voir le détail de ma journée"><b>${nDone}<small>/${G.length}</small></b><i class="dexp">${S.dayOpen ? '▴' : '▾'}</i></button>
      <span style="flex:1;min-width:0"><span class="kicker" style="color:var(--green)">Ma journée</span><b class="daytitle">${nDone >= G.length ? 'Journée accomplie, qu’Allah l’accepte' : nDone ? 'Continue, tu avances bien' : 'Commence ta journée'}</b>
      <span class="dayweek">${wk.map(([l, v, t]) => `<i class="${t ? 'today' : ''}" style="--v:${v / 100}" title="${v}%">${l}</i>`).join('')}${stk > 1 ? `<span class="daystk">${SPROUT} ${stk} jours</span>` : ''}</span></span>
      <button class="icon-btn" id="dayset" aria-label="Choisir mes objectifs">${I.gear}</button></div>
    ${qh ? `<button class="daynext dnqa" id="dnqa"><span class="dnico">${IC.quran}</span><span style="flex:1;min-width:0"><span class="kicker">Ton moment Coran</span><b>Reprendre le Coran</b><small>${esc(qh)}</small></span><span class="dngo">${I.play}</span></button>` : na ? `<a class="daynext" href="${na.g.href}"><span class="dnico">${na.g.ico}</span><span style="flex:1;min-width:0"><span class="kicker">Maintenant${na.why ? ' · ' + esc(na.why) : ''}</span><b>${esc(na.g.t)}</b><small>${esc(na.g.sub)}</small></span><span class="dngo">${I.play}</span></a>` : `<div class="daydone">Tout est fait aujourd’hui. « L’acte le plus aimé d’Allah est le plus régulier, même s’il est petit. » <span>Al-Bukhârî n° 6464</span></div>`}
    <div class="daychips ${S.dayOpen ? '' : 'shut'}" id="daychips">${G.map((g) => `<a class="dchip ${g.done ? 'ok' : ''}" href="${g.href}" style="--p:${g.prog}"><span class="dci">${g.done ? CHECK : g.ico}</span><b>${esc(g.t)}</b><small>${esc(g.sub)}</small></a>`).join('')}</div></div>`;
  { const qb = $('#dnqa'); if (qb) qb.onclick = qaHabitGo; }
  $('#dring').onclick = () => { S.dayOpen = !S.dayOpen; save(); const c = $('#daychips'); c.classList.toggle('shut', !S.dayOpen); $('#dring').setAttribute('aria-expanded', S.dayOpen); $('#dring .dexp').textContent = S.dayOpen ? '▴' : '▾'; };
  $('#dayset').onclick = () => {
    const on = Object.assign({}, S.goals || {});
    sheet(`<h2>Mes objectifs du jour</h2><p class="muted" style="font-size:14px;margin:4px 0 10px">Garde ce que tu veux tenir chaque jour. Peu mais régulier vaut mieux que beaucoup puis rien.</p>${GOALS.map(([k, t]) => `<button class="act ctog" data-k="${k}" aria-pressed="${on[k] !== false}"><span class="cchk">${on[k] !== false ? '✓' : ''}</span><span style="flex:1">${t}</span></button>`).join('')}<button class="act primary" id="gok" style="background:var(--green);color:#06130d">${CHECK} Valider</button>`, (p) => {
      p.querySelectorAll('.ctog').forEach((b) => (b.onclick = () => { const k = b.dataset.k; on[k] = on[k] === false; b.setAttribute('aria-pressed', on[k] !== false); b.querySelector('.cchk').textContent = on[k] !== false ? '✓' : ''; }));
      p.querySelector('#gok').onclick = () => { S.goals = on; save(); closeSheet(); homeDay(); };
    });
  };
  if (G.length && nDone >= G.length && store.get(`fete.${today()}`) !== 1) { store.set(`fete.${today()}`, 1); setTimeout(() => sheet(`<div class="winbadge big">${CHECK}</div><h2 style="text-align:center">Journée accomplie</h2><p class="muted" style="text-align:center;font-size:15px">Tous tes objectifs du jour sont faits. Qu’Allah les accepte de toi.</p><div class="hsrc"><p>« Les actes les plus aimés d’Allah sont les plus réguliers, même s’ils sont peu nombreux. »</p><span>Al-Bukhârî n° 6464</span></div>`), 700); }
}

/* ---------- temps des adhkar (Commission permanente 24/178 ; islamqa 22765) ---------- */
function adWin(now) {
  const pos = store.get('pos', null);
  if (!pos) { const h = now.getHours(); const m = h < 12 ? 'matin' : 'soir'; return { m, open: (h >= 5 && h < 12) || (h >= 15 && h < 22), label: m === 'matin' ? 'Active ta position pour l’heure exacte' : 'Active ta position pour l’heure exacte', exact: false }; }
  const meth = S.ptm || autoMethod(pos), hf = !!S.hanafi;
  const T = prayerTimes(now, pos.lat, pos.lng, meth, hf);
  const d1 = new Date(now); d1.setDate(d1.getDate() + 1); const T1 = prayerTimes(d1, pos.lat, pos.lng, meth, hf);
  const d0 = new Date(now); d0.setDate(d0.getDate() - 1); const T0 = prayerTimes(d0, pos.lat, pos.lng, meth, hf);
  const third = (mg, fj) => new Date(+mg + (fj - mg) / 3);
  if (now >= T.fajr && now < T.sunrise) return { m: 'matin', open: true, best: true, label: `Meilleur moment, jusqu’au lever du soleil (${hm(T.sunrise)})`, T };
  if (now >= T.sunrise && now < T.dhuhr) return { m: 'matin', open: true, best: false, label: `Encore valable jusqu’avant Dhohr (${hm(T.dhuhr)})`, T };
  if (now >= T.dhuhr && now < T.asr) return { m: 'soir', open: false, label: `Le meilleur moment commence à 'Asr (${hm(T.asr)})`, T };
  if (now >= T.asr && now < T.maghrib) return { m: 'soir', open: true, best: true, label: `Meilleur moment, jusqu’au Maghrib (${hm(T.maghrib)})`, T };
  const t3 = now >= T.maghrib ? third(T.maghrib, T1.fajr) : third(T0.maghrib, T.fajr);
  if (now < t3) return { m: 'soir', open: true, best: false, label: `Encore valable jusqu’au 1er tiers de la nuit (${hm(t3)})`, T };
  const nf = now >= T.maghrib ? T1.fajr : T.fajr;
  return { m: 'matin', open: false, label: `Les adhkar du matin commencent au Fajr (${hm(nf)})`, T };
}
function adInfoSheet(W) {
  sheet(`<span class="kicker" style="color:var(--gold)">Le temps des adhkar</span><h2 style="margin-top:4px">Matin et soir</h2>
    <div class="adtl"><div><b>Matin</b><span class="best">Du Fajr au lever du soleil : le meilleur moment</span><span>Puis jusqu’avant Dhohr : encore valable</span></div>
    <div><b>Soir</b><span class="best">De 'Asr au Maghrib : le meilleur moment</span><span>Puis jusqu’au 1er tiers de la nuit : encore valable</span></div></div>
    <div class="hsrc"><p>Allah dit : « Célèbre Sa louange avant le lever du soleil et avant son coucher. » (Coran 20:130) Et : « Invoque ton Seigneur le matin et le soir (al-âsâl). » (Coran 7:205) Les savants expliquent que « al-âsâl » est le temps entre 'Asr et Maghrib.</p><span>Coran 20:130 · 7:205</span>
    <p style="margin-top:10px">Ibn al-Qayyim : le moment des adhkar est entre le Fajr et le lever du soleil, et entre 'Asr et le Maghrib.</p><span>Al-Wâbil as-Sayyib</span>
    <p style="margin-top:10px">Si on les manque, on peut dire ceux du matin jusqu’à la fin du duhâ (peu avant Dhohr), et ceux du soir jusqu’au premier tiers de la nuit.</p><span>Islamqa n° 22765, cheikh Muhammad Sâlih al-Munajjid</span>
    <p style="margin-top:10px">La Commission permanente des savants (Ibn Bâz, Al-Fawzân…) a donné un temps plus large : le soir dès le début de Dhohr jusqu’à l’entrée de la nuit, le matin de l’aube jusqu’à Dhohr. Les deux avis s’accordent : entre 'Asr et le Maghrib, tu es dans le bon temps.</p><span>Fatâwâ al-Lajna ad-Dâ’ima 24/178</span></div>
    ${W.exact === false ? '<p class="muted" style="font-size:13px">Active ta position (Prières et qibla) pour que l’appli calcule ces heures exactement là où tu es.</p>' : ''}`);
}
/* ---------- accueil enrichi ---------- */
async function homeExtras() {
  const box = $('#homex'); if (!box) return;
  const [H, Dd] = await Promise.all([hisn(), deeds()]);
  const now = new Date(); const h = now.getHours(); const W = adWin(now); const mode = W.m;
  const ids = adIds(H, mode);
  const st = store.get(`adhkar.${today()}.${mode}`, { i: 0, c: {} });
  const ad = ids.filter((id) => (st.c[id] || 0) >= H.byId.get(id).n).length;
  const pool = Dd.deeds.filter((d) => d.f === 'j' || d.f === 'h');
  const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
  const dd = pool[doy % pool.length]; const ex = dd.s.find((x) => !x.r.startsWith('Coran')) || dd.s[0];
  const fri = now.getDay() === 5 || (now.getDay() === 4 && h >= 17);
  box.innerHTML = `
    ${fri ? `<div class="fricard"><span class="kicker" style="color:var(--gold)">${now.getDay() === 5 ? "C'est vendredi" : 'Ce soir commence le vendredi'}</span>
      <div class="frilinks"><a href="#/coran/18">Sourate Al-Kahf</a><a href="#/douas/c/108">Prières sur le Prophète ﷺ</a><a href="#/routine/cat?c=vendredi&f=">Sunna du vendredi</a></div></div>` : ''}

    <button class="dayhad" id="dayhad"><span class="kicker" style="color:${CAT_COL[dd.c]}">Bonne action du jour · ${esc(Dd.cat.get(dd.c))}</span><b>${esc(dd.t)}</b><p>${esc(excerpt(ex.fr))}</p><small>${esc(ex.r.split(' · ')[0])}</small></button>`;
  $('#dayhad').onclick = () => deedSheet(dd.id);
  const hk = $('#hadk'); if (hk) hk.innerHTML = `<div class="adstat ${mode}${W.open && ad < ids.length ? ' now' : ''}"><a href="#/adhkar?m=${mode}" class="adlink"><span class="adhead"><span class="kicker">${W.open && ad < ids.length ? `C’est l’heure des adhkar du ${mode}` : `Adhkar du ${mode}`}</span><button class="dinfo" id="adinfo" aria-label="Le temps des adhkar">i</button></span>
      <b>${ad >= ids.length ? 'Terminés, qu’Allah les accepte' : W.open ? (ad ? `${ad} sur ${ids.length} faits, continue` : `${ids.length} adhkar, commence maintenant`) : W.label}</b>
      ${W.open && ad < ids.length ? `<small class="adwhen">${W.label}</small>` : ''}<span class="adbar"><i style="width:${(100 * ad) / ids.length}%"></i></span></a></div>`;
  if ($('#adinfo')) $('#adinfo').onclick = (e) => { e.preventDefault(); e.stopPropagation(); adInfoSheet(W); };
  const askKey = `adask.${today()}.${mode}`;
  if (W.open && ad < ids.length && !store.get(askKey) && route.name === 'home' && !document.getElementById('splash') && (isStandalone() || onOldHost() || store.get('instpop', 0) > Date.now())) {
    store.set(askKey, 1);
    setTimeout(() => { if (route.name !== 'home' || !$('#sheet').hidden) return; sheet(`<span class="kicker" style="color:${mode === 'matin' ? '#f2d68c' : '#c3ccff'}">${mode === 'matin' ? '☀︎' : '☾'} C’est l’heure</span><h2 style="margin-top:4px">Les adhkar du ${mode}</h2><p class="muted" style="font-size:14.5px;margin:4px 0 12px">${W.label}. ${ids.length - ad} adhkar, environ ${Math.max(5, Math.round((ids.length - ad) * 0.6))} minutes.</p>
      <a class="act primary" href="#/adhkar?m=${mode}" style="background:var(--gold);color:#14120c;text-decoration:none">${I.play.replace('currentColor', '#14120c')}Commencer</a><button class="act" id="adlater">Plus tard</button>`, (p) => { p.querySelector('#adlater').onclick = closeSheet; }); }, 900);
  }
}


/* ---------- assistant Nour (hors ligne : recherche dans les textes sourcés) ---------- */
const NOUR_ICON = (sz = 26) => `<svg aria-hidden="true" width="${sz}" height="${sz}" viewBox="0 0 32 32"><defs><linearGradient id="ng${sz}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc95"/><stop offset="1" stop-color="#e3b4ff"/></linearGradient></defs><path d="M21.5 5.5A11 11 0 1026.5 21 9 9 0 0121.5 5.5z" fill="none" stroke="url(#ng${sz})" stroke-width="2.4" stroke-linecap="round"/><path d="M17 9.5l1.5 3.8 3.8 1.5-3.8 1.5L17 20.1l-1.5-3.8-3.8-1.5 3.8-1.5z" fill="url(#ng${sz})"/></svg>`;
const SYN = { peur: ['crainte', 'frayeur', 'angoisse', 'effroi'], angoisse: ['souci', 'tristesse', 'détresse', 'peur'], triste: ['tristesse', 'souci', 'chagrin'], dette: ['dettes', 'dette'], argent: ['subsistance', 'richesse', 'dette', 'pauvreté'], travail: ['subsistance', 'entreprise'], malade: ['maladie', 'guérison', 'malade', 'douleur'], douleur: ['douleur', 'mal', 'guérison'], tete: ['douleur', 'guérison'], enfant: ['enfants', 'descendance', 'enfant'], femme: ['épouse', 'conjugaux', 'mariage'], mariage: ['marié', 'épouse', 'mariage'], parents: ['parents', 'père', 'mère'], dormir: ['dormir', 'sommeil', 'coucher', 'nuit'], sommeil: ['dormir', 'nuit'], voyage: ['voyage', 'voyageur', 'route'], colere: ['colère'], oeil: ['œil', 'yeux', 'envie'], sihr: ['sorcellerie', 'magie', 'sihr'], pardon: ['pardon', 'repentir', 'péchés'], decision: ['istikhâra', 'consultation', 'décision'], pluie: ['pluie', 'vent', 'tonnerre'], mort: ['défunt', 'mort', 'funéraire', 'tombe'], manger: ['repas', 'manger', 'nourriture'], mosquee: ['mosquée'], vendredi: ['vendredi'], jeune: ['jeûne', 'jeûner'], omra: ['omra', 'pèlerinage', 'tawaf', 'safa'], dajjal: ['dajjal', 'antéchrist', 'épreuves'], protection: ['protection', 'protège', 'mal'], examen: ['science', 'savoir', 'connaissance', 'facilite'], etud: ['science', 'savoir', 'connaissance'], reuss: ['facilite', 'aisé', 'succès'], lever: ['réveil', 'réveille', 'sommeil'], fajr: ['aube', 'réveil', 'fajr'], reveil: ['réveil', 'réveille'], kaaba: ['kaaba', 'tawaf'], zamzam: ['zamzam', 'boire', 'eau'], mosquee: ['mosquée'], maison: ['maison', 'demeure'], toilette: ['toilettes', 'lieux d’aisances'], ablution: ['ablutions', 'woudou'] };
const STOP = new Set('prophete messager hadith hadiths sunna dit disait parle propos sujet explique je tu il on nous vous ils le la les un une des de du d l a au aux et ou pour par sur dans avec quoi que qui quelle quel quelles quels est ce cette ces mon ma mes ton ta tes son sa ses dire dis faire fais comment doua douaa duaa dou invocation dois peux veux il y en ne pas plus moi toi avant apres contre quand jour suis etre avoir fait'.split(' '));
const words = (t) => norm2(t).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
const norm2 = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/œ/g, 'oe');
function expand(q) {
  const base = words(q); const out = new Set(base);
  for (const w of base) for (const [k, v] of Object.entries(SYN)) if (w.startsWith(k.slice(0, Math.min(k.length, 5)))) v.forEach((x) => words(x).forEach((y) => out.add(y)));
  return [...out];
}
function score(text, terms) {
  const t = norm2(text); let s = 0;
  for (const w of terms) { const stem = w.length > 5 ? w.slice(0, w.length - 1) : w; if (t.includes(stem)) s += w.length > 4 ? 2 : 1; }
  return s;
}
const INTENTS = [
  [/peur|crain|frayeur|angoiss|effr/, [31, 127, 40, 36, 35], ['caractere']],
  [/enfant|fils|fille|bebe|naissance/, [49, 48, 1105], ['famille']],
  [/dette|argent|pauvre|subsist|travail|entreprise|riche/, [42, 1103], ['aumone']],
  [/tete|douleur|mal |malad|sante|guer|fievre/, [125, 50, 1102], []],
  [/decision|choix|choisir|hesit|istikhar/, [27], []],
  [/oeil|jalous|envie|sihr|sorcel|magie|djinn|demon|diable|satan/, [46, 129, 126, 49, 1100], []],
  [/vendredi|joumou|jumu/, [], ['vendredi']],
  [/colere|enerv/, [83], ['caractere']],
  [/voyage|avion|route|voiture/, [96, 97, 105, 106], []],
  [/triste|souci|deprim|chagrin|stress/, [35, 36, 44], []],
  [/dormir|sommeil|nuit|cauchemar|reve/, [29, 32, 31], []],
  [/pluie|vent|tonnerre|orage/, [62, 63, 64], []],
  [/pardon|peche|repent|tawba/, [130, 45], ['dhikr']],
  [/omra|tawaf|kaaba|safa|marwa|pelerin|hajj/, [116, 117, 118, 119], ['hajj']],
  [/femme|epouse|mari|mariage/, [80, 81, 82, 1105], ['famille']],
  [/parent|pere|mere/, [1105], ['famille']],
  [/mort|deces|defunt|funer|tombe|condol/, [55, 56, 58, 61], []],
  [/manger|repas|nourri|boire/, [70, 71], []],
  [/dajjal|fitan|fitna|epreuve|fin des temps/, [89, 1104], []],
  [/protection|proteg|securite/, [1100, 49], []],
];
const NOTES = [[/ramadan|ramadhan/, /attein|atteind|arriv|reach|balli|vivre|jusqu/, 'La formule « Allâhoumma bârik lanâ fî Rajab wa Cha‘bân wa ballighnâ Ramadân » vient d’un hadith faible : ne l’attribue pas au Prophète ﷺ. Mais demander à Allah d’atteindre Ramadan est permis, avec tes mots. Les pieux prédécesseurs disaient : « Ô Allah, préserve-moi jusqu’à Ramadan, préserve-moi Ramadan et accepte-le de moi. » (Yahyâ ibn Abî Kathîr)', 'Islamqa n° 202017', 1], [/laylat|qadr|qadar|destin.*nuit|nuit du destin/, /./, 'Le Prophète ﷺ a appris à ‘Aïcha, pour la nuit du Destin : « Allâhoumma innaka ‘afouwwoun touhibbou l-‘afwa fa‘fou ‘annî. » La voici ci-dessous.', 'At-Tirmidhî n° 3513, authentifié par Al-Albânî'], [/kaaba|ka.?ba/, /voi|voy|vue|aper|premi|regard/, 'Aucune doua particulière n’est authentiquement rapportée en voyant la Kaaba, et rien ne prouve qu’une invocation faite à ce moment soit forcément exaucée. Tu peux invoquer librement, comme à tout moment.', 'Islamqa n° 11932, cheikh Sa’d al-Humayd', 1]];
const INTENT_ITEMS = [[/laylat|qadr|qadar|nuit du destin/, [2065]], [/examen|etud|reuss|apprend|memor|concours|savoir|science/, [2031, 2129, 2075, 89]]];
async function nourAnswer(q) {
  const [H, Dd] = await Promise.all([hisn(), deeds()]);
  const terms = expand(q);
  if (!terms.length) return { duas: [], deeds: [], terms };
  const nq = ' ' + norm2(q) + ' ';
  const chs = new Set(), cats = new Set();
  for (const [rx, c, k] of INTENTS) if (rx.test(nq)) { c.forEach((x) => chs.add(x)); k.forEach((x) => cats.add(x)); }
  const deathOk = /mort|deces|defunt|funer|tombe|condol|malad/.test(nq);
  const boost = new Set(); for (const [rx, ids] of INTENT_ITEMS) if (rx.test(nq)) ids.forEach((x) => boost.add(x));
  const sc = (it) => (boost.has(it.id) ? 9 : 0) + score(`${it.t || ''} ${it.fr}`, terms) + (chs.has(it.c) ? 6 : 0) + score(H.chap.get(it.c).t, terms) * 1.5 - (!deathOk && [52, 53, 55, 56, 57, 58, 59, 60, 61].includes(it.c) ? 20 : 0);
  const duas = H.items.map((it) => ({ it, s: sc(it) })).filter((x) => x.s > 2).sort((a, b) => b.s - a.s).slice(0, 12).map((x) => x.it);
  const dl = Dd.deeds.map((d) => ({ d, s: score(`${d.t} ${d.t}`, terms) * 2 + score(d.s.map((x) => x.fr).join(' '), terms) * 0.5 + (cats.has(d.c) ? 4 : 0) })).filter((x) => x.s > 3.5).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.d);
  return { duas, deeds: dl, terms };
}
const FATWA = /(est[- ]ce (que )?(c'est |c est )?(permis|autorise|haram|halal|licite|illicite|obligatoire|interdit)|haram|halal|licite|illicite|permis de|ai-je le droit|j'ai le droit|fatwa|avis religieux|jugement)/i;
let NOUR_LOG = [];
function openNour(prefill) {
  const panel = document.getElementById('nour');
  panel.hidden = false; document.body.classList.add('nouropen');
  drawNour();
  const inp = panel.querySelector('#nq');
  if (prefill) { inp.value = prefill; askNour(); } else setTimeout(() => inp.focus(), 150);
}
function closeNour() { document.getElementById('nour').hidden = true; document.body.classList.remove('nouropen'); }
function drawNour() {
  const panel = document.getElementById('nour');
  panel.innerHTML = `<div class="nhead">
      <span class="nlogo">${NOUR_ICON(26)}</span><div style="flex:1"><b>Nour</b><small class="${aiOK() && navigator.onLine ? 'on' : ''}">${aiOK() && navigator.onLine ? 'En ligne' : 'Hors ligne'} · textes sourcés</small></div>
      ${NOUR_LOG.length ? `<button class="nclear" id="nclear" aria-label="Effacer la conversation"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg><span>Effacer</span></button>` : ''}
      <button class="icon-btn" id="nclose" aria-label="Fermer l'assistant">${I.close}</button></div>
    <div class="nbody showall" id="nbody">${NOUR_LOG.length ? NOUR_LOG.join('') : `<div class="nwelcome"><div class="norb">${NOUR_ICON(46)}</div><span class="nhi">As-salâmou ‘alaykoum</span><h2>Que cherches-tu ?</h2><p>Une situation, une doua, un acte de Sunna : je te réponds avec les textes et leurs sources.</p>
      <div class="nsug">${[['Que sais-tu faire ?','#e8c26a','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>'],['Mets sourate Al-Kahf','#7ff0dd','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>'],['J’ai peur pour mes enfants','#ff8fb1','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/></svg>'],['Doua pour une dette','#e8c26a','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/></svg>'],['Hadiths sur la colère','#ff9c7a','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 3 5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.8 1.2 2.8 2.5 3-1-2.5-.5-5 .5-7.5z"/></svg>'],['Avant de prendre une décision','#7ff0dd','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 8h14l-2 4H5zM7 16h12"/></svg>'],['Contre le mauvais œil','#c98cff','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>'],['Que faire le vendredi ?','#8fc8ff','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>']].map(([x, c, ic]) => `<button style="--k:${c}"><span class="nsi">${ic}</span><span>${x}</span></button>`).join('')}</div></div>`}</div>
    <form class="nbar" id="nform"><input id="nq" placeholder="Écris ou dicte ta question…" autocomplete="off" aria-label="Ta question">
      <button type="button" class="nmic" id="ncam" aria-label="Je suis perdu : photo"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></button><button type="button" class="nmic" id="nmic" aria-label="Dicter">${'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>'}</button>
      <button class="nsend" aria-label="Envoyer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>`;
  panel.querySelector('#nclose').onclick = closeNour;
  const ncl = panel.querySelector('#nclear'); if (ncl) ncl.onclick = () => {
    if (window.__rec) try { window.__rec.stop(); } catch {}
    stopAudio(); try { navigator.vibrate && navigator.vibrate(12); } catch {}
    const nb = panel.querySelector('#nbody'); nb.classList.add('nwipe');
    setTimeout(() => { NOUR_LOG = []; drawNour(); toast('Conversation effacée'); }, 320);
  };
  panel.querySelector('#ncam').onclick = lostFlow;
  panel.querySelector('#nform').onsubmit = (e) => { e.preventDefault(); askNour(); };
  panel.querySelectorAll('.nsug button').forEach((b) => (b.onclick = () => { panel.querySelector('#nq').value = b.textContent.trim(); askNour(); }));
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mic = panel.querySelector('#nmic');
  if (!SR) mic.hidden = true;
  else mic.onclick = () => {
    if (window.__rec) { window.__rec.stop(); return; }
    const inp = panel.querySelector('#nq'); const form = panel.querySelector('#nform');
    const r = new SR(); r.lang = 'fr-FR'; r.interimResults = true; r.continuous = false; window.__rec = r;
    let finalTxt = '', heard = false;
    mic.classList.add('on'); form.classList.add('listening'); inp.value = ''; inp.placeholder = 'Je t’écoute… parle maintenant';
    form.insertAdjacentHTML('beforebegin', '<div class="nlisten" id="nlisten"><span class="nwave"><i></i><i></i><i></i><i></i></span>Je t’écoute… touche le micro pour arrêter</div>');
    try { navigator.vibrate && navigator.vibrate(15); } catch {}
    r.onresult = (e) => { heard = true; let t = ''; for (let k = e.resultIndex; k < e.results.length; k++) { t += e.results[k][0].transcript; if (e.results[k].isFinal) finalTxt += e.results[k][0].transcript; } inp.value = finalTxt || t; };
    const done = () => { window.__rec = null; mic.classList.remove('on'); form.classList.remove('listening'); inp.placeholder = 'Écris ou dicte ta question…'; document.getElementById('nlisten')?.remove(); };
    r.onend = () => { done(); if (inp.value.trim()) { NOUR_VOICE = Date.now(); askNour(); } else if (!heard) toast('Je n’ai rien entendu, réessaie'); };
    r.onerror = (e) => { done(); toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Autorise le micro pour Nour dans Chrome' : e.error === 'no-speech' ? 'Je n’ai rien entendu, réessaie' : e.error === 'network' ? 'La dictée a besoin d’internet' : 'Dictée indisponible ici'); };
    try { r.start(); } catch { done(); }
  };
  bindCards(panel.querySelector('#nbody')); panel.querySelectorAll('.nhad').forEach((x) => hadBind(x));
  panel.querySelectorAll('[data-deed]').forEach((b) => (b.onclick = () => deedSheet(+b.dataset.deed)));
  const nb = panel.querySelector('#nbody'); const qs = nb.querySelectorAll('.nme'); const lastQ = qs[qs.length - 1]; if (lastQ) nb.scrollTop += lastQ.getBoundingClientRect().top - nb.getBoundingClientRect().top - 10; else nb.scrollTop = nb.scrollHeight;
}
/* ---------- Nour v2 : cadre des capacités (voir la nomenclature) ---------- */
// Dictionnaire de notions : chaque groupe = un concept, ses formes et synonymes (texte normalisé, sans accents)
const THES = [
  ['parent', 'parents', 'pere et mere', 'pere et sa mere', 'bonte envers', 'bienfaisance envers', 'ses pere'],
  ['colere', 'emport', 'se fache', 'courrouc'],
  ['patien', 'endur', 'sabr', 'persever', 'constan'],
  ['mort', 'mourir', 'meurt', 'deces', 'defunt', 'tombe', 'au-dela', 'dernier jour', 'jour du jugement', 'resurrection'],
  ['paradis', 'jardin', 'janna'],
  ['enfer', 'feu', 'gehenne', 'jahannam'],
  ['pardon', 'repent', 'istighfar', 'absou', 'pardonn'],
  ['priere', 'prier', 'salat', 'prosterne', 'inclin'],
  ['jeun', 'saum', 'siyam', 'ramadan'],
  ['aumone', 'sadaqa', 'charite', 'depense', 'donn'],
  ['zakat', 'aumone obligatoire', 'purification des biens'],
  ['coran', 'qur', 'livre', 'recit', 'lecture', 'lire'],
  ['dhikr', 'rappel d allah', 'evoqu', 'invoqu', 'glorifi', 'subhan', 'souviens'],
  ['doua', 'invocation', 'implor', 'demande a allah'],
  ['omra', 'umra', 'umrah'],
  ['hajj', 'pelerinage', 'pelerin'],
  ['tawaf', 'circumambul', 'tourn', 'kaaba', 'maison'],
  ['malad', 'guer', 'soin', 'mal ', 'douleur', 'souffr'],
  ['tristes', 'chagrin', 'peine', 'afflig', 'souci', 'angoiss', 'detresse'],
  ['peur', 'crain', 'effroi', 'terreur', 'frayeur'],
  ['dette', 'creanc', 'emprunt', 'pret'],
  ['richesse', 'biens', 'argent', 'subsistance', 'rizq', 'pauvre'],
  ['mariage', 'epous', 'mari ', 'femme', 'conjoint'],
  ['enfant', 'fils', 'fille', 'descendance', 'progeniture'],
  ['voisin'],
  ['mensonge', 'menteur', 'mentir', 'verite', 'veridique', 'sincer'],
  ['orgueil', 'arrogan', 'vanite', 'humilit'],
  ['jalousie', 'envie', 'envieux'],
  ['science', 'savoir', 'connaissance', 'apprend', 'savant'],
  ['misericorde', 'misericord', 'clemen', 'compassion', 'rahma'],
  ['intention', 'niyya', 'sincerite'],
  ['justice', 'injustice', 'oppress', 'tyran', 'equit'],
  ['bon caractere', 'comportement', 'moeurs', 'caractere', 'bienseance', 'politesse'],
  ['sourire', 'visage souriant'],
  ['langue', 'parole', 'medisance', 'calomni', 'commerage'],
  ['confiance', 'tawakkul', 's en remettre', 'se fier'],
  ['epreuve', 'eprouv', 'calamite', 'malheur', 'affliction', 'catastroph'],
  ['vendredi', 'jumu'],
  ['nuit du destin', 'qadr', 'laylat'],
  ['ablution', 'wudu', 'purif'],
  ['mosquee du prophete', 'ma mosquee', 'mosquee de medine', 'medine'],
  ['quba'],
  ['baqi'],
  ['mecque', 'mosquee sacree', 'haram'],
];
const nrm = (s) => norm2(String(s || '')).replace(/[’'`]/g, ' ').replace(/\s+/g, ' ');
const SEM_STOP = new Set('que quoi qui quel quelle quels quelles est sont dans sur pour les des une un de du la le l d a au aux en et ou par avec sans ce cet cette ces mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs je tu il elle on nous vous ils elles me te se y ne pas plus tres bien faire fait dit dire dis donne donner montre montrer cherche trouve explique expliquer veux voudrais peux comment pourquoi quand combien parle parler propos sujet concernant selon islam religion musulman allah prophete messager hadith hadiths sunna coran verset versets sourate dit-il rapporte parlent evoquent disent concernent parlant recompense recompenses merite merites vertu vertus bienfait bienfaits avantage avantages'.split(' '));
function semGroups(q) {
  const t = ' ' + nrm(q) + ' ';
  const groups = []; const used = new Set();
  for (const g of THES) {
    if (g.some((w) => t.includes(' ' + w) || (w.length > 4 && t.includes(w)))) { groups.push(g); g.forEach((w) => w.split(' ').forEach((x) => used.add(x))); }
  }
  for (const w of t.split(' ')) {
    if (w.length < 3 || SEM_STOP.has(w) || used.has(w) || [...used].some((u) => u.length > 3 && (w.startsWith(u) || u.startsWith(w)))) continue;
    const stem = w.length > 5 ? w.replace(/(ements|ement|ations|ation|euses|euse|eurs|eur|ees|ee|es|s|x|e)$/, '') : w.replace(/s$/, '');
    if (stem.length >= 3) groups.push([w.length <= 5 ? w.replace(/s$/, '') + '$' : stem]);
  }
  return groups.slice(0, 5);
}
const AC2 = { a: '[aàâä]', e: '[eéèêë]', i: '[iîï]', o: '[oôö]', u: '[uùûü]', c: '[cç]' };
const grpRx = (g, flags = 'iu') => new RegExp(`(?<![\\p{L}])(?:${g.map((w) => { const end = w.endsWith('$'); const ww = end ? w.slice(0, -1) : w; return ww.split('').map((c) => (c === ' ' ? '\\s+' : AC2[c] || c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('') + (end ? 's?(?![\\p{L}])' : ''); }).join('|')})`, flags);

// Recherche par le sens dans le Coran (traduction française)
async function qFind(q, k = 3, groupsIn) {
  const groups = groupsIn || semGroups(q); if (!groups.length) return { hits: [], total: 0, groups };
  const rx = groups.map((g) => grpRx(g)); const need = groups.length >= 3 ? groups.length - 1 : groups.length;
  const alts = groups.length === 1 && groups[0].length > 3 ? groups[0].map((w) => grpRx([w])) : null;
  const ss = await surahs(); const all = await Promise.all(ss.map((s) => surah(s.n)));
  const hits = [];
  all.forEach((v, si) => v.forEach((r, ai) => {
    const t = r[2] || ''; let m = 0; for (const x of rx) if (x.test(t)) m++;
    if (m >= need) { const al = alts ? alts.filter((x) => x.test(t)).length * 8 : 0; hits.push({ s: si + 1, a: ai + 1, r, sc: m * 10 + al - Math.min(t.length, 900) / 90 }); }
  }));
  if (!hits.length && groups.length > 1 && !groupsIn) return qFind(q, k, groups.slice(0, 1));
  hits.sort((a, b) => b.sc - a.sc);
  return { hits: hits.slice(0, k), total: hits.length, groups, all: hits.slice(0, 40) };
}
function qCard(h, ss) {
  const s = ss[h.s - 1];
  return `<a class="nqv" href="#/coran/${h.s}?a=${h.a}"><span class="kicker" style="color:var(--teal)">${esc(s.tr)} · ${h.s}:${h.a}</span><span class="ar" lang="ar" dir="rtl">${esc(h.r[0])}</span><small class="nqph">${esc(h.r[1])}</small><p>${esc(h.r[2])}</p></a>`;
}

// Recherche par le sens en ligne : l'IA comprend la question, puis choisit seulement parmi les textes trouvés
async function semPlan(q) {
  const t = await callClaude('Tu aides à chercher dans une traduction française du Coran et des hadiths. Donne des mots-clés français susceptibles d\'apparaître dans les textes (synonymes, formes verbales, notions liées). Réponds uniquement en JSON : {"kw":["...", "..."]} avec 4 à 8 mots ou expressions courtes, sans accents ni ponctuation.', q, 200);
  const m = t.match(/\{[\s\S]*\}/); const j = m ? JSON.parse(m[0]) : {}; return (j.kw || []).map((x) => nrm(x)).filter((x) => x.length > 2).slice(0, 8);
}
async function semRerank(q, cands) {
  const list = cands.map((c, i) => `[${i + 1}] ${c.ref} — ${c.txt.slice(0, 420)}`).join('\n');
  const t = await callClaude('Tu choisis, parmi des textes numérotés (versets du Coran et hadiths authentiques), ceux qui répondent le mieux à la question. Tu ne cites que des numéros de la liste, tu n\'inventes rien. Si aucun ne répond, renvoie une liste vide. Réponds uniquement en JSON : {"pick":[n1,n2,n3],"why":{"n1":"raison en 10 mots maximum"}}', `QUESTION : ${q}\n\nTEXTES :\n${list}`, 400);
  const m = t.match(/\{[\s\S]*\}/); const j = m ? JSON.parse(m[0]) : {};
  return { pick: (j.pick || []).map(Number).filter((n) => n >= 1 && n <= cands.length).slice(0, 3), why: j.why || {} };
}
async function semOnline(q, kind) {
  const id = 'sem' + Date.now();
  NOUR_LOG.push(`<div class="nai" id="${id}"><span class="kicker" style="color:var(--gold)">${NOUR_ICON(16)} Recherche par le sens</span><div class="naitx"><span class="ndots"><i></i><i></i><i></i></span></div></div>`);
  drawNour();
  let html = '';
  try {
    const kw = await semPlan(q);
    const groups = [...semGroups(q), ...kw.map((k) => [k])];
    const cands = [];
    if (kind !== 'hadith') { const ss = await surahs(); const r = await qFind(q, 12, [groups.flat()]); r.all.slice(0, kind === 'quran' ? 18 : 9).forEach((h) => cands.push({ t: 'q', h, ref: `Coran ${ss[h.s - 1].tr} ${h.s}:${h.a}`, txt: h.r[2] })); }
    if (kind !== 'quran') { const hf = await hadFind(q, kind === 'hadith' ? 18 : 9, { groups: [groups.flat()], any: true }); if (hf) hf.hits.forEach(({ d, i }) => cands.push({ t: 'h', d, i, ref: hadRefTxt(d, i), txt: d.h[i][3] || '' })); }
    if (!cands.length) throw new Error('none');
    const { pick, why } = await semRerank(q, cands);
    if (!pick.length) html = '<p class="muted">Aucun texte de l’appli ne répond précisément à cette question. Pose-la à un savant de confiance.</p>';
    else {
      const ss = await surahs();
      html = pick.map((n) => { const c = cands[n - 1]; const w = why[n] || why[String(n)]; return `${w ? `<p class="nwhy">${esc(w)}</p>` : ''}${c.t === 'q' ? qCard(c.h, ss) : `<div class="nhad">${hadCard(c.d, c.i, null)}</div>`}`; }).join('')
        + `<small class="naifoot">L’IA a choisi ces textes parmi ${cands.length} textes trouvés dans l’appli. Elle n’en invente aucun.</small>`;
    }
  } catch (e) { html = e.message === 'none' ? '<p class="muted">Rien trouvé de plus dans le Coran et les hadiths de l’appli.</p>' : `<p class="muted">${esc(e.message)}</p>`; }
  const i = NOUR_LOG.findIndex((x) => x.includes(`id="${id}"`));
  NOUR_LOG[i] = NOUR_LOG[i].replace(/<div class="naitx">[\s\S]*<\/div><\/div>$/, `<div class="naitx">${html}</div></div>`);
  if (!document.getElementById('nour').hidden) { drawNour(); document.querySelectorAll(`#${id} .nhad`).forEach((x) => hadBind(x)); }
}

// Classement des questions : un seul type par question, dans cet ordre de priorité
const NI_PRAYER = /\b(heures?|horaires?|quand|a quelle heure)\b.{0,25}\b(fajr|sobh|soubh|aube|dhuhr|dhohr|dohr|asr|maghrib|maghreb|isha|icha|priere|prieres|adhan)\b|\bprochaine priere\b|\bheures? de(s)? prieres?\b/;
const NI_QIBLA = /\bqibla\b|direction de la (mecque|kaaba)/;
const NI_DATE = /\b(date|jour|mois|annee)\b.{0,15}\b(hegir\w*|hijri|islamique|musulman)\b|\bquel jour (sommes|on est)\b|\bhijri\b|\bhegirien/;
const NI_REF = /^(sourate|surat|sura|surah)\s+.+|\b\d{1,3}\s*[:.]\s*\d{1,3}\b/;
const NI_NAME = /\b(nom|noms|attribut)\b.{0,12}\ballah\b|\b(que (veut dire|signifie)|sens de|signification de)\s+(al|ar|as|ach|an|at|ad|az|adh|aq)[- ]/;
const NI_WORD = /\b(que (veut dire|signifie)|sens du mot|traduction de|signification de)\b/;
const NI_QURAN = /\b(coran|verset|versets|ayat|ayah)\b.{0,25}\b(sur|parle|parlent|dit|disent|evoque|concernant)\b|\bque dit (le coran|allah)\b|\bdans le coran\b/;
const NI_FEEL = /\b(je suis|je me sens|je me sent|j ai|jai|on est|nous sommes|elle est|il est)\b.{0,20}\b(triste|deprim|angoiss|stress|inquiet|peur|seul|malade|fatigue|mal|en colere|desespe|decourag|epuise)|\b(ma femme|mon mari|mon enfant|ma mere|mon pere|ma fille|mon fils)\b.{0,25}\b(malade|mal|souffr|douleur|hopital)\b/;
const NI_GREET = /^(salam|salem|slt|salut|bonjour|bonsoir|as ?salamou?|assalam\w*|salamou? alaykoum|merci|jazak\w*|barak\w* allah\w*|qu allah te recompense)\b/;
function nourIntent(q) {
  const n = nrm(q); const nn = ' ' + n + ' ';
  if (FATWA.test(q) || /\b(est[- ]il|est[- ]elle|est[- ]ce|c est|c'est)\s+(obligatoire|permis|haram|halal|interdit|autorise|licite|illicite|valable de)\b/.test(n)) return { type: 'fatwa' };
  if (NI_GREET.test(n) && n.split(' ').length <= 6) return { type: 'greet', thanks: /merci|jazak|barak|recompense/.test(n) };
  if (NI_QIBLA.test(n)) return { type: 'qibla' };
  if (NI_PRAYER.test(n)) return { type: 'prayer', which: (n.match(/fajr|sobh|soubh|aube|dhuhr|dhohr|dohr|asr|maghrib|maghreb|isha|icha/) || [])[0] };
  if (NI_DATE.test(n)) return { type: 'date' };
  if (NI_REF.test(n) && !NI_QURAN.test(n)) return { type: 'ref' };
  if (NI_NAME.test(n)) return { type: 'name' };
  if (NI_WORD.test(n)) return { type: 'word' };
  const merit = MERIT_Q.test(q) || MERIT_Q.test(n);
  if (merit) return { type: 'merit' };
  if (HAD_Q.test(n) && !/\bdou?aa?s?\b/.test(n)) return { type: 'hadith' };
  if (NI_QURAN.test(n)) return { type: 'quran' };
  const om = /omra|umra|tawaf|kaaba|safa|marwa|sa.?i\b|zamzam|ihram|maqam|pierre noire|rak.?at|cheveux|rasage|fauteuil|iqama|tour\b|tours\b|regles|ablution/.test(nn);
  if (om && (HOWTO_Q.test(n) || /\?|perdu|rompu|oubli|plus si|ne sais plus|pendant|arrive|besoin|valable|compte|combien|toit|etage|terrasse/.test(q + ' ' + n)) && !DUA_Q.test(n)) return { type: 'rite' };
  if (DUA_Q.test(n)) return { type: 'dua' };
  if (NI_FEEL.test(nn)) return { type: 'feel' };
  if (APP_LINKS.some(([rx]) => rx.test(n))) return { type: 'app' };
  return { type: 'open' };
}
window.__nourIntent = (q) => nourIntent(nfix(q));

const nBlock = (lead, body) => `${lead ? `<p class="nlead">${lead}</p>` : ''}${body}`;
const nAct = (href, t, s, kick = 'Dans Nour', col = 'var(--teal)') => `<a class="nguide" href="${href}"><span class="kicker" style="color:${col}">${kick}</span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</a>`;
async function nourHandle(q, it) {
  const n = nrm(q); const out = { html: '', online: null, hadBind: false };
  const pos = store.get('pos', null);
  const pg = it.page || 0;
  switch (it.type) {
    case 'now': out.html = await nourNow(); return out;
    case 'arabic': out.html = await nourArabic(q); if (!out.html) out.warn = 'Je ne trouve pas ce texte arabe dans le Coran, les douas et les hadiths de l’appli.'; return out;
    case 'fatwa': out.warn = 'C’est une question de jugement religieux : je ne donne pas d’avis. Pose-la à un savant de confiance. Je peux te montrer les textes (Coran, hadiths, douas) liés au sujet.'; return out;
    case 'greet': out.html = `<p class="nlead">${it.thanks ? 'Wa iyyâk. Qu’Allah te récompense en bien.' : 'Wa ‘alaykoum as-salâm wa raḥmatou Llâhi wa barakâtouh.'}</p><p class="muted">Demande-moi une doua, un hadith, un verset, le mérite d’une action, une étape de la omra, ou l’heure de la prière.</p>`; return out;
    case 'qibla': {
      if (!pos) { out.html = nAct('#/prieres', 'Activer ma position', 'Pour calculer la qibla là où tu es'); return out; }
      const b = Math.round(geoBear(pos, { lat: 21.422487, lng: 39.826206 })); out.html = `<div class="nfact"><span class="kicker">Qibla</span><b>${b}° depuis le nord</b><small>Calculé là où tu es.</small></div>` + nAct('#/prieres', 'Ouvrir la boussole', 'La flèche t’indique la Kaaba'); return out;
    }
    case 'prayer': {
      if (!pos) { out.html = nAct('#/prieres', 'Activer ma position', 'Les heures sont calculées là où tu es, sans internet'); return out; }
      const T = prayerTimes(new Date(), pos.lat, pos.lng, S.ptm || autoMethod(pos), !!S.hanafi);
      const L = [['fajr', 'Fajr'], ['sunrise', 'Lever du soleil'], ['dhuhr', 'Dhohr'], ['asr', '‘Asr'], ['maghrib', 'Maghrib'], ['isha', '‘Ichâ']];
      const alias = { sobh: 'fajr', soubh: 'fajr', aube: 'fajr', dhohr: 'dhuhr', dohr: 'dhuhr', maghreb: 'maghrib', icha: 'isha' };
      const w = it.which && (alias[it.which] || it.which); const now = new Date();
      const nx = L.find(([k]) => k !== 'sunrise' && T[k] > now);
      out.html = w && T[w] ? `<div class="nfact"><span class="kicker">${L.find(([k]) => k === w)[1]}</span><b>${hm(T[w])}</b><small>Aujourd’hui, là où tu es.</small></div>`
        : `<div class="nfact"><span class="kicker">Prochaine prière</span><b>${nx ? `${nx[1]} à ${hm(T[nx[0]])}` : `Fajr demain`}</b><small>${L.map(([k, l]) => `${l} ${hm(T[k])}`).join(' · ')}</small></div>`;
      out.html += nAct('#/prieres', 'Toutes les heures et la qibla', ''); return out;
    }
    case 'date': { out.html = `<div class="nfact"><span class="kicker">Aujourd’hui</span><b>${esc(hijri() || '')}</b><small>${esc(greg())}. Le calendrier hégirien peut varier d’un jour selon l’observation de la lune.</small></div>`; return out; }
    case 'ref': {
      const ss = await surahs(); const m = n.match(/\b(\d{1,3})\s*[:.]\s*(\d{1,3})\b/);
      if (m) { const s = +m[1], a = +m[2]; if (s >= 1 && s <= 114) { const v = await surah(s); if (v[a - 1]) { out.html = qCard({ s, a, r: v[a - 1] }, ss); return out; } } }
      const name = n.replace(/^(sourate|surat|sura|surah)\s+/, '').trim(); const num = +name;
      const sx = num ? ss[num - 1] : ss.find((s) => { const a = nrm(s.tr).replace(/^(al|an|ar|as|at|ad|az|ash|ach)[ -]/, ''), b = nrm(s.fr).replace(/^(la|le|les|l) /, ''); const t = name.replace(/^(al|an|ar|as|at|ad|az|ash|ach)[ -]/, '').replace(/^(la|le|les|l) /, ''); return a === t || b === t || a.startsWith(t) || nrm(s.tr) === name; });
      if (sx) { out.html = nAct(`#/coran/${sx.n}`, `${esc(sx.tr)} · ${esc(sx.fr)}`, `Sourate ${sx.n} · ${sx.v} versets · ${sx.p === 'M' ? 'mecquoise' : 'médinoise'}`, 'Ouvrir la sourate', 'var(--gold)'); return out; }
      out.warn = 'Je ne trouve pas cette sourate. Écris son numéro ou son nom (ex. « sourate 18 » ou « sourate Al-Kahf »).'; return out;
    }
    case 'name': {
      const N = await noms(); const t = n.replace(/.*\b(que (veut dire|signifie)|sens de|signification de|nom d allah|noms? d allah|attribut d allah)\s*/, '').trim();
      const key = (s) => nrm(s).replace(/^(al|ar|as|ach|an|at|ad|az|adh|aq)[ -]?/, '').replace(/[^a-z]/g, '').replace(/ou/g, 'u').replace(/oo/g, 'u').replace(/ee/g, 'i');
      const x = t && N.names.find((z) => key(z.t) === key(t) || (key(t).length > 3 && key(z.t).startsWith(key(t))));
      if (!x) { out.html = nAct('#/noms', 'Les 99 noms d’Allah', 'Avec leur sens, un verset et l’audio'); return out; }
      const i = N.names.indexOf(x) + 1; out.html = `<div class="nfact"><span class="kicker">Nom d’Allah</span><span class="ar" lang="ar" style="font-size:30px">${esc(x.ar)}</span><b>${esc(x.t)}</b><small>${esc(x.fr)}</small></div>` + nAct(`#/noms/${i}`, 'Voir le verset et l’explication', ''); return out;
    }
    case 'word': {
      const V = await vocab(); const t = n.replace(/.*\b(que (veut dire|signifie)|sens du mot|traduction de|signification de)\s*(le mot\s*)?/, '').trim();
      const key = (s) => nrm(s).replace(/[^a-z]/g, '');
      const x = t && V.find((z) => key(z.ph) === key(t));
      if (x) { out.html = `<div class="nfact"><span class="kicker">Mot du Coran</span><span class="ar" lang="ar" style="font-size:30px">${esc(x.ar)}</span><b>${esc(x.ph)} : ${esc(x.fr)}</b><small>Revient ${x.n} fois dans le Coran.</small></div>` + nAct('#/apprendre/vocab', 'Les 156 mots les plus fréquents du Coran', ''); return out; }
      it.type = 'quran'; return nourHandle(q, it);
    }
    case 'merit': {
      const hf0 = await hadFind(q, 3 * (pg + 1), { merit: true }); const hf = hf0 && { ...hf0, hits: hf0.hits.slice(3 * pg) }; if (hf && hf.hits.length) { await heMap(); out.html += nBlock('Son mérite, d’après les hadiths authentiques :', `<div class="nhad">${hf.hits.map(({ d, i }) => hadCard(d, i, hf.rx)).join('')}</div>`); out.hadBind = true; }
      const Dd = await deeds(); const gs = semGroups(q); const rx = gs.map((g) => grpRx(g));
      const md = rx.length ? Dd.deeds.map((d) => ({ d, k: rx.filter((r) => r.test(d.t)).length * 3 + rx.filter((r) => r.test(d.s.map((x) => x.fr).join(' '))).length })).filter((x) => x.k >= 3).sort((a, b) => b.k - a.k).slice(0, 2).map((x) => x.d) : [];
      if (md.length) out.html += nBlock('À retenir :', md.map(deedBtn).join(''));
      if (!out.html) out.warn = (await hadHave()).size ? 'Je ne trouve pas de hadith authentique qui parle précisément du mérite de cela dans les recueils de l’appli. Je préfère ne rien avancer sans source.' : 'Pour chercher le mérite dans les hadiths, télécharge d’abord les recueils : Apprendre › Les recueils de hadiths.';
      out.online = 'merit'; return out;
    }
    case 'hadith': {
      const hf0 = await hadFind(q, 3 * (pg + 1)); const hf = hf0 && { ...hf0, hits: hf0.hits.slice(3 * pg) }; if (hf && hf.hits.length) { await heMap(); out.html = nBlock('Dans les recueils de hadiths :', `<div class="nhad">${hf.hits.map(({ d, i }) => hadCard(d, i, hf.rx)).join('')}</div>${hf.total > hf.hits.length ? nAct(`#/hadiths?q=${encodeURIComponent(hf.ws.join(' '))}`, `Voir les ${hf.total} hadiths trouvés`, '', 'Recueils', 'var(--gold)') : ''}`); out.hadBind = true; }
      else if (!(await hadHave()).size) out.warn = 'Pour chercher dans les hadiths, télécharge d’abord les recueils : Apprendre › Les recueils de hadiths.';
      out.online = 'hadith'; return out;
    }
    case 'quran': {
      const ss = await surahs(); const r0 = await qFind(q, 3 * (pg + 1)); const r = { ...r0, hits: r0.hits.slice(3 * pg) };
      if (r.hits.length) out.html = nBlock('Dans le Coran :', r.hits.map((h) => qCard(h, ss)).join('') + (r.total > 3 ? nAct(`#/coran/cherche?q=${encodeURIComponent(r.groups.map((g) => g[0]).join(' '))}`, `Voir les ${r.total} versets`, '', 'Coran', 'var(--gold)') : ''));
      out.online = 'quran'; return out;
    }
    case 'rite': {
      const R = (await retrieve(q, true)).filter((z) => z.c.om);
      const faq = R.find((z) => z.c.k.startsWith('of') && z.s > 6); const step = R.find((z) => z.c.m && z.s > 4);
      if (faq) { const O = await omraData(); const f = O.faq[+faq.c.k.slice(2)]; out.html += `<div class="nnote"><p><b>${esc(f.q)}</b></p><p>${esc(f.r)}</p><span>${esc(f.s)}</span></div>`; }
      if (step) out.html += nAct(`#/omra/run?m=${step.c.m}&i=${step.c.i}`, esc(step.c.t), 'Ouvrir cette étape du guide', 'Guide de la omra', 'var(--gold)');
      if (!out.html) { it.type = 'open'; return nourHandle(q, it); }
      return out;
    }
    case 'dua': case 'feel': {
      const r = await nourAnswer(q);
      for (const [k, rx] of DUA_ALIAS) if (k.test(n)) { const f = r.duas.filter((x) => rx.test(norm2(`${HISN.chap.get(x.c).t} ${x.t || ''}`))); if (f.length) r.duas = f; break; }
      const dz = r.duas.slice(pg * 3, pg * 3 + (it.type === 'feel' ? 2 : 3));
      if (dz.length) out.html += nBlock('Ce que la Sunna et le Coran donnent pour cela :', dz.map((x) => duaCard(x, { kicker: HISN.chap.get(x.c).t, col: 'var(--purple)' })).join(''));
      if (it.type === 'feel') {
        const hf = await hadFind(q, 1, { merit: true }); if (hf && hf.hits.length) { await heMap(); out.html += nBlock('Un hadith pour toi :', `<div class="nhad">${hadCard(hf.hits[0].d, hf.hits[0].i, hf.rx)}</div>`); out.hadBind = true; }
        if (/malad|mal\b|douleur|souffr|oeil|sihr|hopital/.test(n)) out.html += nAct('#/roqya', 'La roqya légiférée', 'Séance guidée, étape par étape, avec les preuves', 'Roqya', 'var(--teal)');
      }
      if (!dz.length && r.deeds.length) out.html += nBlock('Des actes qui s’y rapportent :', r.deeds.slice(0, 2).map(deedBtn).join(''));
      if (!out.html) { it.type = 'open'; return nourHandle(q, it); }
      return out;
    }
    case 'app': {
      out.html = APP_LINKS.filter(([rx]) => rx.test(n)).map(([, h, t, s]) => nAct(h, t, s)).join(''); return out;
    }
    default: {
      const r = await nourAnswer(q); const nq2 = n; const note = NOTES.find(([a, b]) => a.test(nq2) && b.test(nq2));
      if (note) out.html += `<div class="nnote"><p>${esc(note[2])}</p><span>${esc(note[3])}</span></div>`;
      const apl = APP_LINKS.filter(([rx]) => rx.test(n)); if (apl.length) out.html += apl.map(([, h, t, s]) => nAct(h, t, s)).join('');
      if (r.duas.length && !(note && note[4])) out.html += nBlock('Ce que la Sunna et le Coran donnent pour cela :', r.duas.slice(0, 2).map((x) => duaCard(x, { kicker: HISN.chap.get(x.c).t, col: 'var(--purple)' })).join(''));
      if (r.deeds.length && !(note && note[4])) out.html += nBlock('Des actes qui s’y rapportent :', r.deeds.slice(0, 2).map(deedBtn).join(''));
      const hf = await hadFind(q, 2); if (hf && hf.hits.length) { await heMap(); out.html += nBlock('Dans les recueils de hadiths :', `<div class="nhad">${hf.hits.map(({ d, i }) => hadCard(d, i, hf.rx)).join('')}</div>`); out.hadBind = true; }
      out.online = 'open'; return out;
    }
  }
}
const deedBtn = (d) => `<button class="ndeed" data-deed="${d.id}"><span class="kicker" style="color:${CAT_COL[d.c]}">${esc(DEEDS.cat.get(d.c))}</span><b>${esc(d.t)}</b>${d.s && d.s[0] && d.s[0].fr ? `<p class="ndq">${esc(excerpt(d.s[0].fr))}</p>` : ''}<small>${esc(d.s.map((x) => x.r.split(' · ')[0]).join(' · '))}</small></button>`;
// --- tolérance aux fautes et aux écritures variées ---
const NLEX = [...new Set(['doua', 'douas', 'hadith', 'hadiths', 'coran', 'verset', 'versets', 'sourate', 'recompense', 'merite', 'vertu', 'bienfait', 'bienfaits', 'priere', 'prieres', 'tawaf', 'omra', 'ablution', 'ablutions', 'invocation', 'maintenant', 'patience', 'colere', 'parents', 'pardon', 'repentir', 'paradis', 'enfer', 'mosquee', 'malade', 'maladie', 'triste', 'tristesse', 'angoisse', 'peur', 'dette', 'voyage', 'pluie', 'sommeil', 'dormir', 'reveil', 'mariage', 'enfant', 'enfants', 'qibla', 'maghrib', 'fajr', 'dhohr', 'isha', 'jeune', 'ramadan', 'aumone', 'vendredi', 'misericorde', 'intention', 'sincerite', 'jalousie', 'mensonge', 'orgueil', 'science', 'traduire', 'perdu', 'zamzam', 'medine', 'rawdah', 'quba', ...THES.flat().filter((w) => !w.includes(' ') && w.length >= 5)])];
function lev(a, b, max) { if (Math.abs(a.length - b.length) > max) return max + 1; const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) { let best = 99; for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); best = Math.min(best, d[i][j]); } if (best > max) return max + 1; } return d[a.length][b.length]; }
const NFIX_KEEP = new Set('salam salem salut merci bonjour bonsoir alaykoum alaykum aleykoum barak baraka jazak sourire fille fils femme homme mere pere frere soeur famille quelle quelles quels donne dites faites savoir sinon'.split(' '));
function nfix(q) {
  let s = ' ' + q + ' ';
  const R = [[/\b(dou?['’3]?a+h?s?|du['’3]?a+s?|douaa+s?|dou'as?|do3a|dua'?a)\b/gi, 'doua'], [/\b(had[iy]th?e?s?|hadis|hadit|hadeeth)\b/gi, 'hadith'], [/\b(3omra|[ou]mrah?|ômra)\b/gi, 'omra'], [/\b(tawaf+|towaf|tawwaf)\b/gi, 'tawaf'], [/\b(quran|qur'?an|koran|qoran)\b/gi, 'coran'], [/\b(sourat|surate|surah|sura)\b/gi, 'sourate'], [/\b(recompence|recompanse)\b/gi, 'récompense'], [/\b(salat|salah|sala)\b/gi, 'prière'], [/\b(wudu|woudou|wudhu)\b/gi, 'ablutions'], [/\b(sabr)\b/gi, 'patience'], [/\b(istighfar)\b/gi, 'pardon istighfar']];
  for (const [a, b] of R) s = s.replace(a, b);
  s = s.replace(/[\p{L}']+/gu, (w) => { const n = nrm(w); if (n.length < 5 || NLEX.includes(n) || SEM_STOP.has(n) || NFIX_KEEP.has(n)) return w; let best = null, bd = 9; const mx = n.length >= 8 ? 2 : 1; for (const x of NLEX) { if (x[0] !== n[0] && n.length < 8) continue; const d = lev(n, x, mx); if (d < bd) { bd = d; best = x; } } return best && bd <= mx && !n.startsWith(best) ? best : w; });
  return s.trim();
}
// --- contexte de conversation ---
let NOUR_CTX = null;
const NI_MORE = /^(et )?(un autre|une autre|d autres|encore|autre chose|la suite|suivant|plus|montre m en (un )?autre|d autres?)\b/;
const NI_FOLLOW = /^(et|aussi|meme chose|pareil)\b/;
const NI_NOW = /\b(maintenant|la tout de suite|tout de suite|a cette etape|a ce moment|en ce moment|que (dire|faire) la)\b/;
const TYPE_PREFIX = { dua: 'doua pour', hadith: 'hadith sur', quran: 'que dit le coran sur', merit: 'mérite de', feel: 'je me sens' };
function nourContext(q) {
  const n = nrm(q);
  if (NOUR_CTX && NI_MORE.test(n) && n.split(' ').length <= 6) return { q: NOUR_CTX.q, it: { ...NOUR_CTX.it, page: (NOUR_CTX.page || 0) + 1 }, more: true };
  if (NOUR_CTX && NI_FOLLOW.test(n) && n.split(' ').length <= 7 && TYPE_PREFIX[NOUR_CTX.it.type]) {
    const rest = q.replace(/^\s*(et|aussi|même chose|pareil)\s*(pour|pour un|pour une|sur|de|du)?\s*/i, '').replace(/\?$/, '').trim();
    if (rest) { const nq = `${TYPE_PREFIX[NOUR_CTX.it.type]} ${rest}`; return { q: nq, it: nourIntent(nq), follow: true }; }
  }
  return null;
}
// --- Nour sait où tu en es ---
async function nourNow() {
  const at = store.get('omra.at', 0); const m = store.get('omra.m', 'o'); const pos = store.get(`omra.pos.${m}`, 0);
  if (at && Date.now() - at < 4 * 3600e3 && pos > 0) {
    const D = await omraData(); const st = (D[m] || [])[pos]; if (st) {
      const fm = st.fm; let h = `<div class="nfact"><span class="kicker">Tu en es là · ${esc(st.st)} · ${esc(st.k || '')}</span><b>${esc(st.t)}</b>${(st.l || []).slice(0, 2).map((x) => `<small>${esc(x)}</small>`).join('')}</div>`;
      if (fm) h += `<div class="nnote"><p class="nph">${esc(fm.ph)}</p><p>${esc(fm.fr)}</p><span>${esc(fm.src || '')}</span></div>`;
      return h + nAct(`#/omra/run?m=${m}`, 'Reprendre le guide à cette étape', '', 'Guide', 'var(--gold)');
    }
  }
  const W = adWin(new Date());
  if (W.open) return `<div class="nfact"><span class="kicker">En ce moment</span><b>C’est le temps des adhkar du ${W.m}</b><small>${esc(W.label)}</small></div>` + nAct(`#/adhkar?m=${W.m}`, `Commencer les adhkar du ${W.m}`, '', 'Adhkar', 'var(--gold)');
  const pz = store.get('pos', null);
  if (pz) { const T = prayerTimes(new Date(), pz.lat, pz.lng, S.ptm || autoMethod(pz), !!S.hanafi); const nx = [['fajr', 'Fajr'], ['dhuhr', 'Dhohr'], ['asr', '‘Asr'], ['maghrib', 'Maghrib'], ['isha', '‘Ichâ']].find(([k]) => T[k] > new Date()); if (nx) return `<div class="nfact"><span class="kicker">En ce moment</span><b>Prochaine prière : ${nx[1]} à ${hm(T[nx[0]])}</b><small>Entre deux prières : un peu de Coran, l’istighfar ou une doua personnelle.</small></div>` + nAct('#/tasbih/istighfar', 'Istighfâr (100 fois)', 'Muslim 2702', 'Tasbih', 'var(--green)'); }
  return nAct('#/', 'Ma journée', 'L’action conseillée en ce moment est en haut de l’accueil');
}
// --- questions en arabe ---
async function nourArabic(q) {
  const k = stripAr(q).replace(/[^ء-ي ]/g, '').trim(); if (k.length < 2) return '';
  const ws = k.split(/\s+/).filter((w) => w.length > 1 && !['في', 'من', 'على', 'عن', 'ما', 'هل', 'عن', 'دعاء', 'حديث', 'اية', 'آية', 'سورة', 'فضل'].includes(w));
  const terms = ws.length ? ws : k.split(/\s+/);
  let html = '';
  const H = await hisn(); const dz = H.items.filter((it) => it.ar && terms.every((w) => stripAr(it.ar).includes(w))).slice(0, 2);
  if (dz.length) html += nBlock('Douas :', dz.map((x) => duaCard(x, { kicker: H.chap.get(x.c).t, col: 'var(--purple)' })).join(''));
  const ss = await surahs(); const all = await Promise.all(ss.map((s) => surah(s.n))); const qh = [];
  all.forEach((v, si) => v.forEach((r, ai) => { const t = stripAr(r[0]); if (terms.every((w) => t.includes(w))) qh.push({ s: si + 1, a: ai + 1, r }); }));
  if (qh.length) html += nBlock(`Dans le Coran (${qh.length} verset${qh.length > 1 ? 's' : ''}) :`, qh.slice(0, 3).map((h) => qCard(h, ss)).join('') + (qh.length > 3 ? nAct(`#/coran/cherche?q=${encodeURIComponent(terms.join(' '))}`, `Voir les ${qh.length} versets`, '', 'Coran', 'var(--gold)') : ''));
  const have = await hadHave(); const hh = [];
  for (const b of HORDER) { if (!have.has(b) || hh.length >= 3) continue; const d = await hadBook(b); if (!d) continue; for (let i = 0; i < d.h.length && hh.length < 3; i++) { const t = stripAr(d.h[i][2] || ''); if (terms.every((w) => t.includes(w)) && !/faible|invent/i.test(d.h[i][4] || '')) hh.push({ d, i }); } }
  if (hh.length) html += nBlock('Dans les hadiths :', `<div class="nhad">${hh.map(({ d, i }) => hadCard(d, i, null)).join('')}</div>`);
  return html;
}
// --- écouter la réponse ---
document.addEventListener('click', (e) => { const c = e.target.closest('#nour [data-ask]'); if (!c) return; const i = document.querySelector('#nq'); if (i) { i.value = c.dataset.ask; askNour(); } });
document.addEventListener('click', (e) => {
  const b = e.target.closest('.nsay'); if (!b) return;
  const box = b.closest('.nans,.nai'); if (!box) return;
  if (b.classList.contains('on')) { try { speechSynthesis.cancel(); } catch {} nvStop(); b.classList.remove('on'); return; }
  let parts = [...box.querySelectorAll('.nlead, .nfact b, .nfact small, .nnote p:not(.nph), .fr, .hfr, .nqv p, .nguide b, .nwhy, .naitx p, .naitx li, .ndeed b, .ndq')].map((x) => x.innerText.replace(/[؀-ۿ]+/g, '').replace(/\[\d+\]/g, '').trim()).filter(Boolean);
  if (parts.join(' ').length < 40) parts = [box.innerText.replace(/🔊 Écouter|Écouter la réponse/g, '').replace(/[؀-ۿ]+/g, '').replace(/\[\d+\]/g, '').trim()];
  const txt = parts.join('. ').replace(/ﷺ/g, ', paix et bénédictions sur lui,').slice(0, 3800); if (!txt) return;
  b.classList.add('on');
  if (nvOn()) { b.classList.add('wait'); const pl = () => b.classList.remove('wait'); setTimeout(pl, 9000); nvSpeak(txt).then(() => b.classList.remove('on', 'wait')).catch(() => { b.classList.remove('on', 'wait'); }); if (NV.el) NV.el.addEventListener('playing', pl, { once: true }); return; }
  try { speechSynthesis.cancel(); const chunks = txt.match(/[^.!?]{1,220}[.!?]?/g) || [txt]; chunks.forEach((c, i) => { const u = new SpeechSynthesisUtterance(c); const v = trVoice('fr'); if (v) u.voice = v; u.lang = 'fr-FR'; u.rate = 1; if (i === chunks.length - 1) u.onend = () => b.classList.remove('on'); speechSynthesis.speak(u); }); } catch { b.classList.remove('on'); }
});
/* ---------- Nour agit : les gestes ---------- */
const NG_LANG = { arabe: 'ar', anglais: 'en', ourdou: 'ur', urdu: 'ur', indonesien: 'id', indonesie: 'id', turc: 'tr', bengali: 'bn' };
const NG_TAS = [[/sayyid/, 'sayyid'], [/istighfar|pardon|astaghfir/, 'istighfar'], [/salat|salawat|priere sur le prophete|sur le prophete/, 'salat'], [/ibrahim/, 'ibrahimiyya'], [/la hawla|hawla/, 'hawla'], [/bihamdih|wa bi ?hamdih/, 'bihamdih'], [/younous|yunus/, 'younous'], [/hasbouna|hasbuna/, 'hasbouna'], [/kabira|kabiran/, 'kabira'], [/apres (la )?priere/, 'priere'], [/legeres/, 'legeres'], [/(subhan|soubhan)a? ?(allah|llah).*(100|cent)|100 fois/, 'mille'], [/tahlil|la ilaha illa/, 'tahlil']];
function ngClean(q0) {
  let n = nrm(q0).replace(/[^a-z0-9: ]+/g, ' ').replace(/\s+/g, ' ').trim();
  for (let i = 0; i < 4; i++) n = n.replace(/^(nour|hey nour|ok nour|dis nour|s il te plait|s il vous plait|stp|svp|peux tu|tu peux|tu pourrais|pourrais tu|est ce que tu peux|est ce que tu pourrais|j aimerais que tu|je voudrais que tu|je veux que tu|merci de|vas y|allez|bon|alors|euh|stp nour)\s+/, '').trim();
  return n.replace(/\s+(s il te plait|stp|svp|merci)$/, '').trim();
}
function ngWait(sel, ms = 5000) { return new Promise((res) => { const t0 = Date.now(); const k = () => { const e = sel ? document.querySelector(sel) : null; if ((sel ? e : true) || Date.now() - t0 > ms) return res(e); setTimeout(k, 80); }; setTimeout(k, sel ? 60 : 400); }); }
async function ngGo(hash, sel, fn) { closeNour(); if (location.hash !== hash) location.hash = hash; else if (fn && !sel) await go(); const e = await ngWait(sel); if (fn) { try { await fn(e); } catch (er) { console.error(er); } } }
const ngOk = (t, sub, k = 'C’est parti') => `<div class="nfact ngok"><span class="kicker">${k}</span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
async function ngSurah(t) {
  const SS = await surahs(); t = t.replace(/^(la |le )?(sourate|surat|sura|surah)\s+/, '').replace(/^(n |numero )/, '').trim(); if (!t) return null; const num = +t; if (num >= 1 && num <= 114) return SS[num - 1];
  const k = (x) => nrm(x).replace(/[^a-z ]/g, ' ').replace(/^(al|an|ar|as|at|ad|az|ash|ach|el|la|le|les|l) /, '').replace(/\s+/g, '').replace(/ou/g, 'u');
  const kt = k(t); if (kt.length < 2) return null;
  return SS.find((x) => k(x.tr) === kt || k(x.fr) === kt) || SS.find((x) => k(x.tr).startsWith(kt) || (kt.length > 3 && k(x.tr).includes(kt))) || null;
}
const NG_ALIAS = { 20: ['tache', 'tacha', 'tata', 'ta ha', 'tah', 'taa'], 36: ['yassine', 'yacine', 'yasine', 'ya sine', 'yasin'], 18: ['alcaf', 'al caf', 'el kaf', 'kaf', 'kahf', 'la caverne', 'el kahf'], 55: ['rahmane', 'arrahmane', 'arahman', 'rahmen', 'errahmane', 'er rahman'], 67: ['mouk', 'moulk', 'mouloukh', 'molk', 'el moulk', 'la royaute'], 56: ['wakia', 'waqia', 'waqi a', 'el waqia', 'l evenement'], 2: ['bakara', 'baqara', 'bakkara', 'la vache', 'el baqara'], 3: ['imrane', 'al imrane', 'ali imran', 'la famille d imran'], 4: ['nissa', 'les femmes', 'an nissa'], 19: ['mariam', 'meriem', 'myriam', 'meryem'], 112: ['ikhlass', 'el ikhlas', 'le monotheisme pur', 'qoul houwa'], 113: ['falak', 'fallak', 'el falaq', 'l aube naissante'], 114: ['nasse', 'an nass', 'les hommes', 'el nas'], 62: ['joumoua', 'jumaa', 'joumou a', 'le vendredi'], 44: ['doukhane', 'dukhane', 'la fumee'], 49: ['houjourat', 'hujurat', 'les appartements'], 12: ['youssouf', 'yousouf', 'yusuf', 'joseph'], 14: ['ibrahim', 'abraham'], 22: ['hadj', 'el hajj', 'le pelerinage'], 24: ['nour', 'an nour', 'la lumiere'], 1: ['fatiha', 'el fatiha', 'l ouverture', 'fatiah'], 32: ['sajda', 'sajdah', 'la prosternation', 'es sajda'], 48: ['fath', 'el fath', 'la victoire eclatante'], 71: ['nouh', 'noe'], 76: ['insane', 'el insan', 'l homme'], 78: ['naba', 'en naba', 'la nouvelle'], 87: ['aala', 'el ala', 'le tres haut'], 93: ['douha', 'ad douha', 'le jour montant'], 94: ['charh', 'ash sharh', 'inshirah', 'l ouverture de la poitrine'], 97: ['qadr', 'el qadr', 'la destinee'], 103: ['asr', 'el asr', 'le temps'], 108: ['kawthar', 'kawsar', 'el kawthar', 'l abondance'], 109: ['kafiroun', 'kafirun', 'les infideles'], 110: ['nasr', 'en nasr', 'le secours'], 37: ['saffat', 'es saffat', 'les rangees'], 39: ['zoumar', 'zumar', 'les groupes'], 40: ['ghafir', 'le pardonneur'], 50: ['qaf', 'kaf sourate 50'], 38: ['sad', 'saad'], 10: ['younous', 'yunus', 'jonas'], 11: ['houd', 'hud'], 28: ['qasas', 'el qasas', 'le recit'], 29: ['ankabout', 'ankabut', 'l araignee'], 31: ['louqmane', 'luqman', 'loqman'], 6: ['anam', 'el anam', 'les bestiaux'], 7: ['araf', 'el araf'], 8: ['anfal', 'el anfal', 'le butin'], 9: ['tawba', 'et tawba', 'le repentir'] };
function ngKey(x) {
  let t = nrm(x).replace(/[^a-z ]/g, ' ').trim().replace(/^(al|el|an|ar|as|at|ad|az|ash|ach|en|er|es|et|la|le|les|l)\s+/, '').replace(/\s+/g, '');
  t = t.replace(/ou/g, 'u').replace(/ph/g, 'f').replace(/qu/g, 'k').replace(/[qc]/g, 'k').replace(/kh/g, 'k').replace(/gh/g, 'g').replace(/(sh|ch)/g, 's').replace(/(th|dh)/g, 't').replace(/z/g, 's').replace(/y/g, 'i').replace(/w/g, 'u').replace(/h/g, '').replace(/e$/, '').replace(/e/g, 'a').replace(/(.)\1+/g, '$1');
  return t;
}
function ngLev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
async function ngFuzzy(t) {
  const SS = await surahs(); const kt = ngKey(t); if (!kt) return { best: null, near: [] };
  const num = +t.trim(); if (num >= 1 && num <= 114) return { best: SS[num - 1], near: [] };
  const sc = SS.map((x) => { const ks = [x.tr, x.fr, ...(NG_ALIAS[x.n] || [])].map(ngKey).filter(Boolean); let d = 99; for (const k of ks) { d = Math.min(d, k === kt ? 0 : ngLev(k, kt)); } return { x, d }; }).sort((a, b) => a.d - b.d);
  const lim = kt.length <= 3 ? 0 : kt.length <= 5 ? 1 : kt.length <= 8 ? 2 : 3;
  const best = sc[0].d <= lim && (sc[1].d > sc[0].d) ? sc[0].x : null;
  return { best, near: sc.slice(0, 3).filter((z) => z.d <= lim + 2).map((z) => z.x) };
}
const NG_PV = /^(mets?|met|lance|joue|ecoute|ecouter|recite|passe|remets?|fais (moi )?ecouter|je veux ecouter|j aimerais ecouter|on ecoute|lis moi|joue moi|mets moi)\b/;
async function ngPlayTarget(n) {
  if (!NG_PV.test(n)) return null;
  let t = n.replace(NG_PV, '').replace(/^\s*moi\b/, '').trim();
  const tail = (t.match(/\s+(par|avec|recite par|a partir|au verset|verset|juz)\b.*$/) || [''])[0]; t = t.slice(0, t.length - tail.length);
  t = t.replace(/^((sur|la|le|l|a|au|du|de)\s+)+/, '').replace(/^(sourate|surat|surah|sura)\s+/, '').replace(/^((la|le|l)\s+)/, '').trim();
  if (!t || /^(coran|le coran|quran|recitation|adhkar|roqya|mes favoris|favoris|suite|la suite)$/.test(t) || /\b(sourate suivante|precedente|pause|fort|volume|boucle|minuterie)\b/.test(t)) return null;
  return { t, tail };
}
async function nourGesture(q0) {
  const n = ngClean(q0); if (!n) return null; const W = n.split(' ').length;
  const isQ = /^(qu est ce que|qu est ce qu|est ce que|pourquoi|quel|quelle|quels|quelles|qui |comment (faire|on fait|se fait|faut)|combien de (fois|tours|rakat)|c est quoi|que veut dire|que signifie|a quoi)/.test(n) && !/^(qu est ce que tu (sais|peux) faire)/.test(n);
  const V = /^(ouvre|ouvrir|va|aller|vas|montre|affiche|lance|demarre|commence|mets?|met|joue|ecoute|passe|emmene|amene|ramene|guide|fais|fait|active|desactive|enregistre|sauvegarde|note|memorise|envoie|envoyer|dis|ecris|previens|partage|cree|creer|invite|ajoute|cherche|trouve|lis|traduis|traduit|change|choisis|regle|installe|reprends|continue|retourne|retour)\b/.test(n);
  const has = (r) => r.test(n);
  // aide
  if (/^(aide|help|qu est ce que tu (sais|peux) faire|que (sais|peux) tu faire|tu sais faire quoi|tes commandes|quelles commandes|que peux tu faire pour moi)/.test(n)) return { html: ngHelp() };
  // la voix de Nour
  if (/^(tais toi|chut|silence|arrete de parler|stop la voix|arrete la voix|ne parle plus|coupe la voix|ferme la)\b/.test(n)) return { html: ngOk('Je me tais.', '', 'Nour'), run: () => { nvStop(); try { speechSynthesis.cancel(); } catch {} } };
  if (/^(repete|redis|relis|re dis|lis moi (ta|la) reponse|repete (ta|la) reponse|redis le|tu peux repeter)$/.test(n)) return { html: ngOk('Je répète.'), run: () => { const bs = document.querySelectorAll('#nbody .nsay'); const b = bs[bs.length - 2] || bs[bs.length - 1]; if (b) setTimeout(() => b.click(), 300); } };
  // accueil, réglages
  if (/^(retour|accueil|page d accueil|retourne (a|sur) l accueil|va (a|sur) l accueil|ecran d accueil|menu)$/.test(n)) return { html: ngOk('Accueil'), run: () => ngGo('#/') };
  if (has(/(change|choisis|modifie|regle|mets)\w* (de |la |ta |une autre )?voix|voix de nour|voix naturelle/) && !isQ) return { html: ngOk('La voix de Nour', 'Choisis celle qui te plaît'), run: () => ngGo('#/reglages', '#voixset', (e) => { e.open = true; e.scrollIntoView({ block: 'start', behavior: 'smooth' }); }) };
  if (has(/(active|desactive|regle|mets|change|coupe|gere)\w* (les |mes )?(rappels|notifications|notifs|alertes)|rappelle moi (les prieres|la priere|les adhkar|de lire)|me rappeler/)) return { html: ngOk('Tes rappels'), run: () => ngGo('#/reglages?r=1', '#remset', (e) => { e.open = true; }) };
  if (has(/^(sauvegarde|exporte|restaure|recupere)\w*( (mes|les|toutes mes) (donnees|douas|reglages))?( (de )?nour)?$|^sauvegarde (complete|tout)/)) return { html: ngOk('Sauvegarde de tes données'), run: () => ngGo('#/reglages', '#view details', () => { const d = [...document.querySelectorAll('#view details')].find((x) => /Sauvegarde/.test(x.textContent)); if (d) { d.open = true; d.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }) };
  if (has(/^(reglages|parametres|options)$|(ouvre|va dans|affiche)\w* (les )?(reglages|parametres)/)) return { html: ngOk('Réglages'), run: () => ngGo('#/reglages') };
  if (has(/(partage|envoie|recommande|fais connaitre|conseille)\w* (l appli|nour|l application|cette appli)|partager nour|inviter? (des )?(amis|proches) (a|sur) nour/)) return { html: ngOk('Partager Nour'), run: () => { closeNour(); shareNour(); } };
  if (has(/(installe|ajoute|mets?)\w* (nour|l appli|l application) (sur|a) (mon |l )?(ecran|telephone|accueil)|^installe (nour|l appli)/)) return { html: ngOk('Installer Nour'), run: () => { closeNour(); installPop(true); } };
  // groupe
  const grp = has(/\bgroupes?\b/);
  if (has(/^(je suis perdu|je me suis perdu|je suis perdue|je me suis perdue|perdu|au secours|j ai perdu (le|mon) groupe|je ne trouve plus (le|mon) groupe)/)) return { html: ngOk('Je t’aide', gMe() ? 'Alerte au groupe et retour au point de rendez-vous' : 'Tes repères et la flèche vers l’hôtel'), run: () => gMe() ? ngGo('#/groupe', '#gmsgs', () => gLostSheet()) : ngGo('#/porte?open=perdu', '#p3') };
  let m = q0.match(/^(?:\s*(?:nour|stp|s'il te pla[iî]t)[ ,]+)*(?:dis|envoie|écris|ecris|préviens|previens|annonce|transmets)\s+(?:au|à mon|a mon|à tout le|a tout le|dans le|le|à la|a la)\s+(?:groupe|famille)\s*(?:que|qu'|:|,)?\s*([\s\S]{2,})$/i);
  if (m && !gMe()) return { html: ngNoGrp() };
  if (m && gMe()) { const tx = m[1].trim().replace(/^./, (c) => c.toUpperCase()); return { html: ngOk('Message envoyé au groupe', esc(tx)), run: () => ngGo('#/groupe', '#gmsgs', () => gSay(tx)) }; }
  if (has(/(envoie|partage|donne|montre)\w* (ma )?(position|localisation)|ou je suis au groupe/) && (grp || gMe())) { if (!gMe()) return { html: ngNoGrp() }; return { html: ngOk('Position envoyée au groupe'), run: () => ngGo('#/groupe', '#gmsgs', () => gSendPos()) }; }
  if (has(/(fais|faire|lance|commence)\w* l appel|appel du groupe|tout le monde est (la|present)|qui (est la|manque)|compter (le groupe|les membres)/)) { if (!gMe()) return { html: ngNoGrp() }; return { html: ngOk('L’appel du groupe'), run: () => ngGo('#/groupe', '#gmsgs', () => gCallStart()) }; }
  if (has(/(fixe|donne|propose|cree|mets|programme|organise)\w* (un )?(rendez vous|rdv)|^(rendez vous|rdv)( (a|au|devant|pres de|vers) .*)?$/)) { if (!gMe()) return { html: ngNoGrp() }; return { html: ngOk('Rendez-vous du groupe'), run: () => ngGo('#/groupe', '#gmsgs', () => gRdvSheet()) }; }
  if (grp && has(/(invite|ajoute|fais venir|lien|partage le groupe|envoie le lien)/)) { if (!gMe()) return { html: ngNoGrp() }; return { html: ngOk('Inviter dans le groupe'), run: () => ngGo('#/groupe', '#gmsgs', async () => { await ngWait(null, 400); gShareInvite(G.st || store.get('grp.cache', null)); }) }; }
  if (grp && has(/(cree|creer|nouveau|nouvelle|fais|monte)\w* (un |une )?(autre )?(groupe|famille)/)) return { html: ngOk('Créer un groupe'), run: () => ngGo('#/groupe', null, () => (gMe() ? gAddSheet() : gCreate())) };
  if (has(/(ou (sont|est) (les autres|tout le monde|mon groupe|le groupe|ma famille))|carte du groupe|radar/)) { if (!gMe()) return { html: ngNoGrp() }; return { html: ngOk('Où est ton groupe'), run: () => ngGo('#/groupe', '#gmsgs', () => gMapSheet()) }; }
  if (grp && (V || W <= 4) && !isQ) {
    const L = gMe() ? gList() : []; const t = n.replace(/.*\bgroupe\b\s*/, '').trim(); const k = (x) => nrm(x).replace(/[^a-z0-9]/g, '');
    const tg = t && L.find((x) => k(x.name || '').includes(k(t)) || k(t).includes(k(x.name || '') || '#'));
    return { html: ngOk(tg ? `Groupe « ${esc(tg.name)} »` : 'Ton groupe'), run: () => { if (tg && gMe() && tg.gid !== gMe().gid) gUse(tg); ngGo('#/groupe'); } };
  }
  // portes des mosquées
  if (has(/\b(porte|portes|bab|gate)\b/) && !isQ && !has(/^(dis|envoie|ecris|previens|fixe|donne|propose)\b/) && !has(/\b(doua|invocation|en entrant|en sortant)\b/)) {
    if (has(/(plus proche|la plus pres|proche de moi|a cote)/)) { await portes(); return { html: ngOk('La porte la plus proche'), run: () => ngGo('#/porte?near=1', '#p3') }; }
    const pg = await portFind(n);
    if (pg) return { html: ngOk(pg.t + (pg.sub ? ' · ' + esc(pg.sub) : ''), pg.city === 'md' ? 'Mosquée du Prophète ﷺ · la flèche te guide' : 'Masjid al-Harâm · la flèche te guide'), run: () => ngGo('#/porte?g=' + pg.id, '#p3') };
    const pn = n.match(/\b(porte|bab|gate)\s*(n|numero)?\s*(\d{1,3})\b/); if (pn) { const c = portCity(n); return { html: ngOk(`Porte ${pn[3]} introuvable`, `Elle n’existe pas (ou plus) ${c === 'md' ? 'à la Mosquée du Prophète ﷺ' : 'au Haram'} dans les données OpenStreetMap. Voici la liste.`), run: () => ngGo('#/porte?c=' + c, '#p3') }; }
    if (has(/^(les |toutes les |liste des )?portes/) || /^(ouvre|montre|affiche) (les |la liste des )?portes/.test(n)) return { html: ngOk('Les portes'), run: () => ngGo('#/porte?c=' + portCity(n), '#p3') };
  }
  // lieux autour des mosquées : restaurant, supermarché, pharmacie, toilettes…
  { const mL = n.match(/(?:emmene|guide|conduis|amene) moi (?:a |au |aux |vers |chez )(?:la |le |l |les |un |une )?(.+)$/) || n.match(/^(?:ou (?:est|sont|trouver|y a t il)|trouve(?: moi)?|cherche(?: moi)?|je cherche) (?:la |le |l |les |un |une |des |du )?(.+?)(?: (?:le|la|les) plus proches?| pres d ici| autour| a proximite)?$/);
    if (mL && /resto|restaurant|manger|cafe|supermarche|epicerie|courses|pharmacie|souk|centre commercial|mall|distributeur|banque|argent|change|hopital|toilette|wc|ablution|ascenseur|zamzam|sim|datte|cadeau|souvenir|glace|pizza|burger|poulet|turc|indonesien|sheraton|hilton|hotel (?!$)/.test(mL[1]) && !/mon hotel|l hotel$|notre hotel/.test(n)) { const qq = mL[1].replace(/\b(le plus proche|la plus proche|les plus proches|pres d ici|autour|a proximite|s il te plait|stp)\b/g, '').trim(); return { html: ngOk('Je cherche : ' + esc(qq), 'Sur la carte, les plus proches d’abord'), run: () => ngGo('#/porte?q=' + encodeURIComponent(qq), '#p3') }; } }
  // repères
  if (has(/(enregistre|sauvegarde|memorise|note|garde|retiens|marque)\w* (ma position|cet endroit|ce lieu|ici|l endroit|mon hotel|l hotel|la porte|cette porte|le parking|ou je suis|ou je me suis gare|mon emplacement|la voiture)/)) return { html: ngOk('J’enregistre ce lieu', 'Choisis son nom : hôtel, porte, rendez-vous…'), run: () => ngGo('#/porte?open=add', '#p3') };
  if (has(/(ramene|guide|emmene|conduis|amene)\w* moi|ou est (mon hotel|l hotel|la porte|ma porte|le parking|ma voiture)|retrouve (mon hotel|l hotel|ma porte|le parking)|(direction|chemin) (de |vers )?(l |mon )?hotel|rentrer a l hotel|mes (lieux|reperes)/)) return { html: ngOk('Tes lieux', 'Choisis : la flèche te guide'), run: () => ngGo('#/porte?open=lieux', '#p3') };
  // traduction
  m = n.match(/^(traduis|traduit|traduire|tu peux traduire|comment (on )?dit on|comment dire|comment je dis|dis en (arabe|anglais|ourdou|turc|indonesien|bengali))\s*(.*)$/);
  if (m) {
    let t = m[4] || ''; let lg = (m[3] && NG_LANG[m[3]]) || null; const ml = t.match(/\s+(en|vers l) (arabe|anglais|ourdou|urdu|turc|indonesien|bengali)$/); if (ml) { lg = NG_LANG[ml[2]]; t = t.slice(0, ml.index); }
    const raw = (() => { const lo = q0.toLowerCase(); const i = lo.search(/tradui[st]e?|dit[- ]on|dire|je dis|en arabe|en anglais/); let r = i >= 0 ? q0.slice(i).replace(/^\S+\s*(on\s+)?/i, '') : t; r = r.replace(/\s+(en|vers l')\s*(arabe|anglais|ourdou|urdu|turc|indonésien|indonesien|bengali)\s*[?.!]*$/i, '').replace(/^(en (arabe|anglais|ourdou|turc|indonésien|bengali)\s*:?\s*)/i, '').replace(/^[«"“]|[»"”?]+$/g, '').trim(); return r; })();
    return { html: ngOk('Traduction' + (lg ? ' en ' + TR_L[lg].n.toLowerCase() : ''), raw ? esc(raw) : 'Parle, je traduis'), run: () => { if (lg) { S.trl = lg; save(); } ngGo('#/traduire', '#trlog', () => { if (raw && aiOK()) trRun(raw, 'me'); }); } };
  }
  // tasbih
  if (has(/\b(tasbih|chapelet|compteur|misbaha|sebha)\b|^(compte|compter)( mes| les)? (dhikr|tasbih|invocations)|^je veux faire (du )?(dhikr|tasbih)/) || (V && has(/\b(istighfar|salawat|subhan|soubhan|la hawla|hasbouna|tahlil)\b/) && !has(/sourate|hadith/))) {
    const k = (NG_TAS.find(([r]) => r.test(n)) || [])[1]; return { html: ngOk('Tasbih' + (k ? '' : ''), k ? 'Touche l’écran pour compter' : 'Choisis ton dhikr'), run: () => ngGo(k ? '#/tasbih/' + k : '#/tasbih') };
  }
  // adhkar
  if (has(/\b(adhkar|azkar|athkar|adkar|invocations du (matin|soir))\b/) && !isQ || has(/^(mes |les )?adhkar\b/)) {
    const mm = has(/\bsoir|nuit|maghrib|asr\b/) ? 'soir' : has(/\bmatin|fajr|aube\b/) ? 'matin' : adWin(new Date()).m;
    if (has(/voiture|conduis|conduite|route|trajet/)) return { html: ngOk(`Adhkar du ${mm} en voiture`, 'Lus à voix haute, sans toucher l’écran'), run: () => ngGo('#/voiture?m=' + mm) };
    if (has(/apres (la )?priere/)) return { html: ngOk('Adhkar après la prière'), run: () => ngGo('#/tasbih/priere') };
    return { html: ngOk(`Adhkar du ${mm}`), run: () => ngGo('#/adhkar?m=' + mm) };
  }
  // roqya
  if (has(/\b(roqya|ruqya|roqia|rouqya|ruqiya)\b/)) {
    if (has(/(mets|met|lance|joue|ecoute|fais|passe|lis moi|recite|demarre)/) && !has(/autres versets|versets de/)) return { html: ngOk('La roqya du Coran', 'Al-Fâtiha, Âyat al-Koursî, fin d’Al-Baqara, les 3 Qul'), run: () => ngGo('#/roqya', '#rqplay', (b) => b && b.click()) };
    if (has(/versets/)) return { html: ngOk('Les versets de roqya'), run: () => ngGo('#/roqya/versets') };
    if (V || W <= 3) return { html: ngOk('La roqya'), run: () => ngGo('#/roqya') };
  }
  // douas personnelles
  if (has(/^(mes douas|mes invocations|mes duas)|(ajoute|ecris|cree|enregistre|note)\w* (une |ma )?(doua|dua|invocation)( perso\w*)?|douas? perso/)) return { html: ngOk('Mes douas personnelles'), run: () => ngGo('#/douas/perso') };
  if (/^(ouvre |montre |affiche )?(les |toutes les )?(douas|invocations)$/.test(n)) return { html: ngOk('Les douas'), run: () => ngGo('#/douas') };
  // hadiths
  m = n.match(/(cherche|trouve|montre|donne)\w* (moi )?(un |des |le |les )?hadiths? (sur|a propos d[eu]?|qui parlent? d[eu]?|concernant|de|du|des) (.+)/);
  if (m) return { html: ngOk('Recherche de hadiths', esc(m[5])), run: () => ngGo('#/hadiths?q=' + encodeURIComponent(m[5])) };
  if (has(/\b(nawawi|nawawiy|40 hadiths|quarante hadiths)\b/)) { const k = (n.match(/\b(\d{1,2})\b/) || [])[1]; return { html: ngOk('Les 40 hadiths de Nawawi'), run: () => ngGo('#/nawawi' + (k && +k <= 42 ? '/' + k : '')) }; }
  if (/^(ouvre |montre |affiche )?(les )?hadiths$/.test(n)) return { html: ngOk('Les hadiths'), run: () => ngGo('#/hadiths') };
  // noms d'Allah
  if (has(/^(ouvre |montre |affiche |lis )?(les )?(99|quatre vingt dix neuf) noms|^(les )?noms d allah$|asma ul husna|asma al husna/)) { const k = (n.match(/\b(\d{1,2})\b(?! noms)/) || [])[1]; return { html: ngOk('Les 99 noms d’Allah'), run: () => ngGo('#/noms' + (k && +k <= 99 && !/99/.test(k) ? '/' + k : '')) }; }
  // apprendre
  if (has(/\b(quiz|teste moi|interroge moi|questionne moi)\b/)) return { html: ngOk('Le quiz'), run: () => ngGo('#/apprendre/quiz') };
  if (has(/\b(vocabulaire|mots du coran)\b/) && !isQ) return { html: ngOk('Les mots du Coran'), run: () => ngGo('#/apprendre/vocab') };
  if (has(/(douas|invocations) du coran/) && !isQ) return { html: ngOk('Les douas du Coran'), run: () => ngGo('#/apprendre/qduas') };
  if (has(/(apprendre|memoriser|reviser|apprends moi)( les)? (petites )?sourates|courtes sourates/)) return { html: ngOk('Apprendre les sourates'), run: () => ngGo('#/apprendre/sourates') };
  m = n.match(/(memorise|memoriser|apprendre par coeur|apprends par coeur|reciter par coeur|hifz|revise|reviser)\w* (la )?(sourate )?(.+)/);
  if (m) { const sx = await ngSurah(m[4]); if (sx) return { html: ngOk(`Mémoriser ${esc(sx.tr)}`, 'Verset par verset, en répétant'), run: () => ngGo('#/hifz?s=' + sx.n) }; }
  if (/^(apprendre|j veux apprendre|je veux apprendre|ouvre apprendre)$/.test(n)) return { html: ngOk('Apprendre'), run: () => ngGo('#/apprendre') };
  // prières
  if (has(/(ouvre|montre|affiche|active|lance)\w* (la )?(boussole|qibla)|^boussole$/)) return { html: ngOk('La qibla'), run: () => ngGo('#/prieres') };
  if (has(/(reveil|alarme|reveille moi|reveiller)\w* .*(fajr|sobh|soubh|priere de l aube)|reveil fajr|alarme fajr/)) return { html: ngOk('Réveil pour Fajr'), run: () => ngGo('#/fajr') };
  if (has(/^(ouvre |montre |affiche )(les )?(heures|horaires) (de|des) prieres?/)) return { html: ngOk('Heures de prière'), run: () => ngGo('#/prieres') };
  // omra
  if (has(/(commence|demarre|lance|debute|guide moi (pour|dans|pendant)|accompagne moi (pour|dans|pendant)|on (commence|y va))\w* (ma |la |notre )?(omra|umra)/)) return { html: ngOk('Ta omra, étape par étape', 'Ihram, tawaf, prière, sa‘i, cheveux'), run: () => ngGo('#/omra/run?m=o') };
  if (has(/(commence|demarre|lance|fais|faire)\w* (un |le |mon )?tawaf( hors omra| surerogatoire| volontaire| d adieu)?/) && !isQ) return { html: ngOk('Le tawaf', '7 tours, compteur et douas'), run: () => ngGo(has(/hors omra|surerogatoire|volontaire|adieu/) || !store.get('omra.pos.o', 0) ? '#/omra/run?m=t' : '#/omra/run?m=o') };
  if (has(/(visite|visiter|ziyara)\w* (de |a )?medine|^medine$|mosquee du prophete|rawda|rawdah/) && !isQ) return { html: ngOk('Ta visite à Médine'), run: () => ngGo('#/omra/run?m=m') };
  if (has(/\b(checklist|check list|valise|bagages?|liste (de |du )?depart|avant (le |mon )?depart|quoi emporter|que (dois je )?emporter|preparer (ma |mon )?(omra|valise|voyage))\b/)) return { html: ngOk('Avant le départ'), run: () => ngGo('#/depart') };
  if (has(/(montre|ouvre|affiche|voir)\w* (la )?kaaba( en 3d)?|kaaba 3d/)) return { html: ngOk('La Kaaba'), run: () => ngGo('#/kaaba') };
  if (has(/(explorer|explore|visite virtuelle|lieux saints|carte des lieux)/) && !isQ) return { html: ngOk('Explorer les lieux'), run: () => ngGo('#/explorer') };
  if (/^(ouvre |va (a|dans|sur) )?(l onglet |la page )?omra$/.test(n)) return { html: ngOk('Omra'), run: () => ngGo('#/omra') };
  if (has(/^(ma |la |ouvre (ma |la ))?routine$|routine du jour/)) return { html: ngOk('Ta routine'), run: () => ngGo('#/routine') };
  // Coran : voiture
  if (has(/(mode|coran|ecran) (voiture|conduite)|je conduis|je suis (en|dans la) voiture|^en voiture$/)) return { html: ngOk('Coran voiture', 'Un seul gros bouton'), run: () => ngGo('#/play') };
  // Coran : lecture
  if (has(/(reprends|continue|reprendre|reouvre)\w* (ma |la )?lecture( du coran)?|ou (j en etais|je me suis arrete)( dans le coran)?|ma derniere lecture/) && !has(/ecoute|audio|recit/)) {
    const L = S.last; return { html: ngOk('Ta lecture', L ? 'Là où tu t’étais arrêté' : 'Le Coran'), run: () => ngGo(L ? `#/coran/${L.s}?a=${L.a || 1}` : '#/coran') };
  }
  m = n.match(/(cherche|trouve)\w* (dans le coran |le verset |un verset |les versets )(qui (parle|parlent) (de |d )?|sur |de |avec )?(.+)/);
  if (m) return { html: ngOk('Recherche dans le Coran', esc(m[6])), run: () => ngGo('#/coran/cherche?q=' + encodeURIComponent(m[6])) };
  if (has(/ayat? (al |el )?kou?rsi|verset du trone/)) { const au = /^(mets|met|lance|joue|ecoute|recite|lis moi|passe|fais moi ecouter)/.test(n); return { html: ngOk('Âyat al-Koursî', 'Sourate Al-Baqara, verset 255'), run: () => (au ? ngQa({ act: 'verse', s: 2, a: 255 }) : ngGo('#/coran/2?a=255')) }; }
  m = n.match(/^(ouvre|ouvrir|lis|lire|affiche|montre|va a|va au|va sur|aller a)\s+(la |le )?(sourate|surat|surah|verset|page)?\s*(.+)$/);
  if (m && !/^moi\b/.test(m[4]) && !(m[1] === 'lis' && /^(moi|nous)\b/.test(m[4]))) {
    const vm = m[4].match(/^(\d{1,3})\s*[: ]\s*(\d{1,3})$/) || m[4].match(/^(.+?)\s+verset\s+(\d{1,3})$/);
    let sx = null, a = 0; if (vm) { sx = await ngSurah(vm[1]); a = +vm[2]; } else sx = await ngSurah(m[4]);
    if (sx) return { html: ngOk(`${esc(sx.tr)} · ${esc(sx.fr)}`, a ? `Verset ${a}` : `Sourate ${sx.n} · ${sx.v} versets`), run: () => ngGo(`#/coran/${sx.n}${a ? '?a=' + a : ''}`) };
    if (/^(le )?coran$/.test(m[4])) return { html: ngOk('Le Coran'), run: () => ngGo('#/coran') };
  }
  // Coran : écoute (le lecteur comprend déjà ces phrases)
  const AU = /^(mets?|met|lance|joue|ecoute|ecouter|recite|recites|passe|remets?|reprends?|continue|relance|fais (moi )?ecouter|je veux ecouter|j aimerais ecouter|on ecoute|lis moi|pause|stop|arrete|coupe|suivante?|precedente?|sourate suivante|sourate precedente|avance|recule|reviens|repete (la|le|ce)|en boucle|plus fort|moins fort|monte (le son|le volume)|baisse (le son|le volume)|change (de )?recitateur|un autre recitateur|qui recite|c est qui qui recite|quelle sourate|combien de temps|il reste combien|arrete toi|minuterie|dors|joue moi|mets moi|mes favoris|ajoute (cette sourate|la sourate|ce recitateur)|recommence)\b/;
  if (AU.test(n) || /^(la )?(sourate|surat|surah)\s+\S+(\s+\S+)?(\s+par\s+.+)?$/.test(n)) {
    const playing = QA.el && !QA.el.paused && QA.rec;
    if (/^(pause|stop|arrete|coupe)$/.test(n) && !playing && !(QA.el && QA.rec)) return { html: ngOk('Je me tais.', '', 'Nour'), run: () => { nvStop(); try { speechSynthesis.cancel(); } catch {} } };
    if (/^(continue|reprends?|relance)$/.test(n) && !(QA.el && QA.rec) && !store.get('qa.pos', null)) return null;
    const SS = await surahs(); const recs = await qaReciters(); const nq = n.replace(/^(mets?|met|lance|joue|passe|remets?|fais|lis) moi\b/, '$1').replace(/^(mets?|met|lance|joue|remets?) (le coran|la suite|la recitation)$/, 'reprends'); const cmd = qaParse(nq, SS, recs);
    const pt = await ngPlayTarget(n);
    if (pt && !(cmd && cmd.act === 'verse')) {
      const fz = await ngFuzzy(pt.t);
      if (fz.best) { const c2 = { act: 'surah', s: fz.best.n, rec: cmd && cmd.rec ? cmd.rec : null }; return { html: ngOk(`Sourate ${esc(fz.best.tr)}`, c2.rec ? esc(c2.rec.name) : esc(fz.best.fr)), run: () => ngQa(c2) }; }
      if (cmd && (cmd.act === 'ask' || cmd.act === 'unknown' || cmd.act === 'none') && fz.near.length) return { html: `<p class="nlead">Je n’ai pas bien compris la sourate « ${esc(pt.t)} ». Tu voulais dire :</p><div class="nghelp"><div>${fz.near.map((x) => `<button class="nchip" data-ask="Mets sourate ${esc(x.tr)}">▶ ${esc(x.tr)} · ${esc(x.fr)}</button>`).join('')}</div></div>` };
    }
    if (cmd && !['none', 'unknown', 'help', 'thanks'].includes(cmd.act)) {
      const lab = { surah: () => `Sourate ${esc(SS[cmd.s - 1] ? SS[cmd.s - 1].tr : cmd.s)}`, verse: () => `${esc(SS[cmd.s - 1] ? SS[cmd.s - 1].tr : '')}, verset ${cmd.a}`, pause: () => 'Pause', stop: () => 'Stop', resume: () => 'Je reprends', next: () => 'Sourate suivante', prev: () => 'Sourate précédente', seek: () => (cmd.sec < 0 ? 'Je reviens en arrière' : 'J’avance'), volUp: () => 'Plus fort', volDown: () => 'Moins fort', timerEnd: () => 'Arrêt à la fin de la sourate', timer: () => 'Minuterie réglée', timerOff: () => 'Minuterie annulée', loopOn: () => 'En boucle', loopOff: () => 'Plus de boucle', reciter: () => 'Changement de récitateur', nextRec: () => 'Autre récitateur', favs: () => 'Tes favoris', favSurah: () => 'Ajoutée aux favoris', favRec: () => 'Récitateur en favori', restart: () => 'Depuis le début', juz: () => `Juz’ ${cmd.j || ''}`, whatSurah: () => 'Ce que tu écoutes', whoRec: () => 'Le récitateur', remaining: () => 'Le temps qui reste' }[cmd.act];
      return { html: ngOk(lab ? lab() : 'Le Coran', cmd.rec ? esc(cmd.rec.name) : ''), run: () => ngQa(cmd) };
    }
  }
  return null;
}
window.__ngTest = async (q) => { const g = await nourGesture(q); return g ? g.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : null; };
const ngNoGrp = () => ngOk('Tu n’es dans aucun groupe', 'Crée-le en un toucher : ta famille ou ton groupe de omra', 'Groupe') + nAct('#/groupe', 'Ouvrir Groupe', '');
const NG_PLAY = new Set(['surah', 'verse', 'juz', 'playlist', 'favs', 'resume', 'reciter', 'short', 'adhkar', 'travel', 'restart', 'ask', 'nextRec']);
async function ngQa(cmd) { closeNour(); await qaRun(cmd); if (NG_PLAY.has(cmd.act) && route.name !== 'ecoute' && route.name !== 'play') location.hash = '#/ecoute'; }
function ngHelp() {
  const ex = [['Coran', ['Mets sourate Maryam', 'Mets Al-Kahf par Mishary', 'Pause', 'Sourate suivante', 'Arrête-toi à la fin de la sourate', 'Ouvre la sourate Yâ-Sîn', 'Reprends ma lecture', 'Cherche dans le Coran patience', 'Mode voiture']],
    ['Adhkar et dhikr', ['Adhkar du matin', 'Adhkar du soir en voiture', 'Tasbih istighfar', 'Mets la roqya']],
    ['Omra', ['Commence ma omra', 'Fais un tawaf', 'Va à la porte 79', 'Porte la plus proche', 'Visite de Médine', 'Ma checklist', 'Enregistre mon hôtel', 'Ramène-moi à l’hôtel', 'Je suis perdu']],
    ['Groupe', ['Dis au groupe qu’on se retrouve à la porte 79', 'Envoie ma position au groupe', 'Fais l’appel', 'Fixe un rendez-vous', 'Où sont les autres', 'Ouvre le groupe Famille']],
    ['Et aussi', ['Traduis où sont les toilettes en arabe', 'Cherche un hadith sur la patience', 'Les 99 noms', 'Quiz', 'Change la voix de Nour', 'Active les rappels', 'Partage Nour']]];
  return `<p class="nlead">Voici ce que je fais pour toi, à l’écrit ou à la voix :</p>${ex.map(([t, L]) => `<div class="nghelp"><span class="kicker">${t}</span><div>${L.map((x) => `<button class="nchip" data-ask="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`).join('')}`;
}
async function askNour() {
  const panel = document.getElementById('nour'); const q0 = panel.querySelector('#nq').value.trim(); if (!q0) return;
  panel.querySelector('#nq').value = '';
  NOUR_LOG.push(`<div class="nme">${esc(q0)}</div>`);
  if (!/[\u0600-\u06ff]/.test(q0)) { let g = null; try { g = await nourGesture(q0); } catch (e) { console.error(e); }
    if (g) { NOUR_LOG.push(`<div class="nans nges">${g.html}</div>`); drawNour(); NOUR_VOICE = 0; if (g.run) { await ngWait(null, 350); await g.run(); } return; } }
  let q = nfix(q0).replace(/\bsa\s?['’‘ʿ]?\s?[iïy]\b|\bsaï\b/gi, 'sai safa marwa').replace(/\b[ou]mrah?\b/gi, 'omra').replace(/\bt[ao]{1,2}waf\b/gi, 'tawaf');
  let it;
  const ar = /[\u0600-\u06ff]/.test(q0);
  const cx = !ar && nourContext(q);
  if (cx) { q = cx.q; it = cx.it; } else it = ar ? { type: 'arabic' } : NI_NOW.test(nrm(q)) && !HAD_Q.test(nrm(q)) ? { type: 'now' } : nourIntent(q);
  NOUR_LOG.push('<div class="nans" id="nwait"><span class="ndots"><i></i><i></i><i></i></span></div>'); drawNour();
  let out; try { out = await nourHandle(q, it); } catch (e) { out = { warn: 'Petite erreur de mon côté, réessaie autrement.' }; console.error(e); }
  NOUR_LOG.pop();
  if (!['greet', 'fatwa', 'now', 'arabic'].includes(it.type)) NOUR_CTX = { q, it, page: it.page || 0 };
  const online = aiOK() && navigator.onLine;
  if (out.warn) NOUR_LOG.push(`<div class="nwarn">${esc(out.warn)}</div>`);
  if (out.html) NOUR_LOG.push(`<div class="nans" data-it="${it.type}">${cx && cx.more ? '<p class="nlead" style="opacity:.75">Encore :</p>' : ''}${out.html}${['greet'].includes(it.type) ? '' : '<button class="nsay" aria-label="Écouter la réponse">🔊 Écouter</button>'}</div>`);
  if (!out.html && !out.warn) NOUR_LOG.push(`<div class="nwarn">Je ne trouve pas de texte sourcé sur ce sujet dans l’appli.${online ? ' Je cherche par le sens…' : ' Essaie avec d’autres mots, ou pose la question à un savant de confiance.'}</div>`);
  drawNour(); applyShow();
  if (online && out.online) {
    if (['merit', 'hadith', 'quran'].includes(out.online) || !out.html) await semOnline(q, out.online === 'open' ? 'all' : out.online);
    else await onlineAsk(q, null);
  }
  if (NOUR_VOICE && Date.now() - NOUR_VOICE < 60000) { NOUR_VOICE = 0; setTimeout(() => { const bs = document.querySelectorAll('#nbody .nsay'); const b = bs[bs.length - 1]; if (b && !b.classList.contains('on')) b.click(); }, 350); }
}
let NOUR_VOICE = 0;


/* ---------- Nour et les recueils de hadiths ---------- */
const HQSTOP = new Set('pendant durant lors avant apres faire fait comme hadith hadiths hadis prophete prophète messager allah dit dire disait parle parler propos sujet concernant quoi quel quels quelle quelles que qui est sont dans sur pour les des une un donne donner montre montrer cherche trouve explique expliquer explication sens veut signifie islam religion sunna sunnah authentique'.split(' '));
const HSYN = [['omra', "[`'’‘ʿ]?[uoU]mr(?:a|ah)(?![\\p{L}])"], ['umra', "[`'’‘ʿ]?[uoU]mr(?:a|ah)(?![\\p{L}])"], ['hajj', '(?:[hH][aâ]d?jj?|p[eè]lerinage)'], ['pelerin', '(?:[hH][aâ]d?jj?|p[eè]lerin)'],
  ['prier', '(?:pri[eè]re|prier|pri[ea]i|sal[aâ]t)'], ['priere', '(?:pri[eè]re|prier|sal[aâ]t)'], ['jeun', '(?:je[uû]n(?:e|er|ent|ait|eur)|sawm|siy[aâ]m)'], ['ramadan', 'rama[dḍ][aâ]n'],
  ['aumon', '(?:aum[oô]ne|sadaq|charit)'], ['sadaq', '(?:aum[oô]ne|sadaq)'], ['zakat', 'zak[aâ]t'], ['coran', '(?:coran|qur.?[aâ]n)'], ['ablution', '(?:ablution|wu[dḍ][uû])'],
  ['mosque', 'mosqu[eé]e'], ['vendredi', '(?:vendredi|jumu.?a)'], ['parent', '(?:parents|p[eè]re et (?:sa |ta )?m[eè]re|bont[ée] envers (?:sa |ta )?m[eè]re)'], ['colere', 'col[eè]re'], ['patien', 'patien'], ['dhikr', '(?:dhikr|se souvien\\w* d.Allah|rappel\\w* d.Allah|mentionn\\w* Allah|glorifi|sub[hḥ][aâ]n)'],
  ['tawaf', '(?:taw[aâ]f|circumambul|tour(?:s|n[eé]))'], ['kaaba', "(?:ka.?ba|maison d'Allah)"], ['zamzam', 'zamzam'], ['medine', 'm[eé]dine'], ['nuit', 'nuit'], ['lectur', '(?:r[ée]cit|lire|lit|lu|lecture)'], ['lire', '(?:r[ée]cit|lire|lit|lecture)'], ['recit', '(?:r[ée]cit|lire|lecture)'], ['groupe', '(?:groupe|collective|en commun|assembl)'], ['sourat', 's[oû]u?rate?'],
  ['repent', '(?:repent|pardon)'], ['pardon', '(?:pardon|repent|istighf)'], ['malad', 'malad'], ['mort', '(?:mort|d[eé]c[eè]d|d[eé]funt)'], ['mariage', '(?:mari[ae]|[eé]pous)'], ['enfant', 'enfant'], ['voisin', 'voisin'], ['sourire', 'sourire'], ['salam', '(?:salam|salut)']];
const HMERIT = /(r[ée]compense|expi|efface|pardonn|paradis|p[ée]ch[ée]s|vaut mieux|[ée]quivau|[ée]quival|r[ée]tribution|degr[ée]s|bonnes? actions?|aim[ée]e? (?:d'|par )?Allah|l.enfer|m[ée]rite|tomb(?:e|ent) comme|b[ée]ni|gu[ée]ri)/i;
const MERIT_Q = /\b(r[ée]compenses?|m[ée]rites?|vertus?|bienfaits?|avantages?|fadl|fad[aâ].?il|r[ée]tributions?|interet|int[ée]r[êe]ts?|pourquoi (?:faire|on fait|faut)|que gagne|qu.est.ce qu.on gagne|gagner|valeur|importance|bienfait)\b/i;
const HOWTO_Q = /\b(comment|etapes?|[ée]tapes?|deroul|d[ée]roul|proced|proc[ée]d|que faire|quoi faire|ou est|o[uù] (?:est|se|trouv)|quand|guide|pas a pas)\b/i;
const DUA_Q = /\b(dou?aa?s?|du.?a|invocations?|invoquer|que dire|quoi dire|formules?|adhkar|dhikr)\b/i;
const HAD_Q = /\b(hadiths?|hadis|sunna)\b/i;
const DUA_ALIAS = [[/\b(mal|douleur|malad\w*|souffr\w*|hopital)\b/, /malad|douleur|mal |souffr|gueri|visite/], [/triste|souci|angoiss|deprim|stress/, /souci|tristesse|angoisse/], [/\bpeur\b|crain|effray/, /peur|frayeur|crain|effroi/], [/tawaf|tour/, /pierre noire|yemenite|tawaf|kaaba/], [/sa.?i\b|safa|marwa/, /safa|marwa/], [/talbiy|ihram/, /talbiy|ihram/], [/arafa/, /arafa/], [/zamzam/, /zamzam/]];
const APP_LINKS = [
  [/perdu|perd[su]?\b|perdre|egare|retrouv|foule|separe|plus (?:la|le) voir|hotel|porte|rentrer|parking/, '#/porte', 'Me repérer', 'La carte 3D, tes lieux enregistrés, la flèche vers l’hôtel ou la porte, et « Je suis perdu » avec une photo'],
  [/tradui|langue|parler (?:arabe|anglais)|comprend|interpret|chauffeur|taxi/, '#/traduire', 'Traduire', 'Parle en français, la phrase est traduite et lue à voix haute dans sa langue'],
  [/medine|rawda|rawdah|quba|baqi|uhud|ohod|nabawi|mosquee du prophete|tombe du prophete/, '#/omra/run?m=m', 'Ma visite à Médine', 'Mosquée du Prophète ﷺ, Rawdah, salam, Quba, Baqî‘, Uhud, étape par étape'],
  [/heure.{0,6}priere|horaire|adhan|qibla/, '#/prieres', 'Heures de prière', 'Calculées là où tu es, avec la qibla'],
  [/checklist|valise|bagage|avant (?:le |de )?depart|oublier|preparer|emporter|prendre avec moi|mes affaires/, '#/depart', 'Avant le départ', 'La checklist : papiers, ihram, fauteuil, téléphone, et ce que Nour doit avoir téléchargé'],
];
const HWORDS = new Set('recompense recompenses merite merites vertu vertus bienfait bienfaits avantage avantages fadl retribution interet valeur importance gagne gagner pourquoi faire comment etape etapes guide'.split(' '));
function hadDedupe(list, k) {
  const sig = (t) => { const m = t.indexOf('«'); const s = norm2(m >= 0 ? t.slice(m) : t).split(/[^a-z]+/).filter((w) => w.length > 3); return new Set(s); };
  const out = []; const sigs = [];
  for (const h of list) { const s = sig(h.d.h[h.i][3] || ''); if (sigs.some((o) => { let n = 0; for (const w of s) if (o.has(w)) n++; return n / Math.max(1, Math.min(s.size, o.size)) > 0.62; })) continue; out.push(h); sigs.push(s); if (out.length >= k) break; }
  return out;
}
async function hadFind(q, limit = 4, opt = {}) {
  const have = await hadHave(); if (!have.size) return null; const HE = (await heMap()) || {};
  let groups = opt.groups || semGroups(q);
  if (opt.merit) groups = groups.filter((g) => !g.every((w) => /^(recompens|merit|vertu|bienfait|avantage)/.test(w)));
  if (!groups.length) return { hits: [], ws: [] };
  const ws = groups.map((g) => g[0].replace(/\$$/, ''));
  const rx = groups.map((g) => grpRx(g)); const rxg = groups.map((g) => grpRx(g, 'giu'));
  const alts = opt.any ? groups.flat().map((w) => grpRx([w])) : null;
  const need = opt.any ? 1 : groups.length >= 3 ? groups.length - 1 : groups.length; let hits = [];
  for (const [bi, b] of HORDER.entries()) {
    if (!have.has(b)) continue; const d = await hadBook(b); if (!d) continue;
    for (let i = 0; i < d.h.length; i++) {
      const x = d.h[i]; const t = x[3] || ''; if (!t) continue; let m = 0; for (const r of rx) if (r.test(t)) m++;
      if (m >= need) {
        const g = x[4] || 'Authentique'; if (/faible|invent/i.test(g)) continue; let occ = 0; for (const r of rxg) { r.lastIndex = 0; occ += Math.min(4, (t.match(r) || []).length); }
        const qs = t.search(/(?:a dit|disait|a déclaré)\s*:/); const mer = opt.merit && HMERIT.test(qs >= 0 ? t.slice(qs) : ''); const he = HE[`${b}:${Math.floor(x[0])}`] ? 14 : 0;
        const q0 = t.search(/a dit\s*:?\s*[«“"]/); const qt = q0 >= 0 ? t.slice(q0) : ''; let inQ = 0; for (const r of rx) if (qt && r.test(qt)) inQ++;
        let near = 0; if (mer) { const mm = t.match(HMERIT); const mi = t.indexOf(mm[0]); for (const r of rxg) { r.lastIndex = 0; let z; while ((z = r.exec(t))) { if (Math.abs(z.index - mi) < 110) { near = 8; break; } } if (near) break; } }
        const al = alts ? alts.filter((r) => r.test(t)).length * 6 : 0;
        hits.push({ d, i, mer, near, s: m * 10 + al + Math.min(occ, 3) * 2 + (700 * occ) / t.length - bi * 1.5 - Math.min(t.length, 3000) / (opt.merit ? 90 : 130) + (mer ? 14 : 0) + near + he + inQ * 3 + (/^.{0,140}?(?:Messager d.Allah|Proph[eè]te)\s*(?:\(ﷺ\)|ﷺ)?\s*a dit\s*:?\s*[«“"]/.test(t) ? 7 : 0) });
      }
    }
  }
  if (opt.merit) hits = hits.filter((h) => h.mer && h.near);
  hits.sort((x, y) => y.s - x.s);
  return { hits: hadDedupe(hits.slice(0, 60), limit), total: hits.length, ws, rx: groups.map((g) => new RegExp(grpRx(g).source + '[\\p{L}]*', 'giu')) };
}
const hadRefTxt = (d, i) => `${HSHORT[d.b]} n° ${hNum(d.h[i][0])}`;
const hadExcerpt = (d, i) => { const x = d.h[i]; const g = x[4] || (['bukhari', 'muslim'].includes(d.b) ? 'Authentique' : ''); return `Hadith — ${hadRefTxt(d, i)}${g ? ` (${g})` : ''}, livre « ${d.s[x[1]]} » : ${(x[3] || x[2]).slice(0, 1500)}`; };
const HE_CACHE = 'nour-hadeeth-v1'; let HEM = null;
async function heMap() {
  if (HEM) return HEM;
  try { const c = await caches.open(HE_CACHE); const r = await c.match('/hemap'); if (r) HEM = await r.json(); } catch {}
  if (!HEM || !store.get('hemapT', 0) || Date.now() - store.get('hemapT', 0) > 7 * 864e5) {
    try { const r = await fetch(PUSH_URL + '/hemap'); if (r.ok) { const t = await r.text(); HEM = JSON.parse(t); store.set('hemapT', Date.now()); try { const c = await caches.open(HE_CACHE); await c.put('/hemap', new Response(t)); } catch {} } } catch {}
  }
  return HEM || {};
}
async function heGet(id, net = true) {
  try { const c = await caches.open(HE_CACHE); const r = await c.match(`/he/${id}`); if (r) return await r.json(); } catch {}
  if (!net) return null;
  const r = await fetch(`https://hadeethenc.com/api/v1/hadeeths/one/?language=fr&id=${id}`); if (!r.ok) throw new Error(r.status);
  const j = await r.json(); const keep = { id: j.id, title: j.title, hadeeth: j.hadeeth, attribution: j.attribution, grade: j.grade, explanation: j.explanation, hints: j.hints || [] };
  try { const c = await caches.open(HE_CACHE); await c.put(`/he/${id}`, new Response(JSON.stringify(keep))); } catch {}
  return keep;
}
async function nourHadith(b, n) {
  const M = await heMap(); const id = M[`${b}:${Math.floor(n)}`];
  if (!id) { sheet(`<span class="kicker" style="color:var(--gold)">Explication</span><h2 style="margin-top:6px">Pas d’explication savante pour ce hadith</h2><p class="muted" style="line-height:1.55">L’Encyclopédie HadeethEnc explique environ 1 800 hadiths parmi les plus connus ; celui-ci n’en fait pas partie. Nour ne rédige pas d’explication par lui-même, pour ne rien avancer sans source.</p>`); return; }
  sheet(`<div id="hesh"><span class="kicker" style="color:var(--gold)">Explication</span><p class="muted">Chargement…</p></div>`);
  let x; try { x = await heGet(id, navigator.onLine); } catch { x = null; }
  const box = document.getElementById('hesh'); if (!box) return;
  if (!x) { box.innerHTML = `<span class="kicker" style="color:var(--gold)">Explication</span><h2 style="margin-top:6px">Il faut internet une première fois</h2><p class="muted">Connecte-toi pour afficher l’explication, ou télécharge toutes les explications depuis « Recueils de hadiths » pour les avoir hors ligne.</p>`; return; }
  const para = (t) => esc(t || '').split(/\n+/).filter((s) => s.trim()).map((s) => `<p>${s}</p>`).join('');
  box.innerHTML = `<span class="kicker" style="color:var(--gold)">Explication des savants · HadeethEnc</span><h2 class="hetitle">${esc(x.title || '')}</h2>
    <div class="hsrc hehad">${para(x.hadeeth)}<span>${esc(x.attribution || '')}${x.grade ? ` · ${esc(x.grade)}` : ''}</span></div>
    <h3 class="heh">L’explication</h3><div class="hetx">${para(x.explanation)}</div>
    ${x.hints && x.hints.length ? `<h3 class="heh">Les enseignements du hadith</h3><ul class="hehints">${x.hints.map((h) => `<li>${esc(h.trim())}</li>`).join('')}</ul>` : ''}
    <p class="muted hesrc">Source : Encyclopédie des paroles prophétiques traduites (HadeethEnc.com), explication rédigée et relue par des savants. Texte reproduit sans modification.</p>`;
}
async function heDownloadAll(btn) {
  const M = await heMap(); const ids = [...new Set(Object.values(M))]; let k = 0, done = 0;
  const set = () => { if (btn) btn.querySelector('span').textContent = `Explications : ${done} / ${ids.length}…`; };
  const work = async () => { while (k < ids.length) { const id = ids[k++]; try { await heGet(id, true); } catch {} done++; if (done % 20 === 0) set(); } };
  set(); await Promise.all(Array.from({ length: 6 }, work)); store.set('heAll', 1); return true;
}

/* ---------- assistant Nour en ligne (Claude, clé API stockée sur le téléphone) ---------- */
const AI_MODELS = ['claude-sonnet-5-5', 'claude-sonnet-4-5'];
const gAiG = () => { try { const me = store.get('grp', null); if (!me) return null; const c = store.get('grp.cache', null); if (c && c.group && c.group.ai) return me; return (store.get('grps', null) || []).find((x) => { const k = store.get('grp.c.' + x.gid, null); return x.gid !== me.gid && k && k.group && k.group.ai; }) || null; } catch { return null; } };
const gAi = () => !!gAiG();
const aiOK = () => !!(S.key || gAi());
const AI_SYS = `Tu es Nour, l'assistant d'une application musulmane sunnite francophone. Tu réponds à un pèlerin pendant sa omra.
Règles absolues :
1. Tu réponds UNIQUEMENT à partir des EXTRAITS fournis (textes de l'application : Coran, hadiths avec leurs références et leur degré d'authenticité, étapes de la omra, roqya légiférée). Un hadith jugé faible ne sert jamais de preuve. Tu n'ajoutes aucune information extérieure.
2. Tu n'inventes jamais un verset, un hadith, une référence, un nombre de répétitions ou une récompense. Tu ne reformules pas un hadith en lui ajoutant un sens.
3. Après chaque affirmation, tu cites l'extrait entre crochets, par exemple [3].
4. Si les extraits ne permettent pas de répondre, tu écris exactement : « Je n'ai pas de texte sourcé dans l'appli sur ce point. Pose la question à un savant de confiance. » puis rien d'autre.
5. Tu ne donnes aucun avis juridique (licite, illicite, obligatoire, valide…) qui ne figure pas mot pour mot dans un extrait ; sinon tu renvoies vers un savant.
6. Français simple et chaleureux, phrases courtes, 150 mots au maximum. Si une doua est utile, recopie sa phonétique exactement telle qu'elle figure dans l'extrait.`;
let CORPUS = null;
async function corpus() {
  if (CORPUS) return CORPUS;
  const [H, Dd, O, R, T] = await Promise.all([hisn(), deeds(), omraData(), roqya(), tasLib()]);
  const C = [];
  for (const it of H.items) C.push({ k: 'd' + it.id, c: it.c, x: `Doua — ${H.chap.get(it.c).t}. Phonétique : ${it.ph}. Sens : ${it.fr}.${it.n > 1 ? ` À dire ${it.n} fois.` : ''}${it.mr ? ` Mérite : ${it.mr}` : ''}${it.note ? ` Note : ${it.note}` : ''} Source : ${it.ref}` });
  for (const d of Dd.deeds) C.push({ k: 'a' + d.id, cat: d.c, x: `Bonne action — ${d.t}. ${d.s.map((z) => `${z.fr} (${z.r})`).join(' ')}` });
  const flat = (o) => (typeof o === 'string' ? o : Array.isArray(o) ? o.map(flat).join(' ') : o && typeof o === 'object' ? Object.entries(o).filter(([k]) => !['ar', 'au', 'dots', 'next', 'done', 'end'].includes(k)).map(([, v]) => flat(v)).join(' ') : '');
  (O.faq || []).forEach((f, i) => C.push({ k: 'of' + i, om: 1, t: f.q, x: `Omra, question pratique — ${f.q} ${f.r} Source : ${f.s}` }));
  for (const m of ['o', 't']) (O[m] || []).forEach((st, i) => C.push({ k: `o${m}${i}`, om: 1, m, i, t: `${st.st || ''} · ${st.t || ''}`, x: `Omra${m === 't' ? ' (version courte)' : ''}, étape ${i + 1} — ${flat(st)}` }));
  for (const [sec, v] of Object.entries(R)) (Array.isArray(v) ? v : [v]).forEach((z, i) => C.push({ k: `r${sec}${i}`, rq: 1, sec, t: z.t || 'Roqya', x: `Roqya (${sec}) — ${flat(z)}` }));
  for (const t of T) C.push({ k: 't' + t.k, tk: t.k, t: t.t, x: `Tasbih — ${t.t}. ${t.steps.map((z) => `${z[0]} (${z[1]})${z[2] ? ` ×${z[2]}` : ''}`).join(' ; ')}. Source : ${t.src}. ${t.hfr}` });
  CORPUS = C; return C;
}
async function retrieve(q, raw = false) {
  const C = await corpus(); const terms = expand(q); const nq = ' ' + norm2(q) + ' ';
  const chs = new Set(), cats = new Set();
  for (const [rx, c, k] of INTENTS) if (rx.test(nq)) { c.forEach((x) => chs.add(x)); k.forEach((x) => cats.add(x)); }
  const om = /omra|tawaf|kaaba|safa|marwa|zamzam|ihram|maqam|ibrahim|pierre noire|rak.?at|tour|sa.?y|cheveux|rasage|fauteuil/.test(nq);
  const rq = /roqya|ruqya|sihr|sorcel|oeil|envie|djinn|possession|mauvais/.test(nq);
  const r = C.map((c) => ({ c, s: score(c.x, terms) + (chs.has(c.c) ? 6 : 0) + (cats.has(c.cat) ? 4 : 0) + (om && c.om ? 5 : 0) + (rq && c.rq ? 5 : 0) }))
    .filter((z) => z.s > 2).sort((a, b) => b.s - a.s);
  if (raw) return r;
  const out = []; let len = 0;
  for (const z of r) { const t = z.c.x.slice(0, 1400); if (len + t.length > 9000 || out.length >= 12) break; out.push(t); len += t.length; }
  return out;
}
async function callClaude(system, user, maxTokens = 700) {
  let last = ''; const viaG = !S.key && gAi();
  for (const model of AI_MODELS) {
    let res;
    try {
      res = viaG ? await fetch(PUSH_URL + '/g/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...gAuthOf(gAiG()), model, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] }) })
      : await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': S.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] }),
      });
    } catch { throw new Error('Pas de connexion internet'); }
    if (viaG && !res.ok) { const j = await res.clone().json().catch(() => ({})); if (j.err === 'quota') throw new Error('Tu as posé tes 20 questions du jour. Nour hors ligne reste disponible, et ça repart demain.'); if (j.err === 'off' || j.err === 'auth') { const c = store.get('grp.cache', null); if (c) { c.group.ai = false; store.set('grp.cache', c); } throw new Error('Le groupe n’offre plus Nour en ligne'); } }
    if (res.ok) { const j = await res.json(); return (j.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim(); }
    const j = await res.json().catch(() => ({})); last = j.error?.message || `Erreur ${res.status}`;
    if (res.status === 401) throw new Error('Clé refusée : vérifie-la dans les réglages');
    if (res.status === 429) throw new Error('Trop de demandes, réessaie dans une minute');
    if (/credit|billing/i.test(last)) throw new Error('Crédit épuisé sur la console Claude');
    if (!(res.status === 404 || /model/i.test(last))) break;
  }
  throw new Error(last || 'Réponse impossible');
}
function aiHtml(t, src) {
  let h = esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>');
  h = h.replace(/\[(\d+(?:\s*,\s*\d+)*)\]/g, (m, g) => g.split(/\s*,\s*/).map((n) => `<button class="ncite" data-n="${n}">${n}</button>`).join(''));
  return `<p>${h}</p>`;
}
let AI_SRC = {};
async function onlineAsk(q, had) {
  let ex = await retrieve(q);
  if (had && had.hits.length) ex = [...had.hits.slice(0, 4).map(({ d, i }) => hadExcerpt(d, i)), ...ex].slice(0, 12);
  if (!ex.length) return false;
  const id = 'ai' + Date.now(); AI_SRC[id] = ex;
  NOUR_LOG.push(`<div class="nai" id="${id}"><span class="kicker" style="color:var(--gold)">${NOUR_ICON(16)} La réponse de Nour</span><div class="naitx"><span class="ndots"><i></i><i></i><i></i></span></div></div>`);
  drawNour();
  let html;
  try {
    const user = `EXTRAITS :\n${ex.map((t, i) => `[${i + 1}] ${t}`).join('\n\n')}\n\nQUESTION : ${q}`;
    const t = await callClaude(AI_SYS, user);
    html = aiHtml(t) + `<small class="naifoot">Rédigé par l'IA à partir des ${ex.length} textes sourcés de l'appli. Touche un numéro pour voir le texte.</small><button class="nsay" aria-label="Écouter la réponse">🔊 Écouter</button>`;
  } catch (e) { html = `<p class="muted">${esc(e.message)}. Les textes sourcés ci-dessus restent valables.</p>`; }
  const i = NOUR_LOG.findIndex((x) => x.includes(`id="${id}"`));
  NOUR_LOG[i] = NOUR_LOG[i].replace(/<div class="naitx">[\s\S]*<\/div><\/div>$/, `<div class="naitx">${html}</div></div>`);
  if (!document.getElementById('nour').hidden) drawNour();
  return true;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('.ncite'); if (!b) return;
  const box = b.closest('.nai'); const ex = AI_SRC[box?.id]; const t = ex && ex[+b.dataset.n - 1]; if (!t) return;
  sheet(`<span class="kicker" style="color:var(--gold)">Texte ${b.dataset.n} cité par Nour</span><div class="hsrc" style="margin-top:10px"><p>${esc(t)}</p></div>`);
});

/* ---------- réglages ---------- */
let INSTALL_EVT = window.__bip || null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); INSTALL_EVT = e; if (document.querySelector('#sheet .ippanel')) installPop(true); homeInstall(); if (route.name === 'groupe') gDraw(); });
window.addEventListener('appinstalled', () => { INSTALL_EVT = null; store.set('grp.inst', 1); homeInstall(); if (route.name === 'groupe') gDraw(); });
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const NEW_HOST = 'nouromra.com';
const onOldHost = () => /github\.io$/.test(location.hostname);
async function moveGo() {
  const d = bakCollect(); d.hadKey = !!S.key;
  const url = `https://${NEW_HOST}/#move=${b64u(await zip(JSON.stringify(d)))}`; store.set('movedTo', Date.now()); location.href = url;
}
function afterMove() {
  const m = store.get('moved', null); if (!m || m.done) return;
  store.set('moved', { ...m, done: 1 }); const R = remPrefs(); const needN = R.on && pushOK() && Notification.permission !== 'granted';
  sheet(`<span class="kicker" style="color:var(--gold)">Bienvenue sur nouromra.com</span><h2 style="margin-top:6px">Tes données sont là</h2><p class="muted">Signets, réglages, progression et ton groupe ont suivi.${m.key ? ' Pour ta sécurité, ta clé Claude n’a pas été transférée : recolle-la dans Réglages.' : ''}</p>
    ${needN ? '<button class="bigbtn" id="mvn">Réactiver les notifications</button>' : ''}${INSTALL_EVT ? '<button class="act" id="mvi" style="margin-top:8px">Installer Nour sur l’écran d’accueil</button>' : ''}<button class="act" id="mvx" style="margin-top:8px">C’est noté</button>`, (pn) => {
    const n = pn.querySelector('#mvn'); if (n) n.onclick = async () => { const p = await Notification.requestPermission(); if (p === 'granted') { try { await pushSync({ force: true }); toast('Notifications réactivées'); } catch { toast('Réessaie dans Réglages'); } } closeSheet(); };
    const i = pn.querySelector('#mvi'); if (i) i.onclick = async () => { INSTALL_EVT.prompt(); await INSTALL_EVT.userChoice; INSTALL_EVT = null; closeSheet(); };
    pn.querySelector('#mvx').onclick = closeSheet;
  });
}
function installPop(force) {
  if (navigator.webdriver && !force) return;
  if (isStandalone() || onOldHost() || (!force && (store.get('instpop', 0) > Date.now() || store.get('moved', null) && !store.get('moved', {}).done))) return;
  if (!force && route.name !== 'home') return;
  if (!force && !$('#sheet').hidden) { installPop.n = (installPop.n || 0) + 1; if (installPop.n < 40) { clearTimeout(installPop.t); installPop.t = setTimeout(() => installPop(), 1500); } return; }
  installPop.n = 0;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const steps = ios
    ? `<div class="ipsteps"><div><i>1</i><span>Touche <b>Partager</b> <span class="ipk">⎙</span> en bas de Safari</span></div><div><i>2</i><span>Choisis <b>« Sur l’écran d’accueil »</b></span></div></div>`
    : /SamsungBrowser/.test(navigator.userAgent) ? `<div class="ipsteps"><div><i>1</i><span>Touche <b>☰</b> en bas à droite</span></div><div><i>2</i><span>Choisis <b>« Ajouter la page à »</b>, puis <b>« Écran d’accueil »</b></span></div></div>`
    : `<div class="ipsteps"><div><i>1</i><span>Touche <b>⋮</b> en haut à droite de Chrome</span></div><div><i>2</i><span>Choisis <b>« Installer l’application »</b> ou « Ajouter à l’écran d’accueil »</span></div></div>`;
  sheet(`<div class="ipop"><div class="ipico"><i class="iphalo"></i>${NOUR_ICON(52)}</div>
    <h2>Installe Nour</h2><p class="muted">Une vraie appli sur ton écran d’accueil, en un toucher.</p>
    <div class="ipben"><div><span>📴</span><b>Marche sans internet</b></div><div><span>🔔</span><b>Rappels et messages du groupe</b></div><div><span>⚡</span><b>S’ouvre en plein écran, plus vite</b></div></div>
    <div id="ipsteps" hidden>${steps}</div><button class="bigbtn ipgo" id="ipgo">Installer Nour</button><button class="ghost" id="iplater" style="display:block;margin:4px auto 0">Plus tard</button></div>`, (pn) => {
    const go = pn.querySelector('#ipgo'); if (go) go.onclick = async () => { INSTALL_EVT = INSTALL_EVT || window.__bip; if (!INSTALL_EVT) { const st = pn.querySelector('#ipsteps'); st.hidden = false; st.classList.add('flash'); buzz([20, 40, 20]); go.textContent = 'Suis ces 2 étapes'; if (!ios && !/SamsungBrowser/.test(navigator.userAgent)) document.body.classList.add('iparrow'); setTimeout(() => document.body.classList.remove('iparrow'), 6000); return; } INSTALL_EVT.prompt(); const c = await INSTALL_EVT.userChoice; INSTALL_EVT = null; closeSheet(); if (c.outcome !== 'accepted') store.set('instpop', Date.now() + 2 * 864e5); homeInstall(); };
    pn.querySelector('#iplater').onclick = () => { store.set('instpop', Date.now() + 2 * 864e5); closeSheet(); };
    pn.querySelector('.ipop').addEventListener('click', (e) => { if (!e.target.closest('button')) go.click(); });
  });
  $('#sheet .panel').classList.add('ippanel');
}
function homeInstall() {

  const b = document.getElementById('hinstall'); if (!b) return;
  if (onOldHost()) {
    const done = store.get('movedTo', 0);
    b.innerHTML = `<div class="instcard mvcard"><span class="lico">${NOUR_ICON(22)}</span><span style="flex:1;min-width:0"><b>${done ? 'Nour est sur nouromra.com' : 'Nour déménage sur nouromra.com'}</b><small>${done ? 'Ouvre la nouvelle adresse, puis installe-la' : 'Un toucher : tes signets, réglages et ton groupe suivent'}</small></span><button class="lbtn" id="mvgo">${done ? 'Ouvrir' : 'Passer'}</button></div>`;
    $('#mvgo').onclick = () => (done ? (location.href = `https://${NEW_HOST}/`) : moveGo());
    return;
  }
  afterMove();
  if (isStandalone() || store.get('noinstall')) { b.innerHTML = ''; return; }
  clearTimeout(homeInstall.t); homeInstall.t = setTimeout(() => installPop(), 1500);
  b.innerHTML = `<div class="instcard"><span class="lico">${'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>'}</span><span style="flex:1;min-width:0"><b>Installe Nour sur ton téléphone</b><small>${INSTALL_EVT ? 'Une icône sur ton écran d’accueil, sans internet' : 'Menu ⋮ de Chrome, puis « Installer l’application »'}</small></span>${INSTALL_EVT ? '<button class="lbtn" id="instgo">Installer</button>' : ''}<button class="instx" id="instx" aria-label="Masquer">✕</button></div>`;
  const g = document.getElementById('instgo'); if (g) g.onclick = async () => { INSTALL_EVT.prompt(); await INSTALL_EVT.userChoice; INSTALL_EVT = null; homeInstall(); };
  const card = b.querySelector('.instcard'); if (card) card.onclick = (e) => { if (!e.target.closest('button')) installPop(true); };
  document.getElementById('instx').onclick = () => { store.set('noinstall', 1); homeInstall(); };
}
async function audioCount() { return (await audioIndex()).total; }
/* ---------- rappels (notifications) ---------- */
const PUSH_URL = 'https://nour-push.h-bilal.workers.dev';
const VAPID_PUB = 'BAFSxgkIJn5IS7DGF0XehhOAzEpyENY5mp0aCvLwO5cS4z-1J0NBMEavUTnRiIz_iHAfeUaX4_4beYOPY2YeQ30';
const remPrefs = () => ({ matin: true, soir: true, coran: '20:30', conseil: '12:30', fajr: true, midi: true, dodo: '22:30', ...(S.rem || {}) });
const pushOK = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
function pushId() { let id = store.get('pushid', null); if (!id) { id = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join(''); store.set('pushid', id); } return id; }
function b64uBytes(s) { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)); return Uint8Array.from(b, (c) => c.charCodeAt(0)); }
async function pushSync(opts = {}) {
  const R = remPrefs(); if (!R.on || !pushOK() || Notification.permission !== 'granted') return false;
  const day = new Date().toDateString(); const pos = store.get('pos', null);
  const sig = JSON.stringify([R, pos && [pos.lat.toFixed(1), pos.lng.toFixed(1)], S.ptm, !!S.hanafi, day]);
  if (!opts.force && store.get('pushsig', '') === sig) return true;
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(VAPID_PUB) });
  const id = pushId();
  try { const c = await caches.open('nour-push-cfg'); await c.put('/push-cfg', new Response(JSON.stringify({ id, base: PUSH_URL }), { headers: { 'content-type': 'application/json' } })); } catch {}
  const body = { id, sub: sub.toJSON(), tz: Intl.DateTimeFormat().resolvedOptions().timeZone, method: pos ? S.ptm || autoMethod(pos) : S.ptm || 'mwl', hanafi: !!S.hanafi,
    prefs: { matin: !!R.matin, soir: !!R.soir, coran: R.coranOn === false ? '' : R.coran, conseil: R.conseilOn === false ? '' : R.conseil, pr: R.pr || 0, fajr: R.fajr !== false, midi: R.midi !== false, dodo: R.dodoOn === false ? false : R.dodo } };
  if (pos) { body.lat = pos.lat; body.lng = pos.lng; }
  const r = await fetch(PUSH_URL + '/subscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('serveur ' + r.status);
  store.set('pushsig', sig); return true;
}
async function pushOff() {
  S.rem = { ...remPrefs(), on: false }; save(); store.set('pushsig', '');
  try { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription(); if (sub) await sub.unsubscribe(); } catch {}
  try { await fetch(PUSH_URL + '/unsubscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: pushId() }) }); } catch {}
}
function remSection() {
  if (!pushOK()) return `<section class="rset"><h3>${IC.bell} Rappels</h3><p class="muted">Ce navigateur ne permet pas les rappels. Installe Nour depuis Chrome (menu ⋮, « Installer l’application ») puis reviens ici.</p></section>`;
  const R = remPrefs(); const den = Notification.permission === 'denied';
  const row = (k, t, sub, time) => `<div class="remrow"><label class="remsw"><input type="checkbox" data-rk="${k}" ${(time ? R[k + 'On'] !== false : R[k]) ? 'checked' : ''}><i></i></label><span class="remt"><b>${t}</b><small class="muted">${sub}</small></span>${time ? `<input type="time" class="remtime" data-rt="${k}" value="${R[k]}">` : ''}</div>`;
  return `<section class="rset" id="remset"><h3>${IC.bell} Rappels</h3>
    ${R.on && Notification.permission === 'granted' ? `<div class="keyok"><span>✓ Rappels activés</span></div>
      <p class="remsec">Ta journée, sans en faire trop : 5 rappels au plus</p>
      ${row('fajr', 'Fajr, jusqu’à ce que tu pries', 'À l’heure, 15 min après, puis 20 min avant le lever. « J’ai prié » arrête tout')}
      ${row('matin', 'Adhkar du matin', '15 min après Fajr, selon l’endroit où tu es')}
      ${row('soir', 'Adhkar du soir', '15 min après le ‘Asr')}
      <div class="remrow rempr"><label class="remsw"><input type="checkbox" id="remprc" ${R.pr ? 'checked' : ''}><i></i></label><span class="remt"><b>Avant chaque prière</b><small class="muted">Les 5 prières, calculées là où tu es</small></span></div>
      ${R.pr ? `<div class="remchips" role="radiogroup" aria-label="Combien de temps avant">${[10, 15, 20, 30, 45].map((n) => `<button role="radio" aria-checked="${R.pr === n}" data-pr="${n}" class="${R.pr === n ? 'on' : ''}">${n}<small>min</small></button>`).join('')}</div>` : ''}
      ${row('midi', 'Une parole, une récompense', 'L’après-midi : un dhikr léger et son mérite, avec sa source')}
      ${row('dodo', 'Avant de dormir', 'Une sunna du coucher, et l’heure de Fajr pour ton réveil', true)}
      ${row('coran', 'Ma part de Coran', 'À l’heure de ton choix', true)}
      ${row('conseil', 'Une bonne action du jour', 'Une action sourcée pour gagner des hassanates', true)}
      <div class="rrow2"><button class="act" id="remtest">Envoyer un essai</button><button class="act" id="remoff" style="color:#ff9c7a">Désactiver</button></div>`
    : `<p class="muted">Un rappel discret pour les adhkar du matin et du soir (calés sur les heures de prière du lieu où tu es), ta part de Coran et une bonne action sourcée chaque jour.</p>
      ${den ? `<p class="muted" style="color:#ff9c7a">Les notifications sont bloquées pour Nour. Ouvre les réglages du téléphone : Applis, Nour, Notifications, puis autorise-les.</p>` : `<button class="act primary" id="remon" style="background:var(--gold);color:#14120c">${CHECK} Activer les rappels</button>`}`}
    <p class="muted" id="remmsg" style="font-size:13px"></p></section>`;
}
function remBind() {
  const m = (t, ok) => { const e = $('#remmsg'); if (e) { e.textContent = t; e.style.color = ok ? 'var(--green)' : ok === false ? '#ff9c7a' : ''; } };
  const on = $('#remon'); if (on) on.onclick = async () => {
    on.disabled = true; m('Autorise les notifications quand le téléphone te le demande…');
    try {
      if (!store.get('pos', null)) await getPos();
      const perm = await Notification.requestPermission(); if (perm !== 'granted') { m('Sans ton autorisation, Nour ne peut pas t’envoyer de rappels.', false); on.disabled = false; return; }
      S.rem = { ...remPrefs(), on: true }; save(); await pushSync({ force: true });
      await fetch(PUSH_URL + '/test', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: pushId() }) });
      await viewReglages(); toast('Rappels activés'); document.getElementById('remset')?.scrollIntoView({ block: 'center' });
    } catch (e) { m('Impossible d’activer : ' + (e.message || e) + '. Vérifie la connexion et réessaie.', false); on.disabled = false; }
  };
  const save2 = async () => { try { await pushSync({ force: true }); m('Enregistré', true); } catch { m('Pas de réseau : ce sera enregistré à la prochaine ouverture.', false); store.set('pushsig', ''); } };
  document.querySelectorAll('[data-rk]').forEach((c) => (c.onchange = () => { const k = c.dataset.rk; const R = remPrefs(); if (k === 'conseil' || k === 'coran' || k === 'dodo') R[k + 'On'] = c.checked; else R[k] = c.checked; S.rem = R; save(); save2(); }));
  document.querySelectorAll('[data-rt]').forEach((c) => (c.onchange = () => { if (!c.value) return; S.rem = { ...remPrefs(), [c.dataset.rt]: c.value }; save(); save2(); }));
  const prc = $('#remprc'); if (prc) prc.onchange = async () => { S.rem = { ...remPrefs(), pr: prc.checked ? (remPrefs().prLast || 15) : 0 }; save(); await save2(); await viewReglages(); document.getElementById('remset')?.scrollIntoView({ block: 'center' }); };
  document.querySelectorAll('[data-pr]').forEach((b) => (b.onclick = () => { const n = +b.dataset.pr; S.rem = { ...remPrefs(), pr: n, prLast: n }; save(); document.querySelectorAll('[data-pr]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); try { navigator.vibrate && navigator.vibrate(8); } catch {} save2(); }));
  const t = $('#remtest'); if (t) t.onclick = async () => { t.disabled = true; try { await pushSync({ force: true }); const r = await (await fetch(PUSH_URL + '/test', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: pushId() }) })).json(); m(r.ok ? 'Essai envoyé : la notification arrive dans quelques secondes.' : 'Le serveur n’a pas pu joindre ton téléphone. Touche Désactiver puis Activer.', !!r.ok); } catch { m('Pas de réseau pour l’instant.', false); } t.disabled = false; };
  const off = $('#remoff'); if (off) off.onclick = async () => { await pushOff(); await viewReglages(); toast('Rappels désactivés'); };
}

function homeRem() {
  const el = $('#hinstall'); if (!el || !pushOK() || remPrefs().on || store.get('remno', 0) > Date.now() || Notification.permission === 'denied') return;
  const box = document.createElement('div'); box.className = 'remcta';
  box.innerHTML = `<a href="#/reglages?r=1" class="remcl"><span class="remi">${IC.bell}</span><span style="flex:1;min-width:0"><b>Active tes rappels</b><small>Adhkar matin et soir, ta part de Coran, une bonne action par jour</small></span></a><button class="remx" aria-label="Plus tard">×</button>`;
  box.querySelector('.remx').onclick = () => { store.set('remno', Date.now() + 7 * 864e5); box.remove(); };
  el.after(box);
}
async function shareNour() {
  const url = 'https://nouromra.com/'; const text = '🌙 Nour : le Coran, les douas et la omra pas à pas. Sourcé, sans internet, sans pub. Installe-la en un toucher :';
  try { if (navigator.share) { await navigator.share({ title: 'Nour', text, url }); return; } } catch { return; }
  try { await navigator.clipboard.writeText(text + ' ' + url); toast('Lien copié : colle-le dans WhatsApp'); } catch { toast('nouromra.com'); }
}
async function viewReglages() {
  const ss = await surahs(); const totalV = ss.reduce((a, x) => a + x.v, 0);
  const rgCnt = async () => { let est = ''; try { const e = await navigator.storage.estimate(); est = `${(e.usage / 1e9).toFixed(2).replace('.', ',')} Go utilisés sur ${(e.quota / 1e9).toFixed(0)} Go disponibles`; } catch {} return { have: await audioCount(), tafN: await tafCount(), est }; };
  const cc = store.get('rg.cnt', null); let have, tafN, est;
  if (cc && !viewReglages.bg) {
    ({ have, tafN, est } = cc); viewReglages.bg = true;
    rgCnt().then((n) => { store.set('rg.cnt', n); if ((n.have !== have || n.tafN !== tafN || n.est !== est) && route.name === 'reglages') { const y = window.scrollY; viewReglages().then(() => window.scrollTo(0, y)); } }).catch(() => {}).finally(() => { setTimeout(() => { viewReglages.bg = false; }, 0); });
  } else { ({ have, tafN, est } = await rgCnt()); store.set('rg.cnt', { have, tafN, est }); }
  const masked = S.key ? `${S.key.slice(0, 10)}…${S.key.slice(-4)}` : '';
  $('#view').innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Réglages</h1><small class="muted">Tout reste sur ton téléphone</small></div><button class="rupd" id="rupd" aria-label="Mettre à jour Nour"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/></svg>Mettre à jour</button></div></div>
    <button class="shnour" id="shnour"><span class="shi">${NOUR_ICON(30)}</span><span class="sht"><b>Partager Nour</b><small>Envoie l’appli à un proche, en un toucher</small></span><span class="sha">↗</span></button>
    <section class="rset" id="goalset"><h3>🧭 Mon accueil</h3><p class="muted">L’accueil met en avant ce qui t’est utile maintenant. Tout reste accessible.</p>
      <div class="seg" style="grid-template-columns:repeat(3,1fr)">${WGOALS.map(([id, t]) => `<button data-sg="${id}" aria-selected="${(S.goal || 'jour') === id}">${t.replace('Je prépare ma omra', 'Je prépare').replace('Je suis en omra', 'En omra').replace('Ma pratique de chaque jour', 'Au quotidien')}</button>`).join('')}</div>
      <a class="ghost" href="#/bienvenue" style="display:block;text-align:center;margin-top:10px">Revoir la présentation</a><a class="ghost" href="#/explorer" style="display:block;text-align:center;margin-top:8px">Tout ce que fait Nour</a></section>
    <section class="rset" id="accset"><h3>♿ Accompagnement</h3><p class="muted">Si tu accompagnes une personne en fauteuil roulant, le guide de la omra, la checklist et le traducteur ajoutent les conseils pratiques (ascenseurs, couloirs, prière assise).</p><label class="trauto" style="margin-top:6px"><input type="checkbox" id="accin" ${S.acc ? 'checked' : ''}> J’accompagne une personne en fauteuil roulant</label></section>
    <section class="rset" id="voixset"><h3>🗣️ Voix de Nour</h3><div id="nvbox"></div><p class="muted" style="margin-top:12px">${S.nvk ? 'Voix du téléphone, utilisée sans réseau :' : 'La voix qui lit les réponses de Nour et les textes. Elle vient de ton téléphone : touche ▶ pour écouter, puis choisis.'}</p><div class="vlist" id="vlist"></div><p class="muted" style="font-size:12.5px">Pour plus de choix : Paramètres Android → Accessibilité → Synthèse vocale → moteur Google, voix « réseau ».</p></section>
    ${remSection()}
    <details class="radv" ${S.radvOpen ? 'open' : ''}><summary><b>Options avancées</b><small>Voix naturelle du traducteur, assistant Nour en ligne</small></summary>
    <section class="rset" id="azset"><h3>🎙️ Voix naturelle du traducteur</h3>
      <p class="muted">Avec une clé Microsoft Azure Speech (gratuite jusqu’à 500 000 caractères par mois), le traducteur parle avec de vraies voix d’homme très naturelles : Hamed en arabe, Henri en français, Guy en anglais… Sans clé, il utilise les voix du téléphone.</p>
      ${S.azKey ? `<div class="keyok"><span>✓ Voix naturelle activée (${esc(S.azReg || '')})</span></div><div class="rrow2"><button class="act" id="aztest">Écouter un essai</button><button class="act" id="azdel" style="color:#ff9c7a">Retirer la clé</button></div>`
      : `<input id="azkey" class="nomin" placeholder="Clé 1 de la ressource Speech" autocomplete="off" style="margin-bottom:8px"><input id="azreg" class="nomin" placeholder="Région, ex. westeurope" autocomplete="off" value="westeurope"><button class="act primary" id="azsave" style="margin-top:8px">Enregistrer et tester</button>`}
      <p class="muted" id="azmsg" style="font-size:13px"></p></section>
    <section class="rset">
      <h3>${NOUR_ICON(20)} Assistant en ligne</h3>
      <p class="muted">Avec ta clé, Nour explique en plus la réponse avec ses propres mots, en citant les textes de l'appli. Sans clé ou sans réseau, il répond hors ligne. Coût indicatif : 1 à 2 centimes par question.</p>
      ${!S.key && gAi() ? '<div class="keyok"><span>✓ Nour en ligne offert par ton groupe · 20 questions par jour</span></div>' : ''}
      ${S.key ? `<div class="keyok"><span>✓ Clé enregistrée</span><code>${esc(masked)}</code></div>
        <div class="rrow2"><button class="act" id="ktest">Tester la clé</button><button class="act" id="kdel" style="color:#ff9c7a">Supprimer</button></div>`
      : `<label class="flabel">Ta clé API Claude<input id="kin" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sk-ant-…"></label>
        <button class="act primary" id="ksave" style="background:var(--gold);color:#14120c">${CHECK} Enregistrer la clé</button>
        <p class="muted" style="font-size:12.5px">Où la trouver : console Claude, menu « Clés API ». Colle-la ici une seule fois.</p>`}
      <p class="muted" id="kmsg" style="font-size:13px"></p>
    </section>
    </details>
    <section class="rset">
      <h3>${I.dl} Audio du Coran hors ligne</h3>
      <button class="act" id="recpick" style="margin-top:4px">${I.play}<span style="flex:1;min-width:0"><b style="display:block">${esc(RECITERS[recK()].n)}</b><small class="muted" style="font-weight:500">Changer de récitateur</small></span></button>
      <p class="muted">Télécharge en wifi avant de partir : tout le Coran s'écoute ensuite sans réseau, même dans le Haram. Chaque récitateur se télécharge à part (1 à 2 Go).</p>
      <div class="prog"><i style="width:${(100 * Math.min(have, totalV)) / totalV}%"></i></div>
      <small class="muted" id="acount">${Math.min(have, totalV)} / ${totalV} versets disponibles${est ? ` · ${est}` : ''}</small>
      <button class="act primary" id="adl" ${have >= totalV ? 'disabled' : ''}>${I.dl}<span style="flex:1">${have >= totalV ? 'Tout le Coran est disponible' : have ? 'Continuer le téléchargement' : 'Tout télécharger'}</span></button>
      <div id="dlp" hidden><div class="prog"><i></i></div><small class="muted" id="dlt"></small></div>
      <p class="muted" style="font-size:12.5px">Tu peux quitter cet écran, mais garde l'appli ouverte jusqu'à la fin. Si ça s'arrête, touche à nouveau : il reprend où il en était.</p>
    </section>
    <section class="rset">
      <h3>${I.book} Tafsir hors ligne</h3>
      <p class="muted">L’explication « Al-Mukhtasar » de chaque verset, en français. Touche « Explication » au-dessus d’un verset pour la lire.</p>
      <button class="act" id="tdl" ${tafN >= 114 ? 'disabled' : ''}>${I.dl}<span style="flex:1">${tafN >= 114 ? 'Tafsir disponible hors ligne' : `Télécharger le tafsir (${tafN} / 114 sourates)`}</span></button>
    </section>
    <section class="rset" id="bakset">
      <h3>${I.dl} Sauvegarde complète</h3>
      <p class="muted">Tout ce qui t’appartient dans Nour : tes douas, ta routine, tes favoris, tes réglages, ton objectif de lecture, tes compteurs, tes adhkar faits, ta série de jours et ce que tu as appris. Si tu perds ou changes de téléphone, tu récupères tout en une fois.</p>
      <div class="bakinfo">${(() => { const t = store.get('bakT', 0); return t ? `Dernière sauvegarde : ${new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}` : 'Aucune sauvegarde pour l’instant'; })()}</div>
      <button class="act primary" id="bkfile">${I.dl}<span style="flex:1">Enregistrer le fichier de sauvegarde</span></button>
      <button class="act" id="bklink">${SEC_ICON.perso}<span style="flex:1">Copier mon lien de sauvegarde</span></button>
      <button class="act" id="bkrest">${I.back.replace('<svg', '<svg style="transform:rotate(90deg)"')}<span style="flex:1">Restaurer une sauvegarde</span></button><input type="file" id="bkin" accept=".json,application/json" hidden>
      <p class="muted" style="font-size:12.5px">Le fichier se garde dans tes Téléchargements ou s’envoie à toi-même (mail, WhatsApp). Ta clé Claude n’est jamais incluse. L’audio et les recueils se retéléchargent depuis ces Réglages.</p>
    </section>
    <section class="rset">
      <h3>Installer l'appli</h3>
      <p class="muted">${isStandalone() ? 'Nour est installée sur ce téléphone.' : 'Dans Chrome : menu ⋮ en haut à droite, puis « Installer l’application » (ou « Ajouter à l’écran d’accueil »).'}</p>
    </section>
    <section class="rset">
      <h3>Version ${APP_V}</h3><p class="muted" style="font-size:13px">Les mises à jour arrivent seules. Si quelque chose manque, touche ce bouton.</p><button class="act" id="forceupd">Vérifier les mises à jour</button>
    </section>
    <section class="rset">
      <h3>Sources</h3>
      <p class="muted" style="font-size:12.5px;line-height:1.6">Coran : mushaf de Médine (Hafs), traduction de Muhammad Hamidullah, récitation de Mishary Alafasy. Douas : La Citadelle du musulman (Hisn al-Muslim) avec ses références. Hadiths : recueils d'Al-Bukhârî, Muslim, Abou Daoud, An-Nasâ'î, Ibn Mâjah avec les jugements d'Al-Albânî. La phonétique est une aide : l'arabe fait foi.</p>
    </section>`;
  const msg = (t, ok) => { const m = $('#kmsg'); m.textContent = t; m.style.color = ok ? 'var(--green)' : ok === false ? '#ff9c7a' : ''; };
  const ks = $('#ksave'); if (ks) ks.onclick = () => { const v = $('#kin').value.trim(); if (!/^sk-ant-/.test(v)) { msg('Ce n’est pas une clé Claude : elle commence par sk-ant-', false); return; } S.key = v; save(); viewReglages().then(() => $('#ktest').click()); };
  const kt = $('#ktest'); if (kt) kt.onclick = async () => { kt.disabled = true; msg('Test en cours…'); try { const r = await callClaude('Réponds par un seul mot.', 'Dis : salam', 10); msg(`Clé valide, Nour est en ligne (${r}).`, true); } catch (e) { msg(e.message, false); } kt.disabled = false; };
  const kd = $('#kdel'); if (kd) kd.onclick = () => { if (kd.dataset.ok) { delete S.key; save(); viewReglages(); toast('Clé supprimée'); } else { kd.dataset.ok = 1; kd.textContent = 'Touche encore pour confirmer'; } };
  const shn = $('#shnour'); if (shn) shn.onclick = shareNour;
  voiceList(); nvBox();
  remBind();
  { const m = (t, ok) => { const e = $('#azmsg'); if (e) { e.textContent = t; e.style.color = ok ? 'var(--green)' : ok === false ? '#ff9c7a' : ''; } };
    const test = async () => { m('Essai en cours…'); try { await azSpeak('As-salâmou ‘alaykoum. Je suis la voix du traducteur.', 'fr'); m('Ça marche, qu’Allah facilite.', true); return true; } catch (e) { m(e.message, false); return false; } };
    const sv = $('#azsave'); if (sv) sv.onclick = async () => { const k = $('#azkey').value.trim(), r = $('#azreg').value.trim().toLowerCase().replace(/\s+/g, ''); if (k.length < 20 || !r) { m('Colle la clé et la région de ta ressource Speech.', false); return; } S.azKey = k; S.azReg = r; save(); if (await test()) viewReglages().then(() => document.getElementById('azset')?.scrollIntoView({ block: 'center' })); else { delete S.azKey; save(); } };
    const tb = $('#aztest'); if (tb) tb.onclick = test;
    const dl = $('#azdel'); if (dl) dl.onclick = () => { delete S.azKey; save(); viewReglages().then(() => document.getElementById('azset')?.scrollIntoView({ block: 'center' })); };
  }

  const rdv = $('.radv'); if (rdv) rdv.ontoggle = () => { S.radvOpen = rdv.open; save(); };
  document.querySelectorAll('[data-sg]').forEach((b) => (b.onclick = () => { S.goal = b.dataset.sg; save(); document.querySelectorAll('[data-sg]').forEach((x) => x.setAttribute('aria-selected', x === b)); toast('Accueil adapté'); }));
  $('#accin').onchange = (e) => { S.acc = e.target.checked; save(); toast(S.acc ? 'Conseils fauteuil activés' : 'Conseils fauteuil désactivés'); };
  $('#recpick').onclick = () => recSheet(() => viewReglages());
  $('#forceupd').onclick = async () => {
    const b = $('#forceupd'); b.disabled = true; b.textContent = 'Téléchargement de la mise à jour…';
    try { const r = await navigator.serviceWorker.getRegistration(); if (r) { await r.update(); const w = r.installing || r.waiting; if (w) { w.postMessage('skip'); await new Promise((ok) => { const t = setTimeout(ok, 25000); w.addEventListener('statechange', () => { if (w.state === 'activated') { clearTimeout(t); ok(); } }); }); } } } catch {}
    location.reload();
  };
  $('#tdl').onclick = async (e) => { const b = e.currentTarget; b.disabled = true; await tafDownload(b); if (route.name === 'reglages') viewReglages(); };
  $('#adl').onclick = async (e) => { const b = e.currentTarget; b.disabled = true; await surahs(); await downloadSurahs(SURAHS.map((x) => x.n), $('#view')); if (route.name === 'reglages') viewReglages(); };
  bakBind(); rsetAccordion();
  const ru = $('#rupd'); if (ru) ru.onclick = () => { ru.disabled = true; ru.lastChild.textContent = 'Mise à jour…'; $('#forceupd')?.click(); };
}
const RSX_OPEN = new Set();
function rsetAccordion() {
  const view = $('#view'); const hash = location.hash;
  const st = (t, txt) => {
    if (/accueil/i.test(t)) return ({ prepa: 'Je prépare ma omra', omra: 'En omra', jour: 'Au quotidien' })[S.goal || 'jour'];
    if (/Voix de Nour/.test(t)) { if (S.nvk && !S.nvOff) return 'Voix naturelle · ' + nvName(S.nvVoice || 'Kore'); const v = trVoice('fr'); return v ? v.name.replace(/\s*\(.*\)/, '').slice(0, 40) : 'Voix du téléphone'; }
    if (/Accompagnement/.test(t)) return S.acc ? 'Activé · conseils fauteuil roulant' : 'Désactivé';
    if (/Rappels/.test(t)) return remPrefs().on ? 'Activés' : 'Désactivés';
    if (/Audio du Coran/.test(t)) { const m = /(\d[\d\s]*) ?\/ ?([\d\s]+) versets/.exec(txt); return m ? `${m[1].trim()} versets sur ${m[2].trim()} hors ligne` : 'Écouter sans réseau'; }
    if (/Tafsir/.test(t)) { const m = /(\d+) ?\/ ?114/.exec(txt); return m ? `${m[1]} sourates sur 114` : 'L’explication hors ligne'; }
    if (/Sauvegarde/.test(t)) return /Aucune sauvegarde/.test(txt) ? 'Aucune sauvegarde pour l’instant' : (/Dernière[^.]*/.exec(txt) || ['Tes douas et réglages'])[0];
    if (/Installer/.test(t)) return 'Sur l’écran d’accueil du téléphone';
    if (/Version/.test(t)) return 'Mises à jour';
    if (/Sources/.test(t)) return 'Coran, douas, hadiths, traductions';
    return '';
  };
  view.querySelectorAll(':scope > section.rset').forEach((sec) => {
    const h = sec.querySelector('h3'); if (!h) return;
    const svg = h.querySelector('svg'); const raw = h.textContent.trim(); const em = /^\p{Extended_Pictographic}\uFE0F?/u.exec(raw);
    const title = raw.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, '').trim(); h.remove();
    const d = document.createElement('details'); d.className = 'rsx'; if (sec.id) { d.id = sec.id; sec.removeAttribute('id'); }
    const key = title; if (RSX_OPEN.has(key) || (d.id === 'remset' && /r=1/.test(hash))) d.open = true;
    const ICN = (dd) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${dd}</svg>`;
    const ic = /accueil/i.test(title) ? ICN('<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z"/>') : /Accompagnement/.test(title) ? ICN('<circle cx="10" cy="4.5" r="1.8"/><path d="M10 7v6h6l2 5"/><path d="M8.5 10.5A5 5 0 1 0 15 17"/>') : /Installer/.test(title) ? ICN('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/>') : /Version/.test(title) ? ICN('<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>') : /Sources/.test(title) ? ICN('<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M8 17h9"/>') : /Sauvegarde/.test(title) ? ICN('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>') : svg ? svg.outerHTML : em ? em[0] : '•';
    d.innerHTML = `<summary><span class="rsxi">${ic}</span><span class="rsxt"><b>${esc(title)}</b><small>${esc(st(title, sec.textContent) || '')}</small></span><span class="rsxc" aria-hidden="true">›</span></summary>`;
    const body = document.createElement('div'); body.className = 'rsxb';
    while (sec.firstChild) body.appendChild(sec.firstChild);
    d.appendChild(body); sec.replaceWith(d);
    d.addEventListener('toggle', () => { d.open ? RSX_OPEN.add(key) : RSX_OPEN.delete(key); });
  });
  const adv = view.querySelector(':scope > details.radv'); if (adv) { adv.classList.add('rsx', 'rsxadv'); const sm = adv.querySelector(':scope > summary'); if (sm) sm.innerHTML = `<span class="rsxi"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg></span><span class="rsxt"><b>Options avancées</b><small>Assistant Nour en ligne, ancienne voix Azure</small></span><span class="rsxc" aria-hidden="true">›</span>`; const bd = [...adv.children].filter((x) => x.tagName !== 'SUMMARY'); if (bd.length && !adv.querySelector(':scope > .rsxb')) { const w = document.createElement('div'); w.className = 'rsxb'; bd.forEach((x) => w.appendChild(x)); adv.appendChild(w); } }
}

/* ---------- sauvegarde complète ---------- */
const BAK_SKIP = new Set(['nour.pushsig', 'nour.hemapT', 'nour.bakT', 'nour.remno']);
function bakCollect() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k || !k.startsWith('nour.') || BAK_SKIP.has(k)) continue; let v = localStorage.getItem(k); if (k === 'nour.settings') { try { const o = JSON.parse(v); delete o.key; delete o.azKey; delete o.nvk; v = JSON.stringify(o); } catch {} } data[k] = v; }
  return { app: 'nour', v: 1, at: Date.now(), data };
}
const b64u = (buf) => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
async function zip(str, inv) {
  const cs = inv ? new DecompressionStream('deflate-raw') : new CompressionStream('deflate-raw');
  const body = inv ? new Blob([str]).stream() : new Blob([new TextEncoder().encode(str)]).stream();
  const buf = await new Response(body.pipeThrough(cs)).arrayBuffer(); return inv ? new TextDecoder().decode(buf) : buf;
}
function bakSummary(b) {
  const d = b.data || {}; const g = (k, def) => { try { return JSON.parse(d['nour.' + k]); } catch { return def; } };
  const S2 = g('settings', {}) || {}; const jours = Object.keys(g('jours', {}) || {}).length;
  return [['Douas personnelles', (S2.perso || []).length], ['Actes dans ta routine', Object.keys(S2.routine || {}).length], ['Douas favorites', (S2.favs || []).length + (S2.hfav || []).length], ['Jours suivis', jours], ['Noms d’Allah appris', (S2.nomsOk || []).length], ['Hadiths de Nawawi lus', (S2.nawaOk || []).length], ['Douas du Coran apprises', (S2.qdOk || []).length], ['Mots du Coran sus', (S2.vocOk || []).length]].filter(([, n]) => n);
}
function bakAsk(b) {
  const sum = bakSummary(b); const when = new Date(b.at).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  sheet(`<span class="kicker" style="color:var(--gold)">Restaurer</span><h2 style="margin-top:6px">Sauvegarde du ${esc(when)}</h2>
    <div class="baklist">${sum.map(([t, n]) => `<div><span>${esc(t)}</span><b>${n}</b></div>`).join('') || '<p class="muted">Réglages et progression</p>'}</div>
    <p class="muted" style="font-size:13.5px;line-height:1.5">Les données de ce téléphone seront remplacées par celles de la sauvegarde. Ta clé Claude, si tu en as une ici, est conservée.</p>
    <button class="act primary" id="bkok">${CHECK}<span style="flex:1">Restaurer maintenant</span></button><button class="act" id="bkno">Annuler</button>`, (p) => {
    p.querySelector('#bkno').onclick = closeSheet;
    p.querySelector('#bkok').onclick = () => {
      const keep = S.key; const keepPush = localStorage.getItem('nour.pushid');
      for (const k of Object.keys(localStorage)) if (k.startsWith('nour.')) localStorage.removeItem(k);
      for (const [k, v] of Object.entries(b.data || {})) if (k.startsWith('nour.')) localStorage.setItem(k, v);
      if (keepPush) localStorage.setItem('nour.pushid', keepPush);
      if (keep) { try { const o = JSON.parse(localStorage.getItem('nour.settings') || '{}'); o.key = keep; localStorage.setItem('nour.settings', JSON.stringify(o)); } catch {} }
      localStorage.setItem('nour.pushsig', '""'); location.replace(location.pathname + '#/'); location.reload();
    };
  });
}
function bakBind() {
  const f = $('#bkfile'); if (!f) return;
  f.onclick = () => { const b = bakCollect(); const blob = new Blob([JSON.stringify(b)], { type: 'application/json' }); const u = URL.createObjectURL(blob); const d = new Date(); const aEl = document.createElement('a'); aEl.href = u; aEl.download = `nour-sauvegarde-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`; document.body.appendChild(aEl); aEl.click(); aEl.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); store.set('bakT', Date.now()); toast('Sauvegarde enregistrée dans tes téléchargements'); };
  $('#bklink').onclick = async () => {
    try { const url = `${location.origin}${location.pathname}#restore=${b64u(await zip(JSON.stringify(bakCollect())))}`; store.set('bakT', Date.now());
      try { await navigator.clipboard.writeText(url); toast('Lien copié : envoie-le-toi par mail ou WhatsApp'); } catch { sheet(`<h2>Ton lien de sauvegarde</h2><textarea rows="6" style="width:100%" readonly>${esc(url)}</textarea>`); }
    } catch { toast('Ce navigateur ne sait pas créer le lien : utilise le fichier'); }
  };
  $('#bkrest').onclick = () => $('#bkin').click();
  $('#bkin').onchange = async (e) => { const file = e.target.files[0]; if (!file) return; try { const b = JSON.parse(await file.text()); if (b.app !== 'nour' || !b.data) throw 0; bakAsk(b); } catch { toast('Ce fichier n’est pas une sauvegarde de Nour'); } e.target.value = ''; };
}

let ADH_LOCK = 0;
/* ---------- objectif de lecture (khatma), pages du mushaf de Médine ---------- */
let PAGES = null, VCUM = null;
async function pagesData() {
  if (PAGES) return PAGES;
  const ss = await surahs(); VCUM = [0]; ss.forEach((s) => VCUM.push(VCUM[VCUM.length - 1] + s.v));
  PAGES = await (await fetch('data/pages.json')).json(); return PAGES;
}
const absToSA = (abs) => { let s = 1; while (VCUM[s] < abs) s++; return { s, a: abs - VCUM[s - 1] }; };
const pageStart = (p) => absToSA(PAGES[p - 1]);
const pageEnd = (p) => absToSA((p < 604 ? PAGES[p] : 6237) - 1);
function pageOf(s, a) { const abs = VCUM[s - 1] + a; let lo = 0, hi = 603; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (PAGES[m] <= abs) lo = m; else hi = m - 1; } return lo + 1; }
const fr1 = (x) => (Math.round(x * 10) / 10).toLocaleString('fr-FR');
const KH_PRESETS = [[7, '7 jours', 'Le plus court conseillé par le Prophète ﷺ'], [10, '10 jours', ''], [15, '15 jours', '2 fois par mois'], [29, '29 jours', 'Ramadan, même s’il fait 29 jours'], [30, '30 jours', '1 fois par mois'], [60, '2 mois', ''], [90, '3 mois', ''], [180, '6 mois', ''], [365, '1 an', '']];
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
function khState() {
  const k = S.plan; if (!k) return null;
  const span = 604 - k.from + 1; const per = span / k.days;
  const dayN = Math.min(k.days, dayDiff(k.start, today()) + 1);
  const target = Math.min(604, k.from - 1 + Math.ceil(per * dayN - 1e-9));
  const done = k.done; const left = 604 - done; const daysLeft = Math.max(1, k.days - dayN + 1);
  const yest = Math.min(604, k.from - 1 + Math.ceil(per * (dayN - 1) - 1e-9));
  return { k, per, dayN, target, done, left, daysLeft, behind: yest - done, finished: done >= 604, over: dayN >= k.days && done < 604 };
}
async function khCard() {
  const box = $('#khat'); if (!box) return;
  await pagesData();
  const st = khState();
  if (!st) {
    box.innerHTML = `<button class="khcard empty" id="khset"><span class="khico">${I.target}</span><span style="flex:1;text-align:left"><b>Fixe-toi un objectif de lecture</b><small>Terminer le Coran en 7 jours, 1 mois, 6 mois… je calcule ta part du jour</small></span><span class="lbtn">Choisir</span></button>`;
    $('#khset').onclick = khSheet; return;
  }
  const { k, per, dayN, target, done } = st;
  const lastP = S.last ? pageOf(S.last.s, S.last.a) : 0;
  let body;
  if (st.finished) body = `<b class="khbig">Khatma terminée</b><p>Qu’Allah l’accepte de toi. ${k.n ? `C’est ta ${k.n + 1}e lecture complète avec Nour.` : ''}</p><button class="act primary" id="khagain" style="background:var(--gold);color:#14120c">Recommencer avec le même rythme</button>`;
  else {
    const from = done + 1; const to = Math.max(target, Math.min(604, done + Math.ceil(per)));
    const a = pageStart(from), z = pageEnd(to); const ss = SURAHS;
    const n = to - from + 1;
    const stat = st.behind > 0 ? `<span class="khst late">${st.behind} page${st.behind > 1 ? 's' : ''} de retard</span>` : done > target ? `<span class="khst ok">En avance de ${done - target} page${done - target > 1 ? 's' : ''}</span>` : (done >= target ? `<span class="khst ok">À jour</span>` : `<span class="khst ok">Dans les temps</span>`);
    body = `<div class="khrow"><span class="kicker" style="color:var(--blue)">Jour ${dayN} sur ${k.days}</span>${stat}</div>
      <b class="khbig">Pages ${from} à ${to}</b>
      <p>${esc(ss[a.s - 1].tr)} ${a.s}:${a.a} → ${esc(ss[z.s - 1].tr)} ${z.s}:${z.a} · ${n} page${n > 1 ? 's' : ''}${n >= 5 ? `, soit ${Math.ceil(n / 5)} après chaque prière` : ''}</p>
      <div class="khbtns"><a class="act primary" href="#/coran/${a.s}?a=${a.a}" style="background:var(--blue);color:#06121f">${I.play.replace('currentColor', '#06121f')}Lire ma part</a>
      <button class="act" id="khdone">${CHECK} C’est lu</button></div>
      ${lastP > done && lastP < to ? `<button class="khlast" id="khlast">J’ai lu jusqu’à la page ${lastP} (${esc(ss[S.last.s - 1].tr)} ${S.last.s}:${S.last.a})</button>` : ''}`;
  }
  box.innerHTML = `<div class="khcard"><div class="khtop"><span class="khring" style="--p:${done / 604}"><b>${Math.floor((100 * done) / 604)}%</b></span><span style="flex:1"><span class="kicker" style="color:var(--gold)">Objectif : le Coran en ${KH_PRESETS.find((x) => x[0] === k.days)?.[1] || k.days + ' jours'}</span><small class="muted">${done} / 604 pages · ${per >= 1 ? `${fr1(per)} pages par jour` : `1 page tous les ${Math.round(1 / per)} jours`}</small></span><button class="icon-btn" id="khedit" aria-label="Modifier l'objectif">${I.gear}</button></div>${body}</div>`;
  $('#khedit').onclick = khSheet;
  const d = $('#khdone'); if (d) d.onclick = () => { const to = Math.max(st.target, Math.min(604, done + Math.ceil(per))); S.plan.done = to; S.plan.log = Object.assign(S.plan.log || {}, { [today()]: 1 }); save(); toast(to >= 604 ? 'Khatma terminée, qu’Allah l’accepte' : 'Bien, qu’Allah te récompense'); khCard(); };
  const l = $('#khlast'); if (l) l.onclick = () => { S.plan.done = lastP; S.plan.log = Object.assign(S.plan.log || {}, { [today()]: 1 }); save(); khCard(); };
  const g = $('#khagain'); if (g) g.onclick = () => { S.plan = { days: k.days, start: today(), from: 1, done: 0, n: (k.n || 0) + 1 }; save(); khCard(); };
}
async function khSheet() {
  await pagesData();
  const lastP = S.last ? pageOf(S.last.s, S.last.a) : 0;
  let pick = S.plan?.days || 30, from = 1;
  sheet(`<span class="kicker" style="color:var(--gold)">Objectif de lecture</span><h2 style="margin-top:4px">En combien de temps ?</h2>
    <div class="khgrid">${KH_PRESETS.map(([d, t, s]) => `<button data-d="${d}" class="${d === pick ? 'on' : ''}"><b>${t}</b><small>${d === 7 ? '' : ''}${(604 / d) >= 1 ? `${fr1(604 / d)} p./jour` : `1 p. tous les ${Math.round(d / 604)} j`}</small>${s ? `<i>${s}</i>` : ''}</button>`).join('')}</div>
    <label class="flabel">Ou un nombre de jours<input id="khd" type="number" inputmode="numeric" min="3" max="1000" placeholder="Ex. : 40"></label>
    ${lastP > 1 ? `<div class="seg" style="grid-template-columns:1fr 1fr;--acc:var(--gold);margin-top:12px"><button data-f="1" aria-pressed="true">Depuis le début</button><button data-f="${lastP}" aria-pressed="false">Depuis la page ${lastP}</button></div>` : ''}
    <p class="muted" id="khsum" style="font-size:14px;margin:12px 2px 0"></p>
    <button class="act primary" id="khgo" style="background:var(--gold);color:#14120c">${CHECK} Commencer aujourd’hui</button>
    ${S.plan ? '<button class="act" id="khstop" style="color:#ff9c7a">Arrêter l’objectif</button>' : ''}
    <div class="hsrc" style="margin-top:14px"><p><b>Ce que dit la Sunna :</b> le Prophète ﷺ a dit à ‘Abdallah ibn ‘Amr : « Récite tout le Coran en un mois. » Il répondit qu’il pouvait davantage. Le Prophète ﷺ dit : « Alors termine-le en sept jours, et pas en moins. »</p><span>Al-Bukhârî n° 5054</span>
    <p style="margin-top:10px">« Celui qui récite le Coran en moins de trois jours ne le comprend pas. »</p><span>Abou Daoud n° 1394 · authentifié par Al-Albânî</span>
    <p style="margin-top:10px">Jibrîl révisait le Coran avec le Prophète ﷺ une fois chaque année pendant le Ramadan, et deux fois l’année de sa mort.</p><span>Al-Bukhârî n° 4998</span></div>`, (p) => {
    const sum = () => { const span = 604 - from + 1, per = span / pick; p.querySelector('#khsum').textContent = `${span} pages en ${pick} jours : ${per >= 1 ? `${fr1(per)} pages par jour${per >= 5 ? `, environ ${Math.ceil(per / 5)} après chaque prière` : ''}` : `1 page tous les ${Math.round(1 / per)} jours`}.${pick < 3 ? ' Moins de 3 jours : voir le hadith ci-dessous.' : ''}`; };
    p.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => { pick = +b.dataset.d; p.querySelector('#khd').value = ''; p.querySelectorAll('[data-d]').forEach((x) => x.classList.toggle('on', x === b)); sum(); }));
    p.querySelector('#khd').oninput = (e) => { const v = +e.target.value; if (v >= 1) { pick = v; p.querySelectorAll('[data-d]').forEach((x) => x.classList.remove('on')); sum(); } };
    p.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { from = +b.dataset.f; p.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b)); sum(); }));
    p.querySelector('#khgo').onclick = () => { if (pick < 3) { toast('Choisis au moins 3 jours'); return; } S.plan = { days: pick, start: today(), from, done: from - 1, n: S.plan?.n || 0 }; save(); closeSheet(); khCard(); };
    const sp = p.querySelector('#khstop'); if (sp) sp.onclick = () => { if (sp.dataset.ok) { delete S.plan; save(); closeSheet(); khCard(); } else { sp.dataset.ok = 1; sp.textContent = 'Touche encore pour confirmer'; } };
    sum();
  });
}

/* ---------- horaires de prière (calcul astronomique hors ligne) & qibla ---------- */
const PT_METHODS = {
  mwl: { n: 'Ligue islamique mondiale (18° / 17°)', f: 18, i: 17 },
  makkah: { n: 'Umm al-Qura, La Mecque (18,5° / 90 min)', f: 18.5, im: 90 },
  uoif: { n: 'UOIF, France (12° / 12°)', f: 12, i: 12 },
  isna: { n: 'ISNA, Amérique du Nord (15° / 15°)', f: 15, i: 15 },
  egypt: { n: 'Égypte (19,5° / 17,5°)', f: 19.5, i: 17.5 },
};
const KAABA = [21.422487, 39.826206];
const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
const fixH = (h) => ((h % 24) + 24) % 24, fixA = (a) => ((a % 360) + 360) % 360;
function sunPos(jd) {
  const D = jd - 2451545.0, g = fixA(357.529 + 0.98560028 * D), q = fixA(280.459 + 0.98564736 * D);
  const L = fixA(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g))), e = 23.439 - 0.00000036 * D;
  const RA = deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15;
  return { decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L)))), eqt: q / 15 - fixH(RA) };
}
function prayerTimes(date, lat, lng, mkey = 'mwl', hanafi = false) {
  const M = PT_METHODS[mkey] || PT_METHODS.mwl;
  const y = date.getFullYear(), mo = date.getMonth() + 1, d = date.getDate();
  const A = Math.floor((14 - mo) / 12); const yy = y + 4800 - A, mm = mo + 12 * A - 3;
  const jd0 = d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045 - 0.5 - lng / (15 * 24);
  const mid = (t) => fixH(12 - sunPos(jd0 + t).eqt);
  const angleT = (ang, t, ccw) => {
    const s = sunPos(jd0 + t), noon = mid(t);
    const x = (-Math.sin(rad(ang)) - Math.sin(rad(s.decl)) * Math.sin(rad(lat))) / (Math.cos(rad(s.decl)) * Math.cos(rad(lat)));
    if (x > 1 || x < -1) return NaN;
    const T = deg(Math.acos(x)) / 15; return noon + (ccw ? -T : T);
  };
  const asrT = (f, t) => { const s = sunPos(jd0 + t); const a = -deg(Math.atan(1 / (f + Math.tan(rad(Math.abs(lat - s.decl)))))); return angleT(a, t, false); };
  let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
  for (let k = 0; k < 2; k++) {
    const p = Object.fromEntries(Object.entries(t).map(([kk, v]) => [kk, v / 24]));
    t = { fajr: angleT(M.f, p.fajr, true), sunrise: angleT(0.833, p.sunrise, true), dhuhr: mid(p.dhuhr), asr: asrT(hanafi ? 2 : 1, p.asr), maghrib: angleT(0.833, p.maghrib, false), isha: M.im ? NaN : angleT(M.i, p.isha, false) };
  }
  if (M.im) t.isha = t.maghrib + M.im / 60;
  const night = 24 - (t.maghrib - t.sunrise);
  if (isNaN(t.fajr)) t.fajr = t.sunrise - (M.f / 60) * night;
  if (isNaN(t.isha)) t.isha = t.maghrib + ((M.i || 17) / 60) * night;
  const tz = -date.getTimezoneOffset() / 60;
  const out = {};
  for (const [k, v] of Object.entries(t)) { const h = v + tz - lng / 15; const dt = new Date(y, mo - 1, d, 0, 0, 0); dt.setSeconds(Math.round(h * 3600) + (k === 'dhuhr' ? 60 : 0)); out[k] = dt; }
  return out;
}
function qiblaBearing(lat, lng) {
  const [la2, lo2] = KAABA.map(rad); const la1 = rad(lat), dl = lo2 - rad(lng);
  return fixA(deg(Math.atan2(Math.sin(dl), Math.cos(la1) * Math.tan(la2) - Math.sin(la1) * Math.cos(dl))));
}
const PNAMES = { fajr: 'Fajr', sunrise: 'Lever du soleil', dhuhr: 'Dhohr', asr: "'Asr", maghrib: 'Maghrib', isha: "'Ichâ" };
const hm = (d) => d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
function getPos() {
  return new Promise((res) => {
    const last = store.get('pos', null);
    if (!navigator.geolocation) return res(last);
    navigator.geolocation.getCurrentPosition((p) => { const v = { lat: p.coords.latitude, lng: p.coords.longitude, t: Date.now() }; store.set('pos', v); res(v); },
      () => res(last), { enableHighAccuracy: false, timeout: 12000, maximumAge: 30 * 60 * 1000 });
  });
}
function autoMethod(pos) { if (pos.lat > 16 && pos.lat < 32.5 && pos.lng > 34.5 && pos.lng < 56) return 'makkah'; return 'mwl'; }
function placeName(pos) {
  const near = (a, b, km) => { const R = 6371, dLa = rad(b[0] - a[0]), dLo = rad(b[1] - a[1]); const x = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)) < km; };
  const P = [['La Mecque', 21.4225, 39.8262, 25], ['Médine', 24.4672, 39.6111, 25], ['Djeddah', 21.5433, 39.1728, 30], ['Genève', 46.2044, 6.1432, 20], ['Lausanne', 46.5197, 6.6323, 15], ['Annemasse', 46.1934, 6.2342, 8], ['Paris', 48.8566, 2.3522, 30], ['Lyon', 45.764, 4.8357, 20]];
  const f = P.find(([, a, b, km]) => near([pos.lat, pos.lng], [a, b], km)); return f ? f[0] : 'Ta position';
}
function nextPrayer(pos, method, hanafi) {
  const now = new Date(); const t = prayerTimes(now, pos.lat, pos.lng, method, hanafi);
  const order = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  for (const k of order) if (t[k] > now) return { k, at: t[k], t };
  const tm = new Date(now); tm.setDate(now.getDate() + 1); const t2 = prayerTimes(tm, pos.lat, pos.lng, method, hanafi);
  return { k: 'fajr', at: t2.fajr, t };
}
const fmtLeft = (ms) => { const m = Math.max(0, Math.round(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; };

let compassOn = null;
async function viewPrieres() {
  const view = $('#view');
  view.innerHTML = `<div class="empty" style="padding-top:80px">Recherche de ta position…</div>`;
  const pos = await getPos();
  if (!pos) {
    view.innerHTML = `<section class="phero"><div class="pat"></div><div class="pcomp">${IC.compass.replace(/width="24" height="24"/, 'width="92" height="92"')}</div>
      <span class="kicker" style="color:#f2d68c">Prières et qibla</span><h1>Horaires exacts, où que tu sois</h1><p>Il me faut ta position une fois. Tout est calculé sur ton téléphone : elle n’est envoyée nulle part.</p></section>
      <div class="pbens"><div><b>5 prières + lever du soleil</b><small>Méthode adaptée au pays, réglable</small></div><div><b>Direction de la qibla</b><small>Avec la boussole du téléphone</small></div><div><b>Rappels à l’heure</b><small>Si tu les actives dans les réglages</small></div></div>
      <div style="padding:0 16px"><button class="bigbtn" id="retry">${IC.compass}Autoriser la localisation</button><p class="muted" style="font-size:12.5px;text-align:center">Refusé par erreur ? Réglages du téléphone, puis le navigateur ou Nour, puis Localisation.</p></div>`;
    $('#retry').onclick = () => viewPrieres(); return;
  }
  const method = S.ptm || autoMethod(pos); const hanafi = !!S.hanafi;
  const np = nextPrayer(pos, method, hanafi); const t = np.t; const q = qiblaBearing(pos.lat, pos.lng);
  const now = new Date();
  view.innerHTML = `
    <section class="phero">
      <div class="row"><div style="flex:1"><span class="kicker" style="color:var(--gold)">Prochaine : ${PNAMES[np.k]}</span><b class="pbig">${hm(np.at)}</b><small>${placeName(pos)} · hors ligne</small></div><span class="pleft">dans ${fmtLeft(np.at - now)}</span></div>
      <div class="pgrid">${['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map((k) => `<div class="pcell ${k === np.k ? 'on' : ''} ${t[k] < now && k !== np.k ? 'past' : ''}"><span>${PNAMES[k]}</span><b>${hm(t[k])}</b></div>`).join('')}</div>
    </section>
    <div class="qwrap">
      <div class="qcomp" id="qcomp" aria-label="Boussole de la qibla">
        <div class="qdial" id="qdial"><span class="qn">N</span><span class="qe">E</span><span class="qs">S</span><span class="qw">O</span>
          <svg class="qneedle" viewBox="0 0 230 230" aria-hidden="true" style="transform:rotate(${q}deg)"><defs><linearGradient id="qg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8c26a" stop-opacity=".15"/><stop offset="1" stop-color="#e8c26a"/></linearGradient></defs>
            <path d="M115 40 L124 115 L115 108 L106 115 Z" fill="url(#qg)"/><circle cx="115" cy="115" r="7" fill="#e8c26a"/>
            <g transform="translate(103 14)"><rect width="24" height="24" rx="3" fill="#0a0f1c" stroke="#e8c26a" stroke-width="2.5"/><path d="M0 8h24" stroke="#e8c26a" stroke-width="2.5"/></g></svg></div>
      </div>
      <b class="qtxt" id="qtxt">Qibla : ${Math.round(q)}° depuis le nord</b>
      <small class="muted" id="qhint">Touche « Activer la boussole », pose le téléphone à plat, loin du métal.</small>
      <button class="bigbtn" id="qon" style="margin-top:6px">Activer la boussole</button>
    </div>
    <div class="list" style="margin-top:12px">
      <div class="card" style="padding:14px"><span class="kicker" style="color:var(--mute)">Méthode de calcul</span>
        <select id="ptm" class="psel">${Object.entries(PT_METHODS).map(([k, v]) => `<option value="${k}" ${k === method ? 'selected' : ''}>${v.n}${k === autoMethod(pos) && !S.ptm ? ' · auto' : ''}</option>`).join('')}</select>
        <label class="pchk"><input type="checkbox" id="hanafi" ${hanafi ? 'checked' : ''}> 'Asr selon l'école hanafite</label>
        <p class="muted" style="font-size:12.5px;line-height:1.5;margin:8px 0 0">Calcul astronomique sur le téléphone. Écarts possibles de 1 à 3 minutes avec ta mosquée : en cas de doute, suis l'appel de ta mosquée. À La Mecque, la méthode Umm al-Qura est choisie automatiquement.</p></div>
    </div>`;
  $('#ptm').onchange = (e) => { S.ptm = e.target.value; save(); viewPrieres(); };
  $('#hanafi').onchange = (e) => { S.hanafi = e.target.checked; save(); viewPrieres(); };
  $('#qon').onclick = () => startCompass(q);
}
function startCompass(q) {
  const dial = $('#qdial'), txt = $('#qtxt'), hint = $('#qhint'); let last = 0, buzzed = false;
  const onH = (heading) => {
    if (heading == null || isNaN(heading)) return;
    dial.style.transform = `rotate(${-heading}deg)`;
    const diff = Math.abs(((q - heading + 540) % 360) - 180);
    const ok = diff < 4; $('#qcomp').classList.toggle('ok', ok);
    txt.textContent = ok ? 'Tu es face à la qibla' : `Tourne ${((q - heading + 360) % 360) < 180 ? 'à droite' : 'à gauche'} de ${Math.round(diff)}°`;
    if (ok && !buzzed && Date.now() - last > 1500) { try { navigator.vibrate && navigator.vibrate([40, 60, 40]); } catch {} buzzed = true; last = Date.now(); }
    if (!ok) buzzed = false;
  };
  const handler = (e) => onH(e.webkitCompassHeading != null ? e.webkitCompassHeading : e.absolute || e.type === 'deviceorientationabsolute' ? 360 - e.alpha : null);
  const go2 = () => {
    if (compassOn) window.removeEventListener(compassOn[0], compassOn[1]);
    const ev = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation';
    window.addEventListener(ev, handler); compassOn = [ev, handler];
    hint.textContent = 'Si la flèche hésite, fais un 8 avec le téléphone pour calibrer.'; $('#qon').hidden = true;
  };
  if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().then((r) => (r !== 'denied' ? go2() : toast('Boussole refusée'))).catch(() => toast('Boussole indisponible'));
  else go2();
}
async function homePrayer() {
  const box = $('#hprayer'); if (!box) return;
  const pos = store.get('pos', null) || (await getPos());
  if (!$('#hprayer')) return;
  if (!pos) { box.className = 'hpl ask'; box.innerHTML = `<i class="hpli"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></i><b>Horaires de prière</b><span class="hplt">Activer</span><em>›</em>`; return; }
  const np = nextPrayer(pos, S.ptm || autoMethod(pos), !!S.hanafi); const now = new Date(); const left = np.at - now;
  const O = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']; const i = O.indexOf(np.k); const sameDay = np.at.toDateString() === now.toDateString();
  const prev = sameDay && i > 0 ? np.t[O[i - 1]] : new Date(np.t.isha.getTime() - (sameDay ? 864e5 : 0));
  const pr = Math.min(1, Math.max(0, (now - prev) / (np.at - prev))); const C = 2 * Math.PI * 19;
  const mins = Math.max(0, Math.round(left / 60000)); const cd = mins >= 60 ? `${Math.floor(mins / 60)}<small>h</small>${String(mins % 60).padStart(2, '0')}` : `${mins}<small>min</small>`;
  box.className = 'hpl hpc' + (left < 20 * 60000 ? ' soon' : '');
  box.setAttribute('aria-label', `Prochaine prière : ${PNAMES[np.k]} à ${hm(np.at)}, dans ${fmtLeft(left)}. Ouvrir Prières et qibla`);
  box.innerHTML = `<span class="hring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="hrt"/><circle cx="22" cy="22" r="19" class="hrp" stroke-dasharray="${(C * pr).toFixed(1)} ${C.toFixed(1)}"/></svg><b>${cd}</b></span>
    <span class="hpm"><span class="hpk">Prochaine prière</span><span class="hpn"><b>${PNAMES[np.k]}</b><i>${hm(np.at)}</i></span>
    <span class="hptl">${O.map((k, j) => `<i class="${sameDay ? (j < i ? 'd' : j === i ? 'n' : '') : (j === 0 ? 'n' : 'd')}" title="${PNAMES[k]}"></i>`).join('')}</span></span><em>›</em>`;
  if (!pos.t || Date.now() - pos.t > 30 * 60 * 1000) getPos();
}
setInterval(() => { if (route && route.name === 'home' && document.visibilityState === 'visible') homePrayer(); }, 60000);


/* ---------- omra pas à pas ---------- */
let OMRA = null;
async function omraData() { if (!OMRA) OMRA = await (await fetch('data/omra.json')).json(); return OMRA; }
const PHASES = ['Départ', 'Ihram', 'Entrée', 'Tawaf', 'Prière', 'Zamzam', "Sa'i", 'Fin'];
const MPHASES = ['Médine', 'Mosquée', 'Rawdah', 'Salam', 'Quba', 'Baqî‘', 'Uhud', 'À savoir', 'Fin'];
const PH_COL = { 'Médine': '#5ab0ff', 'Mosquée': '#3dd6c0', Rawdah: '#2bb673', Salam: '#e8c26a', Quba: '#3dd6c0', 'Baqî‘': '#c98cff', Uhud: '#e8a66a', 'À savoir': '#ff9c7a', 'Départ': '#5ab0ff', Ihram: '#5ab0ff', 'Entrée': '#3dd6c0', Tawaf: '#e8c26a', 'Prière': '#2bb673', Zamzam: '#3dd6c0', "Sa'i": '#c98cff', Fin: '#e8c26a', 'Tawaf hors omra': '#e8c26a' };
let wakeLock = null;
async function keepAwake(on) {
  try { if (on && 'wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => (wakeLock = null)); } if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; } } catch {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && (route.name === 'omrarun' || route.name === 'continu' || route.name === 'rite')) keepAwake(true); });

/* ---------- « Je suis perdu » : repérage par photo ---------- */
const LOST_SYS = `Tu aides un pèlerin francophone qui s'est perdu dans la Mosquée sacrée de La Mecque (Al-Masjid al-Harâm) ou dans la Mosquée du Prophète à Médine. Il pousse peut-être une personne âgée en fauteuil roulant.
Règles absolues :
1. Tu te fondes UNIQUEMENT sur ce qui est visible sur la photo : panneaux, numéros et noms de portes, étages, flèches, inscriptions en arabe ou en anglais, éléments reconnaissables (Kaaba, mataf, Safa, Marwa, lumières vertes du Mas'â, escalators, ascenseurs, fontaines de Zamzam).
2. Tu lis et tu traduis en français les panneaux visibles, mot pour mot. Tu n'inventes jamais un numéro de porte, un nom, un étage ou une direction qui ne se voit pas sur la photo.
3. Tu dis clairement ce dont tu es sûr et ce dont tu n'es pas sûr. Si la photo ne permet pas de savoir où il est, dis-le et demande une photo d'un panneau ou d'un numéro de porte.
4. Tu donnes une consigne simple et immédiate pour aller vers son objectif, seulement si un panneau ou un repère visible le permet. Sinon, conseille de demander à un agent ou à un volontaire de la mosquée en lui montrant sa destination.
5. Rappelle-lui son point de repère s'il en a indiqué un.
6. Français simple, phrases courtes, 120 mots au maximum. Commence par « Je vois : » puis « À faire : ».`;
async function lostShrink(file) {
  const bmp = await createImageBitmap(file); const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.82);
}

/* ---------- Me repérer : lieux, boussole, itinéraire, partage, photo ---------- */
const PL_IC = {
  hotel: '<path d="M3 20V6l9-3 9 3v14"/><path d="M9 20v-5h6v5M8 9h2M14 9h2M8 12.5h2M14 12.5h2"/>',
  porte: '<path d="M5 21V6a7 7 0 0 1 14 0v15"/><path d="M9 21v-8a3 3 0 0 1 6 0v8M3 21h18"/>',
  rdv: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  resto: '<path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 2-3 4-3 7h3v11"/>',
  autre: '<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/>',
  kaaba: '<path d="M4 8l8-4 8 4v10l-8 4-8-4z"/><path d="M4 11l8 4 8-4M12 15v7"/>',
};
const PL_TYPES = [['hotel', 'Mon hôtel'], ['porte', 'Ma porte de sortie'], ['rdv', 'Point de rendez-vous'], ['resto', 'Restaurant'], ['autre', 'Autre lieu']];
const PL_FIXED = [{ id: 'kaaba', n: 'La Kaaba', ic: 'kaaba', lat: 21.422487, lng: 39.826206, fixed: 1 }, { id: 'nabawi', n: 'Mosquée du Prophète ﷺ', ic: 'porte', lat: 24.46723, lng: 39.61113, fixed: 1 }];
const plIcon = (k, sz = 22) => `<svg aria-hidden="true" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PL_IC[k] || PL_IC.autre}</svg>`;
function geoDist(a, b) { const R = 6371000, dLa = rad(b.lat - a.lat), dLo = rad(b.lng - a.lng); const x = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
function geoBear(a, b) { const la1 = rad(a.lat), la2 = rad(b.lat), dl = rad(b.lng - a.lng); return fixA(deg(Math.atan2(Math.sin(dl) * Math.cos(la2), Math.cos(la1) * Math.sin(la2) - Math.sin(la1) * Math.cos(la2) * Math.cos(dl)))); }
const fmtDist = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0).replace('.', ',')} km`);
const cardinal = (b) => ['le nord', 'le nord-est', 'l’est', 'le sud-est', 'le sud', 'le sud-ouest', 'l’ouest', 'le nord-ouest'][Math.round(b / 45) % 8];
const mapsUrl = (p) => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=walking`;
const NAV = { pos: null, head: null, watch: null, ori: null };
/* ---------- Relief 3D : inclinaison du téléphone + appui ---------- */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement; let tx = 0, ty = 0, gx = 0, gy = 0, on = false, b0 = null, lastOri = 0;
  // boucle : suit le téléphone ; sans capteur (ou téléphone immobile), l'accueil « respire » doucement pour montrer la profondeur
  const loop = (t) => {
    if (!RM.matches && document.body.dataset.r === 'home') {
      let x = gx, y = gy;
      if (Date.now() - lastOri > 1500) { x = Math.sin(t / 2600) * 0.55; y = Math.cos(t / 3400) * 0.4; }
      tx += (x - tx) * 0.08; ty += (y - ty) * 0.08;
      root.style.setProperty('--tx', tx.toFixed(3)); root.style.setProperty('--ty', ty.toFixed(3));
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  const ori = (e) => {
    if (e.beta == null) return; if (b0 == null) b0 = e.beta;
    b0 += (e.beta - b0) * 0.008;
    const nx = Math.max(-1, Math.min(1, (e.gamma || 0) / 18)), ny = Math.max(-1, Math.min(1, (e.beta - b0) / 18));
    if (Math.abs(nx - gx) + Math.abs(ny - gy) > 0.01) lastOri = Date.now();
    gx = nx; gy = ny;
  };
  const start = () => { if (on) return; on = true; window.addEventListener('deviceorientation', ori); };
  if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) {
    const ask = () => { DeviceOrientationEvent.requestPermission().then((r) => r !== 'denied' && start()).catch(() => {}); document.removeEventListener('click', ask, true); };
    document.addEventListener('click', ask, true);
  } else if (typeof DeviceOrientationEvent !== 'undefined') start();
  const PRESS = '.t3,.srow,.act,.tile,.sec,.ncard,.learnc,.cta,.daynext,.dchip,.kbtaps button,.kbbtn,.hgear,.btn3d';
  const TILT = '.__notilt';
  // au doigt : la carte penche vers l'endroit où on appuie
  const tilt = (e) => { const c = e.target.closest && e.target.closest(TILT); if (!c || RM.matches) return; const r = c.getBoundingClientRect(); c.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(2)); c.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(2)); c.classList.add('tilting'); };
  const untilt = (e) => { document.querySelectorAll('.tilting').forEach((c) => { c.classList.remove('tilting'); c.style.removeProperty('--px'); c.style.removeProperty('--py'); }); };
  document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest(PRESS)) { try { navigator.vibrate && navigator.vibrate(8); } catch {} } tilt(e); }, { passive: true });
  document.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') { if (document.querySelector('.tilting')) tilt(e); } }, { passive: true });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => document.addEventListener(ev, untilt, { passive: true }));
})();
/* ---------- Fajr : ne plus le manquer ---------- */
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function fajrDays() { return new Set(store.get('fajr.days', [])); }
function fajrSave(set) { store.set('fajr.days', [...set].sort().slice(-400)); }
async function fajrSync() {
  const set = fajrDays(); const n0 = set.size;
  try { const k = await caches.open('nour-fajr'); const o = await k.match('/fajr'); if (o) for (const d of await o.json()) set.add(d); } catch {}
  try { if (remPrefs().on && navigator.onLine) { const r = await fetch(PUSH_URL + '/acks?id=' + pushId(), { cache: 'no-store' }); if (r.ok) for (const d of (await r.json()).days || []) set.add(d); } } catch {}
  if (set.size !== n0) fajrSave(set); return set;
}
function fajrTimes() {
  const pos = store.get('pos', null); if (!pos) return null;
  const m = S.ptm || autoMethod(pos), hf = !!S.hanafi, now = new Date();
  const T = prayerTimes(now, pos.lat, pos.lng, m, hf); const d1 = new Date(now); d1.setDate(d1.getDate() + 1); const T1 = prayerTimes(d1, pos.lat, pos.lng, m, hf);
  const mode = now < T.fajr ? 'avant' : now < T.sunrise ? 'maintenant' : 'apres';
  return { now, T, T1, mode, next: mode === 'apres' ? T1.fajr : T.fajr, sunrise: mode === 'apres' ? T1.sunrise : T.sunrise };
}
function fajrStats(set) {
  const today = dayKey(); const d = new Date(); let cur = 0;
  if (!set.has(today)) d.setDate(d.getDate() - 1);
  while (set.has(dayKey(d))) { cur++; d.setDate(d.getDate() - 1); }
  const all = [...set].sort(); let best = 0, run = 0, prev = null;
  for (const k of all) { const t = new Date(k + 'T12:00'); run = prev && (t - prev) / 864e5 < 1.5 ? run + 1 : 1; best = Math.max(best, run); prev = t; }
  const ym = today.slice(0, 7); const month = all.filter((k) => k.startsWith(ym)).length;
  return { cur, best, month, dayOfMonth: new Date().getDate() };
}
function fajrLog() {
  const set = fajrDays(); const k = dayKey(); if (set.has(k)) return false; set.add(k); fajrSave(set);
  try { if (remPrefs().on) fetch(PUSH_URL + '/ack', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: pushId(), day: k }) }).catch(() => {}); } catch {}
  buzz([60, 40, 60, 40, 160]); return true;
}
const isAndroid = () => /Android/i.test(navigator.userAgent);
function alarmUrl(d, msg = 'Fajr · Nour') { return `intent:#Intent;action=android.intent.action.SET_ALARM;i.android.intent.extra.alarm.HOUR=${d.getHours()};i.android.intent.extra.alarm.MINUTES=${d.getMinutes()};S.android.intent.extra.alarm.MESSAGE=${encodeURIComponent(msg)};B.android.intent.extra.alarm.SKIP_UI=false;end`; }
function alarmBtn(d, cls = '') {
  return isAndroid() ? `<a class="falarm ${cls}" href="${alarmUrl(d)}">${IC.bell}<span><b>Programmer mon réveil</b><small>${hm(d)} dans l’horloge du téléphone</small></span></a>`
    : `<button class="falarm ${cls}" data-alarm="${hm(d)}">${IC.bell}<span><b>Mon réveil à ${hm(d)}</b><small>Règle-le dans l’app Horloge</small></span></button>`;
}
function bindAlarm(root = document) { root.querySelectorAll('[data-alarm]').forEach((b) => (b.onclick = () => sheet(`<h2>Ton réveil pour Fajr</h2><p class="muted">Ouvre l’app <b>Horloge</b>, onglet <b>Alarmes</b>, touche <b>+</b> et règle <b style="color:var(--gold)">${b.dataset.alarm}</b>. Pense à vérifier que le volume de la sonnerie est monté.</p><p class="muted" style="font-size:13px">Sur iPhone, une appli web ne peut pas régler le réveil à ta place.</p>`))); }
function fajrWeek(set) {
  const out = []; const d = new Date(); d.setDate(d.getDate() - 6);
  for (let i = 0; i < 7; i++) { const k = dayKey(d); out.push(`<div class="fwd ${set.has(k) ? 'ok' : ''} ${i === 6 ? 'today' : ''}"><i>${set.has(k) ? '✓' : ''}</i><small>${'DLMMJVS'[d.getDay()]}</small></div>`); d.setDate(d.getDate() + 1); }
  return out.join('');
}
async function viewFajr() {
  const F = fajrTimes(); const set = await fajrSync(); const st = fajrStats(set); const done = set.has(dayKey());
  if (!F) { location.replace('#/prieres'); return; }
  const left = Math.max(0, Math.round((F.T.sunrise - F.now) / 60000));
  const head = F.mode === 'maintenant' ? (done ? { k: 'Qu’Allah l’accepte', t: 'Fajr prié ✓', s: `Le soleil se lève à ${hm(F.T.sunrise)}.` } : { k: 'C’est maintenant', t: 'L’heure de Fajr', s: `Encore ${left >= 60 ? Math.floor(left / 60) + ' h ' : ''}${left % 60} min avant le lever du soleil (${hm(F.T.sunrise)}).` })
    : F.mode === 'avant' ? { k: 'Cette nuit', t: `Fajr à ${hm(F.T.fajr)}`, s: `Lever du soleil à ${hm(F.T.sunrise)}.` }
    : { k: done ? 'Aujourd’hui : prié ✓' : 'Demain', t: `Fajr à ${hm(F.T1.fajr)}`, s: `Lever du soleil à ${hm(F.T1.sunrise)}. Prépare ton réveil dès ce soir.` };
  $('#view').innerHTML = `<section class="fhero ${F.mode === 'maintenant' ? 'now' : ''}"><div class="fsky"></div><div class="fstars"></div><div class="fsun"></div><svg class="fhorizon" viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#0b1020" d="M0 90V70h40v-6h8v6h22V58c0-10 10-18 22-20 12 2 22 10 22 20v12h14V30l3-8 3 8v40h20V52c0-16 14-28 30-30 16 2 30 14 30 30v18h20V30l3-8 3 8v40h14V60c0-8 8-14 16-15 8 1 16 7 16 15v10h30v-8h8v8h56v20z"/><path fill="#0b1020" opacity=".55" d="M0 90V78h400v12z"/></svg>
      <a class="icon-btn fback" href="#/" aria-label="Retour">${I.back}</a>
      <div class="fhtx"><span class="kicker">${head.k}</span><h1>${head.t}</h1><p>${head.s}</p></div></section>
    <div class="fbody">
      ${F.mode === 'maintenant' && !done ? `<button class="fpray" id="fpray"><span class="fpi">✓</span><span><b>J’ai prié Fajr</b><small>Qu’Allah l’accepte</small></span></button>` : ''}
      <div class="fstreak"><div class="fflame"><b>${st.cur}</b><small>jour${st.cur > 1 ? 's' : ''} d’affilée</small></div>
        <div class="fsts"><div><b>${st.month}</b><small>ce mois-ci</small></div><div><b>${st.best}</b><small>record</small></div></div></div>
      <div class="fweek">${fajrWeek(set)}</div>
      ${st.cur === 0 && st.month > 0 ? `<p class="fmsg">${st.month} Fajr à l’heure ce mois-ci. Reprends dès demain, ta série repart.</p>` : ''}
      ${alarmBtn(F.mode === 'avant' ? F.T.fajr : F.T1.fajr)}
      <div class="fhad"><span class="kicker">La récompense</span><p>« Celui qui prie les deux prières fraîches (‘Asr et Fajr) entrera au Paradis. »</p><span class="dref">Al-Bukhârî n° 574</span>
        <p>« Celui qui accomplit la prière du matin en groupe est sous la protection d’Allah. »</p><span class="dref">Muslim n° 657</span></div>
      <a class="srow" href="#/reglages?r=1"><span class="num">${IC.bell}</span><span class="mid"><b>Relances le matin</b><small>${remPrefs().on && remPrefs().fajr !== false ? 'Activées : à l’heure, puis jusqu’à ce que tu confirmes' : 'Active les rappels pour être relancé jusqu’à la prière'}</small></span><span class="chev">›</span></a>
    </div>`;
  bindAlarm($('#view'));
  const b = $('#fpray'); if (b) b.onclick = () => { if (fajrLog()) { b.classList.add('done'); toast('Qu’Allah accepte ton Fajr'); setTimeout(viewFajr, 700); } };
}
async function carEcoute() {
  const el = $('#cqa'); if (!el) return;
  const SS = await surahs(); const p = store.get('qa.pos', null);
  const rec = QA.rec || (p && p.rec); const s = QA.rec ? QA.queue[QA.qi] : p && p.queue[p.qi]; const S1 = s ? SS[s - 1] : null;
  const playing = !!(QA.el && !QA.el.paused);
  el.classList.toggle('on', playing);
  el.innerHTML = `<a href="#/ecoute" class="cqm"><span class="cqd"><span class="qvin"><span class="qlab"><span lang="ar">${S1 ? S1.ar : 'القرآن'}</span></span></span></span><span class="cqt"><small>${playing ? 'En écoute' : S1 ? 'Reprendre le Coran' : 'Écouter le Coran'}</small><b>${S1 ? esc(S1.tr) : '200 récitateurs'}</b><i>${S1 && rec ? esc(rec.name) : 'Reprise auto · à la voix'}</i></span></a><button class="cqp" id="cqp" aria-label="${playing ? 'Pause' : 'Lecture'}">${playing ? '❚❚' : '▶'}</button>`;
  $('#cqp').onclick = async () => {
    if (QA.el && QA.el.src && QA.rec) { QA.el.paused ? QA.el.play() : QA.el.pause(); }
    else if (p) await qaResume(); else { location.hash = '#/ecoute'; return; }
    setTimeout(() => route.name === 'voiture' && carEcoute(), 350);
  };
}
async function homeEcoute() {
  const el = $('#hqa'); if (!el) return;
  const SS = await surahs(); const p = store.get('qa.pos', null);
  const rec = QA.rec || (p && p.rec); const s = QA.rec ? QA.queue[QA.qi] : p && p.queue[p.qi]; const S1 = s ? SS[s - 1] : null;
  const L = S.last && SS[S.last.s - 1];
  const playing = !!(QA.el && !QA.el.paused);
  el.innerHTML = `<a class="hcl" href="${L ? `#/coran/${S.last.s}?a=${S.last.a}` : '#/coran'}"><span class="hci">${I.book}</span><span class="hct"><small>${L ? `Lecture · v. ${S.last.a}` : 'Lecture'}</small><b>${L ? esc(L.tr) : 'Le Coran'}</b></span></a>`
    + `<div class="hce${playing ? ' on' : ''}"><button class="hqb" id="hqb" aria-label="${playing ? 'Pause' : S1 ? 'Reprendre l’écoute' : 'Écouter le Coran'}">${playing ? '❚❚' : '▶'}</button><a href="#/ecoute" class="hct"><small>${playing ? 'En écoute' : 'Écoute'}</small><b>${S1 ? esc(S1.tr) : 'Récitateurs'}</b></a></div>`;
  $('#hqb').onclick = async () => {
    if (QA.el && QA.el.src && QA.rec) { QA.el.paused ? QA.el.play() : QA.el.pause(); }
    else if (p) { await qaResume(); }
    else { location.hash = '#/ecoute'; return; }
    setTimeout(() => route.name === 'home' && homeEcoute(), 350);
  };
}
function homeFajr() {
  const F = fajrTimes(); const el = $('#hfajr'); if (!el) return; if (!F) { el.innerHTML = ''; return; }
  const set = fajrDays(); const st = fajrStats(set); const done = set.has(dayKey());
  const isha = F.T.isha; const night = F.now >= isha || F.mode === 'avant';
  if (F.mode === 'maintenant' && !done) {
    el.innerHTML = `<div class="hfj now"><a href="#/fajr" class="hfjm"><span class="kicker">C’est l’heure de Fajr</span><b>Jusqu’à ${hm(F.T.sunrise)}</b><small>${st.cur ? `Série : ${st.cur} jour${st.cur > 1 ? 's' : ''}, garde-la` : 'Commence ta série aujourd’hui'}</small></a><button class="hfjb" id="hfjb">J’ai prié ✓</button></div>`;
    $('#hfjb').onclick = () => { fajrLog(); toast('Qu’Allah accepte ton Fajr'); homeFajr(); };
  } else if (night) {
    const next = F.mode === 'avant' ? F.T.fajr : F.T1.fajr;
    el.innerHTML = `<div class="hfj"><a href="#/fajr" class="hfjm"><span class="kicker">Ce soir</span><b>Fajr à ${hm(next)}</b><small>${st.cur ? `${st.cur} jour${st.cur > 1 ? 's' : ''} d’affilée · ` : ''}Dors tôt, ton réveil est prêt ?</small></a>${alarmBtn(next, 'mini')}</div>`;
    bindAlarm(el);
  } else el.innerHTML = '';
}

/* ---------- Mon groupe : communauté privée sur invitation ---------- */
const G_COL = ['#e8c26a', '#7ff0dd', '#ff8fb1', '#a9b8ff', '#5fdc9a', '#ffb070', '#c98cff', '#5ab0ff', '#ff7a7a', '#d8f07a', '#f2a9ff', '#8fe3ff'];
const G_ST = { dispo: ['Disponible', '🟢'], tawaf: ['Au tawaf', '🕋'], sai: ['Au sa’i', '🚶'], priere: ['Je prie', '🤲'], route: ['En route', '🧭'], hotel: ['À l’hôtel', '🏨'], repos: ['Repos', '😴'] };
const G_PLACES = ['Porte 79 · Roi Fahd', 'Porte 1 · Roi Abdelaziz', 'Tour de l’horloge', 'Fontaines de Zamzam', 'Ṣafâ', 'Marwa', 'Mon hôtel'];
const G = { st: null, timer: 0, share: null, last: 0 };
const gMe = () => store.get('grp', null);
const gAuthB = () => { const g = gMe(); return g ? { gid: g.gid, mid: g.mid, tok: g.tok } : null; };
const gAuthOf = (g) => ({ gid: g.gid, mid: g.mid, tok: g.tok });
function gList() { const me = gMe(); let l = store.get('grps', null) || []; if (me && !l.some((x) => x.gid === me.gid)) l = [...l, me]; l = l.map((x) => (me && x.gid === me.gid ? me : x)); store.set('grps', l); return l; }
function gPark() { const me = gMe(); if (!me) return; store.set('grp.c.' + me.gid, store.get('grp.cache', null)); store.set('grp.s.' + me.gid, store.get('grp.seen', 0)); }
function gUse(g) { const cur = gMe(); if (cur && g && cur.gid === g.gid) return; gList(); if (G.share) gShareStop(); gPark(); store.set('grp', g || null); store.set('grp.cache', g ? store.get('grp.c.' + g.gid, null) : null); store.set('grp.seen', g ? store.get('grp.s.' + g.gid, 0) || 0 : 0); G.st = store.get('grp.cache', null); G.pend = []; G.autoK = ''; gSwAuth(); }
function gAdd(g) { const l = gList(); gUse(g); store.set('grps', [...l.filter((x) => x.gid !== g.gid), g]); gSwAuth(); }
function gDrop(gid) { const l = gList().filter((x) => x.gid !== gid); store.set('grps', l); store.set('grp.c.' + gid, null); store.set('grp.s.' + gid, null); const me = gMe(); if (me && me.gid === gid) { if (G.share) gShareStop(); store.set('grp', null); store.set('grp.cache', null); store.set('grp.seen', 0); G.st = null; if (l[0]) gUse(l[0]); } gSwAuth(); }
function gUnread(gid) { const me = gMe(); const act = me && me.gid === gid; const c = store.get(act ? 'grp.cache' : 'grp.c.' + gid, null); const seen = store.get(act ? 'grp.seen' : 'grp.s.' + gid, 0) || 0; if (!c || !c.events) return { n: 0, lost: false }; return { n: c.events.filter((e) => e.kind === 'say' && e.mid !== c.me && e.at > seen).length, lost: c.events.some((e) => e.kind === 'lost' && Date.now() - e.at < 3600e3 && e.mid !== c.me) }; }
async function gOthers() {
  const me = gMe(); const l = gList().filter((x) => !me || x.gid !== me.gid);
  await Promise.all(l.map(async (x) => { try { const r = await gApi('state', { ...gAuthOf(x), push: gPushId() }); if (r.ok && r.members) store.set('grp.c.' + x.gid, r); else if (r.err === 'auth') gDrop(x.gid); } catch {} }));
  gTabs();
}
function gTabs() {
  const el = $('#gxtabs'); if (!el) return; const l = gList(), me = gMe(); if (!me || l.length < 2) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false; el.innerHTML = l.map((x) => { const u = x.gid === me.gid ? { n: 0 } : gUnread(x.gid); return `<button class="gxtab ${x.gid === me.gid ? 'on' : ''}" data-gsw="${x.gid}">${esc(x.name || 'Groupe')}${u.lost ? '<i class="red">!</i>' : u.n ? `<i>${u.n > 9 ? '9+' : u.n}</i>` : ''}</button>`; }).join('');
  el.querySelectorAll('[data-gsw]').forEach((b) => (b.onclick = () => gSwitch(b.dataset.gsw)));
}
function gSwitch(gid) { const t = gList().find((x) => x.gid === gid); const me = gMe(); if (!t || (me && me.gid === gid)) return; buzz(8); gUse(t); history.replaceState(null, '', '#/groupe'); viewGroupe(); }
function gAddSheet() { sheet(`<h2>Ajouter un autre groupe</h2><p class="muted">Tu gardes « ${esc((gMe() || {}).name || 'ton groupe')} » et tu en ajoutes un autre : ta famille, ton groupe de omra… Tu passes de l’un à l’autre avec les onglets en haut de l’écran Groupe.</p><button class="bigbtn" id="ga1">Créer un groupe</button><button class="act" id="ga2" style="justify-content:center;margin-top:8px">J’ai reçu un lien d’invitation</button>`, (p2) => { p2.querySelector('#ga1').onclick = gCreate; p2.querySelector('#ga2').onclick = gPaste; }); }
async function gApi(path, body = {}) {
  const r = await fetch(PUSH_URL + '/g/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({ ok: false })); if (!r.ok && !j.err) j.err = 'http' + r.status; return j;
}
const gPushId = () => (remPrefs().on ? pushId() : '');
const ini = (n) => (String(n || '?').trim()[0] || '?').toUpperCase();
const ago = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'à l’instant' : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} j`; };
const gAv = (m, sz = 40) => `<span class="gav" style="--c:${G_COL[m.color || 0]};--s:${sz}px" title="${esc(m.name)}">${esc(ini(m.name))}${m.st && m.st !== 'dispo' ? `<i>${G_ST[m.st] ? G_ST[m.st][1] : ''}</i>` : ''}</span>`;
function gInviteUrl(g) { return `${location.origin}${location.pathname}#/groupe?j=${g.gid}.${g.key}`; }
async function gShareInvite(st) {
  const g = { ...gMe(), key: st.group.key }; let url = gInviteUrl(g);
  try { const r = await gApi('invcode', gAuthB()); if (r.ok && r.code) url = `https://nouromra.com/g/${r.code}`; } catch {}
  const text = `🕋 Rejoins notre groupe « ${st.group.name} » sur Nour, un toucher suffit :`;
  try { if (navigator.share) { await navigator.share({ title: 'Nour · ' + st.group.name, text, url }); return; } } catch { return; }
  try { await navigator.clipboard.writeText(text + ' ' + url); toast('Lien copié : colle-le dans WhatsApp'); } catch { sheet(`<h2>Lien d’invitation</h2><p class="muted">Copie-le et envoie-le :</p><input class="nomin" value="${esc(url)}" readonly onclick="this.select()">`); }
}
function gForm(title, sub, fields, btn, onok) {
  const g = gMe() || {}; const col = g.color ?? Math.floor(Math.random() * 12);
  sheet(`<h2>${title}</h2>${sub ? `<p class="muted">${sub}</p>` : ''}
    ${fields.includes('group') ? '<label class="glab">Nom du groupe</label><input class="nomin" id="ggrp" maxlength="40" placeholder="Omra famille, groupe de la mosquée…">' : ''}
    <label class="glab">Ton prénom, tel que le groupe te connaît</label><input class="nomin" id="gname" maxlength="24" value="${esc(store.get('grp.name', ''))}" placeholder="Prénom">
    <label class="glab">Ta couleur</label><div class="gcols">${G_COL.map((c, i) => `<button data-c="${i}" style="--c:${c}" aria-pressed="${i === col}"></button>`).join('')}</div>
    <button class="bigbtn" id="gok" style="margin-top:14px">${btn}</button><p class="muted" id="gerr" style="font-size:13px;color:#ff9c7a"></p>`, (pn) => {
    let c = col; pn.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { c = +b.dataset.c; pn.querySelectorAll('[data-c]').forEach((x) => x.setAttribute('aria-pressed', x === b)); buzz(8); }));
    pn.querySelector('#gok').onclick = async () => {
      const name = pn.querySelector('#gname').value.trim(); const grp = pn.querySelector('#ggrp')?.value.trim();
      if (!name) { pn.querySelector('#gerr').textContent = 'Écris ton prénom.'; return; }
      if (fields.includes('group') && !grp) { pn.querySelector('#gerr').textContent = 'Donne un nom au groupe.'; return; }
      const b = pn.querySelector('#gok'); b.disabled = true; b.textContent = 'Un instant…';
      try { await onok({ name, group: grp, color: c }); store.set('grp.name', name); }
      catch (e) { b.disabled = false; b.textContent = btn; pn.querySelector('#gerr').textContent = navigator.onLine ? 'Le service des groupes n’est pas encore disponible. Réessaie un peu plus tard.' : 'Pas de réseau : réessaie dès que tu es connecté.'; }
    };
  });
}
function gCreate() {
  gForm('Créer un groupe', 'Privé : seules les personnes qui ont ton lien peuvent entrer.', ['group'], 'Créer le groupe', async ({ name, group, color }) => {
    const r = await gApi('create', { group, name, color, push: gPushId() }); if (!r.ok || !r.gid) throw new Error(r.err || 'srv');
    gAdd({ gid: r.gid, key: r.key, mid: r.mid, tok: r.tok, name: r.name, color }); closeSheet(); toast('Groupe créé : invite tes proches'); history.replaceState(null, '', '#/groupe'); viewGroupe();
  });
}
function gJoin(gid, key) {
  gForm('Rejoindre le groupe', 'Tu as reçu une invitation. Tes proches verront ton prénom et ce que tu choisis de partager, rien d’autre.', [], 'Rejoindre', async ({ name, color }) => {
    const r = await gApi('join', { gid, key, name, color, push: gPushId() });
    if (!r.ok || !r.mid) { if (r.err === 'lien') { closeSheet(); toast('Ce lien n’est plus valable : demande-en un nouveau'); return; } throw new Error(r.err || 'srv'); }
    gAdd({ gid: r.gid, key, mid: r.mid, tok: r.tok, name: r.name, color }); closeSheet(); toast(`Bienvenue dans « ${r.name} »`); history.replaceState(null, '', '#/groupe'); viewGroupe();
  });
}
function gPrayerTime(k, off) {
  const pos = store.get('pos', null); if (!pos) return null; const now = new Date();
  let T = prayerTimes(now, pos.lat, pos.lng, S.ptm || autoMethod(pos), !!S.hanafi); let t = new Date(+T[k] + off * 60000);
  if (t < now) { const d = new Date(now); d.setDate(d.getDate() + 1); T = prayerTimes(d, pos.lat, pos.lng, S.ptm || autoMethod(pos), !!S.hanafi); t = new Date(+T[k] + off * 60000); }
  return t;
}
function gRdvForm() {
  const pos = store.get('pos', null); let place = G_PLACES[0], when = pos ? 'asr' : 'm30', off = 20, here = null;
  const Ps = [['dhuhr', 'Dhohr'], ['asr', '‘Asr'], ['maghrib', 'Maghrib'], ['isha', '‘Ichâ']];
  const calc = () => { if (when.startsWith('m')) return { at: new Date(Date.now() + +when.slice(1) * 60000), rel: `dans ${when.slice(1)} min` }; const t = gPrayerTime(when, off); const n = Ps.find((p) => p[0] === when)[1]; return t ? { at: t, rel: `après ${n} + ${off} min` } : null; };
  sheet(`<h2>Fixer un rendez-vous</h2>
    <label class="glab">Où ?</label><div class="gchips" id="gpl">${G_PLACES.map((p) => `<button data-p="${esc(p)}" aria-pressed="${p === place}">${esc(p)}</button>`).join('')}<button data-p="__here">📍 Ici, ma position</button></div>
    <input class="nomin" id="gpltx" maxlength="60" placeholder="Ou écris : porte 76, sortie du Mas’â…" style="margin-top:8px">
    <label class="glab">Quand ?</label><div class="gchips" id="gwh">${pos ? Ps.map(([k, n]) => `<button data-w="${k}" aria-pressed="${k === when}">Après ${n}</button>`).join('') : ''}${['m15', 'm30', 'm60'].map((k) => `<button data-w="${k}" aria-pressed="${k === when}">Dans ${k.slice(1)} min</button>`).join('')}</div>
    <div class="gchips gofs" id="gof" ${when.startsWith('m') ? 'hidden' : ''}>${[10, 20, 30, 45].map((n) => `<button data-o="${n}" aria-pressed="${n === off}">+${n} min</button>`).join('')}</div>
    <div class="gwhen" id="gwhen"></div>
    <input class="nomin" id="gnote" maxlength="120" placeholder="Un mot (facultatif) : on va manger ensemble…">
    ${(G.st && G.st.group.sgs || []).length ? `<label class="glab">Pour qui ?</label><div class="gchips" id="gtg"><button data-t="" aria-pressed="true">Tout le groupe</button>${G.st.group.sgs.map((x) => `<button data-t="${esc(x)}" aria-pressed="false">${esc(x)}</button>`).join('')}</div>` : ''}
    <button class="bigbtn" id="grdvok" style="margin-top:12px">Envoyer au groupe</button>`, (pn) => {
    let tgt = ''; pn.querySelectorAll('#gtg [data-t]').forEach((b) => (b.onclick = () => { tgt = b.dataset.t; pn.querySelectorAll('#gtg [data-t]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
    const upd = () => { const c = calc(); pn.querySelector('#gwhen').innerHTML = c ? `<b>${hm(c.at)}</b><span>${esc(c.rel)}${c.at.getDate() !== new Date().getDate() ? ' · demain' : ''}</span>` : '<span>Active ta position pour caler l’heure sur la prière.</span>'; pn.querySelector('#gof').hidden = when.startsWith('m'); };
    pn.querySelectorAll('[data-p]').forEach((b) => (b.onclick = async () => {
      pn.querySelectorAll('[data-p]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      if (b.dataset.p === '__here') { b.textContent = '📍 Recherche…'; const p = await getPos(); if (p) { here = p; place = 'Ici, où je suis'; b.textContent = '📍 Ici, ma position ✓'; } else b.textContent = '📍 Position indisponible'; }
      else { place = b.dataset.p; here = null; }
    }));
    pn.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { when = b.dataset.w; pn.querySelectorAll('[data-w]').forEach((x) => x.setAttribute('aria-pressed', x === b)); upd(); }));
    pn.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => { off = +b.dataset.o; pn.querySelectorAll('[data-o]').forEach((x) => x.setAttribute('aria-pressed', x === b)); upd(); }));
    upd();
    pn.querySelector('#grdvok').onclick = async () => {
      const c = calc(); if (!c) return; const tx = pn.querySelector('#gpltx').value.trim(); const b = pn.querySelector('#grdvok'); b.disabled = true;
      if (!here && /\b(porte|bab|gate)\b|^porte/i.test(tx || place)) { try { const pg = await portFind(tx || place); if (pg) here = { lat: pg.lat, lng: pg.lng }; } catch {} }
      const r = await gApi('rdv', { ...gAuthB(), place: tx || place, note: pn.querySelector('#gnote').value.trim(), tgt, at: +c.at, rel: c.rel, lat: here?.lat, lng: here?.lng, tz: Intl.DateTimeFormat().resolvedOptions().timeZone }).catch(() => ({ ok: false }));
      if (!r.ok) { b.disabled = false; toast('Pas envoyé : vérifie ton réseau'); return; }
      closeSheet(); toast('Rendez-vous envoyé au groupe'); buzz([30, 40, 30]); gRefresh();
    };
  });
}
function gShareStart(mins, untilTs) {
  const until = untilTs || Date.now() + mins * 60000; G.share = { until, watch: null, lastSent: 0 };
  store.set('grp.share', until);
  const send = (p) => { if (!G.share) return; if (Date.now() > G.share.until) { gShareStop(true); return; } if (Date.now() - G.share.lastSent < 40000) return; G.share.lastSent = Date.now(); gApi('pos', { ...gAuthB(), lat: p.coords.latitude, lng: p.coords.longitude, until: G.share.until }).catch(() => {}); };
  if (navigator.geolocation) G.share.watch = navigator.geolocation.watchPosition((p) => { G.myPos = { lat: p.coords.latitude, lng: p.coords.longitude }; send(p); }, () => toast('Position indisponible'), { enableHighAccuracy: true, maximumAge: 15000 });
}
function gShareStop(auto) { if (G.share && G.share.watch != null) navigator.geolocation.clearWatch(G.share.watch); G.share = null; store.set('grp.share', 0); if (gMe()) gApi('pos', { ...gAuthB(), until: 0 }).catch(() => {}); if (auto) toast('Partage de position terminé'); }
function gResume() { const u = store.get('grp.share', 0); if (u > Date.now() && !G.share && gMe()) gShareStart(0, u); }
function gNav(m, extra) {
  sheet(`<h2>${m.title ? esc(m.title) : 'Rejoindre ' + esc(m.name)}</h2><div class="gnav"><div class="gnarr" id="gnarr">${I.back}</div><b id="gndist">…</b><small id="gnhint">Tiens le téléphone à plat devant toi</small></div>
    <a class="act" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${m.pos.lat},${m.pos.lng}&travelmode=walking">${plIcon('rdv', 20)}<span style="flex:1">Itinéraire dans Google Maps</span></a>${extra && extra.html ? extra.html : ''}`, (pn) => { if (extra && extra.bind) extra.bind(pn);
    let head = null, me = G.myPos || (NAV.pos ? { lat: NAV.pos.lat, lng: NAV.pos.lng } : null); const upd = () => { if (!pn.isConnected) return stop(); if (!me) return; const d = geoDist(me, m.pos), br = geoBear(me, m.pos); pn.querySelector('#gndist').textContent = fmtDist(d); const a = pn.querySelector('#gnarr'); a.style.transform = `rotate(${(head == null ? br : br - head) + 180}deg)`; pn.querySelector('#gnhint').textContent = head == null ? `Vers ${cardinal(br)}` : d < 25 ? 'Tu y es presque : regarde autour de toi' : 'Suis la flèche'; };
    const w = navigator.geolocation ? navigator.geolocation.watchPosition((p) => { me = { lat: p.coords.latitude, lng: p.coords.longitude }; G.myPos = me; upd(); }, () => {}, { enableHighAccuracy: true }) : null;
    const h = (e) => { const v = e.webkitCompassHeading != null ? e.webkitCompassHeading : e.absolute || e.type === 'deviceorientationabsolute' ? 360 - e.alpha : null; if (v != null) { head = v; upd(); } };
    const ev = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation'; window.addEventListener(ev, h);
    const stop = () => { window.removeEventListener(ev, h); if (w != null) navigator.geolocation.clearWatch(w); };
    upd();
  });
}
function gRadar(st) {
  const me = G.myPos; const others = st.members.filter((m) => !m.me && m.pos);
  if (!others.length) return `<div class="gradar empty"><div class="grring"></div><div class="grring r2"></div><span class="grme">${gAv(st.members.find((m) => m.me) || {}, 34)}</span><p>Personne ne partage sa position pour l’instant.</p></div>`;
  const dots = others.map((m) => { if (!me) return ''; const d = geoDist(me, m.pos), b = geoBear(me, m.pos); const r = Math.min(46, 10 + Math.log10(Math.max(1, d)) * 12); const x = 50 + r * Math.sin((b * Math.PI) / 180), y = 50 - r * Math.cos((b * Math.PI) / 180); return `<button class="grdot" data-nav="${m.mid}" style="left:${x}%;top:${y}%">${gAv(m, 34)}<small>${esc(m.name)} · ${fmtDist(d)}</small></button>`; }).join('');
  return `<div class="gradar"><div class="grring"></div><div class="grring r2"></div><div class="grring r3"></div><span class="grn">N</span><span class="grme">${gAv(st.members.find((m) => m.me) || {}, 34)}</span>${me ? dots : '<p>Active ta position pour voir où ils sont.</p>'}</div>
    <div class="glist">${others.map((m) => `<button class="gmrow" data-nav="${m.mid}">${gAv(m, 36)}<span><b>${esc(m.name)}</b><small>${me ? `${fmtDist(geoDist(me, m.pos))} vers ${cardinal(geoBear(me, m.pos))}` : 'Position partagée'} · ${ago(m.pos.at)}</small></span><span class="gjoin">Rejoindre ›</span></button>`).join('')}</div>`;
}
function gRdvCard(r, st) {
  const by = st.members.find((m) => m.mid === r.by); const mine = (r.ans.find((a) => a.mid === st.me) || {}).ans; const at = new Date(r.at); const mins = Math.round((r.at - Date.now()) / 60000);
  const lab = { arrive: 'J’arrive', la: 'Je suis là', retard: 'En retard', non: 'Sans moi' };
  const who = (k) => r.ans.filter((a) => a.ans === k).map((a) => st.members.find((m) => m.mid === a.mid)).filter(Boolean);
  return `<div class="grdv"><div class="grdvt"><div class="grdvh"><b>${hm(at)}</b><small>${mins > 0 ? (mins >= 60 ? `dans ${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, '0')}` : `dans ${mins} min`) : mins > -15 ? 'maintenant' : 'passé'}</small></div>
      <div style="flex:1;min-width:0"><span class="kicker">Rendez-vous${r.tgt ? ' · ' + esc(r.tgt) : ''}${r.rel ? ' · ' + esc(r.rel) : ''}</span><h3>${esc(r.place)}</h3>${r.note ? `<p>${esc(r.note)}</p>` : ''}<small class="muted">Proposé par ${esc(by ? by.name : '…')}</small></div></div>
    <div class="grans">${['la', 'arrive', 'retard'].map((k) => who(k).length ? `<span class="gansg"><span class="gstack">${who(k).map((m) => gAv(m, 26)).join('')}</span>${lab[k]}</span>` : '').join('')}</div>
    <div class="gansb">${['arrive', 'la', 'retard', 'non'].map((k) => `<button data-ans="${k}" data-rid="${r.id}" aria-pressed="${mine === k}">${lab[k]}</button>`).join('')}</div>
    ${r.lat != null ? `<button class="act" data-goto="${r.lat},${r.lng}" data-name="${esc(r.place)}">${IC.compass}<span style="flex:1">Y aller avec la flèche</span></button>` : ''}</div>`;
}
async function gRefresh(silent) {
  if (route.name !== 'groupe' || !gMe()) return;
  try { const st = await gApi('state', { ...gAuthB(), push: gPushId() }); if (st.ok && st.members) { G.st = st; store.set('grp.cache', st); gDraw(); } else if (st.err === 'auth') { gDrop(gMe().gid); toast('Tu ne fais plus partie de ce groupe'); viewGroupe(); } }
  catch (e) { console.error('grp', e); if (!silent) toast('Pas de réseau : affichage de la dernière mise à jour'); }
}
function gChat(st) {
  const ev = st.events.filter((e) => ['say', 'join', 'found', 'call'].includes(e.kind)).slice(0, 60).reverse();
  if (!ev.length) return '<p class="gchatempty">Écris au groupe ou touche une réponse rapide. Chacun reçoit une notification.</p>';
  let lastDay = '', lastMid = '';
  return ev.map((e) => {
    const m = st.members.find((x) => x.mid === e.mid) || { name: 'Un membre', color: 0 }; const mine = e.mid === st.me;
    const d = new Date(e.at); const day = d.toDateString(); let out = '';
    if (day !== lastDay) { out += `<div class="gday">${day === new Date().toDateString() ? 'Aujourd’hui' : d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</div>`; lastDay = day; lastMid = ''; }
    if (e.kind !== 'say') { lastMid = ''; return out + `<div class="gsys">${esc(m.name)} ${e.kind === 'join' ? 'a rejoint le groupe' : e.kind === 'call' ? 'a fait l’appel ✋' : 'a retrouvé le groupe ✓'} · ${hm(d)}</div>`; }
    const cont = lastMid === e.mid; lastMid = e.mid;
    const body = e.lat != null ? `<button class="gposm" data-pm="${e.lat},${e.lng}" data-n="${esc(m.name)}">${plIcon('rdv', 16)}<span><b>${mine ? 'Ma position' : 'Sa position'}</b><small>${G.myPos && !mine ? fmtDist(geoDist(G.myPos, { lat: e.lat, lng: e.lng })) + ' · ' : ''}Y aller avec la flèche</small></span></button>${e.text ? `<p>${esc(e.text)}</p>` : ''}` : `<p>${esc(e.text)}</p>`;
    return out + `<div class="gmsg ${mine ? 'me' : ''} ${cont ? 'cont' : ''}">${!mine ? `<span class="gmav">${cont ? '' : gAv(m, 28)}</span>` : ''}<div class="gbub">${!mine && !cont ? `<b class="gmn" style="color:${G_COL[m.color] || 'var(--gold)'}">${esc(m.name)}</b>` : ''}${e.tgt ? `<span class="gmtg">→ ${esc(e.tgt)}</span>` : ''}${body}<small>${hm(d)}</small></div></div>`;
  }).join('');
}
function gSgHtml(st) {
  const sgs = st.group.sgs || []; const me = st.members.find((m) => m.me) || {}; const owner = st.me === st.group.owner;
  if (!sgs.length && !owner) return '';
  return `<div class="gsgs"><div class="gsgh"><b>Sous-groupes</b><small>${sgs.length ? 'Touche pour en faire partie. Les messages et rendez-vous peuvent viser un sous-groupe ; l’alerte « perdu » va toujours à tout le monde.' : 'Ex. : Femmes, Hommes, Avec le fauteuil.'}</small></div>
    <div class="gsgl">${sgs.map((x) => { const n = st.members.filter((m) => (m.sg || []).includes(x)).length; const inn = (me.sg || []).includes(x); return `<button class="gsg" data-sg="${esc(x)}" aria-pressed="${inn}">${inn ? '✓ ' : ''}${esc(x)}<small>${n}</small></button>`; }).join('')}
    ${owner ? `<button class="gsg add" id="gsgadd">+ Créer</button>` : ''}</div>
    ${owner && !sgs.length ? `<div class="gsgsug">${['Femmes', 'Hommes', 'Avec le fauteuil', 'Enfants'].map((x) => `<button data-sgnew="${x}">+ ${x}</button>`).join('')}</div>` : ''}
    ${owner && sgs.length ? '<button class="ghost" id="gsgman" style="margin-top:6px">Gérer les sous-groupes</button>' : ''}</div>`;
}
function gSgBind(st, A, redraw) {
  const v = $('#gbody'); if (!v) return; const me = st.members.find((m) => m.me) || {};
  const setAll = async (L) => { const r = await gApi('sgs', { ...A, sgs: L }).catch(() => ({ ok: false })); if (!r.ok) { toast('Pas enregistré : vérifie ton réseau'); return; } st.group.sgs = r.sgs; gDraw(); redraw && redraw(); gRefresh(true); };
  v.querySelectorAll('[data-sg]').forEach((b) => (b.onclick = async () => { const x = b.dataset.sg; const cur = new Set(me.sg || []); cur.has(x) ? cur.delete(x) : cur.add(x); me.sg = [...cur]; buzz(10); redraw && redraw(); const r = await gApi('mysg', { ...A, sg: me.sg }).catch(() => ({ ok: false })); if (!r.ok) toast('Pas enregistré : vérifie ton réseau'); }));
  v.querySelectorAll('[data-sgnew]').forEach((b) => (b.onclick = () => setAll([...(st.group.sgs || []), b.dataset.sgnew])));
  const add = $('#gsgadd'); if (add) add.onclick = () => sheet(`<h2>Nouveau sous-groupe</h2><input class="nomin" id="gsgn" maxlength="20" placeholder="Ex. : Femmes, Famille, Bus 2"><button class="bigbtn" id="gsgok" style="margin-top:10px">Créer</button>`, (pn) => { const go = () => { const n = pn.querySelector('#gsgn').value.trim(); if (!n) return; setAll([...(st.group.sgs || []), n]); }; pn.querySelector('#gsgok').onclick = go; pn.querySelector('#gsgn').onkeydown = (e) => { if (e.key === 'Enter') go(); }; setTimeout(() => pn.querySelector('#gsgn').focus(), 100); });
  const man = $('#gsgman'); if (man) man.onclick = () => sheet(`<h2>Sous-groupes</h2>${(st.group.sgs || []).map((x) => `<div class="gmem"><span><b>${esc(x)}</b><small>${st.members.filter((m) => (m.sg || []).includes(x)).map((m) => esc(m.name)).join(', ') || 'Personne pour l’instant'}</small></span><button class="gkick" data-sgdel="${esc(x)}" aria-label="Supprimer">✕</button></div>`).join('')}`, (pn) => pn.querySelectorAll('[data-sgdel]').forEach((b) => (b.onclick = () => setAll((st.group.sgs || []).filter((x) => x !== b.dataset.sgdel)))));
}
const G_Q = ['J’arrive', 'Attendez-moi', 'On prie ici', 'Je suis à l’hôtel', 'Tout va bien ✓'];
const G_LAB = { arrive: 'J’arrive', la: 'Je suis là', retard: 'En retard', non: 'Sans moi' };
const G_CLK = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
const G_SEND = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4l17.4-7.5a1 1 0 0 0 0-1.8L3.4 3.6a.9.9 0 0 0-1.2 1.1L4.6 11l8.4 1-8.4 1-2.4 6.3a.9.9 0 0 0 1.2 1.1z"/></svg>';
const G_PLUS = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
const gIn = (mins) => mins > 0 ? (mins >= 60 ? `dans ${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, '0')}` : `dans ${mins} min`) : mins > -15 ? 'maintenant' : 'passé';
const gLostList = (st) => st.events.filter((e) => e.kind === 'lost' && Date.now() - e.at < 90 * 60000 && !st.events.some((f) => f.kind === 'found' && f.mid === e.mid && f.at > e.at));
const gUpRdv = (st) => st.rdv.filter((r) => r.at > Date.now() - 20 * 60000).sort((a, b) => a.at - b.at);
const gSharing = () => !!(G.share && G.share.until > Date.now());
const gAtBottom = (b) => !b || b.scrollHeight - b.scrollTop - b.clientHeight < 90;
const G_DL = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>';
const gIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
function gSetup() {
  if (store.get('grp.setupx', 0) > Date.now()) return '';
  if (!isStandalone() && !store.get('grp.inst')) {
    return `<div class="gxinst" data-act="inst"><i class="gxishine"></i><div class="gxiph"><div class="gxigrid"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="gxislot"></i></div><div class="gxidrop">${NOUR_ICON(14)}</div></div><div class="gxit"><b>Mets Nour sur ton écran d’accueil</b><span>Messages, appel et alertes du groupe arrivent même appli fermée.</span><button class="gxibtn" data-act="inst">Installer</button></div><button class="gxix" data-act="setupx" aria-label="Plus tard">✕</button></div>`;
  }
  if (pushOK() && !(remPrefs().on && Notification.permission === 'granted')) {
    const den = Notification.permission === 'denied';
    return `<div class="gxset"><span class="gxsi">${IC.bell}</span><span class="gxlt"><b>Reçois les messages du groupe</b><small>${den ? 'Notifications bloquées : réglages du téléphone, Applis, Nour' : 'Même téléphone verrouillé, rien d’autre'}</small></span>${den ? '' : '<button class="gxsb" data-act="notif">Activer</button>'}<button class="gxsx" data-act="setupx" aria-label="Plus tard">✕</button></div>`;
  }
  return '';
}
async function gNotifOn() {
  try {
    const perm = await Notification.requestPermission(); if (perm !== 'granted') { toast('Sans ton accord, pas de notification'); gDraw(); return; }
    S.rem = S.rem && Object.keys(S.rem).length ? { ...remPrefs(), on: true } : { on: true, matin: false, soir: false, fajr: false, midi: false, pr: 0, dodoOn: false, coranOn: false, conseilOn: false };
    save(); await pushSync({ force: true }); await gRefresh(true); toast('Tu recevras les messages du groupe'); gDraw();
  } catch { toast('Pas réussi : vérifie ta connexion'); }
}
function gAutoSt(st, tx) {
  if (!gMe()) return; const k = st + '|' + tx; if (G.autoK === k) return; G.autoK = k;
  clearTimeout(G.autoT); G.autoT = setTimeout(() => { gList().forEach((x) => gApi('status', { ...gAuthOf(x), st, tx }).catch(() => { G.autoK = ''; })); const c = store.get('grp.cache', null); const me = c && c.members.find((m) => m.me); if (me) { me.st = st; me.st_tx = tx; me.st_at = Date.now(); store.set('grp.cache', c); } }, 1500);
}
function gSwAuth() { try { const a = gAuthB(); const m = {}; (store.get('grps', null) || []).forEach((x) => (m[x.gid] = gAuthOf(x))); if (a) m[a.gid] = a; caches.open('nour-push-cfg').then((c) => { const J = (o) => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json' } }); if (a) { c.put('/grp', J(a)); c.put('/grps', J(m)); } else { c.delete('/grp'); c.delete('/grps'); } }).catch(() => {}); } catch {} }
const gCall = (st) => { const c = st.events.find((e) => e.kind === 'call' && Date.now() - e.at < 45 * 60000); if (!c) return null; const here = new Set(st.events.filter((e) => e.kind === 'here' && e.text === c.id).map((e) => e.mid)); here.add(c.mid); return { c, here, by: st.members.find((m) => m.mid === c.mid), miss: st.members.filter((m) => !here.has(m.mid)) }; };
function gCallCard(st) {
  const k = gCall(st); if (!k) return ''; const tot = st.members.length; const n = tot - k.miss.length; const ok = k.here.has(st.me);
  if (!ok) return `<div class="gxcall ask"><span class="gxsi">✋</span><span class="gxlt"><b>${esc(k.by ? k.by.name : 'Le groupe')} fait l’appel</b><small>${n} présent${n > 1 ? 's' : ''} sur ${tot}</small></span><button class="gxsb" data-act="here" data-cid="${k.c.id}">Présent ✓</button></div>`;
  return `<button class="gxcall" data-act="callv"><span class="gxsi">✋</span><span class="gxlt"><b>${k.miss.length ? `Appel · ${n} présent${n > 1 ? 's' : ''} sur ${tot}` : `Tout le monde est là · ${tot} sur ${tot}`}</b><small>${k.miss.length ? 'Manque : ' + esc(k.miss.map((m) => m.name).join(', ')) : 'Appel lancé ' + ago(k.c.at)}</small></span><span class="gxcn ${k.miss.length ? '' : 'ok'}">${n}/${tot}</span></button>`;
}
function gCallSheet() {
  const st = G.st; const k = st && gCall(st); if (!k) return;
  sheet(`<h2>L’appel</h2><p class="muted">Lancé par ${esc(k.by ? k.by.name : '…')} ${ago(k.c.at)}. Chacun a reçu une notification avec « Présent ».</p>
    <div class="gmembers">${st.members.map((m) => { const ok = k.here.has(m.mid); return `<div class="gmem">${gAv(m, 36)}<span><b>${esc(m.name)}${m.me ? ' (moi)' : ''}</b><small>${ok ? '✓ Présent' : 'Pas encore répondu'}${m.pos ? ' · position partagée' : ''}</small></span>${!ok && m.pos && !m.me ? `<button class="gkick" data-nav="${m.mid}" aria-label="Rejoindre">${plIcon('rdv', 16)}</button>` : ok ? '<span class="gxok">✓</span>' : ''}</div>`; }).join('')}</div>
    ${k.miss.length ? '<button class="bigbtn" id="gcallre" style="margin-top:12px">Relancer ceux qui manquent</button>' : ''}`, (pn) => {
    pn.querySelectorAll('[data-nav]').forEach((b) => (b.onclick = () => { const m = st.members.find((x) => x.mid === b.dataset.nav); if (m && m.pos) gNav(m); }));
    const re = pn.querySelector('#gcallre'); if (re) re.onclick = async () => { re.disabled = true; const r = await gApi('call', { ...gAuthB(), again: k.c.id }).catch(() => ({ ok: false })); if (r.ok) { toast('Relance envoyée à ceux qui manquent'); closeSheet(); gRefresh(true); } else { re.disabled = false; toast('Pas envoyé : vérifie ton réseau'); } };
  });
}
function gCallStart() {
  sheet(`<h2>Faire l’appel</h2><p class="muted">Chaque membre reçoit une notification avec un bouton « Présent ». Tu vois tout de suite qui manque.</p><button class="bigbtn" id="gcallgo" style="margin-top:6px">Lancer l’appel</button>`, (pn) => (pn.querySelector('#gcallgo').onclick = async () => { const b = pn.querySelector('#gcallgo'); b.disabled = true; const r = await gApi('call', gAuthB()).catch(() => ({ ok: false })); if (!r.ok) { b.disabled = false; toast('Pas envoyé : vérifie ton réseau'); return; } closeSheet(); buzz([30, 40, 30]); toast('Appel lancé'); gRefresh(true); }));
}
function gPendHtml() {
  return (G.pend || []).map((p) => `<div class="gmsg me pend"><div class="gbub">${p.tgt ? `<span class="gmtg">→ ${esc(p.tgt)}</span>` : ''}${p.lat != null ? `<span class="gposm">${plIcon('rdv', 16)}<span><b>Ma position</b><small>Envoi…</small></span></span>` : `<p>${esc(p.text)}</p>`}<small>Envoi…</small></div></div>`).join('');
}
function gEmptyFeed(st) {
  const alone = st.members.length < 2;
  return `<div class="gxempty"><div class="gxeorb">${st.members.slice(0, 5).map((m, i) => `<span style="--i:${i}">${gAv(m, 44)}</span>`).join('')}${alone ? '<span class="gxeq" style="--i:1">+</span><span class="gxeq" style="--i:2">+</span>' : ''}</div>
    <b>${alone ? 'Ton groupe est prêt' : 'Le fil du groupe'}</b><p>${alone ? 'Envoie le lien à tes proches : ils entrent en un toucher, sans compte.' : 'Ce que tu écris ici arrive chez chacun, avec une notification.'}</p>
    <div class="gxstart">${alone ? '<button class="pri" data-act="inv">Inviter mes proches</button>' : ''}<button data-q="Salam alaykoum tout le monde 👋"><i>👋</i>Dire salam</button><button data-act="pos"><i class="tl">${plIcon('rdv', 18)}</i>Envoyer ma position</button><button data-act="rdv"><i class="gd">${G_CLK}</i>Fixer un rendez-vous</button></div></div>`;
}
function gDock(st) {
  const sgs = st.group.sgs || []; const sig = sgs.join('|') + '#' + (G.to || ''); const d = $('#gxdock'); if (!d || d.dataset.sig === sig) return; d.dataset.sig = sig;
  const val = $('#gsay') ? $('#gsay').value : ''; const foc = document.activeElement && document.activeElement.id === 'gsay';
  d.innerHTML = `<div class="gxq"><button data-act="pos" class="tl">${plIcon('rdv', 16)}Ma position</button><button data-act="rdv" class="gd">${G_CLK}Rendez-vous</button><button data-act="call" class="pk">✋ Faire l’appel</button>${G_Q.map((q) => `<button data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
    <div class="gxc"><button class="gxplus" data-act="plus" aria-label="Ma situation, position en direct">${G_PLUS}</button>
      <div class="gxin">${sgs.length ? `<button class="gxto ${G.to ? 'on' : ''}" data-act="to">${esc(G.to || 'Tous')}<span>▾</span></button>` : ''}<input id="gsay" maxlength="300" enterkeyhint="send" autocomplete="off" placeholder="${G.to ? 'Pour « ' + esc(G.to) + ' »…' : 'Message au groupe…'}"></div>
      <button class="gxsend" id="gsayb" aria-label="Envoyer" disabled>${G_SEND}</button></div>`;
  const i = $('#gsay'); i.value = val; const sb = $('#gsayb'); const upd = () => { sb.disabled = !i.value.trim(); }; upd();
  i.oninput = upd; i.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); gSend(); } };
  sb.onclick = (e) => { e.preventDefault(); gSend(); i.focus(); };
  sb.onpointerdown = (e) => e.preventDefault();
  if (foc) i.focus();
}
async function gSay(text, extra = {}) {
  const p = { text, tgt: G.to || '', at: Date.now(), ...extra }; G.pend = [...(G.pend || []), p]; gFeed(G.st, true); buzz(8);
  const r = await gApi('say', { ...gAuthB(), text, tgt: G.to || '', ...extra }).catch(() => ({ ok: false }));
  if (!r.ok) { G.pend = (G.pend || []).filter((x) => x !== p); gFeed(G.st, true); toast('Pas envoyé : vérifie ton réseau'); return false; }
  await gRefresh(true); G.pend = (G.pend || []).filter((x) => x !== p); gFeed(G.st); return true;
}
async function gSend() { const i = $('#gsay'); if (!i) return; const t = i.value.trim(); if (!t) return; i.value = ''; $('#gsayb').disabled = true; if (!(await gSay(t)) && !i.value) { i.value = t; $('#gsayb').disabled = false; } }
async function gSendPos() { toast('Position en cours…'); const p = await getPos().catch(() => null); if (!p) { toast('Position indisponible'); return; } G.myPos = p; gSay('', { lat: p.lat, lng: p.lng }); }
function gFeed(st, force) {
  const b = $('#gmsgs'); if (!b || !st) return;
  const ev = st.events.filter((e) => ['say', 'join', 'found', 'call'].includes(e.kind));
  const sig = ev.length + ':' + (ev[0] ? ev[0].at : 0) + ':' + (G.pend || []).length + ':' + st.members.length;
  if (!force && b.dataset.sig === sig) return; b.dataset.sig = sig;
  const was = gAtBottom(b) || !b.dataset.ok; const prevH = b.scrollHeight, prevT = b.scrollTop;
  b.innerHTML = ev.length || (G.pend || []).length ? `<div class="gxtop"><span>${G_CLK}</span>Les messages restent quatre jours, puis s’effacent.</div>${ev.length ? gChat(st) : ''}${gPendHtml()}` : gEmptyFeed(st);
  b.classList.toggle('isempty', !ev.length && !(G.pend || []).length);
  if (b.classList.contains('isempty')) b.scrollTop = 0; else if (was) { b.scrollTop = b.scrollHeight; } else { b.scrollTop = prevT; if (b.scrollHeight > prevH) $('#gxdown').hidden = false; }
  b.dataset.ok = 1;
  const newest = Math.max(0, ...st.events.filter((e) => e.kind === 'say').map((e) => e.at)); if (newest) store.set('grp.seen', newest);
}
function gDraw() {
  const st = G.st; const gx = $('#gx'); if (!st || !gx) return;
  const sharing = gSharing(); const lost = gLostList(st); const rv = gUpRdv(st); const meId = st.me;
  $('#gtitle').textContent = st.group.name;
  $('#gxst').innerHTML = st.members.slice(0, 3).map((m) => gAv(m, 30)).join('');
  const nm = st.members.filter((m) => !m.me).map((m) => m.name);
  $('#gxsub').innerHTML = sharing ? `<i class="gxlive"></i>Position partagée · ${Math.max(1, Math.round((G.share.until - Date.now()) / 60000))} min` : nm.length ? esc(nm.slice(0, 3).join(', ') + (nm.length > 3 ? ` et ${nm.length - 3} autre${nm.length > 4 ? 's' : ''}` : '') + ' · toi') : 'Touche ici pour inviter';
  const pos = st.members.filter((m) => !m.me && m.pos).length; const mb = $('#gxmap'); mb.dataset.n = pos || ''; mb.classList.toggle('on', !!pos);
  const r0 = rv[0]; const mine = r0 && (r0.ans.find((a) => a.mid === meId) || {}).ans; const coming = r0 ? r0.ans.filter((a) => a.ans === 'arrive' || a.ans === 'la').length : 0;
  $('#gxpin').innerHTML = gSetup() + gCallCard(st) + lost.map((e) => { const m = st.members.find((x) => x.mid === e.mid); if (!m) return ''; return `<div class="gxlost"><span class="glicon">!</span><span class="gxlt"><b>${m.me ? 'Tu as signalé : groupe perdu' : esc(m.name) + ' a perdu le groupe'}</b><small>${esc(e.text || '')}${e.text ? ' · ' : ''}${ago(e.at)}</small></span>${m.me ? '<button data-act="found">Retrouvé ✓</button>' : m.pos ? `<button data-nav="${m.mid}">Le rejoindre</button>` : ''}</div>`; }).join('')
    + (r0 ? `<button class="gxrdv" data-act="rdvs"><span class="gxrt"><b>${hm(new Date(r0.at))}</b><small>${gIn(Math.round((r0.at - Date.now()) / 60000))}</small></span><span class="gxrp"><small>Rendez-vous${r0.tgt ? ' · ' + esc(r0.tgt) : ''}${rv.length > 1 ? ` · +${rv.length - 1} autre${rv.length > 2 ? 's' : ''}` : ''}</small><b>${esc(r0.place)}</b>${coming ? `<small>${coming} vien${coming > 1 ? 'nent' : 't'}</small>` : ''}</span><span class="gxra ${mine ? 'on' : ''}">${mine ? esc(G_LAB[mine]) : 'Répondre'}</span></button>` : '');
  gDock(st); gFeed(st);
}
function gRdvSheet() {
  const st = G.st; if (!st) return; const A = gAuthB(); const rv = gUpRdv(st);
  sheet(`<h2>Rendez-vous</h2><div class="gxrdvs">${rv.map((r) => gRdvCard(r, st)).join('') || '<p class="muted">Aucun rendez-vous à venir.</p>'}</div><button class="bigbtn" id="gxnr" style="margin-top:12px">Fixer un nouveau rendez-vous</button>`, (pn) => {
    pn.querySelectorAll('[data-ans]').forEach((b) => (b.onclick = async () => { buzz(10); pn.querySelectorAll(`[data-rid="${b.dataset.rid}"]`).forEach((x) => x.setAttribute('aria-pressed', x === b)); const r = st.rdv.find((x) => x.id == b.dataset.rid); if (r) { r.ans = r.ans.filter((a) => a.mid !== st.me).concat([{ mid: st.me, ans: b.dataset.ans }]); gDraw(); } await gApi('ans', { ...A, rid: b.dataset.rid, ans: b.dataset.ans }).catch(() => {}); setTimeout(closeSheet, 350); gRefresh(true); }));
    pn.querySelectorAll('[data-goto]').forEach((b) => (b.onclick = () => { const [lat, lng] = b.dataset.goto.split(',').map(Number); gNav({ name: b.dataset.name, pos: { lat, lng } }); }));
    pn.querySelector('#gxnr').onclick = gRdvForm;
  });
}
function gShareSheet() {
  const st = G.st;
  sheet(`<h2>Partager ma position</h2><p class="muted">Le groupe te voit sur son radar et peut te rejoindre avec la flèche. Ça s’arrête tout seul.</p><div class="gchips">${[[30, '30 min'], [60, '1 heure'], [120, '2 heures']].map(([n, l]) => `<button data-sh="${n}">${l}</button>`).join('')}${st && gUpRdv(st).length ? '<button data-sh="rdv">Jusqu’au rendez-vous</button>' : ''}</div><p class="gfine">La position n’est partagée que si tu le décides, pour une durée limitée, puis elle est effacée. Elle se met à jour tant que Nour est ouvert.</p>`, (pn) => pn.querySelectorAll('[data-sh]').forEach((b) => (b.onclick = () => { const r0 = st && gUpRdv(st).find((r) => r.at > Date.now()); gShareStart(b.dataset.sh === 'rdv' ? 0 : +b.dataset.sh, b.dataset.sh === 'rdv' && r0 ? r0.at + 15 * 60000 : 0); closeSheet(); toast('Position partagée avec le groupe'); setTimeout(() => gRefresh(true), 2500); gDraw(); })));
}
function gMapSheet() {
  const st = G.st; if (!st) return; const sharing = gSharing();
  sheet(`<div class="gsech"><h2 style="margin:0">Où est le groupe</h2>${sharing ? `<button class="gadd on" id="gshoff">Je partage · ${Math.max(1, Math.round((G.share.until - Date.now()) / 60000))} min ✕</button>` : '<button class="gadd" id="gshon">Partager ma position</button>'}</div>${gRadar(st)}<p class="gfine">Chacun choisit s’il partage sa position, et pour combien de temps.</p>`, (pn) => {
    pn.querySelectorAll('[data-nav]').forEach((b) => (b.onclick = () => { const m = st.members.find((x) => x.mid === b.dataset.nav); if (m && m.pos) gNav(m); }));
    const on = pn.querySelector('#gshon'); if (on) on.onclick = gShareSheet;
    const off = pn.querySelector('#gshoff'); if (off) off.onclick = () => { gShareStop(); closeSheet(); gDraw(); toast('Partage arrêté'); };
  });
}
function gPlusSheet() {
  const st = G.st; if (!st) return; const meM = st.members.find((m) => m.me) || {}; const sharing = gSharing();
  sheet(`<h2>Ma situation</h2><p class="muted">Le groupe la voit à côté de ton prénom.</p><div class="gstat">${Object.entries(G_ST).map(([k, [n, e]]) => `<button data-st="${k}" aria-pressed="${meM.st === k}"><i>${e}</i>${n}</button>`).join('')}</div>
    <button class="act" id="gxlive" style="margin-top:14px">${plIcon('rdv', 20)}<span style="flex:1"><b style="display:block">${sharing ? 'Arrêter de partager ma position' : 'Partager ma position en direct'}</b><small class="muted">${sharing ? 'Encore ' + Math.max(1, Math.round((G.share.until - Date.now()) / 60000)) + ' min' : '30 min, 1 h ou jusqu’au rendez-vous'}</small></span></button>`, (pn) => {
    pn.querySelectorAll('[data-st]').forEach((b) => (b.onclick = async () => { buzz(10); pn.querySelectorAll('[data-st]').forEach((x) => x.setAttribute('aria-pressed', x === b)); meM.st = b.dataset.st; meM.st_at = Date.now(); setTimeout(closeSheet, 300); await gApi('status', { ...gAuthB(), st: b.dataset.st }).catch(() => toast('Pas de réseau')); }));
    pn.querySelector('#gxlive').onclick = () => { if (gSharing()) { gShareStop(); closeSheet(); gDraw(); toast('Partage arrêté'); } else gShareSheet(); };
  });
}
function gToSheet() {
  const st = G.st; if (!st) return;
  sheet(`<h2>Envoyer à qui ?</h2><div class="gxtos">${['', ...(st.group.sgs || [])].map((x) => { const n = x ? st.members.filter((m) => (m.sg || []).includes(x)).length : st.members.length; return `<button data-to="${esc(x)}" aria-pressed="${(G.to || '') === x}"><b>${x ? esc(x) : 'Tout le groupe'}</b><small>${n} personne${n > 1 ? 's' : ''}</small></button>`; }).join('')}</div><p class="gfine">L’alerte « J’ai perdu le groupe » va toujours à tout le monde.</p>`, (pn) => pn.querySelectorAll('[data-to]').forEach((b) => (b.onclick = () => { G.to = b.dataset.to; closeSheet(); gDock(G.st); $('#gsay') && $('#gsay').focus(); })));
}
function gPanel() {
  const st = G.st; if (!st) return; const A = gAuthB(); const owner = st.me === st.group.owner;
  sheet(`<div class="gxpanh"><div class="gstackbig">${st.members.slice(0, 7).map((m) => gAv(m, 46)).join('')}${st.members.length > 7 ? `<span class="gav more">+${st.members.length - 7}</span>` : ''}</div><h2>${esc(st.group.name)}${owner ? ' <button class="gxren" id="gxren" aria-label="Renommer le groupe">✎</button>' : ''}</h2><small>${st.members.length} membre${st.members.length > 1 ? 's' : ''} · privé, sur invitation</small></div>
    <button class="bigbtn" id="pinv">Inviter des proches</button>
    <div class="gmembers">${st.members.map((m) => `<div class="gmem">${gAv(m, 36)}<span><b>${esc(m.name)}${m.me ? ' (moi)' : ''}${m.mid === st.group.owner ? ' · créateur' : ''}</b><small>${G_ST[m.st] ? G_ST[m.st][1] + ' ' + G_ST[m.st][0] : ''}${m.st_tx ? ' · ' + esc(m.st_tx) : ''}${m.st_at ? ' · ' + ago(m.st_at) : ''}${(m.sg || []).length ? ' · ' + esc(m.sg.join(', ')) : ''}</small></span>${m.pos && !m.me ? `<button class="gkick" data-nav="${m.mid}" aria-label="Rejoindre">${plIcon('rdv', 16)}</button>` : ''}${owner && !m.me ? `<button class="gkick" data-kick="${m.mid}" aria-label="Retirer">✕</button>` : ''}</div>`).join('')}</div>
    ${owner ? `<div class="gxai"><span class="gxsi">${NOUR_ICON(20)}</span><span class="gxlt"><b>Nour en ligne pour le groupe</b><small>${st.group.ai ? 'Activé : chacun peut poser 20 questions par jour avec ta clé, qui reste sur le serveur.' : S.key ? 'Chacun pourra poser 20 questions par jour avec ta clé. Elle reste sur le serveur, personne ne la voit.' : 'Ajoute d’abord ta clé Claude dans les Réglages.'}</small></span>${S.key || st.group.ai ? `<label class="remsw"><input type="checkbox" id="gaisw" ${st.group.ai ? 'checked' : ''}><i></i></label>` : ''}</div>${st.group.ai ? '<p class="gfine">Conseil : fixe un plafond de dépense mensuel dans ta console Claude (Limites).</p>' : ''}` : st.group.ai ? `<div class="gxai"><span class="gxsi">${NOUR_ICON(20)}</span><span class="gxlt"><b>Nour en ligne offert par le groupe</b><small>${S.key ? 'Tu utilises ta propre clé.' : '20 questions par jour, sans clé à ajouter.'}</small></span></div>` : ''}
    <div id="gbody">${gSgHtml(st)}</div>
    <button class="act gxaddg" id="gxaddg">＋ Ajouter un autre groupe<small>famille, autre groupe de omra…</small></button>
    <div class="gxpanf">${owner ? '<button class="ghost" id="grekey">Changer le lien d’invitation</button>' : ''}<button class="ghost" id="gleave" style="color:#ff9c7a">Quitter le groupe</button></div>`, (pn) => {
    pn.querySelector('#pinv').onclick = () => gShareInvite(st); pn.querySelector('#gxaddg').onclick = gAddSheet;
    const rn = pn.querySelector('#gxren'); if (rn) rn.onclick = () => sheet(`<h2>Nom du groupe</h2><input class="nomin" id="grn" maxlength="40" value="${esc(st.group.name)}"><button class="bigbtn" id="grnok" style="margin-top:10px">Enregistrer</button>`, (p2) => { const i = p2.querySelector('#grn'); setTimeout(() => { i.focus(); i.select(); }, 100); const go = async () => { const v = i.value.trim(); if (!v) return; const r = await gApi('rename', { ...A, group: v }).catch(() => ({ ok: false })); if (!r.ok) { toast('Pas enregistré : vérifie ton réseau'); return; } st.group.name = r.name; store.set('grp.cache', st); const me = gMe(); if (me) store.set('grp', { ...me, name: r.name }); gDraw(); toast('Groupe renommé'); gPanel(); }; p2.querySelector('#grnok').onclick = go; i.onkeydown = (e) => { if (e.key === 'Enter') go(); }; });
    pn.querySelectorAll('[data-nav]').forEach((b) => (b.onclick = () => { const m = st.members.find((x) => x.mid === b.dataset.nav); if (m && m.pos) gNav(m); }));
    pn.querySelectorAll('[data-kick]').forEach((b) => (b.onclick = async () => { const m = st.members.find((x) => x.mid === b.dataset.kick); sheet(`<h2>Retirer ${esc(m ? m.name : '')} ?</h2><p class="muted">Il ou elle ne verra plus le groupe.</p><button class="bigbtn" id="gk" style="background:#ff9c7a;color:#2a0d00">Retirer</button>`, (p2) => (p2.querySelector('#gk').onclick = async () => { await gApi('kick', { ...A, who: b.dataset.kick }).catch(() => {}); closeSheet(); gRefresh(); })); }));
    gSgBind(st, A, () => gPanel());
    const aw = pn.querySelector('#gaisw'); if (aw) aw.onchange = async () => { aw.disabled = true; const r = await gApi('aiset', aw.checked ? { ...A, on: true, key: S.key } : { ...A, on: false }).catch(() => ({ ok: false })); if (!r.ok) { aw.checked = !aw.checked; aw.disabled = false; toast(r.err === 'cle' ? 'Ta clé est refusée : vérifie-la dans les Réglages' : 'Pas enregistré : vérifie ton réseau'); return; } st.group.ai = r.ai; store.set('grp.cache', st); toast(r.ai ? 'Nour en ligne est offert au groupe' : 'Nour en ligne n’est plus partagé'); gPanel(); };
    pn.querySelector('#gleave').onclick = () => sheet(`<h2>Quitter « ${esc(st.group.name)} » ?</h2><p class="muted">Tu pourras revenir avec un nouveau lien d’invitation.${gList().length > 1 ? ' Tes autres groupes restent.' : ''}</p><button class="bigbtn" id="glv" style="background:#ff9c7a;color:#2a0d00">Quitter le groupe</button>`, (p2) => (p2.querySelector('#glv').onclick = async () => { gShareStop(); await gApi('leave', A).catch(() => {}); gDrop(A.gid); closeSheet(); history.replaceState(null, '', '#/groupe'); viewGroupe(); }));
    const rk = pn.querySelector('#grekey'); if (rk) rk.onclick = async () => { const r = await gApi('rekey', A).catch(() => ({})); if (r.ok) { st.group.key = r.key; toast('Nouveau lien créé : l’ancien ne marche plus'); gShareInvite(st); } };
  });
}
function gLostSheet() {
  const A = gAuthB();
  sheet(`<h2>J’ai perdu le groupe</h2><p class="muted">Tout le groupe reçoit une alerte avec ta position. Reste où tu es si tu peux, près d’un repère visible.</p><input class="nomin" id="glnote" maxlength="140" placeholder="Où es-tu ? Ex. : près de la porte 79, à côté de Zamzam"><button class="bigbtn" id="glok" style="margin-top:12px;background:linear-gradient(160deg,#ffb36b,#ff7a5a);color:#2a0d00">Prévenir le groupe</button>`, (pn) => {
    pn.querySelector('#glok').onclick = async () => {
      const b = pn.querySelector('#glok'); b.disabled = true; b.textContent = 'Envoi…'; const p = await getPos().catch(() => null); const note = pn.querySelector('#glnote').value.trim();
      let ok = false; for (let k = 0; k < 3 && !ok; k++) { const r = await gApi('lost', { ...A, lat: p?.lat, lng: p?.lng, text: note }).catch(() => ({ ok: false })); ok = r.ok; if (!ok) await new Promise((res) => setTimeout(res, 4000)); }
      if (ok) { closeSheet(); toast('Le groupe est prévenu'); buzz([80, 60, 80]); if (p) gShareStart(60); gRefresh(); return; }
      const link = p ? ` https://maps.google.com/?q=${p.lat},${p.lng}` : ''; const msg = encodeURIComponent(`J’ai perdu le groupe.${note ? ' ' + note + '.' : ''}${link}`);
      b.disabled = false; b.textContent = 'Réessayer';
      pn.insertAdjacentHTML('beforeend', `<p class="muted" style="margin-top:10px">Le réseau ne passe pas. Envoie-le autrement :</p><div class="rrow2"><a class="act" href="https://wa.me/?text=${msg}">WhatsApp</a><a class="act" href="sms:?&body=${msg}">SMS</a></div>`);
    };
  });
}
function gBind() {
  const gx = $('#gx'); if (!gx || gx.dataset.b) return; gx.dataset.b = 1;
  gx.addEventListener('click', async (e) => {
    const t = e.target.closest('button,[data-act]'); if (!t || !gx.contains(t)) return; const st = G.st; if (!st) return;
    if (t.dataset.q) { gSay(t.dataset.q); return; }
    if (t.dataset.pm) { const [lat, lng] = t.dataset.pm.split(',').map(Number); gNav({ name: t.dataset.n, pos: { lat, lng } }); return; }
    if (t.dataset.nav) { const m = st.members.find((x) => x.mid === t.dataset.nav); if (m && m.pos) gNav(m); return; }
    const a = t.dataset.act || t.id;
    if (a === 'pos') gSendPos(); else if (a === 'rdv') gRdvForm(); else if (a === 'rdvs') gRdvSheet(); else if (a === 'inv') gShareInvite(st);
    else if (a === 'plus') gPlusSheet(); else if (a === 'to') gToSheet(); else if (a === 'gxid') gPanel(); else if (a === 'gxmap') gMapSheet(); else if (a === 'glostb') gLostSheet();
    else if (a === 'inst') { INSTALL_EVT = INSTALL_EVT || window.__bip; if (!INSTALL_EVT) { installPop(true); return; } if (INSTALL_EVT) { INSTALL_EVT.prompt(); const c = await INSTALL_EVT.userChoice; INSTALL_EVT = null; if (c.outcome === 'accepted') store.set('grp.inst', 1); gDraw(); } }
    else if (a === 'notif') gNotifOn();
    else if (a === 'call') gCallStart(); else if (a === 'callv') gCallSheet();
    else if (a === 'here') { t.disabled = true; const r = await gApi('here', { ...gAuthB(), cid: t.dataset.cid }).catch(() => ({ ok: false })); if (r.ok) { buzz([30, 40, 30]); toast('Présent ✓'); gRefresh(true); } else { t.disabled = false; toast('Pas envoyé : vérifie ton réseau'); } }
    else if (a === 'setupx') { store.set('grp.setupx', Date.now() + 3 * 86400e3); gDraw(); }
    else if (a === 'found') { await gApi('found', gAuthB()).catch(() => {}); toast('Le groupe sait que tu l’as retrouvé'); gRefresh(); }
    else if (a === 'gxdown') { const b = $('#gmsgs'); b.scrollTo({ top: b.scrollHeight, behavior: 'smooth' }); t.hidden = true; }
  });
  const b = $('#gmsgs'); b.addEventListener('scroll', () => { if (gAtBottom(b)) $('#gxdown').hidden = true; }, { passive: true });
  const vv = window.visualViewport; if (vv) { const fit = () => { const g = $('#gx'); if (!g) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); return; } const bot = gAtBottom(b); g.style.height = vv.height + 'px'; g.style.top = vv.offsetTop + 'px'; if (bot) b.scrollTop = b.scrollHeight; }; vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit(); }
}
function gPaste() { sheet(`<h2>Coller le lien reçu</h2><input class="nomin" id="glink" placeholder="https://…#/groupe?j=…"><button class="bigbtn" id="glinkok" style="margin-top:10px">Continuer</button>`, (pn) => (pn.querySelector('#glinkok').onclick = () => { const v = pn.querySelector('#glink').value.trim(); const c = v.match(/\/g\/([A-Za-z0-9]{5})\b/); if (c) { location.href = `https://nouromra.com/g/${c[1]}`; return; } const m = v.match(/j=([0-9a-f]+)\.([0-9a-f]+)/); if (!m) { toast('Ce lien n’est pas une invitation Nour'); return; } gJoin(m[1], m[2]); })); }
async function viewGroupe(q) {
  clearInterval(G.timer); gList();
  { const sw = q && q.get && q.get('g'); const t = sw && gList().find((x) => x.gid === sw); if (t) gUse(t); }
  const j = q && q.get && q.get('j'); if (q && q.get && q.get('lien') === 'perime') toast('Ce lien n’est plus valable : demande-en un nouveau');
  if (!gMe()) {
    $('#view').innerHTML = `<section class="ghero"><div class="pat"></div><div class="gorbit"><span class="gok">${IC.compass.replace(/width="24" height="24"/, 'width="40" height="40"')}</span>${[0, 1, 2, 3, 4, 5].map((i) => `<span class="gorb" style="--i:${i};--c:${G_COL[i * 2]}">${'HBYAMS'[i]}</span>`).join('')}</div>
        <span class="kicker">Nouveau</span><h1>Mon groupe</h1><p>Ta famille, ton groupe de omra, tes proches. Privé, sur invitation, sans compte.</p></section>
      <div class="gfeat"><div><i>🕰️</i><span><b>Des rendez-vous calés sur la prière</b><small>« Porte 79 après ‘Asr + 20 min » : l’heure se calcule seule</small></span></div>
        <div><i>📍</i><span><b>Se retrouver dans la foule</b><small>Un radar et une flèche vers chacun, le temps que tu choisis</small></span></div>
        <div><i>🆘</i><span><b>« J’ai perdu le groupe »</b><small>En un geste, tout le monde est prévenu avec ta position</small></span></div>
        <div><i>🕋</i><span><b>Qui fait quoi</b><small>Au tawaf, au sa’i, à l’hôtel : chacun l’indique en un toucher</small></span></div></div>
      <div style="padding:4px 16px 120px;display:grid;gap:10px"><button class="bigbtn" id="gnew">Créer un groupe</button><button class="act" id="gpaste" style="justify-content:center">J’ai reçu un lien d’invitation</button>
      ${!remPrefs().on ? '<p class="muted" style="font-size:12.5px;text-align:center">Active les rappels dans les réglages pour recevoir les alertes du groupe.</p>' : ''}</div>`;
    $('#gnew').onclick = gCreate;
    $('#gpaste').onclick = gPaste;
    if (j) { const [gid, key] = j.split('.'); if (gid && key) gJoin(gid, key); }
    return;
  }
  if (j) { const [jg, jk] = j.split('.'); const have = gList().find((x) => x.gid === jg); if (have) { if (have.gid !== gMe().gid) { gUse(have); } history.replaceState(null, '', '#/groupe'); } else if (jg && jk) setTimeout(() => gJoin(jg, jk), 300); }
  G.st = store.get('grp.cache', null); document.body.classList.add('reading');
  $('#view').innerHTML = `<div class="gx" id="gx"><header class="gxh"><a class="gxb" href="#/" aria-label="Retour">${I.back}</a>
      <button class="gxid" id="gxid" aria-label="Le groupe, membres et invitation"><span class="gxst" id="gxst"></span><span class="gxt"><b id="gtitle">${esc(gMe().name || 'Mon groupe')}</b><small id="gxsub">…</small></span></button>
      <button class="gxic" id="gxmap" aria-label="Où est le groupe">${IC.compass}</button>
      <button class="gxsos" id="glostb" aria-label="J’ai perdu le groupe"><span>!</span>Perdu</button></header>
    <nav class="gxtabs" id="gxtabs" hidden></nav><div class="gxpin" id="gxpin"></div><div class="gxfeed" id="gmsgs"><div class="empty">Chargement…</div></div>
    <button class="gxdown" id="gxdown" hidden>↓ Nouveaux messages</button>
    <footer class="gxdock" id="gxdock"></footer></div>`;
  G.pend = []; gBind(); gSwAuth(); gTabs(); gOthers();
  if (!G.myPos) getPos().then((p) => { if (p) { G.myPos = p; gFeed(G.st, true); } }).catch(() => {});
  gResume(); if (G.st) gDraw(); gRefresh();
  G.timer = setInterval(() => { if (route.name === 'groupe' && document.visibilityState === 'visible') { gRefresh(true); if (Date.now() - (G.oAt || 0) > 45000) { G.oAt = Date.now(); gOthers(); } } else if (route.name !== 'groupe') clearInterval(G.timer); }, 8000);
}
const HGR_PPL = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.6-3.4 3.2-5.3 6.2-5.3s5.6 1.9 6.2 5.3"/><circle cx="17" cy="9" r="2.6"/><path d="M16.2 14.4c2.6.1 4.5 1.8 5 4.6"/></svg>';
function hgrInner() { return `<span class="hgri">${HGR_PPL}</span>`; }
async function homeGroupe() {
  const el = $('#hgrp'); if (!el || !gMe()) return; let st = store.get('grp.cache', null);
  const badge = (s2) => { const b = $('#hgrb'); if (!b || !s2) return; const oth = gList().filter((x) => x.gid !== gMe().gid).map((x) => gUnread(x.gid)); const n = s2.events.filter((e) => e.kind === 'say' && e.mid !== s2.me && e.at > store.get('grp.seen', 0)).length + oth.reduce((a, u) => a + u.n, 0); const lost = s2.events.some((e) => e.kind === 'lost' && Date.now() - e.at < 60 * 60000 && e.mid !== s2.me) || oth.some((u) => u.lost); b.hidden = !n && !lost; b.textContent = lost ? '!' : n > 9 ? '9+' : n; b.classList.toggle('red', lost); const h = $('#hgr'); if (h) { h.classList.toggle('live', !!(n || lost)); const inner = h.querySelector('.hgri,.hgrs'); if (inner) inner.outerHTML = hgrInner(); } };
  badge(st);
  try { const [r] = await Promise.all([gApi('state', { ...gAuthB(), push: gPushId() }), gOthers()]); if (r.ok && r.members) { st = r; store.set('grp.cache', r); } } catch {}
  if (!st || route.name !== 'home') return; badge(st);
  const lost = st.events.find((e) => e.kind === 'lost' && Date.now() - e.at < 60 * 60000 && !st.events.some((f) => f.kind === 'found' && f.mid === e.mid && f.at > e.at) && e.mid !== st.me);
  const r = st.rdv.find((x) => x.at > Date.now() - 10 * 60000 && x.at - Date.now() < 4 * 3600e3);
  if (lost) { const m = st.members.find((x) => x.mid === lost.mid) || {}; el.innerHTML = `<a class="hgrp lost" href="#/groupe"><span class="glicon">!</span><span style="flex:1"><b>${esc(m.name || 'Un membre')} a perdu le groupe</b><small>${ago(lost.at)} · touche pour le rejoindre</small></span></a>`; }
  else if (r) { const mins = Math.round((r.at - Date.now()) / 60000); el.innerHTML = `<a class="hgrp" href="#/groupe"><span class="gstack">${st.members.slice(0, 3).map((m) => gAv(m, 30)).join('')}</span><span style="flex:1;min-width:0"><span class="kicker">${esc(st.group.name)} · rendez-vous</span><b>${esc(r.place)}</b><small>${hm(new Date(r.at))} · ${mins > 0 ? (mins >= 60 ? `dans ${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, '0')}` : `dans ${mins} min`) : 'maintenant'}</small></span><span class="chev">›</span></a>`; }
  else { const seen = store.get('grp.seen', 0); const un = st.events.filter((e) => e.kind === 'say' && e.mid !== st.me && e.at > seen); if (un.length) { const last = un[0]; const m = st.members.find((x) => x.mid === last.mid) || {}; el.innerHTML = `<a class="hgrp" href="#/groupe"><span class="gstack">${st.members.slice(0, 3).map((mm) => gAv(mm, 30)).join('')}</span><span style="flex:1;min-width:0"><span class="kicker">${esc(st.group.name)} · ${un.length} message${un.length > 1 ? 's' : ''}</span><b>${esc(m.name || '')} : ${esc(last.text || '📍 position')}</b><small>${ago(last.at)}</small></span><span class="gunread">${un.length}</span></a>`; } else { const lm = st.events.find((e) => e.kind === 'say'); const lw = lm && (st.members.find((x) => x.mid === lm.mid) || {}); el.innerHTML = `<a class="hgrp calm" href="#/groupe"><span class="gstack">${st.members.slice(0, 3).map((mm) => gAv(mm, 30)).join('')}</span><span style="flex:1;min-width:0"><span class="kicker">${esc(st.group.name)} · ${st.members.length} membre${st.members.length > 1 ? 's' : ''}</span><b>${lm ? esc((lm.mid === st.me ? 'Toi' : lw.name || '') + ' : ' + (lm.text || '📍 position')) : 'Écrire au groupe'}</b></span><span class="chev">›</span></a>`; } }
}

/* ---------- Écouter le Coran (voiture, écran verrouillé, voix) ---------- */
const QA_API = 'https://mp3quran.net/api/v3/reciters?language=fr';
// repli hors ligne : récitateurs vérifiés sur mp3quran (riwaya Hafs), complétés par la liste en ligne
const QA_BASE = [
  { id: 'maher', name: 'Maher Al-Muaiqly', server: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r3/' },
  { id: 'luhaidan', name: 'Muhammad Al-Luhaidan', server: 'https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/' },
  { id: 'muhaisni', name: 'Muhammad Al-Muhaisni', server: 'https://cdn.mp3quran.net/audio/muhammad-muhaisni/r1/' },
  { id: 'ayyub', name: 'Muhammad Ayyub', server: 'https://cdn.mp3quran.net/audio/muhammad-ayyub/r2/' },
  { id: 'akhdar', name: 'Ibrahim Al-Akhdar', server: 'https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/' },
  { id: 'alaqmi', name: 'Akram Al-Alaqmi', server: 'https://cdn.mp3quran.net/audio/akram-alaqmi/r1/' },
];
// surnoms usuels → mots à retrouver dans le nom du récitateur
const QA_NICK = { soudais: 'sudais', sudais: 'sudais', soudeis: 'sudais', afasy: 'afasy', alafasy: 'afasy', afassi: 'afasy', mishary: 'afasy', machari: 'afasy', mishari: 'afasy', maher: 'maher', mouaiqly: 'maher', muaiqly: 'maher', mouaykli: 'maher', shuraim: 'shur', shouraim: 'shur', chouraim: 'shur', husary: 'husar', housary: 'husar', hossary: 'husar', minshawi: 'minsh', minchaoui: 'minsh', abdelbasset: 'basit', abdulbasit: 'basit', basset: 'basit', basit: 'basit', ghamdi: 'ghamd', ghamidi: 'ghamd', shatri: 'shatr', chatri: 'shatr', ajmi: 'ajam', ajami: 'ajam', dossari: 'dosar', dosari: 'dossar', qatami: 'qatam', katami: 'qatam', luhaidan: 'luhaid', louhaydan: 'luhaid', lohaidan: 'luhaid', muhaisni: 'muhais', mouhaysni: 'muhais', ayyub: 'ayyub', ayoub: 'ayoub', jaber: 'jaber', jibril: 'jebril', jebril: 'jebril', hudhaify: 'hudhai', houdhayfi: 'hudhai', budair: 'budair', bukhatir: 'bukhat', yasser: 'yasser', idriss: 'idris', abkar: 'abkar', tablaoui: 'tabla', akhdar: 'akhdar', alaqmi: 'alaqmi', shuraym: 'shur', shuraim2: 'shur', rifai: 'rifai', kurdi: 'kurdi', kordi: 'kurdi', baleela: 'balil', balila: 'balil' };
const QA = { el: null, rec: null, queue: [], qi: 0, loop: false, timer: 0, timerEnd: 0, stopAtEnd: false, list: null, saveT: 0, ui: null };
const pad3 = (n) => String(n).padStart(3, '0');
const qInit = (name) => { const w = String(name).replace(/\b(al|el|ad|as|ash|abu|abou)[ -]/gi, '').split(/[\s-]+/).filter(Boolean); return ((w[0] || '?')[0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };
const qHue = (name) => { let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const qAv = (r, sz = 54) => `<span class="qini" style="--h:${qHue(r.name)};width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.34)}px">${esc(qInit(r.name))}</span>`;
const qaUrl = (rec, s) => rec.server + pad3(s) + '.mp3';
async function qaReciters(force) {
  const c = store.get('qa.recs', null);
  if (c && !force && Date.now() - c.at < 14 * 864e5) return c.list;
  try {
    const r = await fetch(QA_API); const d = await r.json(); const out = [];
    for (const x of d.reciters || []) {
      const ms = (x.moshaf || []).filter((m) => /hafs/i.test(m.name || '') && +m.surah_total >= 1);
      if (!ms.length) continue;
      const m = ms.find((y) => /murattal|mourattal|psalmodi|مرتل/i.test(y.name)) || ms[0];
      out.push({ id: 'm' + m.id, name: String(x.name).trim(), server: m.server.endsWith('/') ? m.server : m.server + '/', list: (m.surah_list || '').split(',').map(Number).filter(Boolean), kind: /mujaw|mojaw|moujaw/i.test(m.name) ? 'Mujawwad' : /educ|mu'?allim|mouallim/i.test(m.name) ? 'Enseignement' : '' });
    }
    out.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    if (out.length >= 5) { store.set('qa.recs', { at: Date.now(), list: out }); return out; }
  } catch {}
  return c ? c.list : QA_BASE;
}
const qaRecById = async (id) => (await qaReciters()).find((r) => r.id === id) || QA_BASE.find((r) => r.id === id) || null;
const qaHas = (rec, s) => !rec.list || !rec.list.length || rec.list.includes(s);
// ---------- normalisation et correspondances (sourates, récitateurs) ----------
const qn = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'‘`ʿʾ\-_.]/g, ' ').replace(/\s+/g, ' ').trim();
const qskel = (s) => qn(s).replace(/\b(al|el|ar|as|an|at|ad|ash|ath|az|adh|sourate|surat|sura|surah|la sourate|de|du|des|le|la|les|l)\b/g, ' ').replace(/[^a-z0-9 ]/g, '').replace(/(ou|u|o)/g, 'u').replace(/(ee|ii|y)/g, 'i').replace(/h/g, '').replace(/([a-z])\1+/g, '$1').replace(/\s+/g, '').trim();
const qcons = (s) => qskel(s).replace(/[aeiu]/g, '');
function qlev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
const QA_SNICK = { 1: ['fatiha', 'l ouverture', 'fatiah'], 2: ['baqara', 'la vache', 'bakara'], 3: ['al imran', 'imran', 'famille d imran'], 4: ['nisa', 'les femmes'], 18: ['kahf', 'la caverne', 'kaf'], 19: ['maryam', 'marie', 'myriam'], 36: ['yasin', 'ya sin', 'yassine', 'yacine', 'yassin'], 55: ['rahman', 'rahmane', 'le tout misericordieux'], 56: ['waqia', 'waqi a', 'l evenement'], 67: ['mulk', 'moulk', 'la royaute'], 112: ['ikhlas', 'le monotheisme pur', 'qoul houwa'], 113: ['falaq', 'l aube naissante'], 114: ['nas', 'les hommes', 'an nass'], 12: ['yusuf', 'youssef', 'joseph'], 32: ['sajda', 'la prosternation'], 76: ['insan', 'l homme'], 87: ['ala', 'le tres haut'], 88: ['ghashiya'], 62: ['jumua', 'joumoua', 'le vendredi'], 20: ['taha', 'ta ha'], 17: ['isra', 'le voyage nocturne'], 25: ['furqan'], 48: ['fath', 'la victoire eclatante'], 78: ['naba', 'la nouvelle'], 103: ['asr', 'le temps'], 108: ['kawthar', 'kawsar', 'l abondance'], 109: ['kafirun', 'les infideles'], 110: ['nasr', 'le secours'], 111: ['masad', 'lahab'], 97: ['qadr', 'la destinee', 'la nuit du destin'], 99: ['zalzala', 'la secousse'] };
function qaFindSurah(text, SS) {
  const t = qn(text);
  const m = t.match(/\b(?:sourate|surah|sura|surat|numero|n)\s*(\d{1,3})\b/) || t.match(/^(\d{1,3})$/);
  if (m && +m[1] >= 1 && +m[1] <= 114) return { best: SS[+m[1] - 1], alt: [] };
  const words = t.split(' ').filter(Boolean); const cands = [];
  // fenêtres de 1 à 4 mots
  const grams = new Set(); for (let i = 0; i < words.length; i++) for (let k = 1; k <= 4 && i + k <= words.length; k++) grams.add(words.slice(i, i + k).join(' '));
  for (const s of SS) {
    const names = [s.tr, s.fr, ...(QA_SNICK[s.n] || [])];
    let best = 99;
    for (const g of grams) for (const nm of names) {
      const a = qskel(g), b = qskel(nm); if (!a || !b || a.length < 2) continue;
      if (a === b) best = Math.min(best, 0);
      else {
        const d = qlev(a, b) / Math.max(a.length, b.length); const dc = qlev(qcons(g), qcons(nm)) / Math.max(1, Math.max(qcons(g).length, qcons(nm).length));
        if (b.length >= 3) best = Math.min(best, Math.min(d, dc + 0.12));
      }
    }
    if (best < 0.42) cands.push({ s, d: best });
  }
  cands.sort((a, b) => a.d - b.d);
  if (!cands.length) return null;
  const alt = cands.slice(1).filter((c) => c.d - cands[0].d < 0.08 && c.s.n !== cands[0].s.n).map((c) => c.s);
  return { best: cands[0].s, alt, d: cands[0].d };
}
function qaNickHit(name, key) { const n = qn(name).replace(/\s/g, ''); if (n.includes(key)) return true; const kc = qcons(key); return kc.length >= 3 && qcons(name).includes(kc); }
function qaFindReciter(text, recs) {
  const t = qn(text).replace(/\b(cheikh|sheikh|chaykh|imam|l imam|par|avec|recite par|recitee par)\b/g, ' ');
  const toks = t.split(' ').filter((w) => w.length >= 3);
  let best = null;
  for (const w of toks) {
    const key = QA_NICK[w.replace(/[^a-z]/g, '')]; if (key) { const r = recs.find((x) => qaNickHit(x.name, key)); if (r) return r; }
  }
  for (const r of recs) {
    const parts = qn(r.name).split(' ').filter((p) => p.length >= 4 && !/^(abdul|abdel|abdallah|abdullah|muhammad|mohammed|mohamed|mohammad|ahmad|ahmed|ibrahim|khalid|saad)$/.test(p));
    for (const w of toks) for (const p of parts) { const d = qlev(qskel(w), qskel(p)) / Math.max(qskel(w).length, qskel(p).length, 1); if (d <= 0.25 && (!best || d < best.d)) best = { r, d }; }
  }
  return best ? best.r : null;
}
// ---------- répertoire des commandes vocales ----------
// renvoie { act, ... } ; cible les phrases du répertoire validé
function qaParse(raw, SS, recs) {
  let t = qn(raw).replace(/^(nour|nou?r|hey nour|dis nour|ok nour)\b[ ,]*/, '').trim();
  if (!t) return { act: 'none' };
  const has = (re) => re.test(t);
  if (has(/annule (la )?minuterie|enleve (la )?minuterie|plus de minuterie/)) return { act: 'timerOff' };
  if (has(/^(annule|laisse tomber|rien|non merci)\b/)) return { act: 'cancel' };
  if (has(/^merci|^barak ?allah/)) return { act: 'thanks' };
  if (has(/qu est ce que (je peux|on peut) dire|aide|comment (ca marche|t utiliser)|quelles? commandes?/)) return { act: 'help' };
  // minuterie
  let m;
  if ((m = t.match(/(?:arrete|coupe|stop)\w*(?: tout| la lecture)? dans (\d{1,3}) ?(min|minute|minutes|h|heure|heures)\b/))) return { act: 'timer', min: +m[1] * (/^h/.test(m[2]) ? 60 : 1) };
  if (has(/(arrete|coupe|stop)\w* (a|apres) la fin (de la|du) (sourate|piste|morceau)/)) return { act: 'timerEnd' };
  if (has(/annule (la )?minuterie|enleve (la )?minuterie|plus de minuterie/)) return { act: 'timerOff' };
  // contrôle
  if (has(/^(pause|mets? (en )?pause|attends|chut)\b/)) return { act: 'pause' };
  if (has(/^(stop|arrete|coupe|eteins)( tout| la lecture| le coran)?$/)) return { act: 'stop' };
  if (has(/(sourate |piste )?(suivante|d apres|prochaine)|^(passe|saute|next)\b/) && !has(/priere/)) return { act: 'next' };
  if (has(/(sourate |piste )?(precedente|d avant)|^reviens?\b(?! en arriere)/)) return { act: 'prev' };
  if (has(/recommence|depuis le debut de la sourate|reprends? (la sourate )?(du|depuis le) debut/)) return { act: 'restart' };
  if ((m = t.match(/(avance|recule|reviens en arriere|retour)\w*(?: de| d)? (\d{1,3}|une|un|deux|trente|quinze|dix) ?(s|sec|secondes?|min|minutes?)?/))) { const nums = { une: 1, un: 1, deux: 2, dix: 10, quinze: 15, trente: 30 }; let n = nums[m[2]] || +m[2]; if (/^min/.test(m[3] || '') || ((m[2] === 'une' || m[2] === 'un') && !m[3])) n *= 60; return { act: 'seek', sec: /recule|arriere|retour/.test(m[1]) ? -n : n }; }
  if (has(/^(avance|recule)\b/)) return { act: 'seek', sec: /recule/.test(t) ? -15 : 15 };
  if (has(/arrete de repeter|plus de (repetition|boucle)|enleve la boucle|desactive la boucle/)) return { act: 'loopOff' };
  if (has(/repete (cette|la) sourate|en boucle|boucle/)) return { act: 'loopOn' };
  if (has(/aleatoire|melange|au hasard|surprends?[ -]moi|n importe quelle sourate/)) return { act: has(/^(lecture )?aleatoire|melange/) ? 'shuffle' : 'random' };
  if (has(/plus fort|monte le son|augmente/)) return { act: 'volUp' };
  if (has(/moins fort|baisse le son|diminue/)) return { act: 'volDown' };
  if (has(/(un )?autre recitateur|change (de )?recitateur|recitateur suivant/)) return { act: 'nextRec' };
  // infos
  if (has(/quelle sourate|c est quoi (cette|la) sourate|on (est|ecoute) (a|quelle)|c est laquelle/)) return { act: 'whatSurah' };
  if (has(/qui (recite|c est|lit)|quel recitateur|c est qui/)) return { act: 'whoRec' };
  if (has(/combien de temps|temps restant|il reste combien|ca dure combien/)) return { act: 'remaining' };
  if (has(/prochaine priere|c est quand la priere|heure de la priere|quelle priere/)) return { act: 'nextPrayer' };
  // favoris et listes
  if (has(/(retire|enleve|supprime)\w* (des|de mes) favoris/)) return { act: has(/recitateur/) ? 'unfavRec' : 'unfavSurah' };
  if (has(/(ajoute|mets?)\w* (ce |le )?recitateur (a|dans|en) (mes )?favoris/)) return { act: 'favRec' };
  if (has(/(ajoute|mets?)\w* (cette sourate |la sourate |ca |ca )?(a|dans|en) (mes )?favoris|^favori/)) return { act: 'favSurah' };
  if (has(/(ajoute|mets?)\w* .*(a|dans) (ma )?(playlist|liste)/)) return { act: 'addPl' };
  // autres modes
  if (has(/adhkar|azkar|adkar|dhikr|zikr/)) return { act: 'adhkar', mode: has(/soir/) ? 'soir' : 'matin' };
  if (has(/doua?a? (du|de) voyage|invocation du voyage/)) return { act: 'travel' };
  // listes
  if (has(/khatma|tout le coran|depuis (le debut|al fatiha)|dans l ordre/)) return { act: has(/khatma|continue/) ? 'khatma' : 'all' };
  if (has(/(mes )?favoris/) && has(/^(mets?|lance|joue|ecoute|lis)|^(mes )?favoris$/)) return { act: 'favs' };
  if (has(/(ma )?playlist|ma liste/)) return { act: 'playlist' };
  if ((m = t.match(/\b(?:juz|jouz|joz|djouz|hizb)\s*(\d{1,2}|amma|ama|tabarak)\b/)) || has(/juz amma|jouz amma|juz ama/)) { const v = m ? m[1] : 'amma'; const n = /amma|ama/.test(v) ? 30 : /tabarak/.test(v) ? 29 : +v; if (n >= 1 && n <= 30) return { act: 'juz', juz: n }; }
  if (has(/sourates? courtes?|petites? sourates?/)) return { act: 'short' };
  if (has(/^(reprends?|continue|relance|lecture|play|remets?)( la lecture| ou je (m etais|me suis) arrete| la ou| le coran)?\b/) && !has(/sourate|par /)) return { act: 'resume' };
  // verset précis
  let verse = null;
  if (has(/ayat? ?al ?kursi|ayatoul ?koursi|ayat al korsi|verset du trone|ayat kursi/)) return { act: 'verse', s: 2, a: 255 };
  if ((m = t.match(/(?:a partir du|du|depuis le|au) verset (\d{1,3})/))) verse = +m[1];
  // sourate et/ou récitateur
  let sPart = t, rPart = '';
  const by = t.match(/^(.*?)\b(?:par|avec|recitee? par|de la voix de)\b (.+)$/); if (by) { sPart = by[1]; rPart = by[2]; }
  sPart = sPart.replace(/^(mets?|met|lance|joue|ecoute|lis|passe|je veux|j aimerais|fais moi ecouter|fais ecouter|mets moi)\b/, '').replace(/\b(a partir du|du|depuis le|au) verset \d+/, '').trim();
  const rec = rPart ? qaFindReciter(rPart, recs) : null;
  if (!rPart && sPart) { const nk = sPart.split(' ').map((w) => QA_NICK[w.replace(/[^a-z]/g, '')]).find(Boolean); if (nk) { const r0 = recs.find((x) => qaNickHit(x.name, nk)); if (r0) return { act: 'reciter', rec: r0 }; } }
  const sm = sPart ? qaFindSurah(sPart, SS) : null;
  if (!rPart && !sm && sPart) { const r2 = qaFindReciter(sPart, recs); if (r2) return { act: 'reciter', rec: r2 }; }
  if (sm) {
    if (sm.alt.length) return { act: 'ask', opts: [sm.best, ...sm.alt].slice(0, 3), rec, verse };
    return verse ? { act: 'verse', s: sm.best.n, a: verse, rec } : { act: 'surah', s: sm.best.n, rec };
  }
  if (rec) return { act: 'reciter', rec };
  if (rPart) return { act: 'unknownRec', text: rPart };
  return { act: 'unknown', text: raw };
}
window.__qaParse = async (q) => { const SS = await surahs(); const recs = await qaReciters(); const r = qaParse(q, SS, recs); if (r.rec) r.rec = r.rec.name; if (r.opts) r.opts = r.opts.map((s) => s.n); return r; };
// ---------- lecteur ----------
function qaEl() {
  if (QA.el) return QA.el;
  const a = qaWire(new Audio()); QA.el = a; qaMS(); return a;
}
function qaMS() {
  if (!('mediaSession' in navigator)) return; const ms = navigator.mediaSession; const H = (k, f) => { try { ms.setActionHandler(k, f); } catch {} };
  H('play', () => QA.el && QA.el.play()); H('pause', () => { QA.lost = false; clearTimeout(QA.rT); QA.el && QA.el.pause(); }); H('nexttrack', () => qaNext()); H('previoustrack', () => qaPrev());
  H('seekbackward', (d) => qaSeek(-(d.seekOffset || 15))); H('seekforward', (d) => qaSeek(d.seekOffset || 15));
  H('seekto', (d) => { if (QA.el) QA.el.currentTime = d.seekTime; }); H('stop', () => { QA.el && QA.el.pause(); });
}
// Fin de sourate écran éteint : la suivante est préchargée dans un second lecteur, puis prend le relais sans coupure.
function qaNxDrop() { if (QA.nx) { try { QA.nx.el.removeAttribute('src'); QA.nx.el.load(); } catch {} QA.nx = null; } }
function qaNxPrep() {
  const a = QA.el; if (!a || QA.nx || QA.loop || QA.stopAtEnd || !QA.rec || !isFinite(a.duration) || a.duration - a.currentTime > 45) return;
  if (QA.timerEnd && QA.timerEnd - Date.now() < (a.duration - a.currentTime) * 1000) return;
  let queue = QA.queue, qi = QA.qi + 1; if (qi >= queue.length) { if (QA.queue.length === 1 && QA.queue[0] < 114 && !QA.list) { queue = [QA.queue[0] + 1]; qi = 0; } else return; }
  if (!qaHas(QA.rec, queue[qi])) return;
  const b = qaWire(new Audio()); b.src = qaUrl(QA.rec, queue[qi]); b.load(); QA.nx = { el: b, queue, qi, single: queue !== QA.queue };
}
function qaNxGo() {
  const nx = QA.nx, old = QA.el; if (!nx || nx.el.readyState < 2) { qaNxDrop(); return false; }
  QA.nx = null; QA.el = nx.el; QA.queue = nx.queue; QA.qi = nx.qi;
  nx.el.play().catch(() => { QA.wakeResume = true; });
  try { old.removeAttribute('src'); old.load(); } catch {}
  qaMeta(); qaSave(); qaUi(); if (nx.single) surahs().then((ss) => toast('Sourate suivante : ' + ss[QA.queue[0] - 1].tr)).catch(() => {}); return true;
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && QA.wakeResume && QA.el && QA.el.paused) { QA.wakeResume = false; QA.el.play().catch(() => {}); } });
function qaWire(a) {
  a.preload = 'auto'; const me = () => QA.el === a;
  a.addEventListener('ended', () => { if (!me()) return; if (QA.stopAtEnd) { QA.stopAtEnd = false; qaSave(); qaUi(); toastSpeak('Fin de la sourate : je m’arrête.'); return; } if (QA.loop) { a.currentTime = 0; a.play(); return; } if (qaNxGo()) return; qaNext(true); if (QA.el && QA.el.paused && document.visibilityState !== 'visible') QA.wakeResume = true; });
  a.addEventListener('waiting', () => { if (!me()) return; if (a.paused) return; qaLoad(true); clearTimeout(QA.wT); QA.wT = setTimeout(() => { if (!a.paused && a.readyState < 3) qaLost(); }, 12000); });
  a.addEventListener('stalled', () => { if (!me()) return; if (!a.paused && a.readyState < 3) { clearTimeout(QA.wT); QA.wT = setTimeout(() => { if (!a.paused && a.readyState < 3) qaLost(); }, 12000); } });
  a.addEventListener('playing', () => { if (!me()) return; QA.playing = true; QA.lost = false; QA.fixing = false; clearTimeout(QA.wT); clearTimeout(QA.rT); qaLoad(false); qaPos(); qaPrefetch(); });
  a.addEventListener('pause', () => { if (!me()) return; QA.playing = false; });
  a.addEventListener('ended', () => { if (me()) QA.playing = false; });
  a.addEventListener('loadedmetadata', () => me() && qaPos());
  a.addEventListener('seeked', () => me() && qaPos());
  a.addEventListener('timeupdate', () => { if (!me()) return; if (Date.now() - (QA.posT || 0) > 5000) { QA.posT = Date.now(); qaPos(); } if (Date.now() - QA.saveT > 4000) { QA.saveT = Date.now(); qaSave(); } qaUiTick(); if (QA.timerEnd && Date.now() > QA.timerEnd) { QA.timerEnd = 0; a.pause(); qaSave(); qaUi(); } qaNxPrep(); });
  a.addEventListener('play', () => { if (!me()) return; if (QA.pausedAt && Date.now() - QA.pausedAt > 60000 && !QA.fixing) { try { a.currentTime = Math.max(0, a.currentTime - 3); } catch {} } QA.pausedAt = 0; qaHabit(); qaUi(); if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing'; });
  a.addEventListener('pause', () => { if (!me()) return; if (!QA.fixing) { QA.pausedAt = Date.now(); QA.lost = false; } qaLoad(false); qaPos(); qaSave(); qaUi(); if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused'; });
  a.addEventListener('error', () => { if (!me()) return; if (!QA.rec) return; if (QA.playing || QA.lost) return qaLost(); toast(navigator.onLine ? 'Cette récitation ne répond pas : essaie un autre récitateur' : 'Pas de réseau : télécharge tes sourates avant de partir'); qaUi(); });
  return a;
}
function qaSave() { if (!QA.rec || !QA.queue.length) return; store.set('qa.pos', { rec: QA.rec, queue: QA.queue, qi: QA.qi, t: QA.el ? Math.floor(QA.el.currentTime) : 0, list: QA.list, at: Date.now() }); const h = store.get('qa.hist', []).filter((x) => !(x.r === QA.rec.id && x.s === QA.queue[QA.qi])); h.unshift({ r: QA.rec.id, rn: QA.rec.name, s: QA.queue[QA.qi], at: Date.now() }); store.set('qa.hist', h.slice(0, 10)); }
async function qaMeta() {
  const SS = await surahs(); const s = SS[QA.queue[QA.qi] - 1];
  if ('mediaSession' in navigator && s) navigator.mediaSession.metadata = new MediaMetadata({ title: `${s.tr} · ${s.fr}`, artist: QA.rec.name, album: 'Nour · Coran', artwork: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
}
function qaHabit() { try { const h = store.get('qa.hab', []); const n = Date.now(); if (h.length && n - h[h.length - 1] < 2 * 3600e3) return; h.push(n); store.set('qa.hab', h.filter((t) => n - t < 30 * 86400e3).slice(-60)); } catch {} }
function qaHabitNow() {
  const h = store.get('qa.hab', []); const n = Date.now(); if (!h.length || n - h[h.length - 1] < 90 * 60000) return false;
  const d = new Date(); const now = d.getHours() * 60 + d.getMinutes(); const days = new Set();
  for (const t of h) { if (n - t > 21 * 86400e3) continue; const x = new Date(t); const m = x.getHours() * 60 + x.getMinutes(); if (Math.abs(m - now) <= 40) days.add(dkey(x)); }
  return days.size >= 2;
}
async function qaHabitGo() { buzz(15); try { if (QA.el && QA.el.src && QA.rec) QA.el.play().catch(() => {}); else if (!(store.get('qa.pos', null) && (await qaResume()))) { location.hash = '#/play'; return; } } catch {} location.hash = '#/play'; }
async function qaPlay(rec, queue, qi = 0, t = 0, list = null) {
  qaNxDrop(); const a = qaEl(); stopAudio && stopAudio(); if (typeof carStop === 'function') carStop();
  const q = queue.filter((s) => qaHas(rec, s)); if (!q.length) { toastSpeak(`${rec.name} n’a pas enregistré cette sourate. Choisis un autre récitateur.`); return false; }
  QA.rec = rec; QA.queue = q; QA.qi = Math.min(qi, q.length - 1); QA.list = list;
  a.src = qaUrl(rec, QA.queue[QA.qi]);
  const go = () => { if (t) try { a.currentTime = t; } catch {} a.play().catch((e) => { if (e && e.name === 'AbortError') return; toast('Touche ▶ pour lancer la lecture'); }); };
  if (t) a.addEventListener('loadedmetadata', go, { once: true }); else go();
  qaMeta(); qaSave(); qaUi(); return true;
}
function qaNext(auto) { if (!QA.rec) return; qaNxDrop(); if (QA.qi < QA.queue.length - 1) { QA.qi++; QA.el.src = qaUrl(QA.rec, QA.queue[QA.qi]); QA.el.play().catch(() => {}); qaMeta(); qaSave(); qaUi(); } else if (auto && QA.queue.length === 1 && QA.queue[0] < 114 && !QA.list) { const nx = QA.queue[0] + 1; qaPlay(QA.rec, [nx]); surahs().then((ss) => toast('Sourate suivante : ' + ss[nx - 1].tr)).catch(() => {}); } else if (auto) { qaSave(); qaUi(); toastSpeak(QA.queue[QA.queue.length - 1] === 114 ? 'Fin du Coran. Qu’Allah l’accepte.' : 'Fin de la liste.'); } else if (QA.queue.length === 1 && QA.queue[0] < 114 && !QA.list) { qaPlay(QA.rec, [QA.queue[0] + 1]); } }
function qaPrev() { if (!QA.rec) return; qaNxDrop(); if (QA.el.currentTime > 8 || QA.qi === 0) { if (QA.qi === 0 && QA.el.currentTime <= 8 && QA.queue.length === 1 && QA.queue[0] > 1 && !QA.list) { qaPlay(QA.rec, [QA.queue[0] - 1]); return; } QA.el.currentTime = 0; return; } QA.qi--; QA.el.src = qaUrl(QA.rec, QA.queue[QA.qi]); QA.el.play().catch(() => {}); qaMeta(); qaSave(); qaUi(); }
function qaScrub(bar) {
  if (!bar) return; let drag = false; const rat = (e) => { const r = bar.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
  const show = (p) => { bar.style.setProperty('--p', p.toFixed(4)); const a = QA.el; const t1 = $('#qt1'); if (t1 && a && a.duration) t1.textContent = fmtT(p * a.duration); };
  bar.addEventListener('pointerdown', (e) => { if (!QA.el || !QA.rec || !QA.el.duration) return; drag = true; bar.classList.add('drag'); try { bar.setPointerCapture(e.pointerId); } catch {} show(rat(e)); e.preventDefault(); });
  bar.addEventListener('pointermove', (e) => { if (drag) show(rat(e)); });
  const end = (e) => { if (!drag) return; drag = false; bar.classList.remove('drag'); const a = QA.el; if (a && a.duration) { a.currentTime = Math.min(a.duration - 1, rat(e) * a.duration); qaSave(); buzz(8); } };
  bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', () => { drag = false; bar.classList.remove('drag'); });
  bar.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') qaSeek(15); if (e.key === 'ArrowLeft') qaSeek(-15); });
  QA.scrub = () => drag;
}
// 2 : position sur l'écran verrouillé / Android Auto
function qaPos() { try { const a = QA.el; if (!('mediaSession' in navigator) || !a || !isFinite(a.duration) || !a.duration) return; navigator.mediaSession.setPositionState({ duration: a.duration, playbackRate: a.playbackRate || 1, position: Math.min(a.currentTime, a.duration) }); } catch {} }
// 5 : indicateur de chargement
function qaLoad(on) { QA.loading = on; document.querySelectorAll('#cpgo,#qplay').forEach((b) => b.classList.toggle('loading', !!on)); }
// 1 : reprise automatique après une coupure de réseau
function qaLost() {
  const a = QA.el; if (!a || !QA.rec) return; if (!QA.lost) { QA.lost = true; QA.lostT = Math.max(QA.lostT || 0, a.currentTime || 0); toast('Réseau coupé : je reprends tout seul dès qu’il revient'); }
  if (a.currentTime > 0) QA.lostT = a.currentTime; qaLoad(true); clearTimeout(QA.rT); QA.rT = setTimeout(qaRecover, navigator.onLine ? 5000 : 15000);
}
function qaRecover() {
  const a = QA.el; if (!a || !QA.rec || !QA.lost) return; if (!navigator.onLine) { QA.rT = setTimeout(qaRecover, 15000); return; }
  const t = QA.lostT || a.currentTime || 0; QA.fixing = true;
  a.src = qaUrl(QA.rec, QA.queue[QA.qi]); a.addEventListener('loadedmetadata', () => { try { a.currentTime = t; } catch {} a.play().catch(() => {}); }, { once: true }); a.load();
  QA.rT = setTimeout(() => { if (QA.lost) qaRecover(); }, 20000);
}
addEventListener('online', () => { if (QA.lost) { clearTimeout(QA.rT); qaRecover(); } });
// 4 : préchargement de la sourate suivante en Wi-Fi
async function qaPrefetch() {
  try {
    const cn = navigator.connection; if (!cn || cn.type !== 'wifi' || cn.saveData) return; if (QA.list || !QA.rec) return;
    const nx = QA.qi < QA.queue.length - 1 ? QA.queue[QA.qi + 1] : QA.queue[QA.qi] < 114 ? QA.queue[QA.qi] + 1 : 0; if (!nx || !qaHas(QA.rec, nx)) return;
    const rec = QA.rec, u = qaUrl(rec, nx); if (QA.pre === u) return; QA.pre = u;
    const c = await caches.open(QA_CACHE); if (await c.match(u)) return;
    let r = null; try { r = await fetch(u, { mode: 'cors' }); if (!r.ok) r = null; } catch { r = null; } if (!r) try { r = await fetch(u, { mode: 'no-cors' }); } catch { r = null; } if (!r) return;
    await c.put(u, r);
    const man = store.get('qa.dl', []); let pre = store.get('qa.pre', []).filter((x) => x !== u); pre.push(u);
    while (pre.length > 3) { const old = pre.shift(); if (!man.some((x) => { const rr = x.r === rec.id; return rr && qaUrl(rec, x.s) === old; })) await c.delete(old); }
    store.set('qa.pre', pre); qaSwSync();
  } catch {}
}
function qaSeek(sec) { if (!QA.el || !QA.rec) return; QA.el.currentTime = Math.max(0, Math.min((QA.el.duration || 1e9) - 1, QA.el.currentTime + sec)); }
async function qaResume() { const p = store.get('qa.pos', null); if (!p) return false; return qaPlay(p.rec, p.queue, p.qi, p.t, p.list); }
const fmtT = (s) => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
// ---------- voix de Nour ----------
const SAY_CACHE = new Map();
async function sayAz(text) {
  let url = SAY_CACHE.get(text);
  if (!url) { const r = await fetch(PUSH_URL + '/tts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: S.azKey, region: S.azReg || 'westeurope', voice: AZ_VOICE.fr, text }) }); if (!r.ok) throw new Error('tts'); url = URL.createObjectURL(await r.blob()); if (SAY_CACHE.size > 40) SAY_CACHE.delete(SAY_CACHE.keys().next().value); SAY_CACHE.set(text, url); }
  try { AZ_AUDIO && AZ_AUDIO.pause(); } catch {}
  const au = new Audio(url); AZ_AUDIO = au; await au.play();
  return new Promise((res) => { au.onended = au.onerror = res; setTimeout(res, 12000); });
}
function nvBox() {
  const el = $('#nvbox'); if (!el) return; const cur = S.nvVoice || 'Kore';
  if (!S.nvk) { el.innerHTML = `<div class="nvact"><b>Voix naturelle</b><span>Une vraie voix humaine pour les réponses de Nour, les adhkar et les invocations.</span><button class="bigbtn" id="nvon">Activer sur ce téléphone</button></div>`; $('#nvon').onclick = nvActivate; return; }
  el.innerHTML = `<label class="nvsw"><span><b>Voix naturelle</b><small>${S.nvOff ? 'Désactivée : voix du téléphone' : 'Active · sans réseau, voix du téléphone'}</small></span><input type="checkbox" id="nvsw" ${S.nvOff ? '' : 'checked'}></label>
  <div class="nvgrid ${S.nvOff ? 'off' : ''}">${NV_V.map(([v, d, nm]) => `<div class="nvv ${v === cur ? 'on' : ''}"><button class="vplay" data-nvp="${v}" aria-label="Écouter ${nm}">▶</button><button class="vpick" data-nvk="${v}"><b>${nm}</b><small>${d}</small></button>${v === cur ? '<span class="vok">✓</span>' : ''}</div>`).join('')}</div>`;
  { const pm = el.nextElementSibling; if (pm && pm.classList.contains('muted')) pm.textContent = 'Voix du téléphone, utilisée sans réseau :'; }
  { const sm = document.querySelector('#voixset > summary small'); if (sm) sm.textContent = S.nvOff ? 'Voix du téléphone' : 'Voix naturelle · ' + nvName(cur); }
  $('#nvsw').onchange = (e) => { S.nvOff = !e.target.checked; save(); nvBox(); };
  const test = (v, b) => { b.classList.add('loading'); nvSpeak(`As-salâmou ‘alaykoum. Je m’appelle ${nvName(v)}, je suis la voix de Nour. Je t’accompagne pour ta omra, in shâ’ Allah.`, v).catch((e) => { console.warn('nv', e && e.name, e && e.message); toast('Voix indisponible pour le moment'); }).finally(() => b.classList.remove('loading')); setTimeout(() => b.classList.remove('loading'), 6000); };
  el.querySelectorAll('[data-nvp]').forEach((b) => (b.onclick = () => test(b.dataset.nvp, b)));
  el.querySelectorAll('[data-nvk]').forEach((b) => (b.onclick = () => { S.nvVoice = b.dataset.nvk; save(); buzz(10); nvBox(); test(S.nvVoice, el.querySelector(`[data-nvp="${S.nvVoice}"]`)); }));
}
async function nvActivate() {
  const b = $('#nvon'); if (b) { b.disabled = true; b.textContent = 'Activation…'; }
  const k = Array.from(crypto.getRandomValues(new Uint8Array(24)), (x) => x.toString(16).padStart(2, '0')).join('');
  try { const r = await (await fetch(PUSH_URL + '/voice/claim', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ k }) })).json();
    if (r.ok) { S.nvk = k; S.nvOff = false; save(); buzz(20); toast('Voix naturelle activée'); nvBox(); nvSpeak(`Voilà, je m’appelle ${nvName(S.nvVoice || 'Kore')}, et je parle maintenant avec ma vraie voix. Touche une autre voix pour l’écouter.`).catch(() => {}); return; }
    toast(r.err === 'taken' ? 'La voix naturelle est déjà activée sur un autre téléphone' : 'Activation impossible pour le moment');
  } catch { toast('Pas de réseau : réessaie dans un instant'); }
  if (b) { b.disabled = false; b.textContent = 'Activer sur ce téléphone'; }
}
function voiceList() {
  const el = $('#vlist'); if (!el) return; const vs = trVoices('fr'); const cur = trVoice('fr');
  if (!vs.length) { el.innerHTML = '<p class="muted">Aucune voix française trouvée sur ce téléphone.</p>'; return; }
  const nice = (v) => v.name.replace(/Microsoft |Google |Samsung /g, '').replace(/\s*-\s*French.*$/i, '').trim() || v.name;
  el.innerHTML = vs.slice(0, 14).map((v, i) => `<div class="vrow ${cur && cur.voiceURI === v.voiceURI ? 'on' : ''}"><button class="vplay" data-vp="${i}" aria-label="Écouter">▶</button><button class="vpick" data-vk="${i}"><b>${esc(nice(v))}</b><small>${esc(v.lang)}${/network|online|natural|neural|enhanced|premium/i.test(v.name + v.voiceURI) || v.localService === false ? ' · naturelle' : ''}</small></button>${cur && cur.voiceURI === v.voiceURI ? '<span class="vok">✓</span>' : ''}</div>`).join('');
  const test = (v) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance('As-salâmou ‘alaykoum. Je suis la voix de Nour, je t’accompagne pour ta omra.'); u.voice = v; u.lang = v.lang; speechSynthesis.speak(u); } catch {} };
  el.querySelectorAll('[data-vp]').forEach((b) => (b.onclick = () => test(vs[+b.dataset.vp])));
  el.querySelectorAll('[data-vk]').forEach((b) => (b.onclick = () => { const v = vs[+b.dataset.vk]; S.trVoice = { ...(S.trVoice || {}), fr: v.voiceURI }; save(); buzz(10); test(v); voiceList(); }));
}
try { speechSynthesis.addEventListener('voiceschanged', () => voiceList()); } catch {}
function sayLocal(text) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'fr-FR'; const vs = trVoices('fr'); const g = vs.find((v) => /google/i.test(v.name) && /fr-FR|fr_FR/i.test(v.lang)); const v = (S.trVoice || {}).fr ? trVoice('fr') : g || trVoice('fr'); if (v) u.voice = v; u.rate = 0.98; u.pitch = 1; speechSynthesis.speak(u); return new Promise((r) => { u.onend = r; u.onerror = r; setTimeout(r, 9000); }); } catch { return Promise.resolve(); } }
// ---------- voix naturelle de Nour (serveur) ----------
const NV_V = [['Kore', 'Femme · posée', 'Amina'], ['Charon', 'Homme · grave', 'Youssef'], ['Achird', 'Homme · chaleureux', 'Karim'], ['Aoede', 'Femme · douce', 'Leïla'], ['Sulafat', 'Femme · chaleureuse', 'Nadia'], ['Algieba', 'Homme · doux', 'Ilyes'], ['Orus', 'Homme · ferme', 'Bilal'], ['Leda', 'Femme · jeune', 'Inès']];
const nvName = (v) => (NV_V.find((x) => x[0] === v) || [v, '', v])[2];
const NV = { el: null, run: 0, mem: new Map() };
const nvOn = () => !!(S.nvk && !S.nvOff && navigator.onLine);
function nvChunks(t) {
  const ss = String(t).replace(/\s+/g, ' ').trim().match(/[^.!?…]+[.!?…]*\s*/g) || [String(t)]; const out = []; let cur = '';
  for (const x of ss) { const lim = out.length ? 420 : 170; if ((cur + x).length > lim && cur) { out.push(cur.trim()); cur = ''; } cur += x; while (cur.length > 600) { out.push(cur.slice(0, 600)); cur = cur.slice(600); } }
  if (cur.trim()) out.push(cur.trim()); return out;
}
async function nvFetch(text, voice) {
  const key = voice + '|' + text; if (NV.mem.has(key)) return NV.mem.get(key);
  const p = fetch(PUSH_URL + '/voice', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ k: S.nvk, text, voice }) }).then(async (r) => { if (!r.ok || /json|html/.test(r.headers.get('content-type') || '')) { let e = ''; try { e = (await r.json()).err; } catch {} if (e === 'auth') { delete S.nvk; save(); } throw new Error('nv ' + (e || r.status)); } return URL.createObjectURL(await r.blob()); });
  NV.mem.set(key, p); p.catch(() => NV.mem.delete(key)); if (NV.mem.size > 60) NV.mem.delete(NV.mem.keys().next().value); return p;
}
function nvStop() { NV.run++; try { NV.el && NV.el.pause(); } catch {} }
async function nvSpeak(text, voice) {
  nvStop(); try { speechSynthesis.cancel(); } catch {} const run = ++NV.run; const v = voice || S.nvVoice || 'Kore'; const parts = nvChunks(text); if (!parts.length) return;
  if (!NV.el) NV.el = new Audio(); const a = NV.el; let next = nvFetch(parts[0], v);
  for (let i = 0; i < parts.length; i++) {
    const url = await next; if (run !== NV.run) return; if (i + 1 < parts.length) next = nvFetch(parts[i + 1], v);
    a.src = url; try { await a.play(); } catch (e) { if (run !== NV.run || (e && e.name === 'AbortError')) return; throw e; } await new Promise((res) => { a.onended = a.onpause = res; a.onerror = res; });
    if (run !== NV.run) return;
  }
}
function say(text) { if (nvOn()) return nvSpeak(text).catch(() => sayLocal(text)); if (S.azKey && navigator.onLine) return sayAz(text).catch(() => sayLocal(text)); return sayLocal(text); }
function toastSpeak(t) { toast(t); return say(t); }
// ---------- téléchargement hors ligne ----------
const QA_CACHE = 'nour-qa';
async function qaIsDl(rec, s) { try { const c = await caches.open(QA_CACHE); return !!(await c.match(qaUrl(rec, s))); } catch { return false; } }
async function qaDownload(rec, list, onProg) {
  const c = await caches.open(QA_CACHE); let done = 0, bytes = 0;
  for (const s of list) {
    if (!qaHas(rec, s)) { done++; continue; } const u = qaUrl(rec, s);
    if (!(await c.match(u))) { let r = null; try { r = await fetch(u, { mode: 'cors' }); if (!r.ok) r = null; } catch { r = null; } if (!r) try { r = await fetch(u, { mode: 'no-cors' }); } catch { r = null; } if (!r) { onProg && onProg(done, list.length, true); return false; } await c.put(u, r.clone()); try { bytes += +(r.headers.get('content-length') || 0); } catch {} }
    done++; onProg && onProg(done, list.length);
  }
  const L = store.get('qa.dl', []); for (const s of list) if (!L.some((x) => x.r === rec.id && x.s === s)) L.push({ r: rec.id, rn: rec.name, s }); store.set('qa.dl', L); qaSwSync(); return true;
}
function qaSwSync() { try { navigator.serviceWorker && navigator.serviceWorker.controller && navigator.serviceWorker.controller.postMessage('qa-cache'); } catch {} }
async function qaDeleteDl(item) { try { const rec = await qaRecById(item.r) || { server: '' }; const c = await caches.open(QA_CACHE); if (rec.server) await c.delete(qaUrl(rec, item.s)); } catch {} store.set('qa.dl', store.get('qa.dl', []).filter((x) => !(x.r === item.r && x.s === item.s))); qaSwSync(); }
// ---------- exécution d'une commande ----------
const QA_SHORT = [93, 94, 95, 97, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114];
async function qaRun(cmd) {
  const SS = await surahs(); const recs = await qaReciters();
  const favR = S.qaFavR || []; const defRec = qaDefRec(recs);
  const sn = (n) => SS[n - 1] ? `${SS[n - 1].tr}` : `sourate ${n}`;
  const cur = () => QA.rec && QA.queue.length ? QA.queue[QA.qi] : null;
  switch (cmd.act) {
    case 'none': return;
    case 'cancel': return say('D’accord.');
    case 'thanks': return say('Avec plaisir. Qu’Allah te protège sur la route.');
    case 'help': return say('Tu peux dire par exemple : mets Ar-Rahmân. Yâ-Sîn par Al-Muaiqly. Le juz trente. Suivante. Pause. Reprends. Arrête dans vingt minutes. Ou : c’est quelle sourate ?');
    case 'pause': QA.el && QA.el.pause(); return;
    case 'stop': QA.el && QA.el.pause(); return say('J’arrête.');
    case 'next': if (!QA.rec) return say('Rien en cours. Dis par exemple : mets Al-Kahf.'); qaNext(); return;
    case 'prev': if (!QA.rec) return; qaPrev(); return;
    case 'restart': if (QA.el && QA.rec) { QA.el.currentTime = 0; QA.el.play(); } return;
    case 'seek': qaSeek(cmd.sec); return;
    case 'loopOn': QA.loop = true; qaUi(); return say('Je répète cette sourate.');
    case 'loopOff': QA.loop = false; qaUi(); return say('Plus de répétition.');
    case 'volUp': if (QA.el) QA.el.volume = Math.min(1, QA.el.volume + 0.2); return QA.el && QA.el.volume >= 1 ? say('C’est déjà au maximum dans Nour : monte le volume de la voiture.') : null;
    case 'volDown': if (QA.el) QA.el.volume = Math.max(0.2, QA.el.volume - 0.2); return;
    case 'timer': QA.timerEnd = Date.now() + cmd.min * 60000; QA.stopAtEnd = false; qaUi(); return say(`D’accord, j’arrête dans ${cmd.min} minutes.`);
    case 'timerEnd': QA.stopAtEnd = true; QA.timerEnd = 0; qaUi(); return say('J’arrête à la fin de la sourate.');
    case 'timerOff': QA.stopAtEnd = false; QA.timerEnd = 0; qaUi(); return say('Minuterie annulée.');
    case 'whatSurah': { const s = cur(); return say(s ? `Sourate ${sn(s)}, ${SS[s - 1].fr}, numéro ${s}.` : 'Rien en cours.'); }
    case 'whoRec': return say(QA.rec ? `C’est ${QA.rec.name}.` : 'Rien en cours.');
    case 'remaining': { if (!QA.el || !QA.rec) return say('Rien en cours.'); const r = Math.max(0, (QA.el.duration || 0) - QA.el.currentTime); const mn = Math.round(r / 60); return say(QA.el.duration ? (mn < 1 ? 'Moins d’une minute.' : `Il reste environ ${mn} minute${mn > 1 ? 's' : ''} sur cette sourate.`) : 'Je ne connais pas encore la durée.'); }
    case 'nextPrayer': { const pos = store.get('pos', null); if (!pos) return say('Active ta position dans Nour pour les horaires.'); const now = new Date(); const T = prayerTimes(now, pos.lat, pos.lng, S.ptm || autoMethod(pos), !!S.hanafi); const k = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].find((x) => T[x] > now); if (!k) { const d = new Date(now); d.setDate(d.getDate() + 1); const T2 = prayerTimes(d, pos.lat, pos.lng, S.ptm || autoMethod(pos), !!S.hanafi); return say(`Prochaine prière : Fajr demain à ${hm(T2.fajr)}.`); } const mn = Math.round((T[k] - now) / 60000); return say(`${PNAMES[k].replace(/'/g, '')} à ${hm(T[k])}, dans ${mn >= 60 ? Math.floor(mn / 60) + ' heure ' + (mn % 60) : mn} minutes.`); }
    case 'favSurah': { const s = cur(); if (!s) return say('Rien en cours.'); S.qaFavS = [...new Set([...(S.qaFavS || []), s])]; save(); qaUi(); return say(`${sn(s)} est dans tes favoris.`); }
    case 'unfavSurah': { const s = cur(); if (!s) return; S.qaFavS = (S.qaFavS || []).filter((x) => x !== s); save(); qaUi(); return say('Retirée des favoris.'); }
    case 'favRec': if (!QA.rec) return; S.qaFavR = [...new Set([QA.rec.id, ...(S.qaFavR || [])])]; save(); qaUi(); return say(`${QA.rec.name} est dans tes récitateurs favoris.`);
    case 'unfavRec': if (!QA.rec) return; S.qaFavR = (S.qaFavR || []).filter((x) => x !== QA.rec.id); save(); qaUi(); return say('Récitateur retiré des favoris.');
    case 'addPl': { const s = cur(); if (!s) return; S.qaPl = [...new Set([...(S.qaPl || []), s])]; save(); qaUi(); return say(`${sn(s)} ajoutée à ta playlist.`); }
    case 'nextRec': { const F = (S.qaFavR || []).map((id) => recs.find((r) => r.id === id)).filter(Boolean); const pool = F.length > 1 ? F : recs; const i = pool.findIndex((r) => QA.rec && r.id === QA.rec.id); const r = pool[(i + 1) % pool.length]; const s = cur() || 1; if (await qaPlay(r, [s], 0, 0)) say(`${sn(s)}, par ${r.name}.`); return; }
    case 'adhkar': QA.el && QA.el.pause(); location.hash = `#/voiture?m=${cmd.mode}`; return say(`Les adhkar du ${cmd.mode}.`);
    case 'travel': return say('La doua du voyage est dans Douas, au chapitre du voyage. Je ne la lance pas en roulant.');
    case 'resume': { if (QA.rec && QA.el && QA.el.src) { QA.el.play(); return; } const p = store.get('qa.pos', null); if (!p) return say('Je n’ai rien à reprendre. Dis par exemple : mets Al-Kahf.'); await qaResume(); return say(`Je reprends ${sn(p.queue[p.qi])}, par ${p.rec.name}.`); }
    case 'khatma': { const p = store.get('qa.khatma', 1); const r = defRec; if (await qaPlay(r, Array.from({ length: 115 - p }, (_, k) => p + k), 0, 0, 'khatma')) say(`Ta khatma reprend à ${sn(p)}, par ${r.name}.`); return; }
    case 'all': { const r = defRec; if (await qaPlay(r, Array.from({ length: 114 }, (_, k) => k + 1), 0, 0, 'all')) say(`Tout le Coran depuis Al-Fâtiha, par ${r.name}.`); return; }
    case 'favs': { const F = S.qaFavS || []; if (!F.length) return say('Tu n’as pas encore de sourates favorites. En écoutant, dis : ajoute aux favoris.'); if (await qaPlay(defRec, F, 0, 0, 'favs')) say(`Tes ${F.length} sourates favorites, par ${defRec.name}.`); return; }
    case 'playlist': { const F = S.qaPl || []; if (!F.length) return say('Ta playlist est vide. En écoutant, dis : ajoute à ma playlist.'); if (await qaPlay(defRec, F, 0, 0, 'pl')) say(`Ta playlist, par ${defRec.name}.`); return; }
    case 'juz': { const L = SS.filter((s) => s.j === cmd.juz).map((s) => s.n); const q = L.length ? L : [SS.filter((s) => s.j < cmd.juz).pop().n]; if (await qaPlay(defRec, q, 0, 0, 'juz')) say(`Le juz ${cmd.juz}, par ${defRec.name}.`); return; }
    case 'short': if (await qaPlay(defRec, QA_SHORT, 0, 0, 'short')) say(`Les sourates courtes, par ${defRec.name}.`); return;
    case 'random': { const s = 1 + Math.floor(Math.random() * 114); if (await qaPlay(defRec, [s])) say(`${sn(s)}, par ${defRec.name}.`); return; }
    case 'shuffle': { const q = [...(QA.queue.length > 1 ? QA.queue : Array.from({ length: 114 }, (_, k) => k + 1))].sort(() => Math.random() - 0.5); if (await qaPlay(defRec, q, 0, 0, 'shuffle')) say('Lecture aléatoire.'); return; }
    case 'verse': { const s = cmd.s; await versePlay(s, cmd.a); return say(`${sn(s)}, à partir du verset ${cmd.a}.`); }
    case 'reciter': { const r = cmd.rec; const p = (store.get('qa.hist', []).find((h) => h.r === r.id) || {}).s || cur() || 1; if (await qaPlay(r, [p])) say(`${sn(p)}, par ${r.name}.`); return; }
    case 'surah': { const r = cmd.rec || defRec; if (await qaPlay(r, [cmd.s])) say(`${sn(cmd.s)}, par ${r.name}.`); return; }
    case 'ask': { QA.pending = cmd; return say(`Tu veux ${cmd.opts.map((s) => s.tr).join(', ou ')} ?`).then(() => qaListen(true)); }
    case 'unknownRec': return say('Je ne connais pas ce récitateur. Essaie avec son nom de famille, par exemple Al-Muaiqly.');
    default: return say('Je n’ai pas compris. Dis par exemple : mets Ar-Rahmân, ou : qu’est-ce que je peux dire ?');
  }
}
// verset précis : lecture verset par verset (récitateurs de la lecture du Coran)
async function versePlay(s, a) { QA.el && QA.el.pause(); location.hash = `#/coran/${s}?a=${a}`; setTimeout(() => { try { P.load(s, a); } catch {} }, 900); }
// ---------- écoute (micro) ----------
const QSR = window.SpeechRecognition || window.webkitSpeechRecognition;
let QREC = null;
function qaListen(followUp) {
  if (!QSR) { toast('La reconnaissance vocale n’est pas disponible sur ce navigateur'); return; }
  try { QREC && QREC.abort(); } catch {}
  const wasPlaying = QA.el && !QA.el.paused; if (wasPlaying) QA.el.volume = 0.15;
  const r = new QSR(); QREC = r; r.lang = 'fr-FR'; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
  QA.listening = true; qaUi(); let final = '';
  r.onresult = (e) => { let t = ''; for (const res of e.results) t += res[0].transcript; const el = $('#qheard'); if (el) el.textContent = t; if (e.results[e.results.length - 1].isFinal) final = t; };
  r.onerror = () => {};
  r.onend = async () => {
    QA.listening = false; if (QA.el) QA.el.volume = QA.vol || 1; qaUi();
    if (!final) { if (followUp) QA.pending = null; if (QA.always) setTimeout(() => QA.always && route.name === 'ecoute' && qaListen(), 400); return; }
    const SS = await surahs(); const recs = await qaReciters();
    let cmd = qaParse(final, SS, recs);
    if (QA.pending && QA.pending.act === 'ask') { const pick = qaFindSurah(final, QA.pending.opts) || (/(premi|la 1|un)/.test(qn(final)) ? { best: QA.pending.opts[0], alt: [] } : /(deux|second|autre)/.test(qn(final)) ? { best: QA.pending.opts[1], alt: [] } : null); if (pick) cmd = { act: 'surah', s: pick.best.n, rec: QA.pending.rec }; QA.pending = null; }
    if (QA.always && !followUp && !/^(nour|nou?r|hey nour|ok nour|dis nour)\b/.test(qn(final))) { setTimeout(() => QA.always && route.name === 'ecoute' && qaListen(), 400); return; }
    await qaRun(cmd); const el = $('#qheard'); if (el) el.textContent = '« ' + final + ' »';
    if (QA.always) setTimeout(() => QA.always && route.name === 'ecoute' && qaListen(), 600);
  };
  try { r.start(); buzz(15); } catch { QA.listening = false; qaUi(); }
}
// ---------- écran ----------
function qaUiTick() {
  const a = QA.el; if (!a || route.name !== 'ecoute') return;
  const p = $('#qprog'); if (QA.scrub && QA.scrub()) return; if (p && a.duration) { p.style.setProperty('--p', (a.currentTime / a.duration).toFixed(4)); }
  const t1 = $('#qt1'), t2 = $('#qt2'); if (t1) t1.textContent = fmtT(a.currentTime); if (t2 && a.duration) t2.textContent = '-' + fmtT(a.duration - a.currentTime);
  const tm = $('#qtimer'); if (tm && QA.timerEnd) tm.textContent = Math.max(1, Math.round((QA.timerEnd - Date.now()) / 60000)) + ' min';
}
async function qaUi() {
  if (route.name !== 'ecoute') return; const box = $('#qnow'); if (!box) return;
  const SS = await surahs(); const p = QA.rec ? null : store.get('qa.pos', null);
  const rec = QA.rec || (p && p.rec); const s = QA.rec ? QA.queue[QA.qi] : p && p.queue[p.qi]; const S1 = s ? SS[s - 1] : null;
  const playing = QA.el && !QA.el.paused; const favS = s && (S.qaFavS || []).includes(s); const favR = rec && (S.qaFavR || []).includes(rec.id);
  const disc = (ar) => `<div class="qdisc"><i class="qhalo"></i><div class="qvin"><div class="qlab"><span lang="ar">${ar}</span></div></div><i class="qeq"><b></b><b></b><b></b><b></b><b></b></i></div>`;
  box.innerHTML = S1 ? `<div class="qcard qstage ${playing ? 'on' : ''}">
      ${disc(S1.ar)}
      <div class="qmeta"><span class="kicker">${QA.list ? { khatma: 'Ma khatma', all: 'Tout le Coran', favs: 'Mes favoris', pl: 'Ma playlist', juz: 'Juz’', short: 'Sourates courtes', shuffle: 'Aléatoire' }[QA.list] || 'Liste' : 'Sourate ' + s}${QA.queue.length > 1 ? ` · ${QA.qi + 1}/${QA.queue.length}` : ''}</span>
        <h2>${esc(S1.tr)}</h2><small>${esc(S1.fr)}</small><button class="qrec" id="qrecb">${esc(rec.name)} <span>▾</span></button></div>
      <div class="qprog" id="qprog" role="slider" aria-label="Position dans la sourate" tabindex="0"><i></i><b class="qknob"></b></div><div class="qtimes"><span id="qt1">${p ? fmtT(p.t) : '0:00'}</span><span id="qt2"></span></div>
      <div class="qctl"><button id="qb15" aria-label="Reculer de 15 secondes">↺<small>15</small></button><button id="qprev" aria-label="Précédente">⏮</button>
        <button class="qplay" id="qplay" aria-label="${playing ? 'Pause' : 'Lecture'}">${playing ? '❚❚' : '▶'}</button>
        <button id="qnext" aria-label="Suivante">⏭</button><button id="qf15" aria-label="Avancer de 15 secondes">↻<small>15</small></button></div>
      ${QA.loop || QA.timerEnd || QA.stopAtEnd ? `<div class="qstat">${QA.loop ? '<span>↻ En boucle</span>' : ''}${QA.timerEnd || QA.stopAtEnd ? `<span>⏱ <b id="qtimer">${QA.timerEnd ? Math.round((QA.timerEnd - Date.now()) / 60000) + ' min' : 'fin de sourate'}</b></span>` : ''}</div>` : ''}
      <button class="qcorner ql" id="qfav" aria-pressed="${!!favS}" aria-label="${favS ? 'Retirer des favoris' : 'Ajouter aux favoris'}">${favS ? '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>' : '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>'}</button>
      <button class="qcorner qr" id="qmore" aria-label="Plus d’options"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button>
    </div>` : `<div class="qcard qstage qidle">${disc('القرآن')}<div class="qmeta"><span class="kicker">Prêt</span><h2>Que veux-tu écouter ?</h2><small>Touche une sourate ou dis « Mets Ar-Rahmân »</small><button class="qrec" id="qrecb">${esc(qaDefRec(S1 ? [] : await qaReciters()).name)} <span>▾</span></button></div>
      <div class="qsug">${[18, 36, 67, 55, 56, 2].map((n) => `<button data-sug="${n}"><span lang="ar">${SS[n - 1].ar}</span><b>${esc(SS[n - 1].tr)}</b></button>`).join('')}</div></div>`;
  const mic = $('#qmic'); if (mic) { mic.classList.toggle('on', !!QA.listening); mic.querySelector('b').textContent = QA.listening ? 'Je t’écoute…' : 'Parler à Nour'; }
  if (!S1) { $('#qrecb').onclick = () => qaRecSheet(1, true); box.querySelectorAll('[data-sug]').forEach((b) => (b.onclick = async () => { const recs = await qaReciters(); await qaPlay(qaDefRec(recs), [+b.dataset.sug]); qaRefreshLists(); })); return; }
  qaUiTick();
  $('#qplay').onclick = async () => { if (!QA.rec) { await qaResume(); return; } QA.el.paused ? QA.el.play() : QA.el.pause(); };
  $('#qprev').onclick = () => (QA.rec ? qaPrev() : qaResume()); $('#qnext').onclick = () => (QA.rec ? qaNext() : qaResume());
  qaScrub($('#qprog'));
  $('#qb15').onclick = () => qaSeek(-15); $('#qf15').onclick = () => qaSeek(15);
  $('#qfav').onclick = () => { const f = S.qaFavS || []; S.qaFavS = f.includes(s) ? f.filter((x) => x !== s) : [s, ...f]; save(); buzz(12); toast(S.qaFavS.includes(s) ? `${S1.tr} ajoutée à tes favoris` : 'Retirée des favoris'); qaUi(); qaRefreshLists(); };
  const tmSheet = () => sheet(`<h2>Minuterie</h2><p class="muted" style="margin:2px 0 12px;font-size:14px">La lecture s’arrête toute seule.</p><div class="qmo">${[[15, '15 minutes'], [30, '30 minutes'], [60, '1 heure'], ['end', 'À la fin de la sourate']].map(([n, l]) => `<button data-tm="${n}"><span>${l}</span></button>`).join('')}${QA.timerEnd || QA.stopAtEnd ? '<button data-tm="off" class="off"><span>Annuler la minuterie</span></button>' : ''}</div>`, (pn) => pn.querySelectorAll('[data-tm]').forEach((b) => (b.onclick = () => { const v = b.dataset.tm; if (v === 'off') { QA.timerEnd = 0; QA.stopAtEnd = false; } else if (v === 'end') { QA.stopAtEnd = true; QA.timerEnd = 0; } else { QA.timerEnd = Date.now() + +v * 60000; QA.stopAtEnd = false; } closeSheet(); buzz(10); qaUi(); })));
  $('#qmore').onclick = () => sheet(`<div class="qmo">
      <button id="qmloop" aria-pressed="${QA.loop}"><i>↻</i><span><b>Répéter la sourate</b><small>${QA.loop ? 'Activé' : 'Relit la même sourate en boucle'}</small></span><em>${QA.loop ? '✓' : ''}</em></button>
      <button id="qmtm"><i>⏱</i><span><b>Minuterie</b><small>${QA.timerEnd ? 'Arrêt dans ' + Math.round((QA.timerEnd - Date.now()) / 60000) + ' min' : QA.stopAtEnd ? 'Arrêt à la fin de la sourate' : 'Arrêter la lecture plus tard'}</small></span><em>›</em></button>
      <button id="qmdl"><i>⤓</i><span><b>Écouter hors ligne</b><small>Télécharger cette sourate ou d’autres</small></span><em>›</em></button>
      <button id="qmrec"><i>♪</i><span><b>Changer de récitateur</b><small>${esc(rec.name)}</small></span><em>›</em></button></div>`, (pn) => {
      pn.querySelector('#qmloop').onclick = () => { QA.loop = !QA.loop; closeSheet(); buzz(10); toast(QA.loop ? 'La sourate sera répétée' : 'Répétition désactivée'); qaUi(); };
      pn.querySelector('#qmtm').onclick = () => tmSheet();
      pn.querySelector('#qmdl').onclick = () => { closeSheet(); qaDlSheet(rec, s); };
      pn.querySelector('#qmrec').onclick = () => qaRecSheet(s);
    });
  $('#qrecb').onclick = () => qaRecSheet(s);
}
async function qaDlSheet(rec, s) {
  const SS = await surahs(); const pl = S.qaPl || [], fv = S.qaFavS || []; const qd = QA.queue.length > 1 ? QA.queue : null;
  const opts = [[`Cette sourate · ${SS[s - 1].tr}`, [s]], ...(qd ? [[`La liste en cours (${qd.length} sourates)`, qd]] : []), ...(fv.length ? [[`Mes favoris (${fv.length})`, fv]] : []), ...(pl.length ? [[`Ma playlist (${pl.length})`, pl]] : []), ['Juz’ ‘Amma (37 sourates)', SS.filter((x) => x.j === 30).map((x) => x.n)]];
  sheet(`<h2>Écouter sans réseau</h2><p class="muted">Avec ${esc(rec.name)}. Une sourate longue pèse 30 à 60 Mo, une courte moins d’1 Mo. Télécharge en Wi-Fi.</p><div class="qdlopts">${opts.map(([l], i) => `<button class="act" data-dl="${i}"><span style="flex:1">${esc(l)}</span>⤓</button>`).join('')}</div><div id="qdlp" class="muted" style="margin-top:10px"></div>`, (pn) => pn.querySelectorAll('[data-dl]').forEach((b) => (b.onclick = async () => {
    const L = opts[+b.dataset.dl][1]; const pr = pn.querySelector('#qdlp'); pn.querySelectorAll('[data-dl]').forEach((x) => (x.disabled = true));
    const ok = await qaDownload(rec, L, (d, n, err) => { pr.textContent = err ? 'Téléchargement interrompu : réessaie en Wi-Fi.' : `Téléchargement… ${d} / ${n}`; });
    if (ok) { pr.textContent = `Prêt hors ligne : ${L.length} sourate${L.length > 1 ? 's' : ''} ✓`; buzz([20, 40, 20]); }
  })));
}
async function qaRecSheet(s, pickOnly) {
  const recs = await qaReciters(); const F = (S.qaFavR || []).map((id) => recs.find((r) => r.id === id)).filter(Boolean);
  const row = (r) => `<button class="qrrow" data-rid="${r.id}">${qAv(r, 40)}<span style="flex:1;min-width:0"><b>${esc(r.name)}</b>${r.kind ? `<small>${r.kind}</small>` : ''}</span><span class="qstar" data-star="${r.id}">${(S.qaFavR || []).includes(r.id) ? '★' : '☆'}</span></button>`;
  sheet(`<h2>Récitateurs</h2><input class="nomin" id="qrq" placeholder="Chercher : Sudais, Muaiqly, Husary…" autocomplete="off">
    <div id="qrtop">${F.length ? `<h3 class="xh">Mes favoris</h3>${F.map(row).join('')}` : `<h3 class="xh">Les plus écoutés</h3>${qaTop(recs).slice(0, 6).map(row).join('')}<p class="gfine">Touche ☆ pour garder un récitateur en haut de cette liste.</p>`}</div><h3 class="xh" id="qrh">Tous · ${recs.length}</h3><div id="qrall">${recs.map(row).join('')}</div>`, (pn) => {
    const bind = () => pn.querySelectorAll('[data-rid]').forEach((b) => (b.onclick = async (e) => {
      const st = e.target.closest('[data-star]'); const r = recs.find((x) => x.id === b.dataset.rid);
      if (st) { e.stopPropagation(); const f = S.qaFavR || []; S.qaFavR = f.includes(r.id) ? f.filter((x) => x !== r.id) : [r.id, ...f]; save(); st.textContent = S.qaFavR.includes(r.id) ? '★' : '☆'; buzz(8); return; }
      closeSheet(); S.qaDefR = r.id; save();
      if (pickOnly && !QA.rec) { qaUi(); qaRefreshLists(); return; }
      const ok = await qaPlay(r, QA.queue.length ? QA.queue : [s || 1], QA.queue.length ? QA.qi : 0, 0, QA.list); if (ok) qaRefreshLists();
    }));
    bind(); pn.querySelector('#qrq').oninput = (e) => {
      const n = qn(e.target.value).trim(); const toks = n.split(/\s+/).filter((t) => t.length && !/^(al|el|at|as|ad|ar|an|ash|abd)$/.test(t));
      const hit = (r) => { const nm = qn(r.name), sk = qskel(r.name); return toks.every((t) => nm.includes(t) || (t.length > 2 && sk.includes(qskel(t)))); };
      const L2 = !n ? recs : recs.filter(hit).sort((a, b) => (qn(b.name).startsWith(toks[0] || '') - qn(a.name).startsWith(toks[0] || '')));
      pn.querySelector('#qrtop').hidden = !!n; const h = pn.querySelector('#qrh'); h.textContent = n ? (L2.length ? `${L2.length} résultat${L2.length > 1 ? 's' : ''}` : 'Aucun récitateur trouvé') : `Tous · ${recs.length}`;
      pn.querySelector('#qrall').innerHTML = L2.map(row).join(''); bind(); pn.scrollTop = 0;
    };
  });
}
function qaDefRec(recs) {
  const p = store.get('qa.pos', null); const favR = S.qaFavR || [];
  return QA.rec || (S.qaDefR && recs.find((r) => r.id === S.qaDefR)) || (p && p.rec) || (favR.length && recs.find((r) => r.id === favR[0])) || recs.find((r) => /afas/i.test(r.name)) || QA_BASE[0];
}
function qaTop(recs) {
  const want = [/afas/i, /sud(a|e)is/i, /muaiql|meaqli|ma?h?er al.?m/i, /basit/i, /minsh/i, /husa?ry|hosary/i, /shur(a|ei)?i?m|shuraim/i, /ghamd/i, /dossar|dosari/i, /ajam?i/i, /qatami/i, /jaber|jabir/i];
  const out = []; for (const w of want) { const r = recs.find((x) => w.test(x.name) && !out.includes(x)); if (r) out.push(r); }
  for (const r of recs) { if (out.length >= 10) break; if (!out.includes(r)) out.push(r); }
  return out.slice(0, 10);
}
async function qaRefreshLists() {
  const el = $('#qlists'); if (!el) return; const SS = await surahs(); const recs = await qaReciters();
  const favR = (S.qaFavR || []).map((id) => recs.find((r) => r.id === id)).filter(Boolean); const favS = S.qaFavS || []; const hist = store.get('qa.hist', []); const dl = store.get('qa.dl', []);
  const defRec = qaDefRec(recs);
  el.innerHTML = `
    <section class="qsec"><h3>Écouter</h3><div class="qlist">
      <button data-cmd="khatma" style="--c:#e8c26a"><i class="qlg" lang="ar">ختم</i><b>Ma khatma</b><small>Reprend à ${esc(SS[store.get('qa.khatma', 1) - 1].tr)}</small></button>
      <button data-cmd="juz30" style="--c:#7ff0dd"><i class="qlg" lang="ar">عمّ</i><b>Juz’ ‘Amma</b><small>37 sourates</small></button>
      <button data-cmd="short" style="--c:#c98cff"><i class="qlg">✦</i><b>Courtes</b><small>${QA_SHORT.length} sourates</small></button>
      <button data-cmd="favs" style="--c:#ff8fb1"><i class="qlg">★</i><b>Mes favoris</b><small>${favS.length ? favS.length + ' sourate' + (favS.length > 1 ? 's' : '') : 'Aucun pour l’instant'}</small></button>
      <button data-cmd="pl" style="--c:#8fc8ff"><i class="qlg">≡</i><b>Ma playlist</b><small>${(S.qaPl || []).length || 'Vide'}</small></button>
      <button data-cmd="random" style="--c:#2bb673"><i class="qlg">⤨</i><b>Au hasard</b><small>Une sourate</small></button></div></section>
    ${hist.length ? `<section class="qsec"><h3>Récemment</h3>${hist.slice(0, 5).map((h) => `<button class="qrow" data-hist="${h.r}|${h.s}"><span class="qnum">${h.s}</span><span style="flex:1;min-width:0"><b>${esc(SS[h.s - 1].tr)}</b><small>${esc(h.rn)} · ${ago(h.at)}</small></span>▶</button>`).join('')}</section>` : ''}
    <section class="qsec"><div class="qsech"><h3>Sourates</h3></div><input class="nomin" id="qsq" placeholder="Chercher : Al-Kahf, Marie, 36…" autocomplete="off"><div id="qsl" class="qsl"></div></section>
    ${dl.length ? `<section class="qsec"><h3>Hors ligne · ${dl.length}</h3>${dl.slice(0, 30).map((d) => `<div class="qrow"><span class="qnum">${d.s}</span><span style="flex:1;min-width:0"><b>${esc(SS[d.s - 1].tr)}</b><small>${esc(d.rn)}</small></span><button class="gkick" data-del="${d.r}|${d.s}" aria-label="Supprimer">✕</button></div>`).join('')}</section>` : ''}`;
  const drawS = (q) => { const n = qn(q); const L = SS.filter((s) => !n || String(s.n) === n || qn(s.tr + ' ' + s.fr).includes(n) || qskel(s.tr).includes(qskel(n))); const fav = new Set(favS); L.sort((a, b) => (fav.has(b.n) - fav.has(a.n)) || a.n - b.n); $('#qsl').innerHTML = L.map((s) => `<button class="qrow" data-ps="${s.n}"><span class="qnum">${s.n}</span><span style="flex:1;min-width:0"><b>${esc(s.tr)}${fav.has(s.n) ? ' <i class="qfv">★</i>' : ''}</b><small>${esc(s.fr)} · ${s.v} versets</small></span><span lang="ar" class="qar">${s.ar}</span></button>`).join(''); el.querySelectorAll('[data-ps]').forEach((b) => (b.onclick = async () => { await qaPlay(defRec, [+b.dataset.ps]); window.scrollTo({ top: 0, behavior: 'smooth' }); qaRefreshLists(); })); };
  drawS('');
  $('#qsq').oninput = (e) => drawS(e.target.value);
  el.querySelectorAll('[data-cmd]').forEach((b) => (b.onclick = async () => { const c = b.dataset.cmd; await qaRun(c === 'juz30' ? { act: 'juz', juz: 30 } : c === 'pl' ? { act: 'playlist' } : { act: c }); window.scrollTo({ top: 0, behavior: 'smooth' }); qaRefreshLists(); }));
  el.querySelectorAll('[data-hist]').forEach((b) => (b.onclick = async () => { const [rid, s] = b.dataset.hist.split('|'); const r = (await qaRecById(rid)) || defRec; await qaPlay(r, [+s]); window.scrollTo({ top: 0, behavior: 'smooth' }); qaRefreshLists(); }));
  el.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => { const [r, s] = b.dataset.del.split('|'); await qaDeleteDl({ r, s: +s }); qaRefreshLists(); }));
}
/* ---------- Coran voiture : un écran, un bouton ---------- */
async function viewPlay() {
  document.body.classList.add('reading'); keepAwake(true);
  const SS = await surahs(); const recs = await qaReciters().catch(() => QA_BASE);
  $('#view').innerHTML = `<div class="cplay"><div class="cptop"><a class="icon-btn" href="#/" aria-label="Fermer">${I.back}</a><span class="kicker">Coran voiture</span><a class="icon-btn" href="#/ecoute" aria-label="Changer de sourate ou de récitateur">${IC.quran}</a></div>
    <div class="cpt" id="cpt"></div>
    <button class="cpgo" id="cpgo" aria-label="Lecture"><i class="cphalo"></i><span id="cpic"></span></button>
    <div class="cprow"><button id="cpprev" aria-label="Sourate précédente"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg></button><button id="cpnext" aria-label="Sourate suivante"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg></button></div>
    <p class="cphint">Les boutons du volant marchent aussi : lecture, pause, sourate suivante.</p></div>`;
  const BIG = (d) => `<svg width="84" height="84" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const cur = () => { const p = QA.rec ? null : store.get('qa.pos', null); const rec = QA.rec || (p && p.rec) || qaDefRec(recs); const s = QA.rec ? QA.queue[QA.qi] : p ? p.queue[p.qi] : (S.last && S.last.s) || 1; return { p, rec, s }; };
  const draw = () => {
    if (route.name !== 'play') return; const { p, rec, s } = cur(); const S1 = SS[s - 1] || SS[0]; const on = !!(QA.el && !QA.el.paused && QA.rec);
    $('#cpt').innerHTML = `<b lang="ar">${S1.ar}</b><span>${esc(S1.tr)}</span><small>${esc(rec.name)}${!QA.rec && !p ? ' · touche pour commencer' : ''}</small>`;
    $('#cpic').innerHTML = on ? BIG('M6 4h4v16H6zM14 4h4v16h-4z') : BIG('M7 4.5v15l13-7.5z'); $('#cpgo').classList.toggle('on', on); $('#cpgo').setAttribute('aria-label', on ? 'Pause' : 'Lecture');
  };
  $('#cpgo').onclick = async () => {
    buzz(15);
    if (QA.el && QA.el.src && QA.rec) { QA.el.paused ? QA.el.play().catch(() => {}) : QA.el.pause(); }
    else if (store.get('qa.pos', null)) await qaResume();
    else { const { rec, s } = cur(); await qaPlay(rec, Array.from({ length: 115 - s }, (_, k) => s + k)); }
    setTimeout(draw, 300);
  };
  $('#cpnext').onclick = async () => { buzz(10); if (!QA.rec) { if (store.get('qa.pos', null)) await qaResume(); else return $('#cpgo').click(); } qaNext(); setTimeout(draw, 300); };
  $('#cpprev').onclick = async () => { buzz(10); if (!QA.rec) { if (store.get('qa.pos', null)) await qaResume(); else return; } qaPrev(); setTimeout(draw, 300); };
  draw(); clearInterval(viewPlay.t); viewPlay.t = setInterval(() => (route.name === 'play' ? draw() : clearInterval(viewPlay.t)), 1000);
}
async function viewEcoute() {
  $('#view').innerHTML = `<div class="qtop"><a class="icon-btn" href="#/voiture" aria-label="Retour">${I.back}</a><b class="qtt">Écouter le Coran</b><button class="icon-btn qalw" id="qalw" aria-pressed="${!!QA.always}" aria-label="Mains libres : dis « Nour, mets Al-Kahf »"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/><path d="M2.5 8.5v5M21.5 8.5v5" opacity=".55"/></svg><i class="qalwd"></i></button></div>
    <div id="qnow" class="qnow"></div>
    <button class="qmic" id="qmic"><span class="qmici"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></span><span style="flex:1;text-align:left"><b>Parler à Nour</b><small id="qheard">« Mets Ar-Rahmân » · « Suivante » · « Pause »</small></span></button>
    <div id="qlists" class="qlists"></div>`;
  qaUi(); qaRefreshLists(); qaReciters().then(() => qaRefreshLists());
  $('#qmic').onclick = () => qaListen();
  $('#qalw').onclick = () => { QA.always = !QA.always; const b = $('#qalw'); b.setAttribute('aria-pressed', QA.always); buzz(10); if (QA.always) { toastSpeak('Mains libres activé. Commence par : Nour.'); setTimeout(() => qaListen(), 1500); } else { toast('Mains libres désactivé'); try { QREC && QREC.abort(); } catch {} } };
  if (QA.khatmaHook !== true) { QA.khatmaHook = true; setInterval(() => { if (QA.list === 'khatma' && QA.rec && QA.queue.length) store.set('qa.khatma', QA.queue[QA.qi]); }, 10000); }
}

/* ---------- Compteur automatique tawaf / sa'i (boussole, sans GPS ni Bluetooth) ---------- */
// Tawaf : la Kaaba à gauche, on tourne dans le sens inverse des aiguilles d'une montre ; un tour complet = le cap a tourné de 360°.
// Sa'i : à Ṣafâ et à Marwa on fait demi-tour ; un trajet est fini quand le cap s'est inversé durablement.
window.__AUTO = null;
const AUTO = { on: false, ori: null, last: null, prog: 0, ref: null, buf: [], t0: 0, flip: 0, cb: null, ui: 0 };
window.__AUTO = AUTO;
const angD = (a, b) => ((b - a + 540) % 360) - 180;
function autoStop() { if (AUTO.ori) window.removeEventListener(AUTO.ori[0], AUTO.ori[1]); AUTO.ori = null; AUTO.on = false; }
function autoStart(cb) {
  autoStop(); AUTO.cb = cb; AUTO.last = null; AUTO.buf = []; AUTO.ref = null; AUTO.t0 = Date.now(); AUTO.flip = 0;
  const h = (e) => {
    const v = e.webkitCompassHeading != null ? e.webkitCompassHeading : e.absolute || e.type === 'deviceorientationabsolute' ? 360 - e.alpha : null;
    if (v == null || isNaN(v)) return;
    if (AUTO.last == null) { AUTO.last = v; return; }
    const d = angD(AUTO.last, v); if (Math.abs(d) > 70) { AUTO.last = v; return; } // saut parasite
    AUTO.last = AUTO.last + d * 0.35; AUTO.last = (AUTO.last + 360) % 360;
    AUTO.cb && AUTO.cb(AUTO.last, d * 0.35);
  };
  const go = () => { const ev = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation'; window.addEventListener(ev, h); AUTO.ori = [ev, h]; AUTO.on = true; };
  if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) return DeviceOrientationEvent.requestPermission().then((r) => { if (r !== 'denied') { go(); return true; } toast('Boussole refusée'); return false; }).catch(() => { toast('Boussole indisponible'); return false; });
  go(); return Promise.resolve(true);
}
const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch {} };
/* ---------- Me situer autour de la Kaaba ---------- */
// Repères : angle = direction depuis le centre de la Kaaba (0 = nord, 90 = est). Coins orientés vers les 4 points cardinaux.
const KB_MARKS = [
  { k: 'pn', a: 90, n: 'Pierre noire', s: 'Coin est · début et fin de chaque tour', r: 1 },
  { k: 'mz', a: 74, n: 'Multazam', s: 'Le mur entre la Pierre noire et la porte', r: 1 },
  { k: 'po', a: 60, n: 'La porte', s: 'Porte dorée, en hauteur', r: 1 },
  { k: 'mq', a: 45, n: 'Maqâm Ibrâhîm', s: 'Petite coupole dorée, face à la porte', r: 1.55 },
  { k: 'ir', a: 0, n: 'Coin irakien', s: 'Coin nord', r: 1 },
  { k: 'hj', a: 315, n: 'Hijr Ismâ‘îl', s: 'Le muret en arc de cercle : on passe à l’extérieur', r: 1.5 },
  { k: 'sh', a: 270, n: 'Coin syrien', s: 'Coin ouest', r: 1 },
  { k: 'ym', a: 180, n: 'Coin yéménite', s: 'Coin sud · on le touche si possible, sans l’embrasser', r: 1 },
];
const KB_FAR = [
  { k: 'tw', a: 185, n: 'Tour de l’horloge', s: 'Au sud, la plus haute tour' },
  { k: 'ga', a: 200, n: 'Porte Roi Abdelaziz', s: 'Au sud' },
  { k: 'gf', a: 270, n: 'Porte Roi Fahd', s: 'À l’ouest' },
  { k: 'sf', a: 115, n: 'Ṣafâ', s: 'Côté est, début du sa’i' },
  { k: 'mw', a: 40, n: 'Marwa', s: 'Côté est, au nord' },
];
const KB_SIDES = [
  { from: 90, to: 0, t: 'Côté de la porte', s: 'Multazam, porte, Maqâm Ibrâhîm derrière toi à droite' },
  { from: 0, to: 270, t: 'Côté du Hijr Ismâ‘îl', s: 'Tu longes le muret en arc de cercle' },
  { from: 270, to: 180, t: 'Côté ouest', s: 'Vers le coin yéménite' },
  { from: 180, to: 90, t: 'Entre le coin yéménite et la Pierre noire', s: 'Rabbanâ âtinâ fi d-dounyâ ḥasanah…' },
];
const KB = { mode: 'tawaf', b: null, src: '', h: null, ori: null, gps: null };
const angIn = (b, from, to) => { const d = (from - b + 360) % 360, span = (from - to + 360) % 360; return d <= span; };
function kbNext(b) { // le tawaf tourne dans le sens inverse des aiguilles d'une montre : l'angle diminue
  const L = [...KB_MARKS].sort((x, y) => ((b - x.a + 360) % 360 || 360) - ((b - y.a + 360) % 360 || 360));
  return L;
}
function kbSvg(b) {
  const C = 160, R = 50, RM = 122, P = (a, r) => [C + r * Math.sin((a * Math.PI) / 180), C - r * Math.cos((a * Math.PI) / 180)];
  const N = P(0, R), E = P(90, R), S = P(180, R), W = P(270, R);
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const door = lerp(N, E, 0.68), mult = lerp(N, E, 0.86), mq = P(45, R * 1.62), mz = lerp(N, W, 0.5);
  const you = b != null ? P(b, RM) : null; const nx = b != null ? kbNext(b)[0] : null;
  const arc = (a1, a2, r) => { const [x1, y1] = P(a1, r), [x2, y2] = P(a2, r); return `M${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2}`; };
  const lab = (k, x, y, t, anchor = 'middle') => { const on = nx && nx.k === k; return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${on ? 11 : 9.5}" font-weight="${on ? 800 : 650}" fill="${on ? '#7ff0dd' : '#ece6d6'}" font-family="system-ui" paint-order="stroke" stroke="#0b1020" stroke-width="3">${t}</text>`; };
  return `<svg class="kbmap" viewBox="0 0 320 320" role="img" aria-label="La Kaaba vue du dessus et ta position">
    <defs><radialGradient id="kbg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f4efe3"/><stop offset="1" stop-color="#cfc6b2"/></radialGradient>
    <radialGradient id="kby" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7ff0dd"/><stop offset="1" stop-color="#7ff0dd" stop-opacity="0"/></radialGradient>
    <marker id="kba" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#e8c26a"/></marker></defs>
    <circle cx="${C}" cy="${C}" r="150" fill="url(#kbg)" opacity=".1"/>
    <circle cx="${C}" cy="${C}" r="${RM}" fill="none" stroke="#e8c26a" stroke-width="1" stroke-dasharray="3 5" opacity=".5"/>
    <path d="${arc(75, 25, RM + 13)}" stroke="#e8c26a" stroke-width="2" fill="none" marker-end="url(#kba)" opacity=".75"/>
    <line x1="${E[0]}" y1="${E[1]}" x2="${C + 150}" y2="${C}" stroke="#2bb673" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="${C + 148}" y="${C + 14}" text-anchor="end" font-size="9" fill="#5fdc9a" font-weight="700" font-family="system-ui">lumière verte</text>
    <path d="M${N[0]} ${N[1]} A ${R * 0.82} ${R * 0.82} 0 0 0 ${W[0]} ${W[1]}" fill="none" stroke="#e6dfcf" stroke-width="6" stroke-linecap="round" opacity=".85"/>
    <polygon points="${[N, E, S, W].map((p) => p.join(',')).join(' ')}" fill="#0d0d0d" stroke="#e8c26a" stroke-width="2"/>
    <polygon points="${[0, 90, 180, 270].map((a) => P(a, R * 0.64).join(',')).join(' ')}" fill="none" stroke="#e8c26a" stroke-width="2.4" opacity=".9"/>
    <rect x="${door[0] - 4}" y="${door[1] - 4}" width="8" height="8" fill="#e8c26a" transform="rotate(45 ${door[0]} ${door[1]})"/>
    <circle cx="${mult[0]}" cy="${mult[1]}" r="2.6" fill="#ece6d6"/>
    <circle cx="${mq[0]}" cy="${mq[1]}" r="6" fill="#e8c26a" stroke="#fff6d6" stroke-width="1.2"/>
    <rect x="${mz[0] - 3}" y="${mz[1] - 1.5}" width="6" height="3" fill="#e8c26a" transform="rotate(45 ${mz[0]} ${mz[1]})"/>
    <circle cx="${E[0]}" cy="${E[1]}" r="5.5" fill="#000" stroke="#fff" stroke-width="1.8"/>
    ${lab('pn', E[0] + 9, E[1] + 4, 'Pierre noire', 'start')}
    ${lab('mz', mult[0] + 9, mult[1] + 2, 'Multazam', 'start')}
    ${lab('po', door[0] + 8, door[1] - 4, 'La porte', 'start')}
    ${lab('mq', mq[0] + 9, mq[1] - 2, 'Maqâm Ibrâhîm', 'start')}
    ${lab('ir', N[0], N[1] - 10, 'Coin irakien')}
    ${lab('hj', W[0] + 2, N[1] - 4, 'Hijr Ismâ‘îl', 'end')}
    ${lab('sh', W[0] - 8, W[1] + 4, 'Coin syrien', 'end')}
    ${lab('ym', S[0], S[1] + 16, 'Coin yéménite')}
    ${KB_FAR.map((m) => { const [x, y] = P(m.a, 150); return `<text x="${x}" y="${y + 3 + (m.a === 270 ? -16 : 0)}" text-anchor="${x > C + 40 ? 'end' : x < C - 40 ? 'start' : 'middle'}" font-size="8.5" fill="#9aa6c4" font-family="system-ui">${m.n}</text>`; }).join('')}
    <text x="${C}" y="10" text-anchor="middle" font-size="10" font-weight="800" fill="#9aa6c4" font-family="system-ui">N ↑</text>
    ${you ? `<circle cx="${you[0]}" cy="${you[1]}" r="18" fill="url(#kby)" class="kbpulse"/><circle cx="${you[0]}" cy="${you[1]}" r="7" fill="#7ff0dd" stroke="#03211c" stroke-width="2"/><text x="${you[0]}" y="${you[1] - 12}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7ff0dd" font-family="system-ui" paint-order="stroke" stroke="#0b1020" stroke-width="3">Toi</text>` : ''}
  </svg>`;
}
function kbInfo(b) {
  if (b == null) return `<div class="kbinfo"><b>Où es-tu ?</b><small>Active la boussole, ou touche plus bas le repère que tu vois devant toi.</small></div>`;
  const side = KB_SIDES.find((s) => angIn(b, s.from, s.to)) || KB_SIDES[0];
  const L = kbNext(b); const n1 = L[0], n2 = L[1];
  return `<div class="kbinfo"><span class="kicker">${KB.src}</span><b>${side.t}</b><small>${side.s}</small>
    <div class="kbnext"><span>Prochain repère</span><b>${n1.n}</b><small>${n1.s}</small><span style="margin-top:6px">Puis</span><b style="font-size:15px">${n2.n}</b></div></div>`;
}
function kbDraw() { const m = $('#kbm'), i = $('#kbi'); if (m) m.innerHTML = kbSvg(KB.b); if (i) i.innerHTML = kbInfo(KB.b); }
function kbStop() { if (KB.ori) window.removeEventListener(KB.ori[0], KB.ori[1]); KB.ori = null; if (KB.gps != null) navigator.geolocation.clearWatch(KB.gps); KB.gps = null; }
function kbStart() {
  kbStop(); let last = 0;
  const h = (e) => {
    const v = e.webkitCompassHeading != null ? e.webkitCompassHeading : e.absolute || e.type === 'deviceorientationabsolute' ? 360 - e.alpha : null;
    if (v == null || isNaN(v)) return; KB.h = v;
    if (KB.lockGps && Date.now() - KB.lockGps < 8000) return;
    KB.b = Math.round((KB.mode === 'tawaf' ? v + 90 : v + 180) % 360); KB.src = KB.mode === 'tawaf' ? 'Boussole · Kaaba à ta gauche' : 'Boussole · tu fais face à la Kaaba';
    if (Date.now() - last > 250) { last = Date.now(); kbDraw(); }
  };
  const go = () => { const ev = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation'; window.addEventListener(ev, h); KB.ori = [ev, h]; toast('Boussole activée : tiens le téléphone à plat, devant toi'); };
  if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().then((r) => (r !== 'denied' ? go() : toast('Boussole refusée'))).catch(() => toast('Boussole indisponible'));
  else go();
  if (navigator.geolocation) KB.gps = navigator.geolocation.watchPosition((p) => {
    const pos = { lat: p.coords.latitude, lng: p.coords.longitude }; const K = { lat: 21.422487, lng: 39.826206 };
    if (p.coords.accuracy <= 12 && geoDist(K, pos) < 130 && geoDist(K, pos) > 8) { KB.b = Math.round(geoBear(K, pos)); KB.src = `GPS · précision ${Math.round(p.coords.accuracy)} m`; KB.lockGps = Date.now(); kbDraw(); }
  }, () => {}, { enableHighAccuracy: true, maximumAge: 3000 });
}
async function viewKaaba() {
  $('#view').innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/omra" id="kbback" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>Me situer autour de la Kaaba</h1><small class="muted">Vue du dessus · le tawaf tourne dans le sens de la flèche dorée</small></div></div></div>
    <div class="kbwrap"><div id="kbm" class="kbm"></div><div id="kbi"></div>
    <div class="seg kbseg" style="grid-template-columns:1fr 1fr;--acc:#7ff0dd"><button data-m="tawaf" aria-selected="${KB.mode === 'tawaf'}">Je fais le tawaf</button><button data-m="face" aria-selected="${KB.mode === 'face'}">Je regarde la Kaaba</button></div>
    <button class="act primary" id="kbgo" style="background:linear-gradient(160deg,#8ff5e4,#35c7b2);color:#03211c">${IC.compass}<span style="flex:1">Activer la boussole</span></button>
    <h3 style="margin:18px 4px 8px;font-size:16px">Ou touche ce que tu vois devant toi</h3>
    <div class="kbtaps">${[...KB_MARKS, ...KB_FAR].map((m) => `<button data-a="${m.a}" data-k="${m.k}"><b>${m.n}</b><small>${m.s}</small></button>`).join('')}</div>
    <p class="muted" style="font-size:12.5px;margin:14px 4px 30px">Repères fixes : les coins de la Kaaba sont orientés vers les quatre points cardinaux, la Pierre noire est au coin est. Les directions des portes et de la Tour de l’horloge sont approximatives. Sous les toits et dans la foule, la boussole peut dévier : vérifie avec un repère que tu vois.</p></div>`;
  kbDraw();
  $('#kbback').onclick = (e) => { kbStop(); if (history.length > 1) { e.preventDefault(); history.back(); } };
  $('#kbgo').onclick = () => { kbStart(); $('#kbgo').querySelector('span').textContent = 'Boussole active'; };
  document.querySelectorAll('.kbseg [data-m]').forEach((b) => (b.onclick = () => { KB.mode = b.dataset.m; document.querySelectorAll('.kbseg [data-m]').forEach((x) => x.setAttribute('aria-selected', x === b)); if (KB.h != null) { KB.b = Math.round((KB.mode === 'tawaf' ? KB.h + 90 : KB.h + 180) % 360); kbDraw(); } }));
  document.querySelectorAll('.kbtaps [data-a]').forEach((b) => (b.onclick = () => {
    const a = +b.dataset.a; const far = KB_FAR.some((m) => m.k === b.dataset.k);
    // « je vois X devant moi » : en tawaf, X est sur ta gauche s'il est sur la Kaaba ; un repère lointain est derrière la Kaaba si tu la regardes
    KB.b = far ? (a + 180) % 360 : KB.mode === 'tawaf' ? (a + 8) % 360 : a; KB.src = `Repère choisi : ${b.querySelector('b').textContent}`; KB.lockGps = Date.now(); kbDraw(); window.scrollTo({ top: 0, behavior: 'smooth' }); try { navigator.vibrate && navigator.vibrate(10); } catch {}
  }));
}
function navStop() { if (NAV.watch != null) navigator.geolocation.clearWatch(NAV.watch); NAV.watch = null; if (NAV.ori) window.removeEventListener(NAV.ori[0], NAV.ori[1]); NAV.ori = null; }
function navStart(onUpd) {
  navStop();
  if (navigator.geolocation) NAV.watch = navigator.geolocation.watchPosition((p) => { NAV.pos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy, hd: p.coords.heading, sp: p.coords.speed, t: Date.now() }; store.set('pos', { lat: NAV.pos.lat, lng: NAV.pos.lng, t: Date.now() }); onUpd(); }, () => onUpd(), { enableHighAccuracy: true, maximumAge: 1000, timeout: 20000 });
  const h = (e) => { const v = e.webkitCompassHeading != null ? e.webkitCompassHeading : e.absolute || e.type === 'deviceorientationabsolute' ? 360 - e.alpha : null; if (v != null && !isNaN(v)) { NAV.head = v; onUpd(true); } };
  const go3 = () => { const ev = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation'; window.addEventListener(ev, h); NAV.ori = [ev, h]; };
  if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) NAV.needPerm = () => DeviceOrientationEvent.requestPermission().then((r) => r !== 'denied' && go3()).catch(() => {});
  else go3();
}
/* ---------- Portes du Haram et de la Mosquée du Prophète ﷺ (OpenStreetMap, hors ligne) ---------- */
let PORTES = null;
async function portes() {
  if (PORTES) return PORTES; const d = await (await fetch('data/portes.json')).json();
  const sh = (fr) => fr.replace(/^(Porte|Pont) (du |de la |de |d’)/, (m, a) => (a === 'Pont' ? 'Pont de ' : '')).replace(/^./, (c) => c.toUpperCase());
  const mk = d.mk.map((g) => ({ city: 'mk', id: 'mk' + (g.n ?? nrm(g.fr).replace(/[^a-z]/g, '')), num: g.n ? String(g.n) : '', nums: g.n ? [g.n] : [], t: g.n ? `Porte ${g.n}` : g.fr, sub: g.n && g.fr ? sh(g.fr) : '', ar: g.ar, k: nrm((g.k || '') + ' ' + g.fr), lat: g.lat, lng: g.lng, main: !!g.m, lv: g.lv || '', wc: !!g.wc }));
  const md = d.md.map((g) => ({ city: 'md', id: 'md' + g.ns[0], num: g.ns.join('-'), nums: g.ns, t: `${g.ns.length > 1 ? 'Portes' : 'Porte'} ${g.ns.join('-')}`, sub: g.fr + (g.f ? ' · entrée des femmes' : ''), ar: g.ar, k: nrm(g.k + ' ' + g.fr), lat: g.lat, lng: g.lng, main: true, fem: !!g.f }));
  PORTES = { mk, md, all: [...mk, ...md], src: d.src, ol: d.ol, dome: d.dome }; return PORTES;
}
function portInMd(p) { return !!p && p.lat > 23.6 && p.lat < 25.5 && p.lng > 38.5 && p.lng < 40.8; }
function portCity(text) { const t = nrm(text || ''); if (/medine|madin|nabawi|prophete|rawda|baqi/.test(t)) return 'md'; if (/mecque|makka|haram|kaaba/.test(t)) return 'mk'; const p = NAV.pos || store.get('pos', null); return portInMd(p) ? 'md' : 'mk'; }
async function portFind(text, city) {
  const P = await portes(); const t = nrm(text || '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); const c = city || portCity(text); const L = P[c];
  const m = t.match(/\b(porte|portes|bab|gate|entree|sortie)\s*(n|no|numero|num)?\s*(\d{1,3})\b/) || t.match(/^(\d{1,3})$/);
  if (m) { const k = +(m[3] || m[1]); return L.find((g) => g.nums.includes(k)) || null; }
  const q = t.replace(/\b(la|le|les|du|de|des|d|porte|portes|bab|gate|au|a|vers|jusqu|jusqua|emmene|moi|va|aller|ou|est|se|trouve|direction|guide|ramene|conduis|amene|mosquee|haram|medine|prophete|mecque|roi|malik|king|al|el|an|as|ar|ash|at)\b/g, ' ').replace(/\s+/g, ' ').trim();
  if (q.length < 3) return null; const ws = q.split(' ').filter((w) => w.length >= 3);
  let best = null, bs = 0; for (const g of L) { if (!g.k.trim()) continue; const sc = ws.filter((w) => g.k.includes(w)).length; if (sc > bs || (sc === bs && sc && g.main && best && !best.main)) { best = g; bs = sc; } }
  if (bs) return best;
  try { let fb = null, fd = 9; for (const g of L) for (const kw of g.k.split(' ')) { if (kw.length < 4) continue; const a = ngKey(kw); for (const w of ws) { if (w.length < 3) continue; const d = ngLev(ngKey(w), a); if (d < fd && d <= (a.length > 6 ? 2 : 1)) { fd = d; fb = g; } } } return fb; } catch { return null; }
}
function portNear(pos, city) { if (!PORTES || !pos) return null; const L = PORTES[city || (portInMd(pos) ? 'md' : 'mk')]; let b = null, bd = 1e9; for (const g of L) { const d = geoDist(pos, g); if (d < bd) { bd = d; b = g; } } return b ? { g: b, d: bd } : null; }
function portRow(g, pos) {
  const d = pos ? geoDist(pos, g) : null, b = pos ? geoBear(pos, g) : 0, rot = NAV.head != null ? b - NAV.head : b;
  return `<button class="prow" data-port="${g.id}"><span class="pnum ${g.fem ? 'fem' : ''}">${esc(g.num || '•')}</span><span class="pmid"><b>${esc(g.sub || g.t)}</b><small>${g.sub ? esc(g.t) + ' · ' : ''}<span dir="rtl">${esc(g.ar)}</span></small></span>${d != null && d < 5000 ? `<span class="pdist">${d < 20 ? 'Ici' : fmtDist(d)}<i class="parr" style="--r:${rot}deg"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l9 26-9-6-9 6z" fill="currentColor"/></svg></i></span>` : ''}</button>`;
}
async function portGuide(g) {
  const P = await portes(); if (typeof g === 'string') g = P.all.find((x) => x.id === g); if (!g) return;
  if (!window.__p3off) { location.hash = '#/porte?g=' + g.id; return; }
  gNav({ name: g.t + (g.sub ? ' · ' + g.sub : ''), title: `Vers la ${g.t.charAt(0).toLowerCase() + g.t.slice(1)}`, pos: { lat: g.lat, lng: g.lng } }, {
    html: `<p class="pnote">${g.fem ? 'Entrée réservée aux femmes. ' : ''}Sous les toits, le GPS dévie : suis aussi les numéros affichés au-dessus des portes.</p><button class="act" id="psave">${plIcon('porte', 20)}<span style="flex:1">Enregistrer dans mes lieux</span></button><p class="psrc">${esc(P.src)}</p>`,
    bind: (pn) => { pn.querySelector('#psave').onclick = () => { if (!S.places) S.places = []; if (S.places.some((x) => x.port === g.id)) { toast('Déjà dans tes lieux'); return; } S.places = [{ id: 'p' + Date.now(), n: g.t + (g.sub ? ' · ' + g.sub : ''), ic: 'porte', lat: g.lat, lng: g.lng, t: Date.now(), port: g.id }, ...S.places]; save(); buzz(15); toast('Ajoutée à tes lieux'); }; },
  });
}
function portAll(city0) {
  let city = city0 || portCity(''), q = '';
  const body = () => { const L = PORTES[city]; const pos = NAV.pos && geoDist(NAV.pos, L[0]) < 5000 ? NAV.pos : null; const t = nrm(q).trim();
    let R = t ? L.filter((g) => (g.num && g.num.split('-').some((x) => x === t || x.startsWith(t))) || g.k.includes(t) || nrm(g.t).includes(t)) : L.slice();
    if (pos && !t) R.sort((a, b) => geoDist(pos, a) - geoDist(pos, b)); else if (!t) R.sort((a, b) => (a.main === b.main ? 0 : a.main ? -1 : 1) || (a.nums[0] || 999) - (b.nums[0] || 999));
    return R.length ? R.map((g) => portRow(g, pos)).join('') : '<p class="muted">Aucune porte ne correspond.</p>'; };
  sheet(`<h2>Portes</h2><div class="seg" style="grid-template-columns:1fr 1fr;margin:6px 0 10px"><button data-pc="mk" aria-selected="${city === 'mk'}">La Mecque</button><button data-pc="md" aria-selected="${city === 'md'}">Médine</button></div>
    <input class="nomin" id="paq" placeholder="Numéro ou nom : 79, roi Fahd, Marwa…" inputmode="search" autocomplete="off"><div class="plist2" id="pal"></div><p class="psrc">${esc(PORTES.src)} · certaines portes changent de numéro avec les travaux</p>`, (pn) => {
    const draw = () => { pn.querySelector('#pal').innerHTML = body(); pn.querySelectorAll('[data-port]').forEach((b) => (b.onclick = () => portGuide(b.dataset.port))); };
    pn.querySelectorAll('[data-pc]').forEach((b) => (b.onclick = () => { city = b.dataset.pc; pn.querySelectorAll('[data-pc]').forEach((x) => x.setAttribute('aria-selected', x === b)); draw(); }));
    pn.querySelector('#paq').oninput = (e) => { q = e.target.value; draw(); };
    draw();
  });
}
/* ---------- Portes en 3D : vue d'ensemble, vue du ciel, zoom, guidage ---------- */
const P3 = { on: false };
function p3World(city) {
  const ol = PORTES.ol[city]; const pts = ol.flat(2); let a = 90, b = -90, c = 180, d = -180;
  for (const [la, lo] of pts) { a = Math.min(a, la); b = Math.max(b, la); c = Math.min(c, lo); d = Math.max(d, lo); }
  const lat0 = (a + b) / 2, lng0 = (c + d) / 2, kx = 111320 * Math.cos(rad(lat0)), ky = 110574, M = city === 'mk' ? 300 : 200;
  const W = Math.round((d - c) * kx + 2 * M), H = Math.round((b - a) * ky + 2 * M);
  const xy = (la, lo) => [(lo - lng0) * kx + W / 2, -(la - lat0) * ky + H / 2];
  const ll = (x, y) => ({ lat: lat0 - (y - H / 2) / ky, lng: lng0 + (x - W / 2) / kx });
  return { city, W, H, xy, ll, cx: W / 2, cy: H / 2 };
}
function p3Path(rings, xy) { return rings.map((r) => 'M' + r.map(([la, lo]) => xy(la, lo).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z').join(''); }
function p3Phase() { if (window.__p3ph) return window.__p3ph; const h = (new Date().getUTCHours() + 3 + new Date().getUTCMinutes() / 60) % 24; return h < 5 || h >= 19.6 ? 'night' : h < 6.6 ? 'dawn' : h < 16.3 ? 'day' : h < 18.2 ? 'gold' : 'dusk'; }
async function viewPorte(q) {
  await portes(); const view = $('#view'); document.body.classList.add('reading', 'p3open');
  if (P3.gl) { try { P3.gl.destroy(); } catch {} P3.gl = null; }
  if (!window.__p3off && !S.p3lite) {
    try {
      const mod = await import('./carte.js?v=' + APP_V);
      const t0 = q.get('g') ? PORTES.all.find((g) => g.id === q.get('g')) : null;
      P3.on = true; window.__P3 = P3;
      P3.gl = await mod.mount(view, { city: t0 ? t0.city : q.get('c') || portCity(''), target: t0, near: q.get('near') === '1', query: q.get('q') || '', PORTES, NAV, S, save, esc, nrm, geoDist, geoBear, fmtDist, cardinal, say, buzz, toast, plIcon, getPos, navStart, backIcon: I.back,
        sheet, keepAwake, places: () => (S.places || []), openPlaces: () => portOpen('lieux'), openLost: () => portOpen('perdu'), members: () => (G.st && G.st.members ? G.st.members.filter((m) => m.pos && m.mid !== (G.st.me || '')) : []),
        isActive: () => P3.on && route.name === 'porte', onTarget: (g) => { try { history.replaceState(null, '', g && /^(mk|md)/.test(g.id) ? '#/porte?g=' + g.id : '#/porte?c=' + (g ? g.city : portCity(''))); } catch {} } });
      P3.st = P3.gl.st; P3.setHead = P3.gl.setHead; if (q.get('open')) portOpen(q.get('open')); return;
    } catch (er) { console.error('carte 3D', er); P3.gl = null; }
  }
  await viewPorteLite(q); if (q.get('open')) portOpen(q.get('open'));
}
/* ---------- Me préparer : le parcours animé (à tête reposée, avant le départ) ---------- */
let PARC = null;
const prCaps = (sc) => { const caps = [...(sc.b ? (sc.b.match(/[^.!?]+[.!?]+(?:\s*»)?|[^.!?]+$/g) || [sc.b]).map((x) => x.trim()).filter(Boolean) : []), ...(sc.steps || [])];
  for (let k = caps.length - 2; k >= 0; k--) if (caps[k].length < 28 && !/^[✕✓]/.test(caps[k]) && !/^[✕✓]/.test(caps[k + 1]) && !(sc.steps || []).includes(caps[k])) { caps[k] += ' ' + caps[k + 1]; caps.splice(k + 1, 1); } return caps; };
const prSay = (x) => (x[0] === '✕' ? 'À éviter : ' : x[0] === '✓' ? 'À faire : ' : '') + x.replace(/^[✕✓]\s*/, '');
const prVKey = (t, v) => '/_voix/' + v + '/' + t.length + '-' + encodeURIComponent(t).slice(0, 160);
async function prWarm(text) { if (!nvOn()) return false; const v = S.nvVoice || 'Kore'; let ok = true;
  for (const t of nvChunks(text)) { const k = v + '|' + t; if (NV.mem.has(k)) continue;
    try { const c = await caches.open('nour-voix-v1'), r = await c.match(prVKey(t, v)); if (r) { NV.mem.set(k, Promise.resolve(URL.createObjectURL(await r.blob()))); continue; } } catch {}
    if (!navigator.onLine) { ok = false; continue; }
    try { const url = await nvFetch(t, v), b = await (await fetch(url)).blob(), c = await caches.open('nour-voix-v1'); await c.put(prVKey(t, v), new Response(b, { headers: { 'content-type': b.type || 'audio/mpeg' } })); } catch { ok = false; } }
  return ok; }
const prList = () => { const md = S.prItin === 'md', ord = md ? ['avant', 'medine', 'depart', 'ihram', 'tawaf', 'sai', 'sortie', 'surplace', 'lieux', 'cas', 'erreurs', 'retour'] : PARC.ch.map((c) => c.id);
  return ord.map((id) => PARC.ch.find((c) => c.id === id)).filter(Boolean).map((c) => ({ ...c, ...(md && c.id === 'depart' ? { t: 'La route et le mîqât', sub: 'Tout se joue à la sortie de Médine' } : {}), scenes: c.scenes.filter((s) => !s.it || s.it === (md ? 'md' : 'mk')).map((s) => (md && s.md ? { ...s, ...s.md } : s)) })); };
// cinématique de voyage : envol, carte, trajet, plongée
async function prVoyage(host, from, to, label, sub) { try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) throw 0; const m = await import('./voyage.js?v=' + APP_V); await m.voyage(host, from, to, label, sub); return; } catch (e) { console.warn('voyage 3D', e); } return prVoyage2D(host, from, to, label, sub); }
function prVoyage2D(host, from, to, label, sub) { return new Promise((res) => {
  const P = { FR: [118, 40], JED: [146, 549], MK: [245, 567], MD: [212, 110] }, A = P[from], B = P[to], mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], bow = from === 'FR' ? 40 : 70, C = [mid[0] + bow, mid[1]];
  const el = document.createElement('div'); el.className = 'prvoy';
  el.innerHTML = `<div class="pvsky"></div><svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice"><g id="pvg">
    <rect x="-900" y="-900" width="2200" height="2600" fill="#07142c"/><image href="data/terre/hedjaz.jpg" x="-195" y="-180" width="795" height="1065" preserveAspectRatio="none"/><rect x="-900" y="-900" width="2200" height="2600" fill="#040a1c" opacity=".34"/>
    <text x="52" y="420" fill="#cfe6ff" opacity=".7" font-size="11" font-style="italic" transform="rotate(62 52 420)" font-family="Georgia,serif" letter-spacing="4">MER ROUGE</text>
    <g opacity=".6"><circle cx="346" cy="640" r="16" fill="none" stroke="#f2c96e" stroke-width=".8"/><path d="M346 620 L350 640 L346 660 L342 640 Z" fill="#f2c96e"/><text x="346" y="614" fill="#f2c96e" font-size="9" text-anchor="middle" font-family="inherit" font-weight="800">N</text></g>
    <path id="pvr" d="M${A[0]} ${A[1]} Q${C[0]} ${C[1]} ${B[0]} ${B[1]}" fill="none" stroke="#ffd98a" stroke-width="2.6" stroke-linecap="round" pathLength="1" style="filter:drop-shadow(0 0 6px rgba(255,210,120,.9))" stroke-dasharray="1" stroke-dashoffset="1"/>
    ${[['JED', 'Djeddah'], ['MK', 'La Mecque'], ['MD', 'Médine']].map(([k, n]) => `<g opacity="${k === from || k === to || (k === 'JED' && to === 'MK' && from === 'FR') ? 1 : 0.45}"><circle cx="${P[k][0]}" cy="${P[k][1]}" r="${k === to ? 5 : 3.5}" fill="${k === to ? '#f2c96e' : '#fff'}"/>${k === to ? `<circle cx="${P[k][0]}" cy="${P[k][1]}" r="5" fill="none" stroke="#f2c96e"><animate attributeName="r" values="5;16;5" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="1.8s" repeatCount="indefinite"/></circle>` : ''}<text x="${P[k][0] + 10}" y="${P[k][1] + 4}" fill="#fff" font-size="12" font-weight="700" font-family="inherit">${n}</text></g>`).join('')}
    <circle r="4.5" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" begin="1.7s" dur="2.3s" fill="freeze"/><animateMotion begin="1.7s" dur="2.3s" fill="freeze" calcMode="spline" keySplines=".5 0 .3 1" keyTimes="0;1"><mpath href="#pvr"/></animateMotion></circle>
  </g></svg>${from === 'FR' ? '<div class="pvcl"></div>' : ''}<div class="pvtx"><small>${esc(sub || 'Le voyage')}</small><b>${esc(label)}</b></div>`;
  host.appendChild(el); const g = el.querySelector('#pvg'), T = (p, s) => `translate(${200 - s * p[0]}px, ${350 - s * p[1]}px) scale(${s})`;
  const c0 = [(A[0] + B[0]) / 2 + 20, (A[1] + B[1]) / 2];
  try { g.animate([{ transform: T(A, from === 'FR' ? 1.6 : 3.6) }, { transform: T(c0, 1.02), offset: 0.3 }, { transform: T(c0, 1.02), offset: 0.66 }, { transform: T(B, 3.8) }], { duration: 5600, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
    el.querySelector('#pvr').animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 2300, delay: 1700, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }); } catch {}
  setTimeout(() => el.classList.add('out'), 5300); setTimeout(() => { el.remove(); res(); }, 6100); }); }
async function viewPreparer(q) {
  const view = $('#view'); if (!PARC) PARC = await (await fetch('data/parcours.json')).json(); await portes(); const CHS = prList();
  if (q.get('c') && !S.prItin) { location.replace('#/preparer'); return; }
  const ch = CHS.find((c) => c.id === q.get('c')) || null;
  if (!ch) { document.body.classList.remove('p3open');
    const ART = {
      depart: ['linear-gradient(160deg,#0a1230 0%,#1b2f6b 55%,#e58a5a 130%)', '<path d="M10 92 Q120 10 230 60" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.5" stroke-dasharray="3 6"/><g transform="translate(206 50) rotate(24)"><path d="M0 0 L26 6 L0 12 L4 6 Z" fill="#fff"/><path d="M8 6 L-2 -8 L4 -8 L16 5 Z M8 6 L-2 20 L4 20 L16 7 Z" fill="#fff"/></g><circle cx="40" cy="30" r="1.4" fill="#fff"/><circle cx="90" cy="18" r="1" fill="#fff"/><circle cx="150" cy="26" r="1.2" fill="#fff"/><circle cx="118" cy="44" r=".9" fill="#fff"/>'],
      ihram: ['linear-gradient(160deg,#3b4a6e 0%,#c9b79a 70%,#fff3da 120%)', '<path d="M150 118 C150 70 166 44 190 44 C214 44 230 70 230 118 Z" fill="rgba(255,255,255,.92)"/><path d="M162 118 C166 84 178 62 196 52" fill="none" stroke="rgba(120,100,70,.35)" stroke-width="2"/><path d="M176 118 C180 90 190 72 206 62" fill="none" stroke="rgba(120,100,70,.3)" stroke-width="2"/><circle cx="190" cy="30" r="12" fill="rgba(255,255,255,.92)"/>'],
      tawaf: ['radial-gradient(120% 120% at 78% 60%,#f2c96e 0%,#7a5a1e 34%,#0b0f1c 78%)', '<ellipse cx="190" cy="78" rx="62" ry="22" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.2" stroke-dasharray="2 5"/><ellipse cx="190" cy="78" rx="44" ry="15" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-dasharray="2 5"/><path d="M168 46 L190 38 L212 46 L212 84 L190 94 L168 84 Z" fill="#0c0c10"/><path d="M168 46 L190 54 L212 46 M190 54 L190 94" stroke="rgba(255,255,255,.14)" fill="none"/><path d="M168 56 L190 64 L212 56" stroke="#e9b955" stroke-width="3" fill="none"/>'],
      sai: ['linear-gradient(160deg,#2a1a3e 0%,#b0543e 60%,#f6b26b 115%)', '<path d="M118 118 Q138 70 158 118 Z" fill="rgba(20,10,24,.75)"/><path d="M196 118 Q216 76 236 118 Z" fill="rgba(20,10,24,.75)"/><path d="M138 84 Q177 40 216 88" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 6"/><circle cx="138" cy="84" r="3.5" fill="#fff"/><circle cx="216" cy="88" r="3.5" fill="#f2c96e"/><rect x="168" y="100" width="4" height="18" fill="#3dd6c0"/><rect x="184" y="100" width="4" height="18" fill="#3dd6c0"/>'],
      sortie: ['linear-gradient(160deg,#07272b 0%,#12746a 65%,#9ff0d8 125%)', '<circle cx="190" cy="74" r="34" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2"/><path d="M174 75 L186 87 L208 62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="190" cy="74" r="48" fill="none" stroke="rgba(255,255,255,.25)" stroke-dasharray="2 7"/>'],
      cas: ['linear-gradient(160deg,#1a1030 0%,#5b3fa0 65%,#f2c96e 135%)', '<text x="190" y="104" text-anchor="middle" font-family="Georgia,serif" font-size="110" font-weight="700" fill="rgba(255,255,255,.9)">?</text><circle cx="190" cy="66" r="52" fill="none" stroke="rgba(255,255,255,.25)" stroke-dasharray="2 7"/>'],
      medine: ['linear-gradient(160deg,#0a1c2e 0%,#1d6a5a 60%,#bfe9c8 130%)', '<path d="M140 118 L140 96 Q190 40 240 96 L240 118 Z" fill="#1f9a5f"/><path d="M190 52 L190 38" stroke="#f2c96e" stroke-width="2.5"/><path d="M186 34 a6 6 0 1 0 8 0 a4.5 4.5 0 1 1 -8 0" fill="#f2c96e"/><rect x="118" y="40" width="6" height="78" fill="rgba(255,255,255,.9)"/><path d="M114 40 L121 22 L128 40 Z" fill="rgba(255,255,255,.9)"/>'],
      erreurs: ['linear-gradient(160deg,#2a0d12 0%,#8a2a2a 60%,#f2a36e 135%)', '<circle cx="164" cy="74" r="26" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/><path d="M154 64 L174 84 M174 64 L154 84" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="212" cy="74" r="26" fill="rgba(61,214,192,.9)"/><path d="M201 75 L209 83 L224 66" fill="none" stroke="#04201b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'],
      avant: ['linear-gradient(160deg,#141a33 0%,#39407a 60%,#f2c96e 140%)', '<rect x="150" y="56" width="78" height="54" rx="8" fill="rgba(255,255,255,.9)"/><path d="M174 56 v-10 a6 6 0 0 1 6 -6 h18 a6 6 0 0 1 6 6 v10" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="4"/><path d="M150 78 h78" stroke="#39407a" stroke-width="3"/><circle cx="189" cy="78" r="5" fill="#f2c96e"/>'],
      lieux: ['linear-gradient(160deg,#1c1206 0%,#7a4a1c 55%,#f6c98a 130%)', '<path d="M110 118 L160 40 L186 80 L204 58 L240 118 Z" fill="rgba(20,10,4,.78)"/><path d="M160 40 L172 60 L158 62 L166 76" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/><circle cx="156" cy="88" r="6" fill="#f2c96e"/><circle cx="156" cy="88" r="13" fill="none" stroke="rgba(242,201,110,.5)"/><circle cx="212" cy="24" r="9" fill="rgba(255,244,210,.9)"/>'],
      retour: ['linear-gradient(160deg,#2b1036 0%,#b04a5a 55%,#ffd29a 125%)', '<path d="M230 96 Q120 14 20 64" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.5" stroke-dasharray="3 6"/><g transform="translate(150 40) rotate(196)"><path d="M0 0 L26 6 L0 12 L4 6 Z" fill="#fff"/><path d="M8 6 L-2 -8 L4 -8 L16 5 Z M8 6 L-2 20 L4 20 L16 7 Z" fill="#fff"/></g><path d="M204 118 L204 98 L216 90 L228 98 L228 118 Z" fill="rgba(20,8,24,.8)"/>'],
      surplace: ['linear-gradient(160deg,#061a14 0%,#0f5a3c 60%,#e9b955 135%)', '<rect x="150" y="26" width="7" height="92" fill="rgba(255,255,255,.9)"/><path d="M146 26 L153.5 8 L161 26 Z" fill="rgba(255,255,255,.9)"/><rect x="146" y="52" width="15" height="4" fill="rgba(255,255,255,.9)"/><path d="M172 118 L172 92 Q200 52 228 92 L228 118 Z" fill="#1c8a55"/><path d="M200 60 L200 50" stroke="#f2c96e" stroke-width="2"/><circle cx="200" cy="47" r="3" fill="#f2c96e"/>'],
    };
    const seen = CHS.filter((c) => S.prDone && S.prDone[c.id]).length, tot = CHS.reduce((n, c) => n + c.min, 0);
    view.innerHTML = `<section class="prhero2"><canvas id="prsky"></canvas><a class="icon-btn glass" href="#/omra" aria-label="Retour">${I.back}</a>
        <span class="kicker">À tête reposée, avant de partir</span><h1>Vis ta omra<br><em>avant de la vivre</em></h1>
        
        <div class="prprog"><i style="width:${Math.round(100 * seen / CHS.length)}%"></i></div><small>${seen} sur ${CHS.length} chapitres · ${tot} min</small><div class="prset${nvOn() ? '' : ' one'}"><button id="pritin"><small>Itinéraire</small><b>${S.prItin ? (S.prItin === 'md' ? 'Médine d’abord' : 'La Mecque d’abord') : 'À choisir'}</b><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>${nvOn() ? `<button id="prdl"><small>Voix hors ligne</small><b>${S.prVoix && S.prVoix.v === (S.nvVoice || 'Kore') && S.prVoix.ok ? 'Voix hors ligne ✓' : 'Voix hors ligne'}</b><svg viewBox="0 0 24 24"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg><i></i></button>` : ''}</div></section>
      <div class="prpath">${CHS.map((c, k) => { const ar = ART[c.id] || ART.tawaf, dn = S.prDone && S.prDone[c.id];
        return `<a class="prp2${dn ? ' done' : ''}" href="#/preparer?c=${c.id}" style="background:${ar[0]};animation-delay:${(0.08 * k).toFixed(2)}s"><svg viewBox="0 0 240 120" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${ar[1]}</svg><span class="prnum">${String(k + 1).padStart(2, '0')}</span><span class="prtx"><b>${esc(c.t)}</b><small>${esc(c.sub)}</small><em><i>▶</i>${c.min} min · ${c.scenes.length} scènes${dn ? ' · vu ✓' : S.prPos && S.prPos[c.id] ? ' · reprendre' : ''}</em></span></a>`; }).join('')}</div>`;
    const ask = () => { if (document.querySelector('.prask')) return; const o = document.createElement('div'); o.className = 'prask';
      o.innerHTML = `<div class="prak"><small>Ton voyage</small><b>Où commence<br>ton séjour ?</b></div>
        <button class="prac" data-it="mk"><video src="data/vid/kaaba-nuit.mp4" muted loop playsinline autoplay></video><span><i>01</i><b>La Mecque</b><em>d’abord</em><small>Vol vers Djeddah. L’ihram se prend en avion, la omra dès l’arrivée, puis Médine.</small></span></button>
        <button class="prac" data-it="md"><video src="data/vid/medine-dome.mp4" muted loop playsinline autoplay style="object-position:22% 50%"></video><span><i>02</i><b>Médine</b><em>d’abord</em><small>Quelques jours à Médine, puis l’ihram à Dhoul-Houlayfa et la route vers La Mecque.</small></span></button>
        <p>Le parcours suivra ton itinéraire. Tu pourras changer d’avis.</p>`;
      document.body.appendChild(o); o.querySelectorAll('video').forEach((v) => v.play().catch(() => {})); const og = setInterval(() => { if (!o.isConnected) return clearInterval(og); if (route.name !== 'preparer') { clearInterval(og); o.remove(); } }, 400);
      o.querySelectorAll('.prac').forEach((b) => (b.onclick = () => { S.prItin = b.dataset.it; save(); buzz(12); b.classList.add('pick'); o.classList.add('done'); setTimeout(() => { o.remove(); viewPreparer(new URLSearchParams()); }, 950); })); };
    view.insertAdjacentHTML('beforeend', `<button class="prredo" id="prredo">Tout revoir comme la première fois</button>`);
    view.querySelector('#prredo').onclick = () => { delete S.prItin; S.prDone = {}; delete S.prPos; delete S.prColdD; save(); try { sessionStorage.removeItem('prCold'); } catch {} delete view.dataset.asked; scrollTo(0, 0); viewPreparer(new URLSearchParams('')); };
    view.querySelector('#pritin').onclick = ask;
    const askAuto = () => { if (!S.prItin) { setTimeout(() => route.name === 'preparer' && view.querySelector('#pritin') && ask(), 500); } };
    const today = new Date().toDateString(); let cold = S.prColdD !== today && !sessionStorage.getItem('prCold'); if (cold) { S.prColdD = today; save(); }
    if (cold && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const co = document.createElement('div'); co.className = 'prcold'; co.innerHTML = `<video src="data/vid/kaaba-haut.mp4" muted loop playsinline autoplay></video><i></i><div><small>Nour</small><b>Un jour, tu seras là.</b><span>Prépare-toi comme si c’était demain.</span></div><em>Toucher pour passer</em>`; document.body.appendChild(co); let done = false; const fin = () => { if (done) return; done = true; co.classList.add('out'); setTimeout(() => co.remove(), 900); askAuto(); }; co.onclick = fin; setTimeout(fin, 7500); const ob = setInterval(() => { if (route.name !== 'preparer' || !co.isConnected) { clearInterval(ob); co.remove(); } }, 400); } else askAuto();
    const dl = view.querySelector('#prdl'), dlv = dl && dl.querySelector('b'), dlp = dl && dl.querySelector('i'); if (dl) dl.onclick = async () => { if (dl.dataset.run) { dl.dataset.stop = 1; return; } const all = []; for (const c of CHS) for (const sc of c.scenes) for (const x of prCaps(sc)) all.push(prSay(x)); dl.dataset.run = 1; let done = 0, bad = 0;
      for (const t of all) { if (!dl.isConnected || dl.dataset.stop) break; if (!(await prWarm(t))) bad++; done++; dlv.textContent = `${done} sur ${all.length}${bad ? ' · ' + bad + ' échecs' : ''}`; dlp.style.width = (100 * done / all.length) + '%'; }
      delete dl.dataset.run; const fin = done === all.length && !bad; S.prVoix = { v: S.nvVoice || 'Kore', ok: fin, n: done - bad }; save(); if (dl.isConnected) { dlv.textContent = fin ? 'Voix hors ligne ✓' : `Reprendre (${done - bad} sur ${all.length})`; dlp.style.width = '0'; } delete dl.dataset.stop; };
    const sk = view.querySelector('#prsky'); if (sk) { const g = sk.getContext('2d'); sk.width = sk.clientWidth; sk.height = sk.clientHeight; const st = []; for (let k = 0; k < 90; k++) st.push([Math.random() * sk.width, Math.random() * sk.height, Math.random() * 1.3 + 0.2, Math.random() * 6.28]);
      const tk = (now) => { if (!sk.isConnected) return; requestAnimationFrame(tk); g.clearRect(0, 0, sk.width, sk.height); for (const s of st) { g.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(now / 900 + s[3])); g.fillStyle = '#fff'; g.beginPath(); g.arc(s[0], s[1], s[2], 0, 6.28); g.fill(); } }; requestAnimationFrame(tk); }
    return; }
  document.body.classList.add('reading', 'p3open'); if (P3.gl) { try { P3.gl.destroy(); } catch {} P3.gl = null; }
  let gl = null; try { const mod = await import('./carte.js?v=' + APP_V); P3.on = true; gl = P3.gl = await mod.mount(view, { story: true, city: ch.scenes[0].city, target: null, near: false, query: '', PORTES, NAV, S, save, esc, nrm, geoDist, geoBear, fmtDist, cardinal, say: () => {}, buzz, toast, plIcon, getPos, navStart: () => {}, backIcon: I.back, sheet, keepAwake, places: () => [], openPlaces() {}, openLost() {}, members: () => [], isActive: () => P3.on && route.name === 'preparer', onTarget() {} }); } catch (er) { console.error('parcours', er); }
  const root = view.querySelector('#p3') || view; if (!gl) { view.innerHTML = '<div class="p3 gl story" id="p3" style="background:radial-gradient(120% 80% at 50% 0%,#14324a,#050b14)"></div>'; }
  const host = view.querySelector('#p3');
  const fx = document.createElement('div'); fx.className = 'prfx'; fx.innerHTML = '<canvas id="prfxc"></canvas><i class="prvig"></i><i class="prgrain"></i><i class="prleak"></i><i class="prflash"></i>'; host.appendChild(fx);
  const grade = document.createElement('i'); grade.className = 'prgrade'; host.appendChild(grade);
  const ui = document.createElement('div'); ui.className = 'pr'; host.appendChild(ui);
  const fc = fx.querySelector('canvas'), fg = fc.getContext('2d'); let fph = 'day', fW = 0, fH = 0; const dust = [], stars = [];
  const fsize = () => { fW = fc.width = host.clientWidth; fH = fc.height = host.clientHeight; stars.length = 0; for (let k = 0; k < 110; k++) stars.push([Math.random() * fW, Math.random() * fH * 0.5, Math.random() * 1.3 + 0.3, Math.random() * 6.28]); }; fsize();
  for (let k = 0; k < 46; k++) dust.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.5, v: Math.random() * 0.012 + 0.004, p: Math.random() * 6.28 });
  const ftick = (now) => { if (!fc.isConnected) return; requestAnimationFrame(ftick); if (fc.width !== host.clientWidth) fsize(); fg.clearRect(0, 0, fW, fH); const t = now / 1000, dark = fph === 'night' ? 1 : fph === 'dusk' || fph === 'dawn' ? 0.45 : 0;
    if (dark) for (const st of stars) { fg.globalAlpha = dark * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + st[3]))) * (1 - st[1] / (fH * 0.5)); fg.fillStyle = '#fff'; fg.beginPath(); fg.arc(st[0], st[1], st[2], 0, 6.28); fg.fill(); }
    for (const d of dust) { d.y -= d.v / 60; if (d.y < -0.02) { d.y = 1.02; d.x = Math.random(); } const x = (d.x + Math.sin(t * 0.4 + d.p) * 0.02) * fW, y = d.y * fH; fg.globalAlpha = (0.25 + 0.4 * Math.abs(Math.sin(t + d.p))) * (fph === 'day' ? 0.55 : 1); const g = fg.createRadialGradient(x, y, 0, x, y, d.r * 4); g.addColorStop(0, '#ffe9b0'); g.addColorStop(1, 'rgba(255,220,140,0)'); fg.fillStyle = g; fg.beginPath(); fg.arc(x, y, d.r * 4, 0, 6.28); fg.fill(); }
    fg.globalAlpha = 1; }; requestAnimationFrame(ftick);
  const K = '<path d="M150 68 L182 100 L150 132 L118 100 Z" fill="#0c0c10" stroke="#e9b955" stroke-width="2"/>';
  const HJ = '<path d="M118 100 A34 34 0 0 1 150 68" fill="none" stroke="#fff" stroke-width="3" transform="translate(-9 -9)"/>';
  const lb = (x, y, t, c, an) => `<text x="${x}" y="${y}" fill="${c || '#fff'}" font-size="10.5" font-weight="700" text-anchor="${an || 'middle'}" font-family="inherit">${t}</text>`;
  const VIZ = {
    tawaf: () => `<svg viewBox="0 0 300 200"><circle cx="150" cy="100" r="78" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.5" stroke-dasharray="3 6"/><path id="vzp" d="M228 100 A78 78 0 0 0 72 100 A78 78 0 0 0 228 100" fill="none"/>${K}${HJ}<circle cx="182" cy="100" r="5" fill="#f2c96e"/>${lb(196, 96, 'Pierre', '#f2c96e', 'start')}${lb(196, 108, 'noire', '#f2c96e', 'start')}${lb(150, 150, 'Angle yéménite')}${lb(96, 62, 'Hijr')}<path d="M246 120 A98 98 0 0 0 232 52" fill="none" stroke="#3dd6c0" stroke-width="2.5" marker-end="url(#vza)"/><defs><marker id="vza" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3dd6c0"/></marker></defs><circle r="6.5" fill="#fff"><animateMotion dur="2.6s" repeatCount="indefinite"><mpath href="#vzp"/></animateMotion></circle><text id="vzn" x="34" y="44" fill="#fff" font-size="38" font-weight="900" text-anchor="middle" font-family="inherit">1</text>${lb(34, 60, 'tour sur 7', 'rgba(255,255,255,.7)')}<text id="vzl" x="34" y="182" fill="#3dd6c0" font-size="10.5" font-weight="800" text-anchor="middle" font-family="inherit">pas pressé</text></svg>`,
    hijr: () => `<svg viewBox="0 0 300 200">${K}${HJ}${lb(92, 60, 'Hijr')}<path d="M228 100 A78 78 0 0 0 72 100" fill="none" stroke="#3dd6c0" stroke-width="3" stroke-dasharray="6 6"><animate attributeName="stroke-dashoffset" from="24" to="0" dur="1s" repeatCount="indefinite"/></path>${lb(150, 16, '✓ par l’extérieur', '#3dd6c0')}<path d="M186 76 Q150 60 122 84 Q112 96 104 112" fill="none" stroke="#e2574c" stroke-width="3" stroke-dasharray="4 5"/><circle cx="128" cy="80" r="11" fill="#e2574c"/><path d="M123 75l10 10M133 75l-10 10" stroke="#fff" stroke-width="2.5"/>${lb(150, 178, '✕ couper par le Hijr : le tour ne compte pas', '#ffb4ac')}</svg>`,
    angles: () => `<svg viewBox="0 0 300 200">${K}${HJ}<circle cx="182" cy="100" r="7" fill="#f2c96e"><animate attributeName="r" values="7;10;7" dur="1.6s" repeatCount="indefinite"/></circle>${lb(196, 92, 'Pierre noire', '#f2c96e', 'start')}${lb(196, 105, 'toucher, embrasser', '#fff', 'start')}${lb(196, 117, 'ou désigner', '#fff', 'start')}<circle cx="150" cy="132" r="6" fill="#3dd6c0"/>${lb(150, 152, 'Angle yéménite', '#3dd6c0')}${lb(150, 165, 'toucher seulement')}<circle cx="150" cy="68" r="5" fill="none" stroke="#e2574c" stroke-width="2"/><circle cx="118" cy="100" r="5" fill="none" stroke="#e2574c" stroke-width="2"/>${lb(150, 52, '✕ ne pas toucher', '#ffb4ac')}${lb(104, 104, '✕', '#ffb4ac', 'end')}</svg>`,
    sai: () => `<svg viewBox="0 0 300 200"><path d="M20 150 Q46 92 72 150 Z" fill="rgba(255,255,255,.2)"/><path d="M228 150 Q254 96 280 150 Z" fill="rgba(255,255,255,.2)"/>${lb(46, 170, 'Safâ')}${lb(254, 170, 'Marwa')}<rect x="92" y="112" width="52" height="38" rx="6" fill="rgba(61,214,192,.22)" stroke="#3dd6c0" stroke-dasharray="3 4"/>${lb(118, 104, 'repères verts', '#3dd6c0')}${lb(118, 165, 'lui : pas pressé', '#3dd6c0')}<path id="vzp" d="M46 132 L254 132" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="3 6"/><circle r="7" fill="#fff"><animateMotion dur="5.2s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear"><mpath href="#vzp"/></animateMotion></circle><text id="vzn" x="150" y="52" fill="#fff" font-size="40" font-weight="900" text-anchor="middle" font-family="inherit">1</text>${lb(150, 70, 'trajet sur 7', 'rgba(255,255,255,.7)')}<text id="vzl" x="150" y="190" fill="#f2c96e" font-size="10.5" font-weight="800" text-anchor="middle" font-family="inherit">Safâ → Marwa</text></svg>`,
    janaza: () => `<svg viewBox="0 0 300 200"><path d="M36 86 H264" stroke="rgba(255,255,255,.3)" stroke-width="2"/>${[['1er', 'al-Fâtiha', ''], ['2e', 'Prière sur', 'le Prophète ﷺ'], ['3e', 'Invocation', 'pour le défunt'], ['4e', 'Le salut', '']].map((t, k) => `<g><circle cx="${36 + k * 76}" cy="86" r="17" fill="#0c1220" stroke="#f2c96e" stroke-width="2"><animate attributeName="fill" values="#0c1220;#f2c96e;#0c1220;#0c1220" keyTimes="0;0.08;0.24;1" dur="6s" begin="${k * 1.5}s" repeatCount="indefinite"/></circle>${lb(36 + k * 76, 90, t[0], '#fff')}${lb(36 + k * 76, 124, t[1])}${lb(36 + k * 76, 137, t[2])}</g>`).join('')}${lb(150, 40, 'Quatre takbîr, debout', '#f2c96e')}${lb(150, 178, 'ni inclinaison, ni prosternation', 'rgba(255,255,255,.7)')}</svg>`,
    miqat: () => `<svg viewBox="0 0 300 200"><circle cx="160" cy="112" r="62" fill="none" stroke="#f2c96e" stroke-width="1.5" stroke-dasharray="4 6"/><rect x="154" y="106" width="12" height="12" fill="#0c0c10" stroke="#e9b955"/>${lb(160, 134, 'La Mecque')}<circle cx="150" cy="51" r="4.5" fill="#f2c96e"/>${lb(150, 40, 'Dhoul-Houlayfa (Médine)', '#f2c96e')}<circle cx="108" cy="78" r="4.5" fill="#f2c96e"/>${lb(100, 74, 'al-Jouhfa', '#f2c96e', 'end')}<circle cx="220" cy="98" r="4.5" fill="#f2c96e"/>${lb(228, 94, 'Qarn', '#f2c96e', 'start')}${lb(228, 106, 'al-Manâzil', '#f2c96e', 'start')}<circle cx="168" cy="173" r="4.5" fill="#f2c96e"/>${lb(178, 186, 'Yalamlam', '#f2c96e', 'start')}<path id="vzp" d="M12 30 Q70 60 128 116" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.5" stroke-dasharray="3 5"/><g><path d="M-9 -4 L9 0 L-9 4 L-6 0 Z" fill="#fff"/><animateMotion dur="4.5s" repeatCount="indefinite" rotate="auto"><mpath href="#vzp"/></animateMotion></g><circle cx="104" cy="92" r="6" fill="none" stroke="#3dd6c0" stroke-width="2"><animate attributeName="r" values="5;16;5" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="1.8s" repeatCount="indefinite"/></circle>${lb(60, 112, 'l’intention', '#3dd6c0')}${lb(60, 124, 'se dit ici', '#3dd6c0')}${lb(150, 14, 'Schéma de principe, pas à l’échelle', 'rgba(255,255,255,.55)')}</svg>`,
  };
  VIZ.idtiba = () => `<svg viewBox="0 0 300 200"><circle cx="150" cy="46" r="17" fill="#d9b48c"/><path d="M104 96 Q104 72 128 68 L172 68 Q196 72 196 96 L190 176 L110 176 Z" fill="#d9b48c"/><path d="M196 92 Q196 70 170 67 L152 70 L108 132 L110 176 L190 176 Z" fill="#fff"/><path d="M168 70 L122 136" stroke="rgba(120,100,70,.35)" stroke-width="2" fill="none"/><path d="M180 78 L134 148" stroke="rgba(120,100,70,.3)" stroke-width="2" fill="none"/><circle cx="116" cy="80" r="15" fill="none" stroke="#3dd6c0" stroke-width="2.5"><animate attributeName="r" values="13;19;13" dur="1.8s" repeatCount="indefinite"/></circle>${lb(88, 62, 'épaule droite', '#3dd6c0', 'end')}${lb(88, 75, 'découverte', '#3dd6c0', 'end')}${lb(212, 84, 'le tissu couvre', '#fff', 'start')}${lb(212, 97, 'l’épaule gauche', '#fff', 'start')}${lb(150, 194, 'pendant les sept tours du tawaf, pas avant, pas après', '#f2c96e')}</svg>`;
  let AC = null; const snd = (kind) => { if (!voice) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime, g = AC.createGain(); g.connect(AC.destination);
      if (kind === 'whoosh') { const n = AC.createBufferSource(), b = AC.createBuffer(1, AC.sampleRate * 0.9, AC.sampleRate), d = b.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1; n.buffer = b; const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(1500, t + 0.45); f.frequency.exponentialRampToValueAtTime(320, t + 0.9); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9); n.connect(f); f.connect(g); n.start(t); }
      else if (kind === 'pad') { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.03, t + 1.6); g.gain.setValueAtTime(0.03, t + 4.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 7); const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(380, t); f.frequency.linearRampToValueAtTime(900, t + 4); f.connect(g); for (const [fr, dt] of [[73.42, 0], [110, 3], [146.83, -4], [220, 5]]) { const os = AC.createOscillator(); os.type = 'sawtooth'; os.frequency.value = fr; os.detune.value = dt; os.connect(f); os.start(t); os.stop(t + 7.1); } }
      else { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2); for (const fr of [659.25, 987.77, 1318.5]) { const o = AC.createOscillator(); o.type = 'sine'; o.frequency.value = fr; o.connect(g); o.start(t); o.stop(t + 2.3); } } } catch {} };
  let vzT = 0; const vizRun = (kind) => { clearInterval(vzT); const n = ui.querySelector('#vzn'), l = ui.querySelector('#vzl'); if (!n) return; let k = 1; const per = kind === 'sai' ? 2600 : 2600; vzT = setInterval(() => { if (!n.isConnected) return clearInterval(vzT); k = k % 7 + 1; n.textContent = k; if (kind === 'tawaf') l.textContent = k <= 3 ? 'pas pressé' : 'marche normale'; else l.textContent = k % 2 ? 'Safâ → Marwa' : 'Marwa → Safâ'; if (kind === 'tawaf') l.setAttribute('fill', k <= 3 ? '#3dd6c0' : '#fff'); }, per); };
  const words = (t, d0) => esc(t).split(' ').map((w, k) => `<span class="prw" style="animation-delay:${(d0 + k * 0.07).toFixed(2)}s">${w}</span>`).join(' ');
  const dots = (cv, n) => { const big = n >= 50000, cols = big ? 500 : 50, rows = n / cols, sc = big ? 1 : 6; cv.width = cols * sc; cv.height = rows * sc; const g = cv.getContext('2d'), order = new Uint32Array(n); for (let k = 0; k < n; k++) order[k] = k; for (let k = n - 1; k > 0; k--) { const j = (Math.random() * (k + 1)) | 0, x = order[k]; order[k] = order[j]; order[j] = x; }
    let done = 0; const t0 = performance.now(), dur = big ? 2600 : 1400; const f = (now) => { if (!cv.isConnected) return; const k = Math.min(1, (now - t0) / dur), to = Math.round(n * (1 - Math.pow(1 - k, 3))); for (; done < to; done++) { const id = order[done], x = id % cols, y = (id / cols) | 0; { const r = Math.random(); g.fillStyle = r < 0.1 ? '#fff6d8' : r < 0.45 ? '#e9b955' : r < 0.8 ? '#a8792a' : '#5c4217'; } if (big) g.fillRect(x, y, 1, 1); else { g.beginPath(); g.arc(x * sc + 3, y * sc + 3, 1.9, 0, 6.28); g.fill(); } } if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const nxt = CHS[CHS.indexOf(ch) + 1] || null;
  let i = Math.min(ch.scenes.length - 1, Math.max(0, +(q.get('s') ?? (S.prPos && S.prPos[ch.id]) ?? 0))), voice = S.prVoice !== false, tok = 0;
  const speak = (sc) => { try { nvStop && nvStop(); speechSynthesis.cancel(); } catch {} if (!voice) return; const t = [sc.t + '.', sc.gain ? `${sc.gain.pre ? sc.gain.pre + ' ' : ''}${sc.gain.n.toLocaleString('fr-FR')} ${sc.gain.u}.` : '', sc.b, sc.steps ? sc.steps.map((x) => x.replace(/^✕\s*/, 'À éviter : ').replace(/^✓\s*/, 'À faire : ')).join(' ') : '', sc.note || ''].filter(Boolean).join(' '); say(t); };
  const count = (el, n) => { const t0 = performance.now(), d = n > 1000 ? 2200 : 900; const f = (now) => { const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(n * e).toLocaleString('fr-FR'); if (k < 1 && el.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const draw = async () => { const sc = ch.scenes[i], my = ++tok; history.replaceState(null, '', `#/preparer?c=${ch.id}&s=${i}`); S.prPos = { ...(S.prPos || {}), [ch.id]: sc.end ? 0 : i }; save();
    ui.innerHTML = `<div class="prtop"><div class="prbar">${ch.scenes.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('')}</div><div class="prh"><a class="prx" href="#/preparer" aria-label="Fermer">✕</a><span>${esc(ch.t)} · ${i + 1}/${ch.scenes.length}</span><button class="prv ${voice ? 'on' : ''}" id="prv" aria-label="Voix">${voice ? '🔊' : '🔇'}</button></div></div>
      ${sc.viz && VIZ[sc.viz] ? `<div class="prviz">${VIZ[sc.viz]()}</div>` : ''}<div class="prcard cine${sc.viz ? ' hasviz' : ''}"><div class="prbody"><span class="kicker"><i></i>${esc(sc.k)}</span><h2>${words(sc.t, 0.35)}</h2>
        ${sc.gain ? `<div class="prgain">${sc.gain.pre ? `<small>${esc(sc.gain.pre)}</small>` : ''}<b id="prn">0</b><span>${esc(sc.gain.u)}</span>${sc.gain.n >= 1000 ? `<canvas class="prdots" id="prdots"></canvas><em>Chaque point est une prière.</em>` : ''}</div>` : ''}
        <div class="prcap" id="prcap"></div><div class="prcd" id="prcd"></div>
        ${sc.note || sc.q || (sc.src && sc.src.length) ? `<button class="prmore" id="prmore">${sc.q ? 'Et si… ? · ' : ''}Détail et preuves</button>` : ''}
        </div><div class="prnav"><button id="prp" ${i ? '' : 'disabled'} aria-label="Précédent">‹</button><button id="prnx" class="go">${sc.end ? (nxt ? 'Chapitre suivant' : 'Terminer') : 'Continuer'}</button></div>${sc.end && nxt ? `<a class="prsum" href="#/preparer">Suivant : ${esc(nxt.t)} · revenir au sommaire</a>` : ''}</div>`;
    ui.querySelector('#prv').onclick = () => { voice = !voice; S.prVoice = voice; save(); if (!voice) { try { nvStop && nvStop(); speechSynthesis.cancel(); } catch {} } draw(); };
    ui.querySelector('#prp').onclick = () => { if (i) { i--; buzz(8); draw(); } };
    ui.querySelector('#prnx').onclick = () => { buzz(10); if (i < ch.scenes.length - 1) { i++; draw(); } else { S.prDone = { ...(S.prDone || {}), [ch.id]: Date.now() }; save(); try { nvStop && nvStop(); speechSynthesis.cancel(); } catch {} location.hash = nxt ? '#/preparer?c=' + nxt.id + '&s=0' : '#/preparer'; } };
    const caps = prCaps(sc);
    const capEl = ui.querySelector('#prcap'), cdEl = ui.querySelector('#prcd'); let ck = -1, cT = 0;
    const showCap = (k) => { clearTimeout(cT); if (my !== tok || !capEl.isConnected || !caps.length) return; ck = Math.max(0, Math.min(caps.length - 1, k)); const x = caps[ck], no = x[0] === '✕', ok = x[0] === '✓', tx = x.replace(/^[✕✓]\s*/, '');
      capEl.className = 'prcap' + (no ? ' no' : ok ? ' ok' : ''); { const ar = sc.ar && sc.ar[x]; capEl.innerHTML = `<span>${ar ? `<b class="prar" lang="ar" dir="rtl">${esc(ar)}</b>` : ''}${no ? '<i>✕</i>' : ok ? '<i>✓</i>' : ''}${esc(tx)}</span>`; } cdEl.innerHTML = caps.length > 1 ? caps.map((_, q) => `<i class="${q === ck ? 'c' : q < ck ? 'd' : ''}"></i>`).join('') : '';
      const min = Math.max(2600, tx.length * 62), go = () => { if (my === tok && ck < caps.length - 1) showCap(ck + 1); else if (my === tok) ui.querySelector('#prnx').classList.add('ready'); };
      if (voice) { let done = false, t0 = Date.now(); const fin = () => { if (done) return; done = true; cT = setTimeout(go, Math.max(350, min * 0.55 - (Date.now() - t0))); }; try { prWarm(prSay(x)).then(() => (my === tok && ck === k ? say(prSay(x)) : null)).then(fin, fin); if (caps[ck + 1]) prWarm(prSay(caps[ck + 1])); else if (ch.scenes[i + 1]) { const nc = prCaps(ch.scenes[i + 1])[0]; if (nc) prWarm(prSay(nc)); } } catch { fin(); } cT = setTimeout(fin, min * 1.9 + 1500); } else cT = setTimeout(go, min); };
    capEl.onclick = () => showCap(ck < caps.length - 1 ? ck + 1 : 0);
    const mb = ui.querySelector('#prmore'); if (mb) mb.onclick = () => { clearTimeout(cT); sheet(`<span class="kicker" style="color:var(--gold)">${esc(sc.k)}</span><h2 style="margin-top:6px">${esc(sc.t)}</h2>${sc.note ? `<p class="prdnote">${esc(sc.note)}</p>` : ''}${(sc.q || []).map((x) => `<div class="prdq"><b>${esc(x.q)}</b><p>${esc(x.a)}</p><small>${esc(x.s)}</small></div>`).join('')}${sc.src && sc.src.length ? `<span class="kicker" style="display:block;margin-top:16px;color:var(--teal)">Preuves</span><div class="prsl">${sc.src.map((x) => `<div><b>${esc(x.l)}</b>${x.r ? `<small>${esc(x.r)}</small>` : ''}${x.u ? `<a href="${x.u}" target="_blank" rel="noopener">Lire à la source</a>` : ''}</div>`).join('')}</div>` : ''}`); };
    const n = ui.querySelector('#prn'); if (n) setTimeout(() => { if (!n.isConnected) return; count(n, sc.gain.n); setTimeout(() => snd('bell'), sc.gain.n > 1000 ? 2200 : 900); const dc = ui.querySelector('#prdots'); if (dc) dots(dc, sc.gain.n); }, 900);
    let vd = host.querySelector('.prvid'); if (sc.vid) { if (!vd) { vd = document.createElement('video'); vd.className = 'prvid'; vd.muted = true; vd.loop = true; vd.playsInline = true; vd.setAttribute('playsinline', ''); host.insertBefore(vd, grade); } if (vd.dataset.s !== sc.vid) { vd.dataset.s = sc.vid; vd.src = 'data/vid/' + sc.vid; vd.style.objectPosition = sc.vpos || '50% 50%'; vd.style.transform = sc.vfx ? `translateY(${sc.vfx[1]}%) scale(${sc.vfx[0]})` : ''; vd.classList.remove('on'); vd.oncanplay = () => vd.classList.add('on'); vd.onerror = () => vd.remove(); vd.play().catch(() => {}); } } else if (vd) vd.remove();
    fph = sc.ph; fx.dataset.ph = sc.ph; grade.dataset.ph = sc.vid ? 'day' : sc.ph; const fl = fx.querySelector('.prflash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
    try { nvStop && nvStop(); speechSynthesis.cancel(); } catch {} snd('whoosh'); vizRun(sc.viz); { const vz = ui.querySelector('.prviz'); if (vz) { vz.onclick = () => vz.classList.toggle('mini'); setTimeout(() => my === tok && vz.isConnected && vz.classList.add('mini'), 9000); } }
    const first = i === 0 && !ui.dataset.gen; if (first) { ui.dataset.gen = 1; ui.classList.add('wait'); const ci = CHS.indexOf(ch), pv = CHS[ci - 1], cy = (c) => (c.id === 'medine' ? 'MD' : 'MK'), md = S.prItin === 'md'; let vg = null; if (pv && pv.id === 'avant') vg = md ? ['FR', 'MD', 'Vers Médine', 'Le départ'] : ['FR', 'JED', 'Vers Djeddah, puis La Mecque', 'Le départ']; else if (pv && ch.id === 'medine') vg = ['MK', 'MD', 'La Mecque → Médine', 'Par la route ou en train rapide']; else if (pv && ch.id === 'depart' && md) vg = ['MD', 'MK', 'Médine → La Mecque', 'Par Dhoul-Houlayfa, ton mîqât']; if (vg) { snd('whoosh'); snd('pad'); await prVoyage(host, ...vg); if (my !== tok) return; } const gn = document.createElement('div'); gn.className = 'prgen ' + (ch.id === 'ihram' || ch.id === 'sortie' ? 'blanc' : ch.id === 'tawaf' ? 'iris' : ch.id === 'sai' ? 'gliss' : ''); gn.innerHTML = `<small>Chapitre ${CHS.indexOf(ch) + 1}</small><b>${esc(ch.t)}</b><span>${esc(ch.sub)}</span>`; host.appendChild(gn); setTimeout(() => gn.remove(), 4300); ui.classList.add('wait'); setTimeout(() => ui.classList.remove('wait'), 3600); }
    setTimeout(() => showCap(0), (first ? 3900 : 0) + (sc.gain ? 2600 : 1500));
    if (gl) { try { gl.phase(sc.ph); await gl.view({ ...sc.cam, city: sc.city, orbit: sc.orbit, to: sc.to, toMs: sc.toMs, ms: 2800, jump: { x: sc.cam.x, z: sc.cam.z, dist: sc.cam.dist * 2.2, az: sc.cam.az - 50, tilt: 74 } }); } catch (er) { console.error(er); } }
  };
  let tx = null; ui.addEventListener('touchstart', (e) => { tx = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true }); ui.addEventListener('touchend', (e) => { if (!tx) return; const dx = e.changedTouches[0].clientX - tx[0], dy = e.changedTouches[0].clientY - tx[1]; tx = null; if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) { const b = ui.querySelector(dx < 0 ? '#prnx' : '#prp'); if (b && !b.disabled) b.click(); } }, { passive: true });
  window.__PR = { next: () => ui.querySelector('#prnx').click(), i: () => i };
  draw();
}
async function viewPorteLite(q) {
  const view = $('#view');
  let tgt = q.get('g') ? PORTES.all.find((g) => g.id === q.get('g')) : null;
  let city = tgt ? tgt.city : q.get('c') || portCity('');
  const st = { t0: performance.now(), nbT: 0, C: { T: 58, R: -40, S: 0.5, x: 0, y: 0 }, mode: 'intro', free: 0, head: null, raf: 0, tw: null, near: q.get('near') === '1', said: '', arrived: false, aligned: false, hud: '' };
  P3.on = true; P3.st = st; window.__P3 = P3; P3.setHead = (v) => { st.head = v; st.hud = ''; kick(); };
  let Wd, w, stage;
  const vw = () => innerWidth, vh = () => innerHeight;
  const HB = 30; // hauteur des toits (m, stylisée)
  const build = () => {
    Wd = p3World(city); const P = PORTES[city]; const ol = PORTES.ol[city];
    const all = ol.map((poly) => p3Path(poly, Wd.xy)).join('');
    const holes = ol.filter((poly) => poly.length > 1).map((poly) => p3Path(poly.slice(1), Wd.xy)).join('');
    const N = 13; let lay = '';
    for (let i = 0; i < N; i++) {
      const top = i === N - 1, t = i / (N - 1);
      const col = top ? 'url(#p3roof)' : `color-mix(in srgb, var(--wall2) ${Math.round(t * 100)}%, var(--wall1))`;
      lay += `<svg class="p3l" width="${Wd.W}" height="${Wd.H}" viewBox="0 0 ${Wd.W} ${Wd.H}" style="transform:translateZ(${(5 + i * (HB - 5) / (N - 1)).toFixed(2)}px)">${top ? `<defs><linearGradient id="p3roof" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--roof1)"/><stop offset="1" stop-color="var(--roof2)"/></linearGradient></defs>` : ''}<path d="${all}" fill="${col}" fill-rule="evenodd" ${top ? 'stroke="var(--edge)" stroke-width="1.6" class="p3edge"' : ''}/></svg>`;
    }
    const pin = (g) => { const [x, y] = Wd.xy(g.lat, g.lng); return `<button class="p3pin ${g.main ? 'main' : ''} ${g.fem ? 'fem' : ''}" data-id="${g.id}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px" aria-label="${esc(g.t)}"><span class="b"><b>${esc(g.num || '•')}</b><i></i></span></button>`; };
    const k = city === 'mk' ? Wd.xy(21.422487, 39.826206) : Wd.xy(PORTES.dome[0], PORTES.dome[1]);
    const center = city === 'mk' ? `<div class="p3kaaba" style="left:${k[0]}px;top:${k[1]}px"><i class="f t"></i><i class="f n"></i><i class="f s"></i><i class="f w"></i><i class="f e"></i></div>`
      : `<div class="p3bb p3dome" style="left:${k[0]}px;top:${k[1]}px"><span class="b"><i></i></span></div>`;
    stage.innerHTML = `<div class="p3w" id="p3w" style="width:${Wd.W}px;height:${Wd.H}px">
      <div class="p3gnd"></div>
      <svg class="p3l" width="${Wd.W}" height="${Wd.H}" style="transform:translateZ(1px)"><path d="${all}" fill="var(--plaza)" stroke="var(--plaza)" stroke-width="${city === 'mk' ? 70 : 110}" stroke-linejoin="round"/><path d="${all}" fill="none" stroke="var(--plaza2)" stroke-width="${city === 'mk' ? 34 : 60}" stroke-linejoin="round" stroke-opacity=".8"/></svg>
      <svg class="p3l" width="${Wd.W}" height="${Wd.H}" style="transform:translateZ(2.5px)"><path d="${all}" fill="#000" fill-opacity=".28" fill-rule="evenodd" transform="translate(9 11)"/>${holes ? `<path d="${holes}" fill="#f7f4ec"/>` : ''}</svg>
      ${city === 'mk' ? `<div class="p3taw" style="left:${k[0]}px;top:${k[1]}px"><i style="--r:16px;--d:38s"></i><i style="--r:24px;--d:52s"></i><i style="--r:33px;--d:70s"></i><i style="--r:42px;--d:90s"></i></div>` : ''}
      ${city === 'mk' ? (() => { const [tx, ty] = Wd.xy(21.41887, 39.82576); return `<div class="p3tow" style="left:${tx}px;top:${ty}px"><div class="p3box" style="--w:96px;--h:46px"><i class="f t"></i><i class="f n"></i><i class="f s"></i><i class="f w"></i><i class="f e"></i></div><div class="p3box up" style="--w:34px;--h:150px;--z:46px"><i class="f t"></i><i class="f n"></i><i class="f s"></i><i class="f w"></i><i class="f e"></i></div><div class="p3bb p3spire"><span class="b"><i></i></span></div></div>`; })() : ''}
      ${lay}
      ${center}
      <svg class="p3l p3rt" width="${Wd.W}" height="${Wd.H}" style="transform:translateZ(${HB + 1.5}px)"><path id="p3rg" d="" /><path id="p3rl" d="" /></svg>
      <div class="p3me" id="p3me" hidden><i class="cone" id="p3cone"></i><i class="ring"></i><i class="dot"></i></div>
      <div class="p3bb p3beam" id="p3beam" hidden><span class="b"><i></i></span></div>
      ${P.map(pin).join('')}
    </div>`;
    w = $('#p3');
    stage.querySelectorAll('.p3pin').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); if (st.moved) return; pick(PORTES.all.find((g) => g.id === b.dataset.id)); }));
    view.querySelector('#p3city').textContent = city === 'md' ? 'Médine' : 'La Mecque';
    view.querySelector('#p3sub').textContent = city === 'md' ? 'Masjid an-Nabawî' : 'Masjid al-Harâm';
  };
  view.innerHTML = `<div class="p3 ph-${p3Phase()}" id="p3">
    <div class="p3sky"></div><div class="p3dust"></div>
    <div class="p3stage" id="p3st"></div>
    <div class="p3top">
      <a class="icon-btn glass" href="#/omra" aria-label="Retour">${I.back}</a>
      <div class="p3q"><input id="p3in" placeholder="Porte 79, Fahd, Marwa…" inputmode="search" autocomplete="off"><div class="p3res" id="p3res"></div></div>
      <button class="p3city" id="p3city">La Mecque</button>
    </div>
    <div class="p3cap" id="p3cap"><small id="p3sub"></small><b id="p3capt"></b></div>
    <button class="p3re" id="p3re" hidden aria-label="Recentrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></button>
    <div class="p3hud" id="p3hud"></div>
  </div>`;
  stage = $('#p3st'); build();
  const cap = (t) => { const c = $('#p3cap'); $('#p3capt').textContent = t; c.classList.remove('on'); void c.offsetWidth; c.classList.add('on'); };
  const fitS = (span) => Math.min(vw(), vh() * 0.78) / Math.max(span, 60);
  const apply = () => { const { T, R, S, x, y } = st.C; w.style.transform = `rotateX(${T}deg) rotateZ(${R}deg) scale3d(${S},${S},${S}) translate(${-x}px,${-y}px)`; w.style.setProperty('--T', T + 'deg'); w.style.setProperty('--R', R + 'deg'); w.style.setProperty('--S', S); $('#p3').classList.toggle('zn', S > 1.25); };
  const angD = (a, b) => ((b - a + 540) % 360) - 180;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const tween = (to, ms) => new Promise((res) => { const from = { ...st.C }; const dR = to.R != null ? angD(from.R, to.R) : 0; const t0 = performance.now(); st.tw = { res, step: (now) => { const k = Math.min(1, (now - t0) / ms), e = ease(k); for (const p of ['T', 'S', 'x', 'y']) if (to[p] != null) st.C[p] = from[p] + (to[p] - from[p]) * e; if (to.R != null) st.C.R = from.R + dR * e; if (k >= 1) { st.tw = null; res(); } } }; kick(); });
  const me = () => (NAV.pos && geoDist(NAV.pos, { lat: Wd.ll(Wd.cx, Wd.cy).lat, lng: Wd.ll(Wd.cx, Wd.cy).lng }) < 4000 ? NAV.pos : null);
  const meXY = () => { const p = me(); return p ? Wd.xy(p.lat, p.lng) : null; };
  const setRoute = (draw) => {
    const a = meXY(), rg = $('#p3rg'), rl = $('#p3rl'), beam = $('#p3beam');
    if (tgt && tgt.city === city) { const [x, y] = Wd.xy(tgt.lat, tgt.lng); beam.hidden = false; beam.style.left = x + 'px'; beam.style.top = y + 'px'; } else beam.hidden = true;
    stage.querySelectorAll('.p3pin').forEach((b) => b.classList.toggle('sel', !!tgt && b.dataset.id === tgt.id));
    if (!a || !tgt) { rg.setAttribute('d', ''); rl.setAttribute('d', ''); return; }
    const b = Wd.xy(tgt.lat, tgt.lng), d = `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    rg.setAttribute('d', d); rl.setAttribute('d', d);
    if (draw) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); rl.style.transition = 'none'; rl.style.strokeDasharray = `${L} ${L}`; rl.style.strokeDashoffset = L; void rl.getBoundingClientRect(); rl.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(.6,0,.2,1)'; rl.style.strokeDashoffset = 0; setTimeout(() => { rl.style.transition = ''; rl.style.strokeDasharray = ''; rl.style.strokeDashoffset = ''; rl.classList.add('flow'); }, 1500); }
  };
  const hud = () => {
    const h = $('#p3hud'); const p = NAV.pos;
    if (!tgt) { const html = `<div class="p3hi"><b>${PORTES[city].length} portes</b><small>Touche une porte, ou cherche-la en haut.${NAV.pos && !me() ? ' Le guidage démarre sur place.' : ''}</small></div>`; if (st.hud !== html) { h.innerHTML = html; st.hud = html; } h.classList.add('on'); return; }
    const d = p ? geoDist(p, tgt) : null, far = !me(); const brg = p ? geoBear(p, tgt) : 0;
    const ref = st.head != null ? st.head : -st.C.R; const rel = angD(ref, brg);
    const dir = st.head == null ? 'Cap ' + cardinal(brg).replace(/^(le |la |l’)/, '') : Math.abs(rel) < 15 ? 'Tout droit' : Math.abs(rel) < 45 ? (rel > 0 ? 'Légèrement à droite' : 'Légèrement à gauche') : Math.abs(rel) < 135 ? (rel > 0 ? 'À droite' : 'À gauche') : 'Derrière toi';
    const arrived = !far && d != null && d < 15;
    const key = [tgt.id, far, arrived, st.head == null && performance.now() - st.t0 > 3000, d == null ? -1 : Math.round(d / (d > 200 ? 10 : 2)), dir, p && p.acc > 35].join('|');
    const arr = h.querySelector('.p3arr'); if (arr) arr.style.setProperty('--r', rel + 'deg');
    if (key === st.hud) return; st.hud = key;
    const g = tgt; const maps = `https://www.google.com/maps/dir/?api=1&destination=${g.lat},${g.lng}&travelmode=walking`;
    h.innerHTML = `<div class="p3row">${far || d == null ? `<span class="p3num">${esc(g.num || '•')}</span>` : arrived ? `<span class="p3ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>` : `<span class="p3arr" style="--r:${rel}deg"><svg viewBox="0 0 40 40"><path d="M20 3l11 30-11-7-11 7z" fill="currentColor"/></svg></span>`}
      <div class="p3hm"><small>${esc(g.t)}${g.sub ? ' · ' + esc(g.sub) : ''} <span dir="rtl">${esc(g.ar)}</span></small>
      ${arrived ? `<b>Tu es arrivé</b><em>Bienvenue à la ${esc(g.t.toLowerCase())}</em>` : far || d == null ? `<b>${d == null ? 'Position inconnue' : fmtDist(d)}</b><em>${d == null ? 'Active ta localisation pour être guidé' : 'Le guidage s’active quand tu es sur place'}</em>` : `<b>${fmtDist(d)}</b><em>${dir} · ≈ ${Math.max(1, Math.round(d / 70))} min à pied</em>`}</div></div>
      ${p && p.acc > 35 && !far ? `<p class="p3warn">Sous les toits le GPS dévie (± ${Math.round(p.acc)} m) : suis aussi les numéros au-dessus des portes.</p>` : ''}
      <div class="p3act"><a class="p3b" href="${maps}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>Itinéraire</a><button class="p3b" id="p3save">${plIcon('porte', 18)}Enregistrer</button>${NAV.needPerm && st.head == null && !far && performance.now() - st.t0 > 3000 ? '<button class="p3b" id="p3comp">Boussole</button>' : ''}</div>`;
    h.classList.add('on');
    const sv = $('#p3save'); if (sv) sv.onclick = () => { if (!S.places) S.places = []; if (S.places.some((x) => x.port === g.id)) { toast('Déjà dans tes lieux'); return; } S.places = [{ id: 'p' + Date.now(), n: g.t + (g.sub ? ' · ' + g.sub : ''), ic: 'porte', lat: g.lat, lng: g.lng, t: Date.now(), port: g.id }, ...S.places]; save(); buzz(15); toast('Ajoutée à tes lieux'); };
    const cp = $('#p3comp'); if (cp) cp.onclick = () => NAV.needPerm();
    if (!far && d != null) {
      if (arrived && !st.arrived) { st.arrived = true; buzz([40, 70, 40]); say(`Tu es arrivé à la ${g.t.toLowerCase()}.`); $('#p3').classList.add('arrive'); setTimeout(() => $('#p3') && $('#p3').classList.remove('arrive'), 2600); }
      const al = st.head != null && Math.abs(rel) < 15; if (al && !st.aligned) buzz(18); st.aligned = al;
    }
  };
  const followTarget = () => { const a = meXY(); if (!a) return null; const dd = tgt && NAV.pos ? geoDist(NAV.pos, tgt) : 150; return { x: a[0], y: a[1], R: -(st.head != null ? st.head : tgt && NAV.pos ? geoBear(NAV.pos, tgt) : 0), T: 60, S: Math.min(3.2, Math.max(1.2, vh() / (dd * 2.4 + 120))) }; };
  const loop = (now) => {
    st.raf = 0; if (!P3.on || route.name !== 'porte') return;
    if (st.tw) st.tw.step(now);
    else if (st.mode === 'guide' && now > st.free) {
      const f = followTarget(); if (f) { const k = 0.08; st.C.x += (f.x - st.C.x) * k; st.C.y += (f.y - st.C.y) * k; st.C.R += angD(st.C.R, f.R) * k; st.C.T += (f.T - st.C.T) * k; st.C.S += (f.S - st.C.S) * k * 0.6; }
      $('#p3re').hidden = true;
    } else if (st.mode === 'guide') $('#p3re').hidden = false;
    apply();
    const a = meXY(), m = $('#p3me'); if (a) { m.hidden = false; m.style.left = a[0] + 'px'; m.style.top = a[1] + 'px'; $('#p3cone').style.display = st.head != null ? '' : 'none'; $('#p3cone').style.transform = `rotate(${st.head || 0}deg)`; } else m.hidden = true;
    if (now - st.nbT > 400) { st.nbT = now; const c = [st.C.x, st.C.y]; const L = PORTES[city].map((g) => { const p = Wd.xy(g.lat, g.lng); return [g.id, (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2]; }).sort((a, b) => a[1] - b[1]).slice(0, 12).map((x) => x[0]); const set = new Set(L); stage.querySelectorAll('.p3pin').forEach((b) => b.classList.toggle('nb', set.has(b.dataset.id))); }
    hud();
    if (st.tw || st.mode === 'guide' || st.touch) kick();
  };
  const kick = () => { if (!st.raf) st.raf = requestAnimationFrame(loop); };
  const fitBoth = () => { const a = meXY(), b = tgt ? Wd.xy(tgt.lat, tgt.lng) : null; if (a && b) return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, span: Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.6 + 80 }; if (b) return { x: b[0], y: b[1], span: 260 }; return { x: Wd.cx, y: Wd.cy, span: Math.max(Wd.W, Wd.H) * 0.8 }; };
  let seq = 0;
  const intro = async (full) => {
    const my = ++seq; st.mode = 'intro'; const ok = () => my === seq && P3.on;
    const S0 = fitS(Math.max(Wd.W, Wd.H) * 0.82);
    if (full) {
      st.C = { T: 62, R: -38, S: S0 * 0.72, x: Wd.cx, y: Wd.cy }; apply(); cap(city === 'md' ? 'Vue d’ensemble' : 'Vue d’ensemble');
      await tween({ R: 18, S: S0, T: 54 }, 2600); if (!ok()) return;
      cap('Vue du ciel'); const f0 = fitBoth(); await tween({ T: 0, R: 0, S: fitS(Math.max(f0.span, (Math.max(Wd.W, Wd.H) - 320) * 1.15)), x: (f0.x + Wd.cx) / 2, y: (f0.y + Wd.cy) / 2 }, 1500); if (!ok()) return;
    }
    if (!tgt) { cap(PORTES[city].length + ' portes'); await tween({ T: 38, S: S0 * 1.05, x: Wd.cx, y: Wd.cy }, 1200); st.mode = 'free'; return; }
    setRoute(true); const f = fitBoth(); cap(tgt.t + (tgt.sub ? ' · ' + tgt.sub : ''));
    const brg = NAV.pos && me() ? geoBear(NAV.pos, tgt) : null;
    await tween({ x: f.x, y: f.y, S: fitS(f.span), T: 56, R: brg != null ? -brg : st.C.R }, 1700); if (!ok()) return;
    if (me()) { cap('Guidage'); st.mode = 'guide'; if (!st.said) { st.said = tgt.id; const d = geoDist(NAV.pos, tgt); say(`Direction ${tgt.t.toLowerCase()}, à ${d < 1000 ? Math.round(d / 10) * 10 + ' mètres' : (d / 1000).toFixed(1).replace('.', ',') + ' kilomètres'}.`); } }
    else st.mode = 'free';
    kick();
  };
  const pick = (g) => { if (!g) return; buzz(10); tgt = g; st.arrived = false; st.said = ''; st.hud = ''; history.replaceState(null, '', '#/porte?g=' + g.id); if (g.city !== city) { city = g.city; build(); intro(true); } else intro(false); };
  // gestes : 1 doigt = déplacer, 2 doigts = zoom + rotation + inclinaison
  const pts = new Map(); let g0 = null;
  stage.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); st.touch = true; st.moved = false; if (st.tw) { st.tw = null; seq++; if (st.mode === 'intro') st.mode = tgt && me() ? 'guide' : 'free'; } g0 = null; kick(); });
  stage.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); const cur = { x: e.clientX, y: e.clientY }; pts.set(e.pointerId, cur);
    if (Math.hypot(cur.x - prev.x, cur.y - prev.y) > 0.5) { st.free = performance.now() + 9000; }
    if (pts.size === 1) {
      const dx = cur.x - prev.x, dy = (cur.y - prev.y) / Math.max(0.35, Math.cos(rad(st.C.T))); if (Math.abs(dx) + Math.abs(dy) > 2) st.moved = true;
      const R = rad(st.C.R), S = st.C.S; st.C.x -= (dx * Math.cos(R) + dy * Math.sin(R)) / S; st.C.y -= (-dx * Math.sin(R) + dy * Math.cos(R)) / S;
    } else if (pts.size === 2) {
      st.moved = true; const [a, b] = [...pts.values()]; const g = { d: Math.hypot(b.x - a.x, b.y - a.y), a: Math.atan2(b.y - a.y, b.x - a.x), my: (a.y + b.y) / 2 };
      if (g0) { st.C.S = Math.min(6, Math.max(0.15, st.C.S * g.d / g0.d)); st.C.R += deg(g.a - g0.a); st.C.T = Math.min(68, Math.max(0, st.C.T - (g.my - g0.my) * 0.25)); }
      g0 = g;
    }
    kick();
  });
  const up = (e) => { pts.delete(e.pointerId); g0 = null; if (!pts.size) { st.touch = false; setTimeout(() => (st.moved = false), 50); } };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  stage.addEventListener('wheel', (e) => { e.preventDefault(); st.C.S = Math.min(6, Math.max(0.15, st.C.S * (e.deltaY < 0 ? 1.12 : 0.89))); st.free = performance.now() + 9000; kick(); }, { passive: false });
  stage.addEventListener('dblclick', () => { st.free = 0; if (st.mode !== 'guide') intro(false); });
  $('#p3re').onclick = () => { st.free = 0; buzz(8); kick(); };
  $('#p3city').onclick = () => { city = city === 'mk' ? 'md' : 'mk'; tgt = null; st.hud = ''; history.replaceState(null, '', '#/porte?c=' + city); build(); intro(true); };
  const inp = $('#p3in'), res = $('#p3res');
  inp.oninput = () => { const t = nrm(inp.value).trim(); if (!t) { res.innerHTML = ''; return; } const L = PORTES.all.filter((g) => (g.num && g.num.split('-').some((x) => x === t || x.startsWith(t))) || g.k.includes(t) || nrm(g.t).includes(t)).sort((a, b) => (a.city === city ? 0 : 1) - (b.city === city ? 0 : 1)).slice(0, 5);
    res.innerHTML = L.length ? L.map((g) => `<button data-id="${g.id}"><span class="pnum ${g.fem ? 'fem' : ''}">${esc(g.num || '•')}</span><span><b>${esc(g.sub || g.t)}</b><small>${esc(g.t)} · ${g.city === 'md' ? 'Médine' : 'La Mecque'}</small></span></button>`).join('') : '<p>Aucune porte</p>';
    res.querySelectorAll('[data-id]').forEach((b) => (b.onclick = () => { inp.value = ''; res.innerHTML = ''; inp.blur(); pick(PORTES.all.find((g) => g.id === b.dataset.id)); })); };
  navStart(() => { if (NAV.head != null) st.head = st.head == null ? NAV.head : st.head + angD(st.head, NAV.head) * 0.35; if (tgt) setRoute(false); kick(); });
  const askComp = () => { if (NAV.needPerm && st.head == null && !st.asked) { st.asked = true; try { NAV.needPerm(); } catch {} } };
  askComp(); $('#p3').addEventListener('pointerdown', () => { if (st.head == null) { st.asked = false; askComp(); } }, { capture: true });
  addEventListener('resize', kick);
  if (st.near) { const p = NAV.pos || (await getPos().catch(() => null)); const c0 = portInMd(p) ? 'md' : 'mk'; const nr = p ? portNear(p, c0) : null; if (nr && nr.d < 4000) { tgt = nr.g; if (c0 !== city) { city = c0; build(); } } }
  intro(true);
}
/* ---------- Mes lieux, « Je suis perdu » : fiches utilisées depuis la carte ---------- */
const LOST_GOALS = [['mataf', 'Le mataf', 'tawaf', PL_IC.kaaba], ['masa', 'Le Mas’â', 'sa’i', '<path d="M4 18c3-6 13-6 16 0M6 18v-3M18 18v-3M9 9h6"/>'], ['sortie', 'Ma sortie', 'porte', PL_IC.porte], ['wc', 'Ablutions', 'toilettes', '<path d="M12 3s5 6 5 10a5 5 0 0 1-10 0c0-4 5-10 5-10z"/>'], ['zamzam', 'Zamzam', 'eau', '<path d="M7 3h10l-1.5 17a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2z"/><path d="M7.5 8h9"/>'], ['lift', 'Ascenseur', 'fauteuil', '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 9l3-3 3 3M9 15l3 3 3-3"/>']];
function placesChanged() { save(); try { if (P3.gl && P3.gl.refreshPlaces) P3.gl.refreshPlaces(); } catch {} }
function placeAddSheet(done) {
  if (!S.places) S.places = []; let ty = S.places.some((p) => p.ic === 'hotel') ? 'porte' : 'hotel';
  sheet(`<span class="kicker" style="color:var(--teal)">Nouveau lieu</span><h2 style="margin-top:6px">Enregistrer ta position</h2>
    <div class="ptypes">${PL_TYPES.map(([k, t]) => `<button data-t="${k}" class="${k === ty ? 'on' : ''}">${plIcon(k, 20)}<span>${t}</span></button>`).join('')}</div>
    <label class="flabel" style="margin-top:12px">Nom<input id="pnm" class="nomin" value="${esc(PL_TYPES.find(([k]) => k === ty)[1])}" maxlength="40"></label>
    <p class="muted" id="pacc" style="font-size:13px;margin:10px 0 0">${NAV.pos ? `Précision actuelle : ± ${Math.round(NAV.pos.acc)} m${NAV.pos.acc > 40 ? ' · attends quelques secondes à découvert pour plus de précision' : ''}` : 'Recherche de ta position…'}</p>
    <button class="act primary" id="psv">${CHECK}<span style="flex:1">Enregistrer ici</span></button>`, (p) => {
    p.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { ty = b.dataset.t; p.querySelectorAll('[data-t]').forEach((x) => x.classList.toggle('on', x === b)); const nm = p.querySelector('#pnm'); if (PL_TYPES.some(([, t]) => t === nm.value) || !nm.value) nm.value = PL_TYPES.find(([k]) => k === ty)[1]; }));
    p.querySelector('#psv').onclick = async () => {
      const pos = NAV.pos || (await getPos().catch(() => null)); if (!pos) { toast('Position pas encore trouvée, réessaie dans quelques secondes'); return; }
      const pl = { id: 'p' + Date.now(), n: p.querySelector('#pnm').value.trim() || 'Mon lieu', ic: ty, lat: pos.lat, lng: pos.lng, acc: Math.round(pos.acc || 0), t: Date.now() };
      S.places = [pl, ...S.places]; if (!S.lostRef) S.lostRef = pl.id; placesChanged(); closeSheet(); toast(`« ${pl.n} » enregistré`); if (done) done(pl);
    };
  });
}
function placeEditSheet(pl, done) {
  sheet(`<h2>${esc(pl.n)}</h2><p class="muted" style="font-size:13px">Enregistré le ${new Date(pl.t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}${pl.acc ? ` · précision ± ${pl.acc} m` : ''}</p>
    <label class="flabel">Renommer<input id="prn" class="nomin" value="${esc(pl.n)}" maxlength="40"></label>
    <button class="act" id="pup">${plIcon('rdv')}<span style="flex:1">Remplacer par ma position actuelle</span></button>
    <a class="act" href="${mapsUrl(pl)}" target="_blank" rel="noopener">${plIcon('rdv')}<span style="flex:1">Itinéraire dans Google Maps</span></a>
    <button class="act" id="pdel" style="color:#ff9c7a">Supprimer ce lieu</button>`, (p) => {
    p.querySelector('#prn').onchange = (e) => { pl.n = e.target.value.trim() || pl.n; placesChanged(); };
    p.querySelector('#pup').onclick = () => { if (!NAV.pos) { toast('Position pas encore trouvée'); return; } Object.assign(pl, { lat: NAV.pos.lat, lng: NAV.pos.lng, acc: Math.round(NAV.pos.acc), t: Date.now() }); placesChanged(); closeSheet(); toast('Position mise à jour'); if (done) done(); };
    p.querySelector('#pdel').onclick = (e) => { if (!e.currentTarget.dataset.ok) { e.currentTarget.dataset.ok = 1; e.currentTarget.textContent = 'Touche encore pour confirmer'; return; } S.places = S.places.filter((z) => z !== pl); if (S.lostRef === pl.id) S.lostRef = ''; placesChanged(); closeSheet(); if (done) done(); };
  });
}
function placesSheet(onPick) {
  if (!S.places) S.places = []; const P = [...S.places, ...PL_FIXED], pos = NAV.pos || store.get('pos', null);
  sheet(`<h2>Mes lieux</h2>
    <div class="plist2" style="margin-top:10px">${P.map((p) => { const d = pos ? geoDist(pos, p) : null; return `<div class="prow2"><button class="prow" data-pl="${p.id}"><span class="pnum" style="background:rgba(61,214,192,.16);color:var(--teal)">${plIcon(p.ic, 22)}</span><span class="pmid"><b>${esc(p.n)}</b><small>${d == null ? 'Touche pour être guidé' : d < 25 ? 'Tu y es' : `${fmtDist(d)} · vers ${cardinal(geoBear(pos, p))}${d < 6000 ? ` · ≈ ${Math.max(1, Math.round(d / 65))} min à pied` : ''}`}</small></span></button>${p.fixed ? '' : `<button class="plx" data-x="${p.id}" aria-label="Modifier">⋯</button>`}</div>`; }).join('')}</div>
    <button class="act primary" id="padd2">${plIcon('rdv')}<span style="flex:1">Enregistrer ma position ici</span></button>
    <button class="act" id="pshare"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span style="flex:1">Envoyer ma position à un proche</span></button>`, (pn) => {
    pn.querySelectorAll('[data-pl]').forEach((b) => (b.onclick = () => { const p = P.find((z) => z.id === b.dataset.pl); closeSheet(); if (p && onPick) onPick(p); }));
    pn.querySelectorAll('[data-x]').forEach((b) => (b.onclick = () => { const pl = S.places.find((z) => z.id === b.dataset.x); if (pl) placeEditSheet(pl, () => placesSheet(onPick)); }));
    pn.querySelector('#padd2').onclick = () => placeAddSheet(() => placesSheet(onPick));
    pn.querySelector('#pshare').onclick = async () => { const q = NAV.pos || (await getPos().catch(() => null)); if (!q) { toast('Position pas encore trouvée'); return; } const url = `https://maps.google.com/?q=${q.lat.toFixed(6)},${q.lng.toFixed(6)}`; try { if (navigator.share) await navigator.share({ title: 'Ma position', text: 'Je suis ici :', url }); else { await navigator.clipboard.writeText(`Je suis ici : ${url}`); toast('Lien de ta position copié'); } } catch {} };
  });
}
function lostSheet() {
  if (!S.places) S.places = []; let goal = S.lostGoal2 || 'mataf', ref = S.lostRef || '';
  sheet(`<span class="kicker" style="color:var(--teal)">Je suis perdu</span><h2 style="margin-top:6px">Où veux-tu aller ?</h2>
    <div class="lgrid">${LOST_GOALS.map(([k, t, s2, ic]) => `<button class="lg ${goal === k ? 'on' : ''}" data-g="${k}"><span class="lgi"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span><b>${t}</b><small>${s2}</small></button>`).join('')}</div>
    ${S.places.length ? `<div class="rrefs"><span>Mon repère :</span>${[['', 'Aucun'], ...S.places.map((p) => [p.id, p.n])].map(([id, n]) => `<button class="${ref === id ? 'on' : ''}" data-r="${id}">${esc(n)}</button>`).join('')}</div>` : ''}
    <button class="rshot" id="lgo"><span class="rsi"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span><span style="flex:1;min-width:0"><b>Prendre la photo</b><small>D’un panneau ou d’une porte : Nour te dit quoi faire</small></span></button>
    <input type="file" id="lfile" accept="image/*" capture="environment" hidden><div id="lres"></div>`, (pn) => {
    const q = (x) => pn.querySelector(x);
    pn.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { goal = b.dataset.g; S.lostGoal2 = goal; save(); pn.querySelectorAll('[data-g]').forEach((x) => x.classList.toggle('on', x === b)); }));
    pn.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { ref = b.dataset.r; S.lostRef = ref; save(); pn.querySelectorAll('[data-r]').forEach((x) => x.classList.toggle('on', x === b)); }));
    q('#lgo').onclick = () => { const out = q('#lres');
      if (!aiOK()) { out.innerHTML = `<div class="nwarn" style="margin-top:12px">Ajoute d’abord ta clé Claude dans les Réglages : c’est elle qui permet à Nour de lire la photo.</div>`; return; }
      if (!navigator.onLine) { out.innerHTML = `<div class="nwarn" style="margin-top:12px">Pas de connexion pour l’instant. La carte et « Mes lieux » marchent sans internet, et un agent de la mosquée peut t’aider.</div>`; return; }
      q('#lfile').click(); };
    q('#lfile').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return; const out = q('#lres');
      out.innerHTML = `<div class="lshot"><span class="ndots"><i></i><i></i><i></i></span> Nour regarde ta photo…</div>`; out.scrollIntoView({ block: 'nearest' });
      try {
        const url = await lostShrink(f); const g = LOST_GOALS.find((z) => z[0] === goal), rp = S.places.find((p) => p.id === ref);
        let ctx = `Mon objectif : ${g[1]} (${g[2]}).`;
        if (rp) ctx += ` Mon point de repère : « ${rp.n} »${NAV.pos ? `, à ${fmtDist(geoDist(NAV.pos, rp))} vers ${cardinal(geoBear(NAV.pos, rp))} d’après mon GPS (peu fiable sous les toits)` : ''}.`;
        const t = await callClaude(LOST_LOST_SYS(), [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: url.split(',')[1] } }, { type: 'text', text: ctx + ' Où suis-je et que dois-je faire ?' }], 600);
        out.innerHTML = `<div class="lshot"><img src="${url}" alt="Ta photo"><div class="lans">${aiHtml(t)}</div></div><button class="act" id="lagain">Reprendre une photo</button>`;
        q('#lagain').onclick = () => q('#lfile').click();
      } catch (err) { out.innerHTML = `<div class="nwarn" style="margin-top:12px">${esc(err.message || 'Réponse impossible')}. Demande à un agent de la mosquée.</div>`; }
      e.target.value = '';
    };
  });
}
function portOpen(what) { const pick = (p) => { if (P3.gl && P3.gl.pickPlace) P3.gl.pickPlace(p); else window.open(mapsUrl(p), '_blank'); }; if (what === 'lieux') placesSheet(pick); else if (what === 'add') placeAddSheet(); else if (what === 'perdu') lostSheet(); }
const LOST_LOST_SYS = () => LOST_SYS;

function lostFlow() { closeSheet(); if (document.getElementById('nour') && !document.getElementById('nour').hidden) closeNour(); location.hash = '#/porte?open=perdu'; }

function omraFaq(D) {
  sheet(`<span class="kicker" style="color:var(--teal)">Guide · imprévus</span><h2 style="margin-top:6px">Une question sur place ?</h2>
    <button class="lostbtn" id="lostgo"><span class="lsi"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span><span style="flex:1;min-width:0"><b>Je suis perdu</b><small>Prends une photo, Nour lit les panneaux et te guide</small></span></button>
    <div class="faq">${(D.faq || []).map((f, k) => `<details${k ? '' : ' open'}><summary>${esc(f.q)}</summary><p>${esc(f.r)}</p><span class="dref">${esc(f.s)}</span></details>`).join('')}</div>
    <p class="muted" style="font-size:12.5px;line-height:1.5;margin-top:12px">Réponses de savants reconnus, avec leur source. Pour un cas particulier, demande à un savant de confiance.</p>`, (p) => { p.querySelector('#lostgo').onclick = lostFlow; });
}
function madinaScene(stage) {
  const hl = stage === 'Rawdah' ? 'r' : stage === 'Salam' ? 's' : stage === 'Mosquée' ? 'm' : '';
  const umb = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})"><line x1="0" y1="0" x2="0" y2="-13" stroke="#cdbf9c" stroke-width="1.1"/><g class="mumb" style="animation-delay:${d}s"><path d="M-14 -21Q-5 -16 0 -13Q5 -16 14 -21Z" fill="#d6ccb2"/><ellipse cx="0" cy="-21" rx="14" ry="2.4" fill="url(#mU)"/><path d="M-7 -20.5L0 -13M7 -20.5L0 -13M0 -23.4V-13" stroke="#b9ab88" stroke-width=".35"/></g></g>`;
  const minaret = (x, top, w) => `<g><rect x="${x - w / 2}" y="${top}" width="${w}" height="${96 - top}" fill="url(#mM)"/><rect x="${x - w / 2 - 1.2}" y="${top + 14}" width="${w + 2.4}" height="2" rx="1" fill="#e9dcb8"/><rect x="${x - w / 2 - 1}" y="${top + 34}" width="${w + 2}" height="2" rx="1" fill="#e9dcb8"/><path d="M${x - w / 2} ${top}L${x} ${top - 9}L${x + w / 2} ${top}Z" fill="#2f9e5b"/><line x1="${x}" y1="${top - 9}" x2="${x}" y2="${top - 14}" stroke="#e8c26a" stroke-width="1"/><circle cx="${x}" cy="${top - 15}" r="1.3" fill="#e8c26a"/><circle class="mlit" cx="${x}" cy="${top + 8}" r="1.1" fill="#fff6d6"/></g>`;
  const arches = Array.from({ length: 13 }, (_, k) => { const x = 36 + k * 10; return `<path d="M${x} 94V84a4 4 0 0 1 8 0v10Z" fill="#5a4a2e" opacity=".55"/><path d="M${x + 1} 94V85a3 3 0 0 1 6 0v9Z" fill="${hl === 'm' && k === 6 ? '#ffe7a3' : hl === 'r' && k >= 6 && k <= 8 ? '#3dff8f' : '#2b2416'}" opacity="${(hl === 'm' && k === 6) || (hl === 'r' && k >= 6 && k <= 8) ? 1 : .55}" ${hl === 'r' && k >= 6 && k <= 8 ? 'class="mlit"' : ''}/>`; }).join('');
  const walk = (path, n, dur) => Array.from({ length: n }, (_, k) => `<circle r="1.5" fill="#fff"><animateMotion dur="${dur}s" begin="${-(k * dur) / n}s" repeatCount="indefinite" path="${path}"/></circle>`).join('');
  const tag = (x, y, t, c) => `<g class="mtag"> <rect x="${x - t.length * 2.3 - 6}" y="${y - 6.5}" width="${t.length * 4.6 + 12}" height="12" rx="6" fill="rgba(10,16,30,.82)" stroke="${c}" stroke-width=".7"/><text x="${x}" y="${y + 2}" text-anchor="middle" font-size="7" font-weight="700" fill="${c}" font-family="system-ui">${t}</text></g>`;
  return `<svg class="kaaba3d madina3d" viewBox="0 0 200 150" role="img" aria-label="La Mosquée du Prophète">
  <defs>
    <radialGradient id="mSky" cx=".5" cy=".45" r=".5"><stop offset="0" stop-color="#22406e" stop-opacity=".9"/><stop offset="1" stop-color="#0a1222" stop-opacity="0"/></radialGradient>
    <linearGradient id="mW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e6c8"/><stop offset="1" stop-color="#c9b78e"/></linearGradient>
    <linearGradient id="mM" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf4df"/><stop offset=".6" stop-color="#e3d4ad"/><stop offset="1" stop-color="#b9a679"/></linearGradient>
    <radialGradient id="mD" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7fe0a5"/><stop offset=".45" stop-color="#2fae62"/><stop offset="1" stop-color="#14663a"/></radialGradient>
    <linearGradient id="mF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f1e4"/><stop offset="1" stop-color="#d8ccb0"/></linearGradient>
    <linearGradient id="mU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6ddc8"/></linearGradient>
    <radialGradient id="mG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3dff8f" stop-opacity=".55"/><stop offset="1" stop-color="#3dff8f" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="100" cy="62" rx="100" ry="70" fill="url(#mSky)"/>
  ${[[18, 14], [44, 8], [160, 12], [182, 26], [120, 6], [74, 20]].map(([x, y], k) => `<circle class="mstar" style="animation-delay:${k * .7}s" cx="${x}" cy="${y}" r=".9" fill="#fff"/>`).join('')}
  <path d="M168 22a9 9 0 1 0 6 14a7 7 0 1 1 -6 -14z" fill="#e8c26a" opacity=".9"/>
  <path d="M30 97H170L198 146H2Z" fill="url(#mF)"/>
  ${[0, 1, 2, 3].map((k) => `<path d="M${30 - k * 7} ${97 + k * 12.25}H${170 + k * 7}" stroke="#bfb08c" stroke-width=".4" opacity=".6"/>`).join('')}
  ${[-3, -2, -1, 0, 1, 2, 3].map((k) => `<path d="M${100 + k * 20} 97L${100 + k * 28} 146" stroke="#bfb08c" stroke-width=".4" opacity=".6"/>`).join('')}
  ${minaret(24, 30, 7)}${minaret(176, 30, 7)}
  <rect x="32" y="66" width="136" height="30" fill="url(#mW)"/>
  <rect x="30" y="63" width="140" height="4" rx="1" fill="#e9dcb8"/>
  ${Array.from({ length: 34 }, (_, k) => `<rect x="${31 + k * 4.1}" y="60" width="2.4" height="3" fill="#e9dcb8"/>`).join('')}
  ${arches}
  <rect x="32" y="94" width="136" height="3" fill="#a8956a"/>
  ${minaret(64, 40, 5.5)}${minaret(136, 40, 5.5)}
  ${hl === 's' || hl === 'r' ? `<ellipse cx="122" cy="56" rx="30" ry="22" fill="url(#mG)" class="mpulse"/>` : ''}
  <rect x="108" y="54" width="28" height="10" fill="url(#mW)"/>
  <path d="M110 55Q110 34 122 30Q134 34 134 55Z" fill="url(#mD)"/>
  <path d="M114 50Q115 38 122 34" stroke="#bff5d3" stroke-width="1.2" fill="none" opacity=".55"/>
  <line x1="122" y1="30" x2="122" y2="22" stroke="#e8c26a" stroke-width="1.1"/><circle cx="122" cy="21" r="1.6" fill="#e8c26a"/><path d="M123.5 16.5a2.6 2.6 0 1 0 0 4a2 2 0 1 1 0 -4z" fill="#e8c26a"/>
  <path d="M84 63Q84 52 92 49Q100 52 100 63Z" fill="#d9cba5"/><path d="M90 49v-4" stroke="#e8c26a" stroke-width="1"/>
  ${hl === 'r' ? `<path d="M96 98L126 98L134 108L90 108Z" fill="#2fae62" opacity=".55"/>${walk('M90 140L106 100', 3, 3.5)}${tag(112, 124, 'Ar-Rawdah', '#7fe0a5')}` : ''}
  ${hl === 's' ? `<path d="M100 108H150" stroke="#e8c26a" stroke-width="1" stroke-dasharray="2 3" fill="none"/>${[118, 128, 138].map((x, k) => `<circle cx="${x}" cy="108" r="3.4" fill="#0a1222" stroke="#e8c26a" stroke-width=".9"/><text x="${x}" y="109.8" text-anchor="middle" font-size="5" font-weight="800" fill="#e8c26a" font-family="system-ui">${k + 1}</text>`).join('')}${walk('M96 108H154', 4, 6)}${tag(127, 126, 'Salam, puis un pas à droite', '#e8c26a')}` : ''}
  ${hl === 'm' ? `${walk('M100 150L100 98', 5, 4)}${tag(100, 128, 'Pied droit en entrant', '#3dd6c0')}` : ''}
  ${hl === '' ? `${umb(48, 116, 1.3, 0)}${umb(152, 116, 1.3, .2)}${umb(26, 142, 1.7, .4)}${umb(76, 142, 1.7, .6)}${umb(124, 142, 1.7, .8)}${umb(174, 142, 1.7, 1)}` : `${umb(22, 142, 1.5, 0)}${umb(178, 142, 1.5, .3)}`}
</svg>`;
}
function madinaMap(stage) {
  const P = { mosq: [104, 74], quba: [80, 124], baqi: [138, 70], uhud: [98, 26] }; const LB = { mosq: [0, 17, 'middle'], quba: [14, 3, 'start'], baqi: [12, 3, 'start'], uhud: [0, -14, 'middle'] };
  const tgt = stage === 'Quba' ? 'quba' : stage === 'Baqî‘' ? 'baqi' : stage === 'Uhud' ? 'uhud' : '';
  const info = { quba: ['Quba', '≈ 3 km au sud', '#3dd6c0'], baqi: ['Al-Baqî‘', 'Juste à l’est, ≈ 500 m', '#c98cff'], uhud: ['Uhud', '≈ 4 km au nord', '#e8a66a'] };
  const [mx, my] = P.mosq; let route = '';
  if (tgt) { const [tx, ty] = P[tgt]; const cx = (mx + tx) / 2 + (ty - my) * 0.18, cy = (my + ty) / 2 - (tx - mx) * 0.18; route = `<path d="M${mx} ${my}Q${cx} ${cy} ${tx} ${ty}" stroke="${info[tgt][2]}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-dasharray="4 5" class="mroute"/><circle r="2.4" fill="#fff"><animateMotion dur="3.2s" repeatCount="indefinite" path="M${mx} ${my}Q${cx} ${cy} ${tx} ${ty}"/></circle>`; }
  const pin = (k, label, body) => { const [x, y] = P[k]; const on = k === tgt; const c = on ? info[k][2] : '#7d8bb0'; return `<g opacity="${tgt && !on && k !== 'mosq' ? .55 : 1}">${on ? `<circle cx="${x}" cy="${y}" r="10" fill="${c}" opacity=".18" class="mpulse"/><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${c}" stroke-width="1" class="mring"/>` : ''}${body(x, y, c)} <text x="${x + LB[k][0]}" y="${y + LB[k][1]}" text-anchor="${LB[k][2]}" font-size="${on ? 8 : 6.5}" font-weight="800" fill="${on ? c : '#c7d0e6'}" font-family="system-ui">${label}</text></g>`; };
  const t = tgt ? info[tgt] : null;
  return `<svg class="kaaba3d madinamap" viewBox="0 0 200 150" role="img" aria-label="Plan de Médine">
  <defs><radialGradient id="gT" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#26324f"/><stop offset="1" stop-color="#0d1426" stop-opacity="0"/></radialGradient>
  <linearGradient id="gU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9965a"/><stop offset="1" stop-color="#7a4a2a"/></linearGradient>
  <radialGradient id="gD" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7fe0a5"/><stop offset="1" stop-color="#14663a"/></radialGradient></defs>
  <ellipse cx="104" cy="78" rx="98" ry="74" fill="url(#gT)"/>
  ${[22, 40, 60].map((r) => `<ellipse cx="104" cy="74" rx="${r * 1.35}" ry="${r}" fill="none" stroke="#3a4a72" stroke-width=".7" stroke-dasharray="1.5 3" opacity=".7"/>`).join('')}
  <path d="M104 74L104 4M104 74L190 74M104 74L22 74M104 74L60 146" stroke="#2c3a5c" stroke-width="1.1"/>
   <text x="194" y="12" text-anchor="end" font-size="7" font-weight="800" fill="#7d8bb0" font-family="system-ui">N ↑</text>
  ${route}
  ${pin('uhud', 'Uhud', (x, y, c) => `<path d="M${x - 34} ${y + 6}L${x - 18} ${y - 6}L${x - 8} ${y}L${x + 4} ${y - 10}L${x + 18} ${y - 2}L${x + 34} ${y + 6}Z" fill="url(#gU)" opacity=".95"/><path d="M${x - 18} ${y - 6}L${x - 12} ${y + 6}M${x + 4} ${y - 10}L${x + 8} ${y + 6}" stroke="#f2c08d" stroke-width=".6" opacity=".6"/>`)}
  ${pin('quba', 'Quba', (x, y, c) => `<rect x="${x - 9}" y="${y - 3}" width="18" height="7" fill="#efe6cf"/>${[-5, 0, 5].map((d) => `<path d="M${x + d - 2.6} ${y - 3}a2.6 2.6 0 0 1 5.2 0Z" fill="#fff"/>`).join('')}<rect x="${x + 9}" y="${y - 12}" width="2" height="16" fill="#efe6cf"/>`)}
  ${pin('baqi', 'Al-Baqî‘', (x, y, c) => `<rect x="${x - 8}" y="${y - 5}" width="16" height="10" rx="2" fill="none" stroke="${c}" stroke-width=".9"/>${[[-4, -2], [0, -2], [4, -2], [-4, 2], [0, 2], [4, 2]].map(([a, b]) => `<rect x="${x + a - .6}" y="${y + b - 1}" width="1.2" height="2" fill="${c}"/>`).join('')}`)}
  ${pin('mosq', 'Mosquée du Prophète ﷺ', (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#2fae62" opacity=".2"/><rect x="${x - 7}" y="${y - 1}" width="14" height="6" fill="#efe6cf"/><path d="M${x - 3.5} ${y - 1}Q${x - 3.5} ${y - 8} ${x} ${y - 9}Q${x + 3.5} ${y - 8} ${x + 3.5} ${y - 1}Z" fill="url(#gD)"/><rect x="${x - 9}" y="${y - 9}" width="1.6" height="14" fill="#efe6cf"/><rect x="${x + 7.4}" y="${y - 9}" width="1.6" height="14" fill="#efe6cf"/>`)}
  ${t ? `<g class="mtag"><rect x="4" y="128" width="${t[1].length * 4 + 16}" height="18" rx="9" fill="rgba(10,16,30,.85)" stroke="${t[2]}" stroke-width=".7"/><text x="12" y="139.5" font-size="7.2" font-weight="800" fill="${t[2]}" font-family="system-ui">${t[1]}</text></g>` : ''}
</svg>`;
}
function omraMap(st) {
  if (['Médine', 'Mosquée', 'Rawdah', 'Salam', 'Fin'].includes(st.st) && st.mz) return madinaScene(st.st);
  if (['Quba', 'Baqî‘', 'Uhud'].includes(st.st)) return madinaMap(st.st);
  if (st.st === 'Médine' || st.st === 'Mosquée' || st.st === 'Rawdah' || st.st === 'Salam') return madinaScene(st.st);
  if (st.dots && st.dots[0] === 't') {
    const t = st.t.startsWith('Ligne') ? 0 : st.t.startsWith('Côtés') ? 0.42 : 0.82; const tour = st.dots[1] || 1;
    const cx = 100, cy = 122, rx = 88, ry = 34; const P = (u) => { const th = ((90 - 360 * u) * Math.PI) / 180; return [cx + rx * Math.cos(th), cy + ry * Math.sin(th)]; };
    const [px, py] = P(t); const back = py < cy;
    const arc = (u0, u1) => { let d = ''; for (let k = 0; k <= 40; k++) { const [x, y] = P(u0 + ((u1 - u0) * k) / 40); d += `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } return d; };
    const ring = `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
    const walkers = [5.5, 7, 8.5, 6.2, 9.3, 7.7].map((d, k) => `<circle r="${k % 2 ? 1.6 : 2}" fill="#f5f1e6" opacity="${0.35 + (k % 3) * 0.15}"><animateMotion dur="${d}s" begin="-${k * 1.3}s" repeatCount="indefinite" path="${ring}"/></circle>`).join('');
    const dot = `<g class="kdot"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="11" fill="${PH_COL.Tawaf}" opacity=".25"><animate attributeName="r" values="8;14;8" dur="1.8s" repeatCount="indefinite"/></circle><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6.5" fill="${PH_COL.Tawaf}" stroke="#0a0f1c" stroke-width="2.4"/></g>`;
    return `<svg class="kaaba3d" viewBox="0 8 200 154" role="img" aria-label="Tour ${tour} sur 7, ta position autour de la Kaaba">
      <defs><radialGradient id="kfl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e9e4d6" stop-opacity=".22"/><stop offset=".7" stop-color="#c9c2ae" stop-opacity=".08"/><stop offset="1" stop-color="#c9c2ae" stop-opacity="0"/></radialGradient>
        <linearGradient id="kL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2d35"/><stop offset="1" stop-color="#101116"/></linearGradient>
        <linearGradient id="kR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1c22"/><stop offset="1" stop-color="#07080b"/></linearGradient>
        <linearGradient id="kT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3c46"/><stop offset="1" stop-color="#22242c"/></linearGradient>
        <linearGradient id="kG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8892f"/><stop offset=".5" stop-color="#f6dc95"/><stop offset="1" stop-color="#b8892f"/></linearGradient></defs>
      <ellipse cx="${cx}" cy="${cy}" rx="98" ry="44" fill="url(#kfl)"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#3dd6c0" stroke-opacity=".18" stroke-width="10"/>
      <ellipse cx="${cx}" cy="${cy}" rx="64" ry="24" fill="none" stroke="#f5f1e6" stroke-opacity=".08" stroke-dasharray="1 4"/>
      <path d="${arc(0, t)}" fill="none" stroke="${PH_COL.Tawaf}" stroke-width="4" stroke-linecap="round" opacity=".85"/>
      ${walkers}
      ${back ? dot : ''}
      <path d="M138 112Q184 94 120 74" fill="none" stroke="#e9e4d6" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="100" cy="128" rx="44" ry="9" fill="#000" opacity=".45"/>
      <path d="M100 56l36 15v44l-36 15z" fill="url(#kR)"/>
      <path d="M64 71l36-15v74l-36-15z" fill="url(#kL)"/>
      <path d="M64 71l36-15 36 15-36 15z" fill="url(#kT)"/>
      <path d="M64 71l36 15 36-15" fill="none" stroke="#fff" stroke-opacity=".08"/>
      <path d="M64 79l36 15v6l-36-15z" fill="url(#kG)" opacity=".95"/><path d="M100 94l36-15v6l-36 15z" fill="url(#kG)" opacity=".8"/>
      <path d="M64 81.5l36 15M100 96.5l36-15" stroke="#7a5a1c" stroke-width=".6" stroke-dasharray="2 1.5" opacity=".7"/>
      <path d="M105 104l9-3.8v15l-9 3.8z" fill="url(#kG)"/><path d="M106.5 105.5l6-2.5v11.5l-6 2.5z" fill="#7a5a1c" opacity=".6"/>
      <ellipse cx="100" cy="122" rx="3.2" ry="2.4" fill="#c9ccd6" stroke="#8d93a3" stroke-width=".8"/>
      <g transform="translate(132 130)"><path d="M-4 0v-7a4 4 0 0 1 8 0v7z" fill="url(#kG)" opacity=".85"/><rect x="-5" y="0" width="10" height="2" rx="1" fill="#b8892f"/></g>
      ${back ? '' : dot}
    </svg>`;
  }
  if ((st.dots && st.dots[0] === 's') || (st.st === "Sa'i" && !st.dots)) {
    const k = st.dots ? st.dots[1] : 0; const done = st.dots && st.dots[2] === 'd'; const onHill = st.t.startsWith('Sur');
    const toMarwa = k % 2 === 1; const SX = 40, MX = 182, FY = 112; let px, mode;
    if (!st.dots) { px = SX + 16; mode = 'approach'; }
    else if (done) { px = MX; mode = 'hill'; }
    else if (onHill) { px = toMarwa ? SX : MX; mode = 'hill'; }
    else { px = toMarwa ? SX + (MX - SX) * 0.46 : MX - (MX - SX) * 0.46; mode = 'walk'; }
    const py = mode === 'hill' ? FY - 22 : FY; const dst = toMarwa ? MX : SX;
    const col = '#c98cff';
    const arches = Array.from({ length: 9 }, (_, j) => { const x = 54 + j * 14.5; return `<path d="M${x} 78v-20a6 6 0 0 1 12 0v20" fill="#0d1424" stroke="#e8c26a" stroke-opacity=".22" stroke-width=".8"/>`; }).join('');
    const hill = (x, name, ar, near) => `<g><path d="M${x - 28} ${FY + 6}q4 -18 14 -24q6 -10 14 -4q10 2 14 12q6 6 14 16z" fill="url(#rk)" stroke="#2b241c" stroke-width=".8"/><path d="M${x - 14} ${FY - 14}q6 -6 10 -2M${x + 4} ${FY - 16}q5 2 7 8" stroke="#d9c9a8" stroke-opacity=".35" fill="none"/>
      <text x="${x}" y="${FY + 22}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${near ? '#f5f1e6' : '#9aa3b8'}" letter-spacing=".08em">${name}</text><text x="${x}" y="${FY + 33}" text-anchor="middle" font-size="10" fill="#9aa3b8" font-family="Quran,serif">${ar}</text></g>`;
    const dot = done ? `<g><circle cx="${px}" cy="${py}" r="12" fill="#2bb673" opacity=".25"><animate attributeName="r" values="9;15;9" dur="1.8s" repeatCount="indefinite"/></circle><circle cx="${px}" cy="${py}" r="8" fill="#2bb673" stroke="#0a0f1c" stroke-width="2.4"/><path d="M${px - 3.5} ${py}l2.5 2.6 4.6-5" stroke="#06130d" stroke-width="2" fill="none" stroke-linecap="round"/></g>`
      : `<g><circle cx="${px}" cy="${py}" r="11" fill="${col}" opacity=".25"><animate attributeName="r" values="8;14;8" dur="1.8s" repeatCount="indefinite"/></circle><circle cx="${px}" cy="${py}" r="6.5" fill="${col}" stroke="#0a0f1c" stroke-width="2.4"/></g>`;
    const trail = mode === 'walk' ? `<path d="M${toMarwa ? SX : MX} ${FY}L${px} ${FY}" stroke="#e8c26a" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M${px + (toMarwa ? 12 : -12)} ${FY}L${dst + (toMarwa ? -16 : 16)} ${FY}" stroke="${col}" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" opacity=".8"><animate attributeName="stroke-dashoffset" values="${toMarwa ? '22;0' : '0;22'}" dur="1s" repeatCount="indefinite"/></path><path d="M${dst + (toMarwa ? -16 : 16)} ${FY}l${toMarwa ? -6 : 6} -5v10z" fill="${col}"/>` : '';
    const label = !st.dots ? 'Vers Safa' : done ? 'Sa’i terminé' : mode === 'hill' ? `Sur ${toMarwa ? 'Safa' : 'Marwa'}` : `Trajet ${k} : ${toMarwa ? 'Safa → Marwa' : 'Marwa → Safa'}`;
    return `<svg class="kaaba3d sai3d" viewBox="0 18 220 136" role="img" aria-label="${label}">
      <defs><linearGradient id="rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8957a"/><stop offset="1" stop-color="#5a4d3c"/></linearGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d4c7" stop-opacity=".16"/><stop offset="1" stop-color="#d9d4c7" stop-opacity=".04"/></linearGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2bff9a" stop-opacity=".0"/><stop offset=".5" stop-color="#2bff9a" stop-opacity=".22"/><stop offset="1" stop-color="#2bff9a" stop-opacity=".0"/></linearGradient></defs>
      <path d="M44 48h132l6 30H38z" fill="#121a2e" stroke="#e8c26a" stroke-opacity=".15"/>${arches}
      <path d="M22 ${FY - 8}h176l14 ${18}H8z" fill="url(#fl)"/>
      <path d="M30 ${FY + 2}H190" stroke="#f5f1e6" stroke-opacity=".08" stroke-dasharray="2 4"/>
      <rect x="92" y="46" width="36" height="${FY - 30}" fill="url(#gl)"/>
      <rect x="92" y="46" width="2.5" height="12" rx="1" fill="#2bff9a" style="filter:drop-shadow(0 0 4px #2bff9a)"/><rect x="125.5" y="46" width="2.5" height="12" rx="1" fill="#2bff9a" style="filter:drop-shadow(0 0 4px #2bff9a)"/>
      <text x="110" y="${FY + 22}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#2bff9a" opacity=".85">LUMIÈRES VERTES</text>
      ${hill(SX, 'SAFA', 'الصفا', px < 110)}${hill(MX, 'MARWA', 'المروة', px >= 110)}
      ${trail}${dot}
    </svg>`;
  }
  return '';
}
async function viewOmra() {
  const D3 = await omraData();
  const po = store.get('omra.pos.o', 0), pt = store.get('omra.pos.t', 0);
  $('#view').innerHTML = `<section class="ohero"><div class="pat"></div><svg class="okaaba" viewBox="0 0 200 120" aria-hidden="true"><defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f3f"/><stop offset="1" stop-color="#0d1018"/></linearGradient><radialGradient id="kl" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#3dd6c0" stop-opacity=".35"/><stop offset="1" stop-color="#3dd6c0" stop-opacity="0"/></radialGradient></defs><ellipse cx="100" cy="98" rx="96" ry="22" fill="url(#kl)"/><ellipse cx="100" cy="100" rx="78" ry="14" fill="none" stroke="#3dd6c0" stroke-opacity=".35" stroke-dasharray="2 5"/><ellipse cx="100" cy="100" rx="58" ry="10" fill="none" stroke="#3dd6c0" stroke-opacity=".5" stroke-dasharray="2 4"/><path d="M70 42l30-8 30 8v52l-30 8-30-8z" fill="url(#kg)"/><path d="M100 34v68" stroke="#000" stroke-opacity=".35"/><path d="M70 52l30-8 30 8" fill="none" stroke="#e8c26a" stroke-width="3"/><path d="M70 42l30-8 30 8" fill="none" stroke="#e8c26a" stroke-opacity=".5"/><rect x="104" y="66" width="8" height="18" rx="1" fill="#e8c26a" opacity=".8"/></svg><span class="kicker" style="color:var(--gold)">Pas à pas</span><h1>Ma omra</h1><p>Une étape par écran. Tu n'as qu'à suivre le gros bouton.</p></section>
    <div class="list" style="margin-top:14px">
      <span class="osec">Avant de partir</span>
      <a class="srow" href="#/preparer"><span class="num"><span>▶</span></span><span class="mid"><b>Me préparer</b><small>Le parcours animé : vis ta omra avant de la vivre</small></span></a>
      <a class="srow" href="#/depart"><span class="num" style="color:#5ab0ff;background:rgba(90,176,255,.14)"><span>${CHECK}</span></span><span class="mid"><b>Avant le départ</b><small>La checklist : papiers, ihram, fauteuil, Nour prêt</small></span></a>
      <span class="osec">Pendant</span>
      <a class="cta" style="margin:0" href="#/omra/run?m=o"><span class="play">${I.play.replace('currentColor', '#e8c26a')}</span><span style="flex:1"><b style="display:block;font-size:17px;font-weight:800">${po ? 'Reprendre ma omra' : 'Commencer ma omra'}</b><span style="font-size:13px;font-weight:600">${po ? `${esc(D3.o[po].st)} · ${esc(D3.o[po].k)}` : 'Du départ à la coupe des cheveux'}</span></span></a>
      <a class="srow" href="#/omra/run?m=t"><span class="num" style="color:var(--gold);background:rgba(232,194,106,.14)"><span>7</span></span><span class="mid"><b>Tawaf hors omra</b><small>${pt ? `Reprendre : ${esc(D3.t[pt].k)}` : 'Tawaf surérogatoire, 7 tours puis 2 rak\'at'}</small></span></a>
      <a class="srow" href="#/omra/run?m=m"><span class="num"><span>${plIcon('porte', 20)}</span></span><span class="mid"><b>Ma visite à Médine</b><small>${store.get('omra.pos.m', 0) ? `Reprendre : ${esc(D3.m[store.get('omra.pos.m', 0)].t)}` : 'Mosquée du Prophète ﷺ, Rawdah, salam, Quba, Baqî‘'}</small></span></a>
      <span class="osec">Sur place, à tout moment</span>
      <a class="srow" href="#/porte"><span class="num"><span>${plIcon('rdv', 20)}</span></span><span class="mid"><b>Me repérer</b><small>Carte 3D : portes, mes lieux, mon groupe, guidage</small></span></a>
      <a class="srow" href="#/groupe"><span class="num" style="color:#ff8fb1;background:rgba(255,143,177,.14)"><span style="font-size:18px">👥</span></span><span class="mid"><b>Mon groupe</b><small>Rendez-vous, se retrouver dans la foule</small></span></a>
      
      
      
      ${po || pt ? '<button class="ghost" id="oreset">Recommencer depuis le début</button>' : ''}
    </div>
    <p class="muted" style="font-size:12.5px;line-height:1.5;padding:14px 20px 0">Basé sur le Coran et la Sunna authentique. Chaque formule indique sa source. Pense à garder l'écran allumé : l'appli le fait pendant le pas-à-pas.</p>`;
  const r = $('#oreset'); if (r) r.onclick = () => { if (r.dataset.ok) { store.set('omra.pos.o', 0); store.set('omra.pos.t', 0); viewOmra(); } else { r.dataset.ok = 1; r.textContent = 'Touche encore pour confirmer'; } };
}
async function viewOmraRun(m) {
  const D3 = await omraData(); const seq = D3[m] || D3.o; const key = `omra.pos.${m}`;
  const qi = +(new URLSearchParams(location.hash.split('?')[1] || '').get('i') || NaN); if (Number.isFinite(qi)) store.set(key, qi);
  let i = Math.min(store.get(key, 0), seq.length - 1);
  document.body.classList.add('reading'); keepAwake(true);
  const tawOff = (s) => (/Côté 4/.test(s.t) ? 270 : /Côtés/.test(s.t) ? 30 : 0);
  const goTo = (j, msg, pat) => { if (j < 0 || j >= seq.length || j === i) return; i = j; store.set(key, i); store.set('omra.at', Date.now()); store.set('omra.m', m); stopAudio(); buzz(pat); if (msg) toast(msg); draw(); window.scrollTo(0, 0); };
  const findT = (tour, part) => seq.findIndex((x) => x.dots && x.dots[0] === 't' && x.dots[1] === tour && x.dots[2] === 'c' && tawOff(x) === part);
  const onHead = (hd, d) => {
    const st = seq[i]; if (!st.dots) return;
    if (st.dots[0] === 't') {
      if (st.dots[2] !== 'c') { autoStop(); return; }
      AUTO.prog -= d; // sens inverse des aiguilles d'une montre : le cap diminue
      if (AUTO.prog < 0) AUTO.prog = 0;
      const tour = st.dots[1]; const lbl = $('#oautol'); if (lbl) { const tx = `Tour ${tour} · ${Math.min(100, Math.round(AUTO.prog / 3.6))} %`; if (lbl.textContent !== tx) lbl.textContent = tx; }
      if (AUTO.prog >= 350) {
        AUTO.prog -= 360; if (AUTO.prog < 0) AUTO.prog = 0;
        if (tour >= 7) { const j = seq.findIndex((x) => x.dots && x.dots[0] === 't' && x.dots[2] === 'd'); autoStop(); goTo(j, '7 tours : tawaf terminé. Vérifie : en cas de doute, retiens le plus petit nombre.', [60, 80, 60, 80, 200]); return; }
        goTo(findT(tour + 1, 0), `Tour ${tour} terminé · tour ${tour + 1}`, [80, 60, 80]); return;
      }
      const part = AUTO.prog >= 270 ? 270 : AUTO.prog >= 30 ? 30 : 0;
      if (part !== tawOff(st)) { const j = findT(tour, part); if (j > i) goTo(j, '', 15); }
      return;
    }
    if (st.dots[0] === 's') {
      if (!/→/.test(st.t)) return; // sur Ṣafâ ou Marwa : on attend que tu repartes
      const el = (Date.now() - AUTO.t0) / 1000; AUTO.buf.push(hd); if (AUTO.buf.length > 40) AUTO.buf.shift();
      if (AUTO.ref == null && el > 15 && AUTO.buf.length >= 20) { const sx = AUTO.buf.reduce((s, x) => s + Math.sin((x * Math.PI) / 180), 0), cx = AUTO.buf.reduce((s, x) => s + Math.cos((x * Math.PI) / 180), 0); AUTO.ref = ((Math.atan2(sx, cx) * 180) / Math.PI + 360) % 360; }
      const lbl = $('#oautol'); if (lbl && Date.now() - AUTO.ui > 600) { AUTO.ui = Date.now(); lbl.textContent = AUTO.ref == null ? 'Je prends ta direction…' : `Trajet ${st.dots[1]} en cours`; }
      if (AUTO.ref == null) return;
      if (Math.abs(angD(AUTO.ref, hd)) > 135) { if (!AUTO.flip) AUTO.flip = Date.now(); } else AUTO.flip = 0;
      if (AUTO.flip && Date.now() - AUTO.flip > 6000 && el > 60) {
        AUTO.ref = null; AUTO.buf = []; AUTO.flip = 0;
        const n = st.dots[1]; const end = /→ Marwa/.test(st.t) ? 'Marwa' : 'Ṣafâ';
        if (n >= 7) { const j = seq.findIndex((x) => x.dots && x.dots[0] === 's' && x.dots[2] === 'd'); autoStop(); goTo(j, '7 trajets : sa’i terminé à Marwa.', [60, 80, 60, 80, 200]); return; }
        goTo(i + 1, `Trajet ${n} terminé : tu es à ${end}`, [80, 60, 80]); AUTO.t0 = Date.now();
      }
    }
  };
  const draw = () => {
    if (seq[i] && seq[i].dots && seq[i].dots[2] === 'c' && m !== 'm') { location.replace(`#/rite?m=${m}`); return; }
    const st = seq[i]; const col = PH_COL[st.st] || 'var(--gold)'; const fm = st.fm; const PHX = m === 'm' ? MPHASES : PHASES; const phIdx = PHX.indexOf(st.st);
    const prog = m !== 't' ? PHX.map((p, k) => `<i style="background:${k < phIdx ? 'var(--gold)' : k === phIdx ? `linear-gradient(90deg,var(--gold) ${Math.round(100 * (seq.slice(0, i + 1).filter((x) => x.st === p).length / Math.max(1, seq.filter((x) => x.st === p).length)))}%,#24304d 0)` : '#24304d'}"></i>`).join('') : `<i style="background:linear-gradient(90deg,var(--gold) ${Math.round((100 * (i + 1)) / seq.length)}%,#24304d 0);grid-column:1/-1"></i>`;
    const dots = st.dots ? `<div class="odots">${Array.from({ length: 7 }, (_, k) => `<span class="${k + 1 < st.dots[1] || (st.dots[2] === 'd') ? 'ok' : k + 1 === st.dots[1] ? 'cur' : ''}" style="--c:${col}"></span>`).join('')}</div>` : '';
    const map = omraMap(st);
    $('#view').innerHTML = `
      <div class="otop"><a class="icon-btn" href="#/omra" aria-label="Fermer">${I.close}</a><div class="oprog" style="grid-template-columns:repeat(${m !== 't' ? PHX.length : 1},minmax(0,1fr))">${prog}</div>
        <button class="icon-btn" id="ofaq" aria-label="Imprévus et questions" style="font:800 19px system-ui;color:var(--teal)">?</button>
        </div>
      <div class="ohead ${map ? 'otaw' : ''}">${map ? `<div class="omap">${map}</div>` : ''}${st.dots && st.dots[2] === 'c' ? `<div class="obtns">${st.dots[0] === 't' ? `<a class="kbbtn" href="#/kaaba">${IC.compass}<span>Me situer</span></a>` : ''}<button class="kbbtn autob ${AUTO.on ? 'on' : ''}" id="oauto">${AUTO.on ? '<i class="adot"></i><span id="oautol">Compte auto…</span>' : `${IC.compass}<span>Compter tout seul</span>`}</button></div>` : st.st === 'Tawaf' ? `<a class="kbbtn" href="#/kaaba">${IC.compass}<span>Me situer autour de la Kaaba</span></a>` : ''}<div style="flex:1;min-width:0"><span class="kicker" style="color:${col}">${esc(st.st)} · ${esc(st.k)}</span>${dots}</div></div>
      <div class="obody${st.lib ? ' haslibf' : ''}">
        <h1 class="otitle">${esc(st.t)}</h1>
        ${st.l && st.l.length && !st.dots ? `<ul class="olines">${st.l.filter((x) => !x.startsWith('♿') || S.acc).map((x) => `<li>${esc(x.replace(/^♿\s*/, ''))}</li>`).join('')}</ul>` : ''}
        ${fm && fm.seg ? `<div class="ofm oprm" style="--c:${col}" id="oprm"><div class="ofm-top"><span class="kicker" id="oprk">Dis</span>${dvSeg()}${fm.au || fm.aup ? `<button class="oplay" id="oplay" aria-label="Écouter">${I.play}</button>` : ''}</div><div id="oprb"></div><div class="oprft"><span class="oprd" id="oprd"></span><button class="oprall" id="oprall">Tout le texte</button></div><span class="dref">${esc(fm.src || '')}</span></div>` : ''}
        ${fm && !fm.seg ? `<div class="ofm" style="--c:${col}"><div class="ofm-top"><span class="kicker">${st.l && /^Aucune formule/.test(st.l[0]) ? 'Si tu veux' : 'Dis'}</span>${fm.ar ? dvSeg() : ''}${fm.au || fm.aup ? `<button class="oplay" id="oplay" aria-label="Écouter">${I.play}</button>` : ''}</div>
          ${fm.ar ? `<div class="ar" lang="ar" style="font-size:26px">${esc(fm.ar)}</div>` : ''}
          <div class="oph">${esc(fm.ph)}</div><div class="ofr">${esc(fm.fr)}</div>
          ${fm.n ? `<p class="dnote" style="margin-top:4px">${esc(fm.n)}</p>` : ''}<span class="dref">${esc(fm.src || '')}</span></div>` : ''}
        ${st.l && st.l.length && st.dots ? `<ul class="olines">${st.l.filter((x) => !x.startsWith('♿') || S.acc).map((x) => `<li>${esc(x.replace(/^♿\s*/, ''))}</li>`).join('')}</ul>` : ''}
        ${st.go ? `<a class="ogo" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.go[1])}" target="_blank" rel="noopener"><span class="olico">${plIcon('rdv', 20)}</span><span style="flex:1;min-width:0"><b>${esc(st.go[0])}</b><small>Itinéraire dans Google Maps</small></span><span class="olgo">${I.back.replace('M15 5l-7 7 7 7', 'M9 5l7 7-7 7')}</span></a>` : ''}
        ${st.sub ? `<div class="ofm sub"><span class="kicker" style="color:var(--mute)">Puis</span><div class="oph" style="font-size:19px">${esc(st.sub.ph)}</div><span class="dref">${esc(st.sub.src || '')}</span></div>` : ''}
      </div>
      ${st.lib ? `<a class="olibf" href="#/continu?b=${encodeURIComponent(location.hash)}"><span class="olico">${I.play}</span><span style="flex:1;min-width:0"><small>Mes douas en continu</small><b>${S.contI ? `Reprendre à la doua ${S.contI + 1}` : 'Commencer mes douas'}</b></span><span class="olgo">›</span></a>` : ''}
      <div class="odock"><button class="oback" id="oback" aria-label="Étape précédente" ${i ? '' : 'disabled'}>${I.back}</button>
        <button class="onext" id="onext" style="--c:${col}"><span class="onx"><b>${esc(st.end ? 'Terminer' : st.next || 'Étape suivante')}</b>${!st.end && seq[i + 1] ? `<small>Ensuite : ${esc(seq[i + 1].t)}</small>` : ''}</span><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
    $('#ofaq').onclick = () => omraFaq(D3);
    $('#oback').onclick = () => { if (i) { i--; store.set(key, i); stopAudio(); draw(); window.scrollTo(0, 0); } };
    $('#onext').onclick = () => {
      stopAudio(); try { navigator.vibrate && navigator.vibrate(12); } catch {}
      if (st.end || i >= seq.length - 1) { store.set(key, 0); keepAwake(false); toast(m === 'o' ? 'Omra accomplie, qu’Allah l’accepte' : m === 'm' ? 'Visite accomplie, qu’Allah l’accepte' : 'Tawaf terminé, qu’Allah l’accepte'); location.hash = '#/omra'; return; }
      i++; store.set(key, i); store.set('omra.at', Date.now()); store.set('omra.m', m); if (AUTO.on) { AUTO.t0 = Date.now(); AUTO.ref = null; AUTO.buf = []; AUTO.flip = 0; if (seq[i].dots && seq[i].dots[0] === 't') AUTO.prog = tawOff(seq[i]); } draw(); window.scrollTo(0, 0);
    };
    const ob = $('#oauto'); if (ob) ob.onclick = () => {
      if (AUTO.on) { autoStop(); draw(); toast('Compte automatique arrêté'); return; }
      autoStart(onHead).then((ok) => { if (!ok) return; AUTO.prog = tawOff(seq[i]); AUTO.t0 = Date.now(); AUTO.ref = null; AUTO.buf = []; draw();
        toast(seq[i].dots[0] === 't' ? 'Tiens le téléphone devant toi, à plat : chaque tour fait vibrer' : 'Tiens le téléphone devant toi, à plat : chaque arrivée fait vibrer'); });
    };
    const pl = $('#oplay'); if (pl) pl.onclick = () => D.play(fm.aup || `audio/g/${fm.au}.mp3`, pl);
    const pm = $('#oprm'); if (pm) {
      const PR = (window.__PR && window.__PR.i === i) ? window.__PR : (window.__PR = { i, r: 0, k: 0, done: false, all: false });
      const dest = /Marwa/.test(st.t) ? 'Ṣafâ' : 'Marwa';
      const rend = () => {
        const b = $('#oprb'), kk = $('#oprk'), dd = $('#oprd'); if (!b) return;
        if (PR.all) { kk.textContent = 'Dis'; b.innerHTML = `<div class="ar" lang="ar" style="font-size:24px">${esc(fm.ar)}</div><div class="oph">${esc(fm.ph)}</div><div class="ofr">${esc(fm.fr)}</div>`; dd.textContent = ''; $('#oprall').textContent = 'Phrase par phrase'; return; }
        $('#oprall').textContent = 'Tout le texte';
        if (PR.done) { kk.textContent = 'Terminé'; b.innerHTML = `<div class="oprdua done"><b>C’est fait, qu’Allah accepte</b><small>Tu peux repartir vers ${dest}.</small></div>`; dd.innerHTML = ''; $('#onext')?.classList.add('pulse'); return; }
        kk.textContent = `${PR.r ? PR.r + 1 + 'e' : '1re'} fois sur 3` + (PR.k < 3 ? ` · ${PR.k + 1}/3` : '');
        b.innerHTML = PR.k < 3 ? `<div class="ar" lang="ar" style="font-size:30px;line-height:1.9">${esc(fm.seg[PR.k].ar)}</div><div class="oph big">${esc(fm.seg[PR.k].ph)}</div><div class="ofr">${esc(fm.seg[PR.k].fr)}</div>`
          : `<div class="oprdua"><b>Maintenant, tes douas</b><small>Mains levées, avec tes mots. Touche la carte quand tu as fini.</small></div>`;
        dd.innerHTML = Array.from({ length: 3 }, (_, r) => `<i class="${r < PR.r ? 'd' : r === PR.r ? 'n' : ''}"></i>`).join('') + '<em>Touche la carte pour la suite</em>';
      };
      pm.onclick = (e) => {
        if (e.target.closest('button,.dvseg')) return;
        if (PR.all || PR.done) return;
        PR.k++; if (PR.k > 3) { PR.k = 0; PR.r++; buzz([40, 40, 40]); } else buzz(10);
        if (PR.r > 2) { PR.done = true; buzz([80, 60, 160]); }
        rend(); pm.scrollIntoView({ block: 'nearest' });
      };
      $('#oprall').onclick = () => { PR.all = !PR.all; rend(); };
      rend();
    }
  };
  draw();
}
async function omraLib() {
  const H = await hisn(); const P2 = await perso();
  const quran = H.chap.get(1001).i.slice(0, 30).map((id) => H.byId.get(id));
  sheet(`<h2>Mes douas</h2>${P2.map((p) => `<div class="hsrc"><b style="display:block;margin-bottom:4px">${esc(p.t)}</b><p style="margin:0">${nl2(p.x)}</p></div>`).join('')}
    <h2 style="margin-top:18px">Douas du Coran</h2><div class="olibq showall">${quran.map((it) => duaCard(it, { kicker: '' })).join('')}</div>`, (pn) => { bindCards(pn); applyShow(); });
}

/* ---------- Mode tawaf / sa'i : un seul écran, un seul bouton, tes douas au centre ---------- */
async function viewRite(m) {
  const D3 = await omraData(); const seq = D3[m] || D3.o; const key = `omra.pos.${m}`;
  const L = await contList(); if (S.contI == null || S.contI >= L.length) S.contI = 0;
  document.body.classList.add('reading'); keepAwake(true);
  let i = Math.min(store.get(key, 0), seq.length - 1); let flash = null; let reps = 0;
  const isC = (x) => x && x.dots && x.dots[2] === 'c';
  const tawOff = (s) => (/Côté 4/.test(s.t) ? 270 : /Côtés/.test(s.t) ? 30 : 0);
  const set = (j) => { i = j; store.set(key, i); store.set('omra.at', Date.now()); store.set('omra.m', m); };
  const leave = (j) => { set(j); autoStop(); AUTO.rite = false; location.replace(`#/omra/run?m=${m}`); };
  const fmCard = (fm, big) => fm ? `<div class="rfm ofm ${big ? 'big' : ''}"><div class="ofm-top"><span class="kicker">Dis</span>${fm.ar ? dvSeg() : ''}${fm.au || fm.aup ? `<button class="oplay" id="rplay" aria-label="Écouter">${I.play}</button>` : ''}</div>
    ${fm.ar ? `<div class="ar" lang="ar">${esc(fm.ar)}</div>` : ''}<div class="oph">${esc(fm.ph)}</div><div class="ofr">${esc(fm.fr)}</div><span class="dref">${esc(fm.src || '')}</span></div>` : '';
  const duaHtml = () => { if (!L.length) return `<div class="empty">Choisis tes douas dans « Douas en continu ».</div>`; const x = L[S.contI];
    return `<div class="rdua"><div class="rduak"><span class="kicker">${esc(x.src)}</span><span class="rdun"><button class="rdl" id="rdl" aria-label="Choisir une doua"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>${S.contI + 1} / ${L.length}</button></span></div>${x.p ? `<h2>${esc(x.p.t || 'Ma doua')}</h2><p class="contfr big">${nl2(x.p.x)}</p>` : duaCard(x.it, { kicker: '' })}<p class="rtap">Touche à droite : doua suivante · à gauche : précédente</p></div>`; };
  const ring = (n, col) => { const R = 34, C = 2 * Math.PI * R, g = 6, seg = C / 7; return `<svg viewBox="0 0 84 84" class="rring" aria-hidden="true">${Array.from({ length: 7 }, (_, k) => `<circle cx="42" cy="42" r="${R}" fill="none" stroke="${k + 1 < n ? col : k + 1 === n ? '#fff' : 'rgba(255,255,255,.14)'}" stroke-width="${k + 1 === n ? 7 : 6}" stroke-linecap="round" stroke-dasharray="${(seg - g).toFixed(2)} ${(C - seg + g).toFixed(2)}" stroke-dashoffset="${(-k * seg + C / 4).toFixed(2)}"/>`).join('')}</svg>`; };
  const draw = () => {
    const st = seq[i]; if (!isC(st)) { leave(i); return; }
    const kind = st.dots[0]; const n = st.dots[1]; const col = kind === 't' ? '#e8c26a' : '#c98cff';
    gAutoSt(kind === 't' ? 'tawaf' : 'sai', `${kind === 't' ? 'tour' : 'trajet'} ${n} sur 7`);
    let phase, label, center, btn, hint = '';
    if (kind === 't') {
      const part = tawOff(st);
      if (part === 0 && n === 1 && !flash) { phase = 'start'; label = 'Commence sur la ligne verte'; center = fmCard(st.fm, true); btn = ['C’est parti', 'Tour 1 · douas libres']; hint = 'Main droite levée vers la Pierre noire, sans t’arrêter.'; }
      else if (part === 0) { set(seq.findIndex((x) => isC(x) && x.dots[0] === 't' && x.dots[1] === n && tawOff(x) === 30)); draw(); return; }
      else if (part === 30) { phase = 'walk'; label = 'Douas libres jusqu’au coin yéménite'; hint = 'Le coin yéménite : le dernier coin avant la Pierre noire, côté tour de l’horloge.'; center = duaHtml(); btn = ['J’arrive au coin yéménite', 'Rabbanâ âtinâ']; }
      else { phase = 'yem'; label = 'Du coin yéménite à la Pierre noire'; hint = 'Touche le coin si c’est facile, sans l’embrasser. Sinon, continue sans geste.'; center = fmCard(st.fm, true); btn = n < 7 ? ['Pierre noire', `Allâhou akbar · tour ${n + 1}`] : ['Pierre noire', 'Fin du 7e tour']; }
    } else {
      const stop = !st.lib;
      const to = /→\s*Marwa/.test(st.t) ? 'Marwa' : 'Ṣafâ'; const here = /Marwa/.test(st.t) ? 'Marwa' : 'Ṣafâ';
      if (stop) { phase = 'stop'; label = `Sur ${here} · face à la Kaaba, mains levées`; center = fmCard(st.fm, true); btn = reps < 3 ? [`Fait · ${reps + 1} sur 3`, reps ? 'Encore : le dhikr puis tes douas' : 'Touche après le dhikr et tes douas'] : [`Je repars vers ${here === 'Ṣafâ' ? 'Marwa' : 'Ṣafâ'}`, 'C’est fait, qu’Allah accepte']; }
      else { phase = 'walk'; label = `Douas libres jusqu’à ${to}`; hint = S.acc ? 'Lumières vertes : avec le fauteuil, garde ton pas.' : 'Entre les lumières vertes : hommes, accélérez si c’est sans risque.'; center = (st.fm ? `<details class="rgl"><summary><span class="rgli"></span><span><b>Si tu veux, en marchant</b><small>${esc(st.fm.ph.split(',')[0])}…</small></span><em>›</em></summary><div class="rglb"><div class="ar" lang="ar">${esc(st.fm.ar || '')}</div><div class="oph">${esc(st.fm.ph)}</div><div class="ofr">${esc(st.fm.fr)}</div><span class="dref">${esc(st.fm.src || '')}</span></div></details>` : '') + duaHtml(); const nx = seq[i + 1]; btn = isC(nx) ? [`J’arrive à ${to}`, 'Le dhikr s’affiche en grand'] : [`J’arrive à ${to}`, 'Fin du sa’i']; }
    }
    document.body.classList.toggle('sunmode', !!S.sun);
    $('#view').innerHTML = `<div class="rite ${S.sun ? 'sun' : ''}" style="--c:${col}">
      <div class="rstick"><div class="rtop"><a class="icon-btn" href="#/omra" aria-label="Fermer">${I.close}</a><b class="rtt">${kind === 't' ? 'Tawaf' : 'Sa’i'}</b>
        ${kind === 't' ? `<button class="icon-btn rauto" id="rauto" aria-pressed="${!!(AUTO.on && AUTO.rite)}" aria-label="Compter les tours tout seul">${IC.compass}</button>` : ''}<button class="icon-btn rsun" id="rsun" aria-pressed="${!!S.sun}" aria-label="Mode soleil : contraste fort"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg></button><button class="icon-btn" id="rhelp" aria-label="Aide" style="font:800 19px system-ui;color:var(--teal)">?</button></div>
      <div class="rtwh"><div class="rmap">${omraMap(st)}<span class="rbadge"><b>${n}</b><small>/7</small></span></div><div class="rlab"><span class="rsegs">${Array.from({ length: 7 }, (_, k) => `<i class="${k + 1 < n ? 'd' : k + 1 === n ? 'n' : ''}"></i>`).join('')}</span><b>${label}</b>${hint ? `<small>${hint}</small>` : ''}${phase === 'stop' && reps < 3 ? `<button class="rskip" id="rskip">Repartir maintenant ›</button>` : ''}</div></div></div>
      <div class="rcenter" id="rc">${flash || center}</div>
      <div class="odock rdock"><button class="oback" id="rback" aria-label="Revenir en arrière">${I.back}</button><button class="onext ${phase === 'stop' && reps >= 3 ? 'pulse' : ''}${phase === 'stop' && reps < 3 ? ' rcount' : ''}" id="rnext" style="--c:${col}"><span class="onx"><b>${btn[0]}</b><small>${btn[1]}</small></span><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div></div>`;
    bindCards($('#view')); applyDv();
    const pl = $('#rplay'); const fmP = flash ? null : (phase === 'start' || phase === 'yem' || phase === 'stop') ? st.fm : null; if (pl && fmP) pl.onclick = () => D.play(fmP.aup || `audio/g/${fmP.au}.mp3`, pl);
    $('#rhelp').onclick = () => sheet(`<span class="kicker" style="color:var(--gold)">${esc(st.t)}</span><h2 style="margin:4px 0 10px">À savoir</h2>${st.l && st.l.length ? `<ul class="olines">${st.l.filter((x) => !x.startsWith('♿') || S.acc).map((x) => `<li>${esc(x.replace(/^♿\s*/, ''))}</li>`).join('')}</ul>` : ''}
      ${kind === 't' ? `<a class="act" href="#/kaaba">${IC.compass}<span style="flex:1">Me situer autour de la Kaaba</span></a>` : ''}${kind === 's' && st.lib && st.fm ? `<div class="ofm" style="margin-top:10px"><span class="kicker">Si tu veux, en marchant</span><div class="oph">${esc(st.fm.ph)}</div><div class="ofr">${esc(st.fm.fr)}</div><span class="dref">${esc(st.fm.src || '')}</span></div>` : ''}
      <button class="act" id="rimp">${I.chk}<span style="flex:1">Imprévus et questions</span></button><a class="act" href="#/continu?b=${encodeURIComponent('#/rite?m=' + m)}">${I.play}<span style="flex:1">Choisir mes douas</span></a>`, (pn) => { pn.querySelector('#rimp').onclick = () => omraFaq(D3); });
    const rk = $('#rskip'); if (rk) rk.onclick = () => { reps = 3; next(); };
    $('#rnext').onclick = () => next();
    $('#rsun').onclick = () => { S.sun = !S.sun; save(); buzz(10); toast(S.sun ? 'Mode soleil : contraste fort' : 'Mode sombre'); draw(); };
    const dl = $('#rdl'); if (dl) dl.onclick = (e) => { e.stopPropagation(); const tl = (y) => (y.p ? y.p.t || y.p.x : y.it.t || y.it.fr || '').replace(/\s+/g, ' ').slice(0, 80);
      sheet(`<h2 style="margin:0 0 10px">Choisir une doua</h2><label class="search">${I.search}<input id="rdq" type="search" placeholder="Chercher : parents, pardon, santé…" autocomplete="off"></label>
        <div class="clist" style="margin-top:8px">${L.map((y, k) => `<button class="cli ${k === S.contI ? 'cur' : ''}" data-k="${k}"><span class="cln">${k + 1}</span><span class="clt">${esc(tl(y))}<small style="display:block;color:var(--mute);font-size:11.5px">${esc(y.src)}</small></span></button>`).join('')}</div>`, (pn) => {
        pn.querySelectorAll('[data-k]').forEach((x) => (x.onclick = () => { stopAudio(); S.contI = +x.dataset.k; save(); closeSheet(); buzz(10); draw(); window.scrollTo(0, 0); }));
        pn.querySelector('#rdq').oninput = (ev) => { const v = norm2(ev.target.value); pn.querySelectorAll('.cli').forEach((x) => (x.hidden = v && !norm2(x.textContent).includes(v))); };
        setTimeout(() => pn.querySelector('.cli.cur')?.scrollIntoView({ block: 'center' }), 60); }); };
    $('#rback').onclick = () => { stopAudio(); flash = null; reps = 0; let j = i - 1; if (kind === 't' && tawOff(seq[j] || {}) === 0 && seq[j].dots && seq[j].dots[1] > 1) j--; if (!isC(seq[j])) { leave(Math.max(0, j)); return; } set(j); buzz(8); draw(); };
    // douas : toucher à droite / à gauche
    const dz = $('#rc .rdua'); if (dz && L.length) {
      let pd = null;
      dz.addEventListener('pointerdown', (e) => { pd = { x: e.clientX, y: e.clientY, t: Date.now() }; });
      dz.addEventListener('pointerup', (e) => { if (!pd) return; const q = pd; pd = null; if (Math.hypot(e.clientX - q.x, e.clientY - q.y) > 12 || Date.now() - q.t > 450) return; if (e.target.closest('button,a,input,.dvseg,[data-act]')) return;
        const fwd = e.clientX > innerWidth * 0.4; stopAudio(); S.contI = (S.contI + (fwd ? 1 : -1) + L.length) % L.length; save(); buzz(8); const fx = document.createElement('i'); fx.className = 'ctapfx ' + (fwd ? 'r' : 'l'); document.body.appendChild(fx); setTimeout(() => fx.remove(), 400); $('#rc').innerHTML = duaHtml(); bindCards($('#rc')); applyDv(); window.scrollTo(0, 0); draw(); });
    }
    const ra = $('#rauto'); if (ra) ra.onclick = () => {
      if (AUTO.on && AUTO.rite) { autoStop(); AUTO.rite = false; ra.setAttribute('aria-pressed', 'false'); toast('Comptage automatique arrêté'); return; }
      autoStart((hd, d) => {
        if (route.name !== 'rite') { autoStop(); AUTO.rite = false; return; }
        AUTO.prog -= d; if (AUTO.prog < 0) AUTO.prog = 0; const cur = seq[i]; if (!isC(cur)) return; const p = tawOff(cur);
        if (p === 30 && AUTO.prog >= 270) next(true);
        if (p === 270 && AUTO.prog >= 350) { AUTO.prog -= 360; if (AUTO.prog < 0) AUTO.prog = 0; next(true); }
      }).then((ok) => { if (ok) { AUTO.rite = true; AUTO.prog = tawOff(seq[i]) === 270 ? 270 : 30; ra.setAttribute('aria-pressed', 'true'); toastSpeak('Comptage automatique. Garde le téléphone à plat devant toi.'); } });
    };
  };
  const next = (auto) => {
    const st = seq[i]; stopAudio(); const kind = st.dots[0]; const n = st.dots[1];
    if (kind === 't') {
      const p = tawOff(st);
      if (p === 0) { set(i + 1); buzz(30); draw(); return; }
      if (p === 30) { set(i + 1); buzz([60, 40, 60]); draw(); window.scrollTo(0, 0); return; }
      // Pierre noire
      if (n >= 7) { const j = seq.findIndex((x, k) => k > i && x.dots && x.dots[2] === 'd'); buzz([80, 60, 80, 60, 200]); toast('7 tours : tawaf terminé'); gAutoSt('dispo', ''); leave(j); return; }
      const lv = seq.findIndex((x) => isC(x) && x.dots[0] === 't' && x.dots[1] === n + 1 && tawOff(x) === 0);
      const fm = seq[lv].fm; buzz([80, 60, 80]);
      flash = `<div class="rflash"><span class="kicker">Pierre noire · tour ${n + 1}</span>${fmCard(fm, true)}</div>`;
      set(seq.findIndex((x) => isC(x) && x.dots[0] === 't' && x.dots[1] === n + 1 && tawOff(x) === 30)); draw();
      clearTimeout(viewRite.t); viewRite.t = setTimeout(() => { flash = null; if (route.name === 'rite') draw(); }, 3500);
      return;
    }
    // sa'i
    if (!st.lib && reps < 3) { reps++; buzz(reps >= 3 ? [80, 60, 160] : 30); draw(); return; }
    const nx = seq[i + 1]; reps = 0; buzz(st.lib ? [60, 40, 60] : 20);
    if (!isC(nx)) { toast('Sa’i terminé, qu’Allah l’accepte'); gAutoSt('dispo', ''); leave(i + 1); return; }
    set(i + 1); draw(); window.scrollTo(0, 0);
  };
  draw();
}

/* ---------- douas en continu (tawaf, sa'i, nuit) ---------- */
const CONT_SRC = [['perso', 'Mes douas'], ['fav', 'Favoris'], ['1001', 'Douas du Coran'], ['1002', 'Grandes douas de la Sunna'], ['1003', 'Paroles de dhikr']];
async function contList() {
  const H = await hisn(); const P2 = await perso(); const sel = S.contSrc || ['perso', 'fav', '1001', '1002'];
  const out = []; const seen = new Set();
  for (const k of sel) {
    if (k === 'perso') P2.forEach((p) => out.push({ p, src: 'Mes douas' }));
    else if (k === 'fav') S.favs.forEach((id) => { const it = H.byId.get(id); if (it && !seen.has(id)) { seen.add(id); out.push({ it, src: 'Favori · ' + H.chap.get(it.c).t }); } });
    else { const c = H.chap.get(+k); if (c) c.i.forEach((id) => { if (!seen.has(id)) { seen.add(id); out.push({ it: H.byId.get(id), src: c.t }); } }); }
  }
  return out;
}
/* Télécommande tawaf / sa'i depuis les douas en continu : avancer sans quitter ses douas */
async function contOmra(back) {
  const mm = /#\/omra\/run\?(?:.*&)?m=([ot])/.exec(back || ''); if (!mm) return null;
  const m = mm[1]; const D3 = await omraData(); const seq = D3[m]; const key = `omra.pos.${m}`;
  const i = Math.min(store.get(key, 0), seq.length - 1); const st = seq[i];
  if (!st || !st.dots || st.dots[2] !== 'c') return null;
  // étapes « repères » jusqu'à la prochaine étape de douas libres
  const s0 = st.lib ? i + 1 : i; let j = -1; const cps = [];
  for (let k = s0; k < seq.length; k++) { const x = seq[k]; if (x.lib && k > i) { j = k; break; } if (!x.dots) break; cps.push(k); if (x.dots[2] === 'd') break; }
  return { m, seq, key, i, st, cps, j, kind: st.dots[0] };
}
function contOmraBar(o) {
  if (!o || !o.cps.length) return '';
  const nx = o.seq[o.cps[0]]; const n = o.st.dots[1]; const lbl = o.kind === 't' ? `Tour ${n} / 7` : `Trajet ${n} / 7`;
  return `<div class="ctaw"><div class="ctawl"><span class="kicker">${o.kind === 't' ? 'Tawaf' : 'Sa’i'}</span><b>${lbl}</b><span class="ctawd">${Array.from({ length: 7 }, (_, k) => `<i class="${k + 1 < n ? 'd' : k + 1 === n ? 'n' : ''}"></i>`).join('')}</span></div>
    ${o.kind === 't' ? `<button class="ctawa" id="ctawa" aria-pressed="${!!(AUTO.on && AUTO.cont)}" aria-label="Compter les tours tout seul (boussole)"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor"/></svg><small>Auto</small></button>` : ''}
    <button class="ctawb" id="ctawb"><small>J’y suis</small><b>${esc(nx.t.replace(/^Côté 4\s*:\s*/, 'Coin yéménite · '))}</b><span class="ctawgo">›</span></button></div>`;
}
function contOmraRun(o, onDone) {
  let k = 0;
  const show = () => {
    const x = o.seq[o.cps[k]]; const fm = x.fm; const last = k >= o.cps.length - 1; const nx = last ? null : o.seq[o.cps[k + 1]];
    const tour = x.dots ? x.dots[1] : ''; const done = x.dots && x.dots[2] === 'd';
    const btn = nx ? `<small>Ensuite</small><b>${esc(nx.t)}${nx.dots && nx.dots[1] !== tour ? ` · ${o.kind === 't' ? 'tour' : 'trajet'} ${nx.dots[1]}` : ''}</b>` : done || o.j < 0 ? '<b>Terminer et continuer la omra</b>' : '<small>C’est fait</small><b>Reprendre mes douas</b>';
    sheet(`<div class="cofs"><span class="kicker" style="color:var(--gold)">${o.kind === 't' ? 'Tawaf' : 'Sa’i'}${tour ? ` · ${o.kind === 't' ? 'tour' : 'trajet'} ${tour} sur 7` : ''}</span><h2>${esc(x.t)}</h2>
      ${fm ? `<div class="ofm" style="--c:var(--gold)"><div class="ofm-top"><span class="kicker">Dis</span>${fm.ar ? dvSeg() : ''}${fm.au || fm.aup ? `<button class="oplay" id="coplay" aria-label="Écouter">${I.play}</button>` : ''}</div>
        ${fm.ar ? `<div class="ar" lang="ar" style="font-size:26px">${esc(fm.ar)}</div>` : ''}<div class="oph">${esc(fm.ph)}</div><div class="ofr">${esc(fm.fr)}</div>${fm.n ? `<p class="dnote" style="margin-top:4px">${esc(fm.n)}</p>` : ''}<span class="dref">${esc(fm.src || '')}</span></div>`
        : x.l && x.l.length ? `<ul class="olines">${x.l.filter((y) => !y.startsWith('♿') || S.acc).map((y) => `<li>${esc(y.replace(/^♿\s*/, ''))}</li>`).join('')}</ul>` : ''}
      <button class="onext cofn" id="cofn" style="--c:var(--gold)"><span class="onx">${btn}</span><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div>`, (pn) => {
      const pl = pn.querySelector('#coplay'); if (pl) pl.onclick = () => D.play(fm.aup || `audio/g/${fm.au}.mp3`, pl);
      pn.querySelector('#cofn').onclick = () => {
        stopAudio(); buzz(nx && nx.dots && nx.dots[1] !== tour ? [80, 60, 80] : 15);
        if (nx) { k++; store.set(o.key, o.cps[k]); show(); return; }
        const to = done || o.j < 0 ? o.cps[k] + (done ? 0 : 1) : o.j;
        store.set(o.key, Math.min(to, o.seq.length - 1)); store.set('omra.at', Date.now()); store.set('omra.m', o.m); closeSheet();
        if (done || o.j < 0) { location.hash = `#/omra/run?m=${o.m}`; return; }
        toast(`${o.kind === 't' ? 'Tour' : 'Trajet'} ${o.seq[o.j].dots[1]} · tes douas reprennent ici`); onDone();
      };
    });
    store.set(o.key, o.cps[k]); store.set('omra.at', Date.now());
  };
  show();
}
async function viewContinu(back) {
  const L = await contList(); keepAwake(true); let OM = await contOmra(back);
  const view = $('#view'); document.body.classList.add('reading');
  if (S.contI == null || S.contI >= L.length) S.contI = 0;
  const draw = () => {
    if (!L.length) { view.innerHTML = `<div class="otop"><a class="icon-btn" href="${back}" aria-label="Retour">${I.back}</a><b style="flex:1">Douas en continu</b></div><div class="empty" style="margin-top:40px">Choisis au moins une source avec le bouton ⚙︎.</div>`; return; }
    const x = L[S.contI]; const n = L.length;
    const card = x.p ? `<article class="contcard"><span class="kicker" style="color:var(--gold)">${esc(x.src)}</span><h2>${esc(x.p.t || 'Ma doua')}</h2><p class="contfr big">${nl2(x.p.x)}</p></article>`
      : `<div class="contcard showall"><span class="kicker" style="color:var(--purple)">${esc(x.src)}</span>${duaCard(x.it, { kicker: '' })}</div>`;
    view.innerHTML = `<div class="otop"><a class="icon-btn" href="${back}" aria-label="Retour">${I.back}</a><button class="ctitle" id="clist" aria-label="Voir la liste des douas"><b>Douas en continu</b><small>${esc(x.src)}</small></button><button class="icon-btn" id="csrc" aria-label="Choisir les sources">${I.gear}</button></div>
      <div class="contbar"><i style="width:${(100 * (S.contI + 1)) / n}%"></i></div>
      <div class="cnav"><span>Doua <b>${S.contI + 1}</b> sur ${n}</span>${S.contI ? `<button id="ctop"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>Revenir au début</button>` : ''}<button id="clist2"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>Choisir</button></div>
      <div class="contwrap ${OM && OM.cps.length ? 'hastaw' : ''}" id="cw">${card}</div>${contOmraBar(OM)}
      <div class="odock"><button class="oback" id="cprev" aria-label="Doua précédente">${I.back}</button><button class="onext" id="cnext" style="--c:var(--gold)">${S.contI + 1 < n ? 'Suivante' : 'Recommencer'}<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
    bindCards(view); applyShow();
    const go2 = (d) => { stopAudio(); S.contI = (S.contI + d + n) % n; save(); if (S.contI === 0 && d > 0) toast('Tour complet, on recommence'); draw(); view.scrollTo?.(0, 0); window.scrollTo(0, 0); try { navigator.vibrate && navigator.vibrate(8); } catch {} };
    $('#cnext').onclick = () => go2(1); $('#cprev').onclick = () => go2(-1);
    const cw = $('#cw'); const tb = $('#ctawb'); if (tb) tb.onclick = () => contOmraRun(OM, async () => { OM = await contOmra(back); draw(); });
    const ta = $('#ctawa'); if (ta) ta.onclick = () => {
      if (AUTO.on && AUTO.cont) { autoStop(); AUTO.cont = false; ta.setAttribute('aria-pressed', 'false'); toast('Comptage automatique arrêté'); return; }
      const keep = AUTO.on; const cb = (hd, d) => {
        if (route.name !== 'continu') { autoStop(); AUTO.cont = false; return; }
        AUTO.prog -= d; if (AUTO.prog < 0) AUTO.prog = 0;
        const open = () => document.querySelector('#sheet:not([hidden]) .cofs');
        if (!AUTO.f270 && AUTO.prog >= 270) { AUTO.f270 = true; buzz([60, 40, 60]); if (!open()) $('#ctawb')?.click(); }
        if (AUTO.prog >= 350) {
          AUTO.prog -= 360; if (AUTO.prog < 0) AUTO.prog = 0; AUTO.f270 = false; buzz([80, 60, 80, 60, 80]);
          const go = () => { const b = document.querySelector('#sheet:not([hidden]) #cofn'); if (b) b.click(); };
          if (!open()) { $('#ctawb')?.click(); setTimeout(go, 250); } else go();
          clearTimeout(AUTO.rt); AUTO.rt = setTimeout(() => { const b = document.querySelector('#sheet:not([hidden]) #cofn'); if (b && /Reprendre/.test(b.textContent)) b.click(); }, 7000);
        }
      };
      const on = () => { AUTO.cont = true; AUTO.f270 = false; ta.setAttribute('aria-pressed', 'true'); toastSpeak('Comptage automatique. Garde le téléphone à plat devant toi.'); };
      if (keep) { AUTO.cb = cb; on(); return; }
      autoStart(cb).then((ok) => { if (ok) { AUTO.prog = 30; on(); } });
    };
    // toucher n'importe où : droite = suivante, gauche = précédente
    let pd = null;
    cw.addEventListener('pointerdown', (e) => { pd = { x: e.clientX, y: e.clientY, t: Date.now() }; });
    cw.addEventListener('pointerup', (e) => {
      if (!pd) return; const q = pd; pd = null;
      if (Math.hypot(e.clientX - q.x, e.clientY - q.y) > 12 || Date.now() - q.t > 450) return;
      if (e.target.closest('button,a,input,label,.dvseg,[data-act]')) return;
      if (String(getSelection && getSelection()).length) return;
      const fwd = e.clientX > innerWidth * 0.4; const fx = document.createElement('i'); fx.className = 'ctapfx ' + (fwd ? 'r' : 'l'); document.body.appendChild(fx); setTimeout(() => fx.remove(), 400);
      go2(fwd ? 1 : -1);
    });
    if (!S.tapTip) { S.tapTip = 1; save(); setTimeout(() => { if (route.name === 'continu') toast('Astuce : touche l’écran à droite pour la doua suivante, à gauche pour revenir'); }, 900); }
    const jump = (k) => { stopAudio(); S.contI = k; save(); closeSheet(); draw(); window.scrollTo(0, 0); };
    const ct = $('#ctop'); if (ct) ct.onclick = () => { jump(0); toast('Retour au début'); try { navigator.vibrate && navigator.vibrate(12); } catch {} };
    $('#clist2').onclick = () => $('#clist').click();
    $('#clist').onclick = () => {
      const groups = []; L.forEach((y, k) => { const g = groups[groups.length - 1]; if (!g || g.src !== y.src) groups.push({ src: y.src, items: [[y, k]] }); else g.items.push([y, k]); });
      const tl = (y) => (y.p ? y.p.t || y.p.x : y.it.t || y.it.fr || '').replace(/\s+/g, ' ').slice(0, 80);
      sheet(`<h2 style="margin:0 0 10px">Aller à une doua</h2>
        <div class="cltop"><button class="act primary" id="clstart">${I.play}<span style="flex:1">Recommencer au début</span></button>
        <label class="search" style="margin-top:8px">${I.search}<input id="clq" type="search" placeholder="Chercher dans la liste" autocomplete="off"></label></div>
        <div class="clist">${groups.map((g) => `<div class="clg"><button class="clgh" data-k="${g.items[0][1]}"><span>${esc(g.src)}</span><small>${g.items.length} · commencer ici ›</small></button>
          ${g.items.map(([y, k]) => `<button class="cli ${k === S.contI ? 'cur' : ''} ${k < S.contI ? 'done' : ''}" data-k="${k}"><span class="cln">${k + 1}</span><span class="clt">${esc(tl(y))}</span></button>`).join('')}</div>`).join('')}</div>`, (p) => {
        p.querySelector('#clstart').onclick = () => jump(0);
        p.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => jump(+b.dataset.k)));
        p.querySelector('#clq').oninput = (e) => { const v = norm2(e.target.value); p.querySelectorAll('.cli').forEach((b) => (b.hidden = v && !norm2(b.textContent).includes(v))); p.querySelectorAll('.clg').forEach((g) => (g.hidden = v && ![...g.querySelectorAll('.cli')].some((b) => !b.hidden))); };
        setTimeout(() => p.querySelector('.cli.cur')?.scrollIntoView({ block: 'center' }), 60);
      });
    };
    let sx = null;
    cw.ontouchstart = (e) => { sx = e.touches[0].clientX; }; cw.ontouchend = (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 70) go2(dx < 0 ? 1 : -1); };
    $('#csrc').onclick = () => {
      const sel = new Set(S.contSrc || ['perso', 'fav', '1001', '1002']);
      sheet(`<h2>Que veux-tu enchaîner ?</h2><p class="muted" style="font-size:14px;margin:4px 0 10px">Dans cet ordre, sans changer de page.</p>${CONT_SRC.map(([k, t]) => `<button class="act ctog" data-k="${k}" aria-pressed="${sel.has(k)}"><span class="cchk">${sel.has(k) ? '✓' : ''}</span><span style="flex:1">${t}</span></button>`).join('')}<button class="act primary" id="cok" style="background:var(--gold);color:#14120c">${CHECK} Valider</button>`, (p) => {
        p.querySelectorAll('.ctog').forEach((b) => (b.onclick = () => { const k = b.dataset.k; sel.has(k) ? sel.delete(k) : sel.add(k); b.setAttribute('aria-pressed', sel.has(k)); b.querySelector('.cchk').textContent = sel.has(k) ? '✓' : ''; }));
        p.querySelector('#cok').onclick = async () => { S.contSrc = CONT_SRC.map((z) => z[0]).filter((k) => sel.has(k)); S.contI = 0; save(); closeSheet(); viewContinu(back); };
      });
    };
  };
  draw();
}

/* ---------- roqya légiférée ---------- */
let ROQ = null;
async function roqya() { if (!ROQ) ROQ = await (await fetch('data/roqya.json')).json(); return ROQ; }
const srcBlock = (x) => `<div class="hsrc"><p>${esc(x.fr)}</p><span>${esc(x.r)}</span></div>`;
async function roqItemHtml(step) {
  if (step.q) { const parts = []; for (const [s, a1, a2] of step.q) { const v = await surah(s); for (let a = a1; a <= a2; a++) parts.push([...v[a - 1], a]); }
    return `<div class="dcard">${step.t && step.showT ? `<h3 class="dtitle">${esc(step.t)}</h3>` : ''}<div class="ar" lang="ar">${esc(parts.map((r) => r[0] + ' ' + arNum(r[r.length - 1])).join(' '))}</div><div class="ph">${nbh(parts.map((r) => r[1]).join(' · '))}</div><div class="fr">${esc(parts.map((r) => r[2]).join(' '))}</div>
      <div class="dfoot"><button class="dplay" data-q='${JSON.stringify(step.q)}' aria-label="Écouter">${I.play}</button><span class="dref">Coran ${step.q.map(([s, a1, a2]) => `${s}:${a1}${a2 !== a1 ? '-' + a2 : ''}`).join(', ')} · Alafasy</span></div></div>`; }
  if (step.hisn) { const H = await hisn(); return duaCard(H.byId.get(step.hisn), { kicker: '' }); }
  if (step.L) { const x = step.L; return `<div class="dcard">${x.t && step.showT ? `<h3 class="dtitle">${esc(x.t)}</h3>` : ''}${x.note ? `<p class="dnote">${esc(x.note)}</p>` : ''}<div class="ar" lang="ar">${esc(x.ar)}</div><div class="ph">${nbh(x.ph)}</div><div class="fr">${esc(x.fr)}</div><div class="dfoot">${x.au ? `<button class="dplay" data-au="${x.au}" aria-label="Écouter">${I.play}</button>` : '<span class="noau">Pas d’enregistrement : lis avec la phonétique</span>'}<span class="dref">${esc(x.ref)}</span></div></div>`; }
  return '';
}
function bindRoq(root) {
  root.querySelectorAll('.dplay[data-q]').forEach((b) => (b.onclick = () => { const l = []; for (const [s, a1, a2] of JSON.parse(b.dataset.q)) for (let a = a1; a <= a2; a++) l.push([s, a]); P.playList(l); }));
  root.querySelectorAll('.dplay[data-au]').forEach((b) => (b.onclick = () => D.play(b.dataset.au, b)));
  bindCards(root); applyShow();
}
const RQ_ICO = {"moi": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"15\" r=\"7\"/><path d=\"M10 41c1.5-8 7-12 14-12s12.5 4 14 12\"/><path d=\"M36 8l2 3 3 1-3 1-2 3-1-3-3-1 3-1z\" fill=\"currentColor\"/></svg>", "proche": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"17\" cy=\"15\" r=\"6\"/><circle cx=\"33\" cy=\"18\" r=\"5\"/><path d=\"M5 40c1-7 6-11 12-11s11 4 12 11\"/><path d=\"M27 33c1.5-2 3.5-3 6-3 5 0 9 3.5 10 10\"/></svg>", "enfant": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"18\" r=\"9\"/><path d=\"M20 17h.01M28 17h.01\" stroke-width=\"4\"/><path d=\"M20.5 22c2 1.6 5 1.6 7 0\"/><path d=\"M14 41c1.5-5 5.5-8 10-8s8.5 3 10 8\"/><path d=\"M24 9c0-3 2-5 5-5\"/></svg>", "douleur": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 42V24l-3-4V12a3 3 0 016 0v8M19 20V9a3 3 0 016 0v11M25 20V11a3 3 0 016 0v10M31 21v-6a3 3 0 016 0v13c0 8-5 14-12 14h-3\"/></svg>", "ayn": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z\"/><circle cx=\"24\" cy=\"24\" r=\"6\"/><path d=\"M9 9l30 30\"/></svg>", "sihr": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 5l15 6v11c0 10-7 18-15 21-8-3-15-11-15-21V11z\"/><path d=\"M17 24l5 5 9-10\"/></svg>", "peur": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M33 7a16 16 0 1 0 8 26A13 13 0 0 1 33 7z\"/><path d=\"M36 13l1.5 3 3 1.5-3 1.5L36 22l-1.5-3-3-1.5 3-1.5z\" fill=\"currentColor\"/></svg>"};
async function viewRoqya(p) {
  const R = await roqya(); const view = $('#view');
  if (p[1] === 'seance') {
    document.body.classList.add('reading'); let i = 0;
    const ck = new URLSearchParams(location.hash.split('?')[1] || '').get('c') || 'moi';
    const cfg = (R.configs || []).find((c) => c.k === ck) || { t: 'Sur moi', col: 'var(--teal)', steps: R.seance.map((_, k) => ({ ref: k })) };
    const STEPS = cfg.steps.map((x) => (x.ref != null ? { ...R.seance[x.ref], ...Object.fromEntries(Object.entries(x).filter(([k]) => k !== 'ref')) } : x));
    R.seanceCur = STEPS; const col = cfg.col || 'var(--teal)';
    const draw = async () => {
      const st = STEPS[i];
      view.innerHTML = `<div class="otop"><a class="icon-btn" href="#/roqya" aria-label="Fermer">${I.close}</a><div class="oprog" style="grid-template-columns:repeat(${STEPS.length},minmax(0,1fr))">${STEPS.map((_, k) => `<i style="background:${k < i ? col : k === i ? '#f5f1e6' : '#24304d'}"></i>`).join('')}</div><button class="icon-btn" id="rar" aria-label="Afficher l'arabe" style="font:700 23px system-ui,sans-serif;line-height:1;${S.ar ? `background:${col};color:#06201c` : ''}">ع</button></div>
        <div class="obody"><span class="kicker" style="color:${col}">Étape ${i + 1} sur ${STEPS.length}${st.n > 1 ? ` · ${st.n} fois` : ''}</span><h1 class="otitle">${esc(st.t)}</h1><span class="rcfg">${esc(cfg.t)}</span><p class="rhow">${esc(st.how || '')}</p>${st.link ? `<a class="act" href="${st.link[0]}" style="margin:0 0 10px">${I.play}${esc(st.link[1])}</a>` : ''}
          ${await roqItemHtml(st)}${(st.srcs || []).length ? `<details class="rsrc"><summary>La preuve</summary>${st.srcs.map(srcBlock).join('')}</details>` : ''}</div>
        <div class="odock"><button class="oback" id="oback" ${i ? '' : 'disabled'} aria-label="Étape précédente">${I.back}</button><button class="onext" id="onext" style="--c:${col}">${st.end ? 'Terminer la séance' : 'Fait, étape suivante'}<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
      bindRoq(view);
      $('#rar').onclick = () => { S.ar = !S.ar; save(); applyShow(); draw(); };
      $('#oback').onclick = () => { if (i) { i--; stopAudio(); draw(); window.scrollTo(0, 0); } };
      $('#onext').onclick = () => { stopAudio(); if (st.end) { toast('Qu’Allah t’accorde la guérison'); location.hash = '#/roqya'; return; } i++; draw(); window.scrollTo(0, 0); };
    };
    return draw();
  }
  const page = (title, sub, body) => { view.innerHTML = `<div class="top"><div style="display:flex;align-items:center;gap:10px"><a class="icon-btn" href="#/roqya" aria-label="Retour">${I.back}</a><div style="flex:1"><h1>${esc(title)}</h1><small class="muted">${esc(sub)}</small></div></div>${showSeg('var(--teal)')}</div><div class="list">${body}</div>`; bindRoq(view); bindSeg(view); };
  if (p[1] === 'ayn') { const items = await Promise.all(R.ayn.items.map((x) => roqItemHtml({ ...x, showT: true }))); return page('Mauvais œil', "« L'œil est une réalité »", `${R.ayn.srcs.map(srcBlock).join('')}<h3 class="rh">Prévenir</h3>${items.join('')}<h3 class="rh">Traiter</h3><a class="persocard" href="#/roqya/seance?c=ayn" style="margin:0"><span style="flex:1"><b>Séance guidée contre le mauvais œil</b><small>Al-Fâtiha, les protectrices, la roqya de Jibrîl…</small></span></a>`); }
  if (p[1] === 'sihr') { const items = await Promise.all(R.sihr.items.map((x) => roqItemHtml({ ...x, showT: true }))); return page('Sihr', 'Protection et remède', `${R.sihr.srcs.map(srcBlock).join('')}<p class="dnote">Le rempart quotidien : les adhkar du matin et du soir, Al-Baqara dans la maison, et la séance de roqya. Les versets ci-dessous ne sont pas cités dans un hadith pour la roqya : ce sont des versets du Coran que des savants, dont Ibn Bâz, recommandent de réciter contre la sorcellerie. Le Coran entier est guérison (17:82).</p>${items.join('')}`); }
  if (p[1] === 'versets') { let html = `<div class="rvnote"><b>À savoir</b><p>Le Prophète ﷺ n’a pas désigné ces versets précisément pour la roqya. La grande majorité des savants permet de les réciter, car tout le Coran est guérison. La séance guidée, elle, suit la Sunna mot pour mot.</p></div>`;
    for (const [g, items] of R.versets.groups) { html += `<h3 class="rh">${esc(g)}</h3>`; for (const [t, q] of items) html += await roqItemHtml({ t, q, showT: true }); }
    html = `<button class="rqplay" id="rqall"><span class="rqpi">${I.play}</span><span style="flex:1;text-align:left"><b>Tout écouter à la suite</b><small>Les ${R.versets.groups.reduce((n, g) => n + g[1].length, 0)} passages, récités par Alafasy</small></span></button>` + html;
    await page('Autres versets', 'Souvent récités, permis par les savants', html);
    const ra = $('#rqall'); if (ra) ra.onclick = () => { const l = []; for (const [, items] of R.versets.groups) for (const [, q] of items) for (const [s2, a1, a2] of q) for (let a = a1; a <= a2; a++) l.push([s2, a]); P.playList(l); toast('Lecture des versets'); };
    return; }
  if (p[1] === 'eviter') return page('À éviter', 'Ce qui contredit la roqya légiférée', `${R.eviter.map(srcBlock).join('')}<p class="dnote">Pas d'amulettes, de fils, de talismans, de formules incompréhensibles, ni de voyants ou de « guérisseurs » qui demandent ton nom ou celui de ta mère. La roqya n'est faite qu'avec le Coran, les noms d'Allah et les invocations connues.</p>`);
  view.innerHTML = `<section class="qhero2"><span class="kicker" style="color:#9fe7dc">Coran et Sunna authentique, rien d'autre</span><h1>Roqya légiférée</h1>
      <p style="margin:8px 0 0;color:#cfe9e4;font-size:14.5px">Choisis ta situation : je te guide étape par étape, avec la preuve de chaque geste.</p></section>
    <div class="list" style="margin-top:14px">
      <button class="rqplay" id="rqplay"><span class="rqpi">${I.play}</span><span style="flex:1;text-align:left"><b>Écouter la roqya du Coran</b><small>Al-Fâtiha, Âyat al-Koursî, fin d’Al-Baqara, les 3 protectrices ×3 · récitée par Alafasy</small></span></button>
      <div class="rcfgs">${(R.configs || []).map((c, ix) => `<a class="rcfgc${ix === 0 ? ' big' : ''}" href="#/roqya/seance?c=${c.k}" style="--c:${c.col}"><span class="rcill">${RQ_ICO[c.k] || ''}</span><span class="rctx"><b>${esc(c.t)}</b><small>${esc(c.sub)}</small></span><span class="rcpill">${c.steps.length} étapes</span></a>`).join('')}</div>
      <div class="card" style="padding:14px"><span class="kicker" style="color:var(--teal)">Les conditions</span><ol class="rcond"><li>Avec les paroles d'Allah, Ses noms et attributs, ou des invocations connues.</li><li>Dans une langue compréhensible, sans rien d'obscur.</li><li>Le cœur sait que seul Allah guérit : la roqya n'est qu'une cause.</li></ol><details class="rsrc"><summary>La preuve</summary>${R.cond.map(srcBlock).join('')}</details></div>
      <div class="secgrid" style="padding:0">
        <a class="sec" href="#/roqya/ayn" style="--c:#e8c26a"><span class="sico">${SEC_ICON.protec}</span><b>Mauvais œil</b><small>Prévenir et traiter</small></a>
        <a class="sec" href="#/roqya/sihr" style="--c:#c98cff"><span class="sico">${SEC_ICON.coran}</span><b>Sihr</b><small>Protection et remède</small></a>
        <a class="sec" href="#/adhkar" style="--c:#2bb673"><span class="sico">${SEC_ICON.matsoir}</span><b>Bouclier du jour</b><small>Adhkar matin et soir</small></a>
        <a class="sec" href="#/roqya/eviter" style="--c:#ff8c78"><span class="sico">${SEC_ICON.malade}</span><b>À éviter</b><small>Amulettes, voyants…</small></a>
      </div>
      <a class="persocard" href="#/roqya/versets"><span class="sico" style="--c:var(--teal)">${SEC_ICON.coran}</span><span style="flex:1"><b>Autres versets souvent récités</b><small>Al-Baqara, Al-Hachr, Al-Jinn… permis par les savants</small></span><span class="chev">›</span></a>
      <p class="dnote" style="margin-top:4px">La roqya ne remplace pas le médecin : se soigner fait aussi partie de la Sunna. « Il n'y a pas de maladie qu'Allah ait créée sans qu'Il ait aussi créé son remède » (Al-Bukhârî n° 5678).</p>
    </div>`;
  { const rp = $('#rqplay'); if (rp) rp.onclick = () => { const l = []; const add = (s2, a1, a2) => { for (let a = a1; a <= a2; a++) l.push([s2, a]); }; add(1, 1, 7); add(2, 255, 255); add(2, 285, 286); for (let k = 0; k < 3; k++) { add(112, 1, 4); add(113, 1, 5); add(114, 1, 6); } P.playList(l); toast('Lecture de la roqya'); }; }
}

/* ---------- tasbih ---------- */
let TASL = null;
async function tasLib() { if (!TASL) TASL = await (await fetch('data/tasbih.json')).json(); return TASL; }
async function viewTasbih(key) {
  const lib = await tasLib(); if (!S.tasCustom) S.tasCustom = [];
  const all = [...lib, ...S.tasCustom.map((c) => ({ k: c.k, t: c.t, steps: [[c.t, c.fr || 'Ton dhikr', c.n]], custom: 1 }))];
  const view = $('#view'); const tday = () => store.get(`tas.total.${today()}`, 0);
  if (!key) {
    view.innerHTML = `<section class="tashero"><div style="display:flex;align-items:center;gap:10px"><b style="flex:1;font-size:26px">Tasbih</b><span class="tday">Aujourd'hui : ${tday()}</span></div><p style="margin:6px 0 0;color:#b9cfc4;font-size:14px">Choisis un dhikr. Chaque compteur cite sa source.</p></section>
      ${[['pardon', 'Demander pardon', all.filter((e) => e.g === 'pardon')], ['', 'Glorifier et invoquer', all.filter((e) => !e.g && !e.custom)], ['perso', 'Mes compteurs', all.filter((e) => e.custom)]].map(([gk, gt, L]) => `<h3 class="tash">${gt}</h3><div class="tasgrid">${L.map((e) => { const st = store.get(`tas.${e.k}`, { s: 0, c: 0 }); const n = e.steps.reduce((x, y) => x + y[2], 0); const td = store.get(`tas.d.${today()}.${e.k}`, 0); const tg = n || 100; return `<a class="tascard" href="#/tasbih/${e.k}" style="--c:${gk === 'pardon' ? '#c98cff' : gk === 'perso' ? '#ff8fb1' : '#2bb673'}"><span class="tcring" style="--p:${Math.min(1, td / tg)}">${td >= tg ? CHECK : IC.beads}</span><b>${esc(e.t)}</b><small>${e.steps.length > 1 ? `${e.steps.length} étapes · ${n}` : `× ${e.steps[0][2] || '∞'}`}${e.custom ? ' · perso' : ''}</small>${td ? `<i>${td} aujourd’hui</i>` : ''}</a>`; }).join('')}${gk === 'perso' ? `<button class="tascard add" id="tadd">${PLUS}<b>Mon compteur</b><small>Nom et objectif libres</small></button>` : ''}</div>`).join('')}`;
    $('#tadd').onclick = () => sheet(`<h2>Nouveau compteur</h2><label class="flabel">Nom<input id="cn" placeholder="Ex. : Soubhâna Llâh"></label><label class="flabel">Objectif<input id="cg" type="number" inputmode="numeric" value="33" min="0"></label>
        <div class="chips" style="margin:10px 0 0">${[33, 99, 100, 300, 1000].map((x) => `<a href="#" data-g="${x}">${x}</a>`).join('')}</div><button class="act primary" id="csave" style="background:var(--green);color:#06130d">${CHECK} Créer</button>`, (p) => {
      p.querySelectorAll('[data-g]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); p.querySelector('#cg').value = a.dataset.g; }));
      p.querySelector('#csave').onclick = () => { const t = p.querySelector('#cn').value.trim(); const n = +p.querySelector('#cg').value || 0; if (!t) { toast('Donne un nom'); return; } S.tasCustom.push({ k: 'c' + Date.now(), t, n }); save(); closeSheet(); viewTasbih(); };
    });
    return;
  }
  const T = all.find((e) => e.k === key); if (!T) { location.replace('#/tasbih'); return; }
  const st = Object.assign({ s: 0, c: 0, g: null }, store.get(`tas.${key}`, {}));
  const draw = () => {
    const step = T.steps[st.s]; const target = T.steps.length === 1 && st.g != null ? st.g : step[2]; const done = target && st.c >= target;
    view.innerHTML = `<div class="otop" style="background:transparent"><a class="icon-btn" href="#/tasbih" aria-label="Retour">${I.back}</a><b style="flex:1;font-size:17px">${esc(T.t)}</b><span class="tday">Aujourd'hui : ${tday()}</span></div>
      <div class="tasbody">
        ${T.steps.length > 1 ? `<span class="kicker" style="color:var(--green)">Étape ${st.s + 1} sur ${T.steps.length}</span>` : ''}
        <b class="tasph${step[0].length > 110 ? ' long' : ''}">${esc(step[0])}</b><span class="tasfr">${esc(step[1])}</span>
        <button class="tasbtn ${done ? 'full' : ''}" id="tasbtn" aria-label="Compter : ${st.c}${target ? ' sur ' + target : ''}"><span class="ring"></span><b>${st.c}</b><small>${target ? `sur ${target}` : 'touche pour compter'}</small></button>
        ${T.steps.length > 1 ? `<div class="tassteps">${T.steps.map((x, k) => `<span class="${k < st.s ? 'ok' : k === st.s ? 'cur' : ''}"><i style="--p:${k < st.s ? 1 : k === st.s && x[2] ? Math.min(1, st.c / x[2]) : 0}"></i>${esc(x[0].split(' ').slice(0, 2).join(' '))}</span>`).join('')}</div>`
          : `<div class="chips tgoal">${[33, 99, 100, 1000, 0].map((x) => `<a href="#" data-g="${x}" class="${target === x ? 'on' : ''}" style="--c:#2bb673">${x || '∞'}</a>`).join('')}</div>`}
        <div class="tasfoot">${T.hfr ? `<button class="dinfo" id="tinfo" aria-label="Source et récompense">i</button><span class="dref">${esc(T.src)}</span>` : `<span class="dref">${T.custom ? 'Compteur personnel' : ''}</span>`}
          ${T.custom ? '<button class="anav" id="tdel" aria-label="Supprimer ce compteur" style="width:52px">✕</button>' : ''}<button class="treset" id="treset" aria-label="Remettre à zéro"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>Remettre à 0</button></div>
      </div>`;
    $('#tasbtn').onclick = () => {
      if (target && st.c >= target) { if (st.s < T.steps.length - 1) { st.s++; st.c = 0; } else { st.s = 0; st.c = 0; toast('Terminé, qu’Allah l’accepte'); } store.set(`tas.${key}`, st); draw(); return; }
      st.c++; store.set(`tas.${key}`, st); store.set(`tas.total.${today()}`, tday() + 1); const dk = `tas.d.${today()}.${key}`; store.set(dk, store.get(dk, 0) + 1);
      const fin = target && st.c >= target;
      if (fin && st.s === T.steps.length - 1) { const ck = `tas.done.${today()}.${key}`; store.set(ck, store.get(ck, 0) + 1); if (T.hfr) setTimeout(() => sheet(`<div class="winbadge">${CHECK}</div><span class="kicker" style="color:var(--green)">Accompli · ${esc(T.t)}</span><h2 style="margin-top:4px">Ce que dit la Sunna</h2><div class="hsrc"><p>${esc(T.hfr)}</p><span>${esc(T.src)}</span></div><a class="act primary" href="#/" style="background:var(--green);color:#06130d;text-decoration:none">Voir ma journée</a>`), 500); } try { navigator.vibrate && navigator.vibrate(fin ? [40, 60, 40] : 10); } catch {}
      if (fin && st.s < T.steps.length - 1) { draw(); setTimeout(() => { if (st.c >= target) { st.s++; st.c = 0; store.set(`tas.${key}`, st); draw(); } }, 700); return; }
      draw();
    };
    view.querySelectorAll('.tgoal [data-g]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); st.g = +a.dataset.g; store.set(`tas.${key}`, st); draw(); }));
    $('#treset').onclick = () => { st.s = 0; st.c = 0; store.set(`tas.${key}`, st); draw(); };
    const td = $('#tdel'); if (td) td.onclick = () => { if (td.dataset.ok) { S.tasCustom = S.tasCustom.filter((c) => c.k !== key); save(); location.hash = '#/tasbih'; } else { td.dataset.ok = 1; toast('Touche encore pour supprimer'); } };
    const ti = $('#tinfo'); if (ti) ti.onclick = () => sheet(`<span class="kicker" style="color:var(--gold)">Source</span><h2 style="margin-top:4px">${esc(T.t)}</h2><div class="hsrc"><p>${esc(T.hfr)}</p><span>${esc(T.src)}</span></div>`);
  };
  draw();
}
/* ---------- boot ---------- */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const hadCtrl = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then((r) => { document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); }); }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadCtrl) return; if (!route.name || route.name === 'home') location.reload(); else { window.__nourUpdate = 1; if (!document.getElementById('updbar')) { document.body.insertAdjacentHTML('beforeend', '<button id="updbar">✨ Nouvelle version prête · toucher pour mettre à jour</button>'); document.getElementById('updbar').onclick = () => location.reload(); } } });
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeSheet(); closeNour(); } });
document.body.insertAdjacentHTML('beforeend', `<button id="nourfab" aria-label="Ouvrir l'assistant Nour">${NOUR_ICON(28)}</button><section id="nour" hidden role="dialog" aria-label="Assistant Nour"></section>`);
$('#nourfab').onclick = () => openNour();
{ let ly = 0, tk = null; addEventListener('scroll', () => { const y = scrollY; const f = document.getElementById('nourfab'); if (!f) return; if (y > ly + 6 && y > 120) f.classList.add('fhide'); else if (y < ly - 6 || y < 120) f.classList.remove('fhide'); ly = y; }, { passive: true }); }
window.__t = { nourAnswer, hisn: () => HISN, P };
applyShow(); applyDv();
go().then(() => { try { gResume(); } catch {} });
setTimeout(() => pushSync().catch(() => {}), 4000);
setTimeout(() => { for (const f of [omraData, hisn, roqya, tasLib, surahs, deeds]) f().catch(() => {}); }, 1500);
(window.requestIdleCallback || ((f) => setTimeout(f, 600)))(() => { surahs().then(pagesData).catch(() => {}); hisn().catch(() => {}); deeds().catch(() => {}); setTimeout(() => audioIndex(), 1500); });
