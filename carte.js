/* Nour · carte 3D réaliste (three.js, hors ligne) — La Mecque et Médine. Données © contributeurs OpenStreetMap (ODbL). */
import * as T from './vendor/three.module.min.js';

const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const angD = (a, b) => ((b - a + 540) % 360) - 180;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const rnd = (s) => { let x = s >>> 0 || 1; return () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296); };
const SCENES = {}; let LIEUX = null;
const SYN = { Restaurant: 'resto manger repas', 'Restauration rapide': 'resto restaurant fast food manger burger', Restaurants: 'resto manger', 'Café': 'cafe coffee', 'Supermarché': 'courses magasin epicerie hypermarche', 'Épicerie': 'courses magasin supermarche baqala', Souk: 'marche mall shopping boutiques magasins', 'Centre commercial': 'mall souk shopping boutiques magasins galerie', Distributeur: 'argent retrait dab atm banque', Banque: 'argent retrait distributeur', 'Bureau de change': 'argent change monnaie', Pharmacie: 'medicament', 'Hôpital': 'urgence medecin', 'Téléphonie': 'sim carte sim telephone', 'Station de bus': 'navette car gare', 'Cadeaux et souvenirs': 'souvenir cadeau', Dattes: 'datte', 'Hôtel': 'hotel', 'Mosquée': 'masjid mosquee', 'Mosquée · lieu de visite': 'masjid mosquee visite ziyara qouba kouba ohoud', 'Mosquée · mîqât': 'masjid mosquee miqat ihram tanim', 'Lieu de visite': 'visite ziyara mont montagne ohoud uhud hira nour thawr' };

function sunPos(date, lat, lng) {
  const d = date / 86400000 - 10957.5, L = (280.46 + 0.9856474 * d) % 360, g = rad((357.528 + 0.9856003 * d) % 360);
  const lam = rad(L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)), eps = rad(23.439 - 4e-7 * d);
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)), dec = Math.asin(Math.sin(eps) * Math.sin(lam));
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24, ha = rad(gmst * 15 + lng) - ra, la = rad(lat);
  const el = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha));
  const az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(ha));
  return { el: deg(el), az: (deg(az) + 360) % 360 };
}
const KEYS = [ // élévation du soleil → ambiance
  { e: -14, top: '#040816', hor: '#12224a', sun: '#aebfff', si: 0.9, hs: '#6a7fc0', hg: '#3a3a48', hi: 0.95, night: 1, fog: '#0f1c3c' },
  { e: -6, top: '#0c1638', hor: '#3b3466', sun: '#b4bcff', si: 0.8, hs: '#7a7fb8', hg: '#3c3a46', hi: 0.95, night: 0.9, fog: '#2a2850' },
  { e: -1, top: '#27356e', hor: '#f08c5e', sun: '#ffa070', si: 1.6, hs: '#b9a9c8', hg: '#7a6258', hi: 1.0, night: 0.4, fog: '#c98a78' },
  { e: 5, top: '#3a6fb5', hor: '#f9cf96', sun: '#ffc888', si: 3.0, hs: '#dfe2f0', hg: '#c0a078', hi: 1.15, night: 0, fog: '#f1d2a8' },
  { e: 18, top: '#2f7fd6', hor: '#bfe0f7', sun: '#fff1dc', si: 3.4, hs: '#d6e9ff', hg: '#d6c4a2', hi: 1.0, night: 0, fog: '#cfe3f2' },
  { e: 90, top: '#2a78d2', hor: '#c4e2f7', sun: '#fffaf0', si: 3.5, hs: '#d6e9ff', hg: '#dccba8', hi: 1.05, night: 0, fog: '#d3e6f3' },
];
function mood(el) {
  let a = KEYS[0], b = KEYS[KEYS.length - 1];
  for (let i = 0; i < KEYS.length - 1; i++) if (el >= KEYS[i].e && el <= KEYS[i + 1].e) { a = KEYS[i]; b = KEYS[i + 1]; break; }
  if (el < KEYS[0].e) b = a; const k = b === a ? 0 : (el - a.e) / (b.e - a.e); const c = (p) => new T.Color(a[p]).lerp(new T.Color(b[p]), k);
  return { top: c('top'), hor: c('hor'), sun: c('sun'), si: lerp(a.si, b.si, k), hs: c('hs'), hg: c('hg'), hi: lerp(a.hi, b.hi, k), night: lerp(a.night, b.night, k), fog: c('fog') };
}

function canvas(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
function tex(c, rep) { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; } return t; }

function buildGround(sc, city, ol) {
  const L = 2 * (sc.R + 160), S = 2048, k = S / L, px = (x) => (x + L / 2) * k, py = (n) => (L / 2 - n) * k, r = rnd(7);
  const kx = 111320 * Math.cos(rad(sc.o[0])), ky = 110574, ll = (la, lo) => [(lo - sc.o[1]) * kx, (la - sc.o[0]) * ky];
  const cv = canvas(S, S, (g) => {
    g.fillStyle = '#cdb590'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,244,220' : '120,96,64'},${0.03 + r() * 0.05})`; const s = 1 + r() * 5; g.fillRect(r() * S, r() * S, s, s); }
    for (let i = 0; i < 60; i++) { const x = r() * S, y = r() * S, R0 = 40 + r() * 160, gr = g.createRadialGradient(x, y, 0, x, y, R0); gr.addColorStop(0, `rgba(${r() < 0.5 ? '178,150,112' : '226,208,172'},.35)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - R0, y - R0, 2 * R0, 2 * R0); }
    const poly = (f, close = true) => { g.beginPath(); for (let i = 0; i < f.length; i += 2) g[i ? 'lineTo' : 'moveTo'](px(f[i]), py(f[i + 1])); if (close) g.closePath(); };
    g.fillStyle = '#7f9a62'; for (const f of sc.green) { poly(f); g.fill(); }
    for (const f of sc.cem || []) { poly(f); g.fillStyle = '#bfa77e'; g.fill(); g.strokeStyle = '#e9e1cf'; g.lineWidth = 3 * k; g.stroke(); }
    g.lineJoin = g.lineCap = 'round';
    for (const pass of [0, 1]) for (const [w, kind, f] of sc.roads) { if (kind !== 0) continue; poly(f, false); g.strokeStyle = pass ? '#6d6b69' : '#b9a98c'; g.lineWidth = Math.max(1.5, (w + (pass ? 0 : 3)) * k); g.stroke(); }
    for (const [w, kind, f] of sc.roads) { if (kind !== 0 || w < 9) continue; poly(f, false); g.setLineDash([6 * k, 9 * k]); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(0.6, 0.35 * k); g.stroke(); g.setLineDash([]); }
    // esplanades de marbre
    const marble = (f) => { poly(f); g.fillStyle = '#e9e1cf'; g.fill(); };
    for (const f of sc.areas) marble(f);
    const rings = ol.map((p) => p[0].map(([la, lo]) => ll(la, lo)).flat());
    g.strokeStyle = '#e9e1cf'; g.lineWidth = (city === 'mk' ? 46 : 150) * k; for (const f of rings) { poly(f); g.stroke(); g.fillStyle = '#e9e1cf'; g.fill(); }
    for (const [w, kind, f] of sc.roads) { if (kind !== 1) continue; poly(f, false); g.strokeStyle = '#e9e3d2'; g.lineWidth = Math.max(1.5, w * k); g.stroke(); }
    // joints du dallage
    g.save(); g.globalCompositeOperation = 'multiply'; g.strokeStyle = 'rgba(120,105,80,.28)'; g.lineWidth = 0.6; const st = 12 * k;
    g.beginPath(); for (const f of rings) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < f.length; i += 2) { a = Math.min(a, px(f[i])); b = Math.max(b, px(f[i])); c = Math.min(c, py(f[i + 1])); d = Math.max(d, py(f[i + 1])); } const m = 80 * k; for (let x = a - m; x < b + m; x += st) { g.moveTo(x, c - m); g.lineTo(x, d + m); } for (let y = c - m; y < d + m; y += st) { g.moveTo(a - m, y); g.lineTo(b + m, y); } } g.stroke(); g.restore();
    if (city === 'mk') { // mataf : marbre blanc et cercles du tawaf
      for (const p of ol) for (const h of p.slice(1)) { poly(h.map(([la, lo]) => ll(la, lo)).flat()); g.fillStyle = '#f8f6ef'; g.fill(); }
      g.strokeStyle = 'rgba(160,150,130,.35)'; g.lineWidth = 0.8; for (let R0 = 14; R0 < 62; R0 += 4) { g.beginPath(); g.arc(px(0), py(0), R0 * k, 0, 7); g.stroke(); }
      g.strokeStyle = 'rgba(70,110,80,.8)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(px(4.5), py(-4.2)); g.lineTo(px(46), py(-43)); g.stroke(); // ligne de départ (coin de la Pierre noire)
    }
    const v = g.createRadialGradient(S / 2, S / 2, S * 0.36, S / 2, S / 2, S * 0.5); v.addColorStop(0, 'rgba(205,181,144,0)'); v.addColorStop(1, 'rgba(205,181,144,1)'); g.fillStyle = v; g.fillRect(0, 0, S, S);
  });
  const m = new T.Mesh(new T.PlaneGeometry(L, L), new T.MeshStandardMaterial({ map: tex(cv), roughness: 0.95, metalness: 0 }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
  const far = new T.Mesh(new T.PlaneGeometry(30000, 30000), new T.MeshStandardMaterial({ color: '#cdb590', roughness: 1 })); far.rotation.x = -Math.PI / 2; far.position.y = -0.6;
  const g = new T.Group(); g.add(far, m); return g;
}

function winTex() {
  const r = rnd(11), N = 8, C = 64, S = N * C;
  const day = canvas(S, S, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const v = 70 + r() * 50; g.fillStyle = `rgb(${v * 0.75},${v * 0.9},${v * 1.05})`; g.fillRect(i * C + 12, j * C + 14, C - 24, C - 30); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(i * C + 12, j * C + 14, C - 24, 5); } g.fillStyle = 'rgba(0,0,0,.07)'; for (let j = 0; j < N; j++) g.fillRect(0, j * C, S, 3); });
  const night = canvas(S, S, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, S, S); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if (r() < 0.55) { g.fillStyle = r() < 0.75 ? `rgb(255,${200 + r() * 40},${130 + r() * 60})` : 'rgb(210,230,255)'; g.globalAlpha = 0.5 + r() * 0.5; g.fillRect(i * C + 12, j * C + 14, C - 24, C - 30); } } g.globalAlpha = 1; });
  const a = tex(day, 1), b = tex(night, 1); a.repeat.set(1 / (3.4 * N), 1 / (3.6 * N)); b.repeat.copy(a.repeat); return [a, b];
}

function buildCity(sc, city, ol) {
  const grp = new T.Group(), pal = sc.pal.map((c) => { const k = new T.Color(c), h = {}; k.getHSL(h); return k.setHSL(h.h, h.s * 0.72, h.l); });
  const buf = { plain: { p: [], n: [], c: [] }, win: { p: [], n: [], c: [], u: [] }, glass: { p: [], n: [], c: [] } };
  const push = (b, pos, nor, uv, i0, cnt, col, y0, y1, ao) => { for (let i = i0; i < i0 + cnt; i++) { const y = pos.getY(i); b.p.push(pos.getX(i), y, pos.getZ(i)); b.n.push(nor.getX(i), nor.getY(i), nor.getZ(i)); const k = ao ? 0.72 + 0.28 * clamp((y - y0) / Math.max(1, Math.min(18, y1 - y0)), 0, 1) : 1; b.c.push(col.r * k, col.g * k, col.b * k); if (b.u) b.u.push(uv.getX(i), uv.getY(i)); } };
  let tower = null;
  for (const b of sc.b) {
    const [h, mh, wc, rc, fl, flat] = b; if (city === 'mk' && Math.hypot(flat[0], flat[1]) < 150 && h < 25 && mh < 1) continue; // la Kaaba est modélisée à part
    const sh = new T.Shape(); for (let i = 0; i < flat.length; i += 2) sh[i ? 'lineTo' : 'moveTo'](flat[i] / 10, flat[i + 1] / 10);
    for (const hole of b.slice(6)) { const hp = new T.Path(); for (let i = 0; i < hole.length; i += 2) hp[i ? 'lineTo' : 'moveTo'](hole[i] / 10, hole[i + 1] / 10); sh.holes.push(hp); }
    let geo; try { geo = new T.ExtrudeGeometry(sh, { depth: h - mh, bevelEnabled: false, curveSegments: 1 }); } catch { continue; }
    geo.rotateX(-Math.PI / 2); geo.translate(0, mh, 0);
    const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv, caps = geo.groups[0], sides = geo.groups[1];
    const kind = fl & 2 ? 'glass' : fl & 1 ? 'plain' : 'win';
    if (caps) push(buf.plain, pos, nor, uv, caps.start, caps.count, pal[rc], mh, h, false);
    if (sides) push(buf[kind], pos, nor, uv, sides.start, sides.count, pal[wc], mh, h, true);
    geo.dispose();
    if (city === 'mk' && h >= 430 && mh <= 415) { let a = 1e9, c = -1e9, d = 1e9, e = -1e9; for (let i = 0; i < flat.length; i += 2) { a = Math.min(a, flat[i] / 10); c = Math.max(c, flat[i] / 10); d = Math.min(d, flat[i + 1] / 10); e = Math.max(e, flat[i + 1] / 10); } const ar = (c - a) * (e - d); if (!tower || ar > tower.ar) { let bl = 0, ang = 0; for (let i = 0; i < flat.length - 2; i += 2) { const dx = flat[i + 2] - flat[i], dy = flat[i + 3] - flat[i + 1], l = Math.hypot(dx, dy); if (l > bl) { bl = l; ang = Math.atan2(dy, dx); } } tower = { ar, x: (a + c) / 2, n: (d + e) / 2, w: bl / 10, ang, top: h }; } }
  }
  const [dayT, nightT] = winTex();
  const mats = {
    plain: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.02, emissive: '#fff0d8', emissiveIntensity: 0 }),
    win: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.05, map: dayT, emissive: '#ffffff', emissiveMap: nightT, emissiveIntensity: 0 }),
    glass: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.18, metalness: 0.75, emissive: '#9fc4ff', emissiveIntensity: 0 }),
  };
  for (const k of Object.keys(buf)) { const b = buf[k]; if (!b.p.length) continue; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); if (b.u) g.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); const m = new T.Mesh(g, mats[k]); m.castShadow = m.receiveShadow = true; grp.add(m); }
  // dômes
  const dg = new T.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  for (const [x, n, r, base, rh, ci] of sc.dom) { const m = new T.Mesh(dg, new T.MeshStandardMaterial({ color: pal[ci], roughness: 0.45, metalness: 0.25 })); m.position.set(x, base, -n); m.scale.set(r, rh, r); m.castShadow = true; grp.add(m); }
  // minarets
  const prof = [[0.5, 0], [0.5, 0.42], [0.62, 0.43], [0.62, 0.455], [0.42, 0.46], [0.42, 0.7], [0.54, 0.71], [0.54, 0.735], [0.33, 0.74], [0.33, 0.86], [0.4, 0.865], [0.4, 0.885], [0.2, 0.9], [0.1, 0.955], [0.03, 1]].map(([r, y]) => new T.Vector2(r, y));
  const mg = new T.LatheGeometry(prof, 14), mm = new T.MeshStandardMaterial({ color: '#f3efe4', roughness: 0.6, emissive: '#ffe2b0', emissiveIntensity: 0 });
  const mi = new T.InstancedMesh(mg, mm, Math.max(1, sc.min.length)); mi.castShadow = true; const M4 = new T.Matrix4(), glow = [];
  sc.min.forEach(([x, n, h], i) => { const s = h * 0.085; M4.compose(new T.Vector3(x, 0, -n), new T.Quaternion(), new T.Vector3(s, h, s)); mi.setMatrixAt(i, M4); const cr = new T.Mesh(new T.SphereGeometry(s * 0.22, 8, 6), new T.MeshStandardMaterial({ color: '#e7c15a', metalness: 0.9, roughness: 0.3, emissive: '#ffcf60', emissiveIntensity: 0.15 })); cr.position.set(x, h * 1.005, -n); grp.add(cr); glow.push([x, h * 0.9, -n], [x, h * 0.72, -n], [x, h * 0.45, -n]); });
  mi.count = sc.min.length; grp.add(mi);
  const extra = { mats, minMat: mm, glow, tower, upd: [] };
  if (city === 'mk') addKaaba(grp, extra); else addNabawi(grp, extra, sc, ol);
  if (tower) addClock(grp, extra, tower);
  return { grp, extra };
}

function addKaaba(grp, extra) {
  const W = 12.0, D = 10.5, H = 13.1, rot = rad(-60); // grand axe nord-ouest / sud-est
  const face = (door) => tex(canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#0b0b0c'; g.fillRect(0, 0, w, h);
    g.globalAlpha = 0.5; for (let y = 0; y < h; y += 6) { g.fillStyle = y % 12 ? '#141416' : '#060607'; g.fillRect(0, y, w, 3); } g.globalAlpha = 0.16; g.strokeStyle = '#3a3a40'; for (let x = -h; x < w; x += 46) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + h, h); g.moveTo(x + h, 0); g.lineTo(x, h); g.stroke(); } g.globalAlpha = 1;
    const y0 = h * 0.2, bh = h * 0.115, gr = g.createLinearGradient(0, y0, 0, y0 + bh); gr.addColorStop(0, '#f3d57a'); gr.addColorStop(0.5, '#c9972e'); gr.addColorStop(1, '#f0cf6e'); g.fillStyle = gr; g.fillRect(0, y0, w, bh);
    g.strokeStyle = '#5a3c08'; g.lineWidth = 3.2; g.lineCap = 'round'; for (let x = 14; x < w - 10; x += 30) { g.beginPath(); g.moveTo(x, y0 + bh * 0.78); g.bezierCurveTo(x + 6, y0 + bh * 0.1, x + 14, y0 + bh * 0.95, x + 22, y0 + bh * 0.25); g.stroke(); g.beginPath(); g.arc(x + 11, y0 + bh * 0.5, 2.2, 0, 7); g.stroke(); }
    g.fillStyle = '#d9b25a'; for (let x = 60; x < w; x += 130) { g.beginPath(); g.ellipse(x, y0 + bh + 44, 30, 15, 0, 0, 7); g.fill(); }
    if (door) { const dw = w * 0.17, dh = h * 0.27, dx = w * 0.68, dy = h - dh - h * 0.17; const d = g.createLinearGradient(dx, 0, dx + dw, 0); d.addColorStop(0, '#b8862a'); d.addColorStop(0.5, '#f6dd8c'); d.addColorStop(1, '#b8862a'); g.fillStyle = d; g.fillRect(dx, dy, dw, dh); g.strokeStyle = '#6b4a10'; g.lineWidth = 4; g.strokeRect(dx + 6, dy + 6, dw - 12, dh - 12); g.beginPath(); g.moveTo(dx + dw / 2, dy + 6); g.lineTo(dx + dw / 2, dy + dh - 6); g.stroke(); }
  }));
  const mk = (t) => new T.MeshStandardMaterial({ map: t, roughness: 0.82, metalness: 0.05 }), plain = face(false);
  const k = new T.Mesh(new T.BoxGeometry(W, H, D), [mk(plain), mk(plain), new T.MeshStandardMaterial({ color: '#111', roughness: 0.9 }), mk(plain), mk(plain), mk(face(true))]);
  k.position.y = H / 2 + 0.4; k.castShadow = true; const g = new T.Group(); g.add(k);
  { const TL = new T.TextureLoader(), put = (u, ms) => TL.load(u, (t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; for (const m of ms) { m.map = t; m.roughness = 0.78; m.needsUpdate = true; } }, undefined, () => {}); put('data/kaaba/face.jpg', [k.material[0], k.material[1], k.material[3], k.material[4]]); put('data/kaaba/porte.jpg', [k.material[5]]); }
  const base = new T.Mesh(new T.BoxGeometry(W + 0.9, 0.5, D + 0.9), new T.MeshStandardMaterial({ color: '#e9e4d6', roughness: 0.5 })); base.position.y = 0.25; g.add(base);
  new T.TextureLoader().load('data/kaaba/marbre.jpg', (t) => { t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(3, 1); base.material.map = t; base.material.color.set('#ffffff'); base.material.roughness = 0.28; base.material.needsUpdate = true; }, undefined, () => {});
  const hijr = new T.Mesh(new T.TorusGeometry(8.2, 0.75, 6, 28, Math.PI), new T.MeshStandardMaterial({ color: '#f4f1e8', roughness: 0.45 })); hijr.rotation.x = -Math.PI / 2; hijr.rotation.z = -Math.PI / 2; hijr.scale.z = 1.9; hijr.position.set(W / 2 + 0.3, 0.3, 0); g.add(hijr);
  const maq = new T.Mesh(new T.SphereGeometry(1.1, 12, 10), new T.MeshStandardMaterial({ color: '#e2bb55', metalness: 0.85, roughness: 0.25, emissive: '#ffcf70', emissiveIntensity: 0.12 })); maq.scale.y = 1.5; maq.position.set(-1.5, 1.7, -D / 2 - 11); g.add(maq);
  g.rotation.y = rot; grp.add(g);
  // pèlerins du tawaf : anneaux qui tournent dans le sens inverse des aiguilles d'une montre
  const pg = new T.CapsuleGeometry(0.27, 1.05, 2, 6), pm = new T.MeshStandardMaterial({ roughness: 0.9 }), r = rnd(5), M = new T.Matrix4(), cols = ['#fbfaf5', '#f4f1e8', '#ffffff', '#ece8dc', '#1d1d20', '#2f3a4a', '#6b5a48', '#e9e4d6'];
  [[11, 17, 520], [17, 24, 640], [24, 32, 760], [32, 41, 820], [41, 52, 880], [52, 62, 620]].forEach(([a, b, n], ri) => {
    const im = new T.InstancedMesh(pg, pm, n); for (let i = 0; i < n; i++) { const rr = a + r() * (b - a), th = r() * Math.PI * 2, s = 0.9 + r() * 0.25; M.makeScale(s, s, s); M.setPosition(Math.cos(th) * rr, 0.85 * s + 0.1, Math.sin(th) * rr); im.setMatrixAt(i, M); im.setColorAt(i, new T.Color(cols[r() < 0.72 ? Math.floor(r() * 4) : 4 + Math.floor(r() * 4)])); }
    im.castShadow = true; grp.add(im); const sp = 0.05 * (14 / ((a + b) / 2)) + 0.012; extra.upd.push((dt) => { im.rotation.y += sp * dt; });
  });
  extra.flood = [0, 70, 0];
}

function addNabawi(grp, extra, sc, ol) {
  const roof = 14.5, gm = (c, r, y, x, z, e) => { const d = new T.Mesh(new T.SphereGeometry(r, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), new T.MeshStandardMaterial({ color: c, roughness: 0.4, metalness: 0.3, emissive: c, emissiveIntensity: e || 0 })); d.position.set(x, y, z); d.castShadow = true; grp.add(d); const dr = new T.Mesh(new T.CylinderGeometry(r * 0.95, r * 0.95, 3.2, 20), new T.MeshStandardMaterial({ color: '#efe9da', roughness: 0.6 })); dr.position.set(x, y - 1.2, z); grp.add(dr); return d; };
  const GD = sc.gd || [0, 0], WD = sc.wd || [-16, 0]; const green = gm('#2e8a57', 7.5, roof + 4.2, GD[0], -GD[1], 0.06); const fin = new T.Mesh(new T.SphereGeometry(0.6, 8, 6), new T.MeshStandardMaterial({ color: '#e7c15a', metalness: 0.9, roughness: 0.3 })); fin.position.set(GD[0], roof + 12.6, -GD[1]); fin.scale.y = 2.4; grp.add(fin);
  gm('#d9dce0', 4.2, roof + 3, WD[0], -WD[1]); extra.green = green;
  { const kx0 = 111320 * Math.cos(rad(sc.o[0])), sh = new T.Shape(); ol[0][0].forEach(([la, lo], i) => sh[i ? 'lineTo' : 'moveTo']((lo - sc.o[1]) * kx0, (la - sc.o[0]) * 110574)); for (const [a0, b0, a1, b1] of sc.ct || []) { const hp = new T.Path(); hp.moveTo(a0, b0); hp.lineTo(a0, b1); hp.lineTo(a1, b1); hp.lineTo(a1, b0); hp.closePath(); sh.holes.push(hp); } const g = new T.ExtrudeGeometry(sh, { depth: roof, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
    const rt = tex(canvas(256, 256, (q) => { q.fillStyle = '#f1ecdf'; q.fillRect(0, 0, 256, 256); q.strokeStyle = 'rgba(150,135,105,.35)'; q.lineWidth = 2; for (let i = 0; i <= 256; i += 64) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i, 256); q.moveTo(0, i); q.lineTo(256, i); q.stroke(); } q.fillStyle = 'rgba(200,185,150,.25)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) q.fillRect(i * 64 + 4, j * 64 + 4, 56, 56); }), 1); rt.repeat.set(1 / 36, 1 / 36);
    const m = new T.Mesh(g, [new T.MeshStandardMaterial({ map: rt, roughness: 0.7, emissive: '#fff0d8', emissiveIntensity: 0 }), new T.MeshStandardMaterial({ map: (() => { const at = tex(canvas(256, 256, (q) => { q.fillStyle = '#eee6d2'; q.fillRect(0, 0, 256, 256); q.fillStyle = '#d9cdb2'; q.fillRect(0, 0, 256, 22); q.fillRect(0, 236, 256, 20); for (let i = 0; i < 2; i++) { const x = i * 128 + 64; q.fillStyle = '#8f7f62'; q.beginPath(); q.moveTo(x - 34, 236); q.lineTo(x - 34, 120); q.quadraticCurveTo(x - 34, 62, x, 46); q.quadraticCurveTo(x + 34, 62, x + 34, 120); q.lineTo(x + 34, 236); q.closePath(); q.fill(); q.fillStyle = '#5d5140'; q.fillRect(x - 26, 128, 52, 108); q.strokeStyle = '#c9a85a'; q.lineWidth = 4; q.beginPath(); q.moveTo(x - 34, 120); q.quadraticCurveTo(x - 34, 62, x, 46); q.quadraticCurveTo(x + 34, 62, x + 34, 120); q.stroke(); } }), 1); at.repeat.set(1 / 22, 1 / roof); return at; })(), roughness: 0.75, emissive: '#fff0d8', emissiveIntensity: 0 })]);
    { const pts = sh.getPoints(), pos = [], idx = []; pts.forEach((p, i) => { pos.push(p.x, roof, -p.y, p.x, roof + 1.6, -p.y); const k = 2 * i, n = 2 * ((i + 1) % pts.length); idx.push(k, n, k + 1, k + 1, n, n + 1); }); const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); pg.setIndex(idx); pg.computeVertexNormals(); const par = new T.Mesh(pg, new T.MeshStandardMaterial({ color: '#f6f2e8', roughness: 0.6, side: T.DoubleSide })); par.castShadow = true; grp.add(par); } m.castShadow = m.receiveShadow = true; grp.add(m); extra.body = m; }
  // les 27 coupoles coulissantes du toit (positions OpenStreetMap)
  { const dgeo = new T.SphereGeometry(1, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), dm = new T.MeshStandardMaterial({ color: '#e9e3d3', roughness: 0.5, metalness: 0.1, emissive: '#ffe9c4', emissiveIntensity: 0 }), base = new T.MeshStandardMaterial({ color: '#d8ceb6', roughness: 0.7 }), L = sc.sd || [];
    const di = new T.InstancedMesh(dgeo, dm, Math.max(1, L.length)), bi = new T.InstancedMesh(new T.BoxGeometry(18, 2.2, 18), base, Math.max(1, L.length)), fi = new T.InstancedMesh(new T.SphereGeometry(0.5, 6, 5), new T.MeshStandardMaterial({ color: '#e7c15a', metalness: 0.9, roughness: 0.3 }), Math.max(1, L.length)), M0 = new T.Matrix4();
    L.forEach(([x, y], i) => { M0.makeScale(7.4, 5.2, 7.4); M0.setPosition(x, roof + 2.2, -y); di.setMatrixAt(i, M0); M0.makeScale(1, 1, 1); M0.setPosition(x, roof + 1.1, -y); bi.setMatrixAt(i, M0); M0.makeScale(1, 2.2, 1); M0.setPosition(x, roof + 8, -y); fi.setMatrixAt(i, M0); }); di.count = bi.count = fi.count = L.length; di.castShadow = bi.castShadow = true; grp.add(di, bi, fi); extra.sdMat = dm; }
  // parasols de l'esplanade
  const kx = 111320 * Math.cos(rad(sc.o[0])), ky = 110574, ring = ol[0][0].map(([la, lo]) => [(lo - sc.o[1]) * kx, (la - sc.o[0]) * ky]);
  const inP = (x, y, rg) => { let c = false; for (let i = 0, j = rg.length - 1; i < rg.length; j = i++) { const [x1, y1] = rg[i], [x2, y2] = rg[j]; if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) c = !c; } return c; };
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const [x, y] of ring) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }
  const bl = sc.b.map((q) => { const f = q[5], rg = []; let m = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < f.length; i += 2) { const x = f[i] / 10, y = f[i + 1] / 10; rg.push([x, y]); m = [Math.min(m[0], x), Math.max(m[1], x), Math.min(m[2], y), Math.max(m[3], y)]; } return { rg, m }; });
  const spots = []; for (const [a0, b0, a1, b1] of sc.ct || []) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) spots.push([a0 + ((i + 0.5) * (a1 - a0)) / 3, b0 + ((j + 0.5) * (b1 - b0)) / 2, 0.52]);
  const st = 27, mar = 92; for (let x = a - mar; x <= b + mar; x += st) for (let y = c - mar; y <= d + mar; y += st) { if (inP(x, y, ring)) continue; let dm = 1e9; for (const [px, py] of ring) dm = Math.min(dm, Math.hypot(px - x, py - y)); if (dm < 15 || dm > mar) continue; if (bl.some(({ rg, m }) => x > m[0] - 12 && x < m[1] + 12 && y > m[2] - 12 && y < m[3] + 12 && (inP(x, y, rg) || rg.some(([px, py]) => Math.hypot(px - x, py - y) < 13)))) continue; spots.push([x, y]); }
  const cg = new T.ConeGeometry(18, 3.2, 4, 1, true); cg.rotateY(Math.PI / 4); cg.rotateX(Math.PI); const cm = new T.MeshStandardMaterial({ color: '#f6f3ea', roughness: 0.7, side: T.DoubleSide, emissive: '#ffe9c4', emissiveIntensity: 0 });
  const can = new T.InstancedMesh(cg, cm, Math.max(1, spots.length)), pole = new T.InstancedMesh(new T.CylinderGeometry(0.55, 0.75, 15, 6), new T.MeshStandardMaterial({ color: '#e9e4d6', roughness: 0.5 }), Math.max(1, spots.length)); can.count = pole.count = spots.length; can.castShadow = pole.castShadow = true;
  const M = new T.Matrix4(); const set = (open) => { spots.forEach(([x, y], i) => { const k0 = spots[i][2] || 1; M.makeScale((open ? 1 : 0.1) * k0, open ? 1 : 2.6, (open ? 1 : 0.1) * k0); M.setPosition(x, open ? 15.4 : 11.5, -y); can.setMatrixAt(i, M); M.makeScale(1, 1, 1); M.setPosition(x, 7.5, -y); pole.setMatrixAt(i, M); }); can.instanceMatrix.needsUpdate = pole.instanceMatrix.needsUpdate = true; };
  set(true); grp.add(can, pole); extra.umb = set; extra.umbMat = cm;
  // fidèles sur l'esplanade
  const r = rnd(9), n = 1500, pg = new T.CapsuleGeometry(0.27, 1.05, 2, 6), im = new T.InstancedMesh(pg, new T.MeshStandardMaterial({ roughness: 0.9 }), n), cols = ['#fbfaf5', '#f1ede2', '#ffffff', '#1d1d20', '#34404f', '#6b5a48', '#8a6f8f', '#3d5a4a']; let k = 0, guard = 0;
  while (k < n && guard++ < 40000) { const x = a - mar + r() * (b - a + 2 * mar), y = c - mar + r() * (d - c + 2 * mar); if (inP(x, y, ring)) continue; let dm = 1e9; for (const [px, py] of ring) dm = Math.min(dm, Math.hypot(px - x, py - y)); if (dm > mar - 6 || dm < 2) continue; if (bl.some(({ rg, m }) => x > m[0] && x < m[1] && y > m[2] && y < m[3] && inP(x, y, rg))) continue; M.makeScale(1, 0.9 + r() * 0.25, 1); M.setPosition(x, 0.95, -y); im.setMatrixAt(k, M); im.setColorAt(k, new T.Color(cols[Math.floor(r() * cols.length)])); k++; }
  im.count = k; im.castShadow = true; grp.add(im); extra.flood = [0, 60, 40];
}

function addClock(grp, extra, tw) {
  const mk = () => canvas(512, 512, (g, w) => {
    const now = new Date(Date.now() + 3 * 3600000), hh = now.getUTCHours() % 12, mi = now.getUTCMinutes(), c = w / 2;
    g.clearRect(0, 0, w, w); g.beginPath(); g.arc(c, c, c - 4, 0, 7); g.fillStyle = '#0f6b3c'; g.fill(); g.beginPath(); g.arc(c, c, c - 34, 0, 7); g.fillStyle = '#f7fbf4'; g.fill();
    g.fillStyle = '#0d3b24'; for (let i = 0; i < 12; i++) { g.save(); g.translate(c, c); g.rotate((i * Math.PI) / 6); g.fillRect(-7, -c + 46, 14, i % 3 ? 34 : 58); g.restore(); }
    const hand = (a, l, t) => { g.save(); g.translate(c, c); g.rotate(a); g.fillStyle = '#0a2a1a'; g.beginPath(); g.moveTo(-t, 18); g.lineTo(0, -l); g.lineTo(t, 18); g.closePath(); g.fill(); g.restore(); };
    hand(((hh + mi / 60) * Math.PI) / 6, c * 0.5, 13); hand((mi * Math.PI) / 30, c * 0.74, 9); g.beginPath(); g.arc(c, c, 14, 0, 7); g.fillStyle = '#d9b25a'; g.fill();
  });
  const t = tex(mk()), mat = new T.MeshStandardMaterial({ map: t, transparent: true, emissive: '#bfffd8', emissiveMap: t, emissiveIntensity: 0.25, roughness: 0.5 }), R = 21.5, y = Math.min(tw.top - 8, 425), d = tw.w / 2 + 0.6;
  for (let i = 0; i < 4; i++) { const a = tw.ang + (i * Math.PI) / 2, m = new T.Mesh(new T.CircleGeometry(R, 40), mat); m.position.set(tw.x + Math.cos(a) * d, y, -(tw.n + Math.sin(a) * d)); m.rotation.y = a + Math.PI / 2; grp.add(m); }
  extra.clock = mat;
}

function skyDome() {
  const m = new T.Mesh(new T.SphereGeometry(9000, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new T.Color() }, hor: { value: new T.Color() }, sun: { value: new T.Vector3(0, 1, 0) }, sc: { value: new T.Color('#fff') }, night: { value: 0 } },
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 d; uniform vec3 top; uniform vec3 hor; uniform vec3 sun; uniform vec3 sc; uniform float night;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      void main(){ float t = clamp(d.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(t, 0.42)); c = mix(hor * 0.92, c, smoothstep(-0.08, 0.02, d.y));
        float s = max(dot(normalize(d), normalize(sun)), 0.0); c += sc * (pow(s, 900.0) * 3.0 + pow(s, 24.0) * 0.28 + pow(s, 4.0) * 0.10) * (1.0 - night * 0.55);
        vec2 g = floor(d.xz / max(0.15, d.y + 0.25) * 90.0); float st = step(0.9965, h(g)) * night * smoothstep(0.05, 0.35, d.y); c += vec3(st) * (0.6 + 0.4 * h(g + 3.0));
        gl_FragColor = vec4(c, 1.0); }` }));
  m.renderOrder = -10; return m;
}

function badge(txt, o = {}) {
  const fs = o.fs || 30, pad = 16, cv = canvas(8, 8, () => {}), g0 = cv.getContext('2d'); g0.font = `800 ${fs}px system-ui,sans-serif`; const tw = Math.ceil(g0.measureText(txt).width), w = Math.max(fs + 22, tw + pad * 2), h = fs + 22, dot = o.dot === false ? 0 : 16;
  cv.width = w + 8; cv.height = h + dot + 10; const g = cv.getContext('2d'); g.font = `800 ${fs}px system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = o.glow || 'rgba(0,0,0,.45)'; g.shadowBlur = 8; g.shadowOffsetY = 2; g.fillStyle = o.bg || '#27c4ae'; g.beginPath(); g.roundRect(4, 3, w, h, h / 2); g.fill(); g.shadowColor = 'transparent';
  if (o.ring) { g.strokeStyle = o.ring; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = o.fg || '#04201b'; g.fillText(txt, 4 + w / 2, 3 + h / 2 + 1);
  if (dot) { g.beginPath(); g.arc(4 + w / 2, h + 8 + dot / 2 - 3, 5.5, 0, 7); g.fillStyle = o.bg || '#27c4ae'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); }
  const s = new T.Sprite(new T.SpriteMaterial({ map: tex(cv), depthTest: false, sizeAttenuation: false, transparent: true })); s.center.set(0.5, 0); s.renderOrder = o.order || 20; s.userData = { w: cv.width / 2, h: cv.height / 2 }; return s;
}
function label(txt) {
  const fs = 24, cv = canvas(8, 8, () => {}), g0 = cv.getContext('2d'); g0.font = `700 ${fs}px system-ui,sans-serif`; const w = Math.ceil(g0.measureText(txt).width) + 20; cv.width = w; cv.height = fs + 16; const g = cv.getContext('2d'); g.font = `700 ${fs}px system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 5; g.strokeStyle = 'rgba(8,16,28,.85)'; g.strokeText(txt, w / 2, cv.height / 2); g.fillStyle = '#fff'; g.fillText(txt, w / 2, cv.height / 2);
  const s = new T.Sprite(new T.SpriteMaterial({ map: tex(cv), depthTest: false, sizeAttenuation: false, transparent: true })); s.center.set(0.5, 0); s.renderOrder = 15; s.userData = { w: cv.width / 2, h: cv.height / 2 }; return s;
}

function smooth(p) { // retire les zigzags du maillage
  if (p.length < 3) return p; const o = [p[0]]; for (let i = 1; i < p.length - 1; i++) { const a = o[o.length - 1], b = p[i], c = p[i + 1], cr = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])), l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (l < 1 || cr / l > 9) o.push(b); } o.push(p[p.length - 1]); return o; }
function dijkstra(sc, adj, from, to, noSteps) {
  const n = sc.gn.length / 2, dist = new Float64Array(n).fill(1e12), prev = new Int32Array(n).fill(-1), heap = [[0, from]]; dist[from] = 0;
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; } } return top; };
  const pushH = (v) => { heap.push(v); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };
  while (heap.length) { const [d, u] = pop(); if (u === to) break; if (d > dist[u]) continue; for (const [v, w, st] of adj[u]) { if (noSteps && st) continue; const nd = d + w; if (nd < dist[v]) { dist[v] = nd; prev[v] = u; pushH([nd, v]); } } }
  if (dist[to] > 1e11) return null; const path = []; for (let u = to; u >= 0; u = prev[u]) path.push(u); return path.reverse();
}

function augment(sc, ol) { // maillage piéton des esplanades (espaces ouverts non cartographiés comme chemins)
  const kx = 111320 * Math.cos(rad(sc.o[0])), rings = ol.map((p) => p[0].map(([la, lo]) => [(lo - sc.o[1]) * kx, (la - sc.o[0]) * 110574]));
  const inP = (x, y, rg) => { let c = false; for (let i = 0, j = rg.length - 1; i < rg.length; j = i++) { const [x1, y1] = rg[i], [x2, y2] = rg[j]; if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) c = !c; } return c; };
  const bl = []; for (const q of sc.b) { if (q[1] > 3) continue; const f = q[5], rg = []; let m = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < f.length; i += 2) { const x = f[i] / 10, y = f[i + 1] / 10; rg.push([x, y]); m = [Math.min(m[0], x), Math.max(m[1], x), Math.min(m[2], y), Math.max(m[3], y)]; } bl.push({ rg, m }); }
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const rg of rings) for (const [x, y] of rg) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }
  const M = 170, st = 16, ok = (x, y) => !rings.some((rg) => inP(x, y, rg)) && !bl.some(({ rg, m }) => x > m[0] && x < m[1] && y > m[2] && y < m[3] && inP(x, y, rg));
  const nx = Math.ceil((b - a + 2 * M) / st), ny = Math.ceil((d - c + 2 * M) / st), id = new Int32Array(nx * ny).fill(-1), gn = sc.gn, adj = sc.adj, n0 = gn.length / 2;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = a - M + i * st, y = c - M + j * st; if (ok(x, y)) { id[i * ny + j] = gn.length / 2; gn.push(x, y); adj.push([]); } }
  const link = (u, v, f) => { const w = Math.hypot(gn[2 * u] - gn[2 * v], gn[2 * u + 1] - gn[2 * v + 1]) * f; adj[u].push([v, w, 0]); adj[v].push([u, w, 0]); };
  const at = (i, j) => (i < 0 || j < 0 || i >= nx || j >= ny ? -1 : id[i * ny + j]);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const u = at(i, j); if (u < 0) continue; const r = at(i + 1, j), t = at(i, j + 1); if (r >= 0) link(u, r, 1.08); if (t >= 0) link(u, t, 1.08); if (r >= 0 && t >= 0 && at(i + 1, j + 1) >= 0) link(u, at(i + 1, j + 1), 1.08); const l = at(i - 1, j); if (l >= 0 && t >= 0 && at(i - 1, j + 1) >= 0) link(u, at(i - 1, j + 1), 1.08); }
  for (let k = 0; k < n0; k++) { const x = gn[2 * k], y = gn[2 * k + 1], i = Math.round((x - a + M) / st), j = Math.round((y - c + M) / st); let best = -1, bd = 15; for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { const u = at(i + di, j + dj); if (u < 0) continue; const dd = Math.hypot(gn[2 * u] - x, gn[2 * u + 1] - y); if (dd < bd) { bd = dd; best = u; } } if (best >= 0) link(k, best, 1.1); }
}
export async function mount(view, ctx) {
  const { PORTES, NAV, S, esc, nrm, geoDist, geoBear, fmtDist, cardinal, say, buzz, toast, plIcon } = ctx;
  let city = ctx.city, sc = null, world = null, tgt = ctx.target || null, alive = true, raf = 0;
  const st = { cam: { x: 0, z: 0, dist: 1500, az: -38, tilt: 62 }, mode: 'intro', free: 0, head: null, tw: null, said: '', arrived: false, hud: '', t0: performance.now(), path: null, pathLen: 0, pathAt: null, wheel: !!S.acc, start: null, prev: null, pickStart: false, seq: 0, visT: 0, fps: [], low: false };
  view.innerHTML = `<div class="p3 gl" id="p3"><canvas id="p3gl"></canvas>
    <div class="p3top"><a class="icon-btn glass" href="#/omra" aria-label="Retour">${ctx.backIcon}</a>
      <div class="p3q"><input id="p3in" placeholder="Porte, hôtel, resto, souk…" inputmode="search" autocomplete="off"><div class="p3res" id="p3res"></div></div>
      <button class="p3city" id="p3city"></button></div>
    <div class="p3cap" id="p3cap"><small id="p3sub"></small><b id="p3capt"></b></div>
    <div class="p3side"><button id="p3re" hidden aria-label="Recentrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></button><button id="p3n" aria-label="Nord en haut"><svg viewBox="0 0 24 24"><path d="M12 3l4.5 9h-9z" fill="#ff6b5e"/><path d="M12 21l-4.5-9h9z" fill="#fff"/></svg></button></div>
    <div class="p3hud" id="p3hud"></div><div class="p3load" id="p3load"><i></i><span>Chargement de la carte…</span></div></div>`;
  const $ = (s) => view.querySelector(s), cvs = $('#p3gl');
  const ren = new T.WebGLRenderer({ canvas: cvs, antialias: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 0.92; ren.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, 2, 30000), sky = skyDome(); scene.add(sky);
  const sun = new T.DirectionalLight('#fff', 3), hemi = new T.HemisphereLight('#fff', '#ccc', 1), flood = new T.PointLight('#ffe9c8', 0, 1400, 1.0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.6; scene.add(sun, sun.target, hemi, flood);
  scene.fog = new T.FogExp2('#cfe3f2', 0.00028); if (ctx.story) scene.fog.density = 0.0005;
  const size = () => { const w = view.clientWidth || innerWidth, h = innerHeight; ren.setSize(w, h, false); cvs.style.width = w + 'px'; cvs.style.height = h + 'px'; cam.aspect = w / h; cam.updateProjectionMatrix(); }; size();
  const xz = (la, lo) => { const kx = 111320 * Math.cos(rad(sc.o[0])); return [(lo - sc.o[1]) * kx, -(la - sc.o[0]) * 110574]; };
  // marqueurs
  const ov = new T.Group(); scene.add(ov); if (ctx.story) { ov.visible = false; view.querySelector('#p3').classList.add('story'); } let startS = null, pins = [], dots = null, meG = null, beam = null, ring = null, routeM = null, labels = [], pois = [], extraPins = [];
  const flat = (geo, mat, order) => { const m = new T.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.renderOrder = order; return m; };
  const mkMe = () => { const g = new T.Group(); const acc = flat(new T.CircleGeometry(1, 40), new T.MeshBasicMaterial({ color: '#4da3ff', transparent: true, opacity: 0.16, depthTest: false }), 30); const cone = flat(new T.CircleGeometry(1, 20, Math.PI / 2 - 0.42, 0.84), new T.MeshBasicMaterial({ color: '#4da3ff', transparent: true, opacity: 0.4, depthTest: false }), 31); const w = flat(new T.CircleGeometry(1, 24), new T.MeshBasicMaterial({ color: '#fff', depthTest: false }), 32); const d = flat(new T.CircleGeometry(0.74, 24), new T.MeshBasicMaterial({ color: '#2b8cff', depthTest: false }), 33); g.add(acc, cone, w, d); g.userData = { acc, cone, w, d }; g.visible = false; return g; };
  const dashT = tex(canvas(64, 8, (g) => { g.fillStyle = '#ffd874'; g.fillRect(0, 0, 40, 8); }), 1);
  const build = async () => {
    $('#p3load').hidden = false; st.hud = '';
    if (world) { startS = null; scene.remove(world.grp, world.ground); ov.clear(); world.grp.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
    if (!SCENES[city]) SCENES[city] = await (await fetch(`data/carte_${city}.json`)).json();
    if (!LIEUX) { try { LIEUX = await (await fetch('data/lieux.json')).json(); } catch { LIEUX = {}; } }
    sc = SCENES[city]; if (!sc.adj) { const n = sc.gn.length / 2; sc.adj = Array.from({ length: n }, () => []); for (const [a, b, s, f] of sc.ge) { const w = Math.hypot(sc.gn[2 * a] - sc.gn[2 * b], sc.gn[2 * a + 1] - sc.gn[2 * b + 1]) * f; sc.adj[a].push([b, w, s]); sc.adj[b].push([a, w, s]); } augment(sc, PORTES.ol[city]); }
    const ground = buildGround(sc, city, PORTES.ol[city]), { grp, extra } = buildCity(sc, city, PORTES.ol[city]); world = { grp, ground, extra }; scene.add(ground, grp);
    // points lumineux (minarets) pour la nuit
    const gp = new T.BufferGeometry(); gp.setAttribute('position', new T.Float32BufferAttribute(extra.glow.flat(), 3)); extra.glowPts = new T.Points(gp, new T.PointsMaterial({ color: '#ffe6b0', size: 6, map: tex(canvas(32, 32, (g) => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); })), sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false })); grp.add(extra.glowPts);
    // portes
    pins = PORTES[city].map((g) => { const [x, z] = xz(g.lat, g.lng); const s = badge(g.num || '•', g.fem ? { bg: '#e79abc', fg: '#3a0f24' } : {}); s.position.set(x, 3, z); ov.add(s); return { g, s, p: new T.Vector3(x, 3, z), kind: 'gate' }; });
    const dp = new T.BufferGeometry(); dp.setAttribute('position', new T.Float32BufferAttribute(pins.flatMap((p) => [p.p.x, 2, p.p.z]), 3)); dots = new T.Points(dp, new T.PointsMaterial({ color: '#3de0c8', size: 9, sizeAttenuation: false, depthTest: false, transparent: true, map: tex(canvas(32, 32, (g) => { g.beginPath(); g.arc(16, 16, 13, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke(); })), alphaTest: 0.2 })); dots.renderOrder = 12; ov.add(dots);
    meG = mkMe(); ov.add(meG);
    beam = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 16, 1, true), new T.MeshBasicMaterial({ color: '#ffd874', transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); beam.visible = false; beam.renderOrder = 9; ov.add(beam);
    ring = flat(new T.RingGeometry(0.8, 1, 40), new T.MeshBasicMaterial({ color: '#ffd874', transparent: true, opacity: 0.9, depthTest: false }), 28); ring.visible = false; ov.add(ring);
    labels = sc.lab.map(([x, n, name, h]) => ({ x, z: -n, name, h, s: null })); pois = sc.poi.map(([k, x, n, lv, name, wc]) => ({ k, x, z: -n, lv, name, wc, s: null }));
    extraPins = []; addPlacePins();
    for (const p of []) { if (!near(p)) continue; const [x, z] = xz(p.lat, p.lng); const s = badge(p.n.length > 16 ? p.n.slice(0, 15) + '…' : p.n, { bg: '#fff', fg: '#10202f', fs: 24, ring: '#27c4ae' }); s.position.set(x, 3, z); ov.add(s); extraPins.push({ s, p: new T.Vector3(x, 3, z), kind: 'place', g: { id: 'pl' + p.id, t: p.n, sub: 'Mon lieu', ar: '', lat: p.lat, lng: p.lng, city } }); }
    for (const m of ctx.members()) { if (!m.pos || !near(m.pos)) continue; const [x, z] = xz(m.pos.lat, m.pos.lng); const s = badge(m.name.split(' ')[0].slice(0, 10), { bg: '#e2ad48', fg: '#2a1a00', fs: 24, ring: '#fff' }); s.position.set(x, 3, z); ov.add(s); extraPins.push({ s, p: new T.Vector3(x, 3, z), kind: 'member', g: { id: 'mb' + m.mid, t: m.name, sub: 'Mon groupe', ar: '', lat: m.pos.lat, lng: m.pos.lng, city } }); }
    $('#p3city').textContent = city === 'md' ? 'Médine' : 'La Mecque'; $('#p3sub').textContent = city === 'md' ? 'Masjid an-Nabawî' : 'Masjid al-Harâm';
    light(); st.path = null; setTarget(tgt && tgt.city === city ? tgt : null, true); $('#p3load').hidden = true;
  };
  const near = (p) => geoDist(p, { lat: sc.o[0], lng: sc.o[1] }) < sc.R + 300;
  const lieux = () => { if (!LIEUX || !LIEUX[city]) return []; if (!LIEUX[city].ready) { LIEUX[city] = LIEUX[city].map(([n, cat, la, lo, cui]) => { const [x, z] = xz(la, lo); return { n, cat: cui ? `${cat} · ${cui}` : cat, lat: la, lng: lo, x, z, k: nrm(n + ' ' + cat + ' ' + (cui || '') + ' ' + (SYN[cat] || '')) }; }); for (const l of labels) if (!LIEUX[city].some((q) => q.n === l.name)) { const kx = 111320 * Math.cos(rad(sc.o[0])), mq = /masjid|mosque|مسجد/i.test(l.name); LIEUX[city].push({ n: l.name, cat: mq ? 'Mosquée' : 'Bâtiment', lat: sc.o[0] - l.z / 110574, lng: sc.o[1] + l.x / kx, x: l.x, z: l.z, k: nrm(l.name + (mq ? ' mosquee masjid' : '')) }); } LIEUX[city].ready = true; } return LIEUX[city]; };
  const lieuG = (l, sub) => ({ id: 'li' + l.n + Math.round(l.x), t: l.n, sub: sub || l.cat, ar: '', lat: l.lat, lng: l.lng, city });
  const placeG = (p) => ({ id: 'pl' + p.id, t: p.n, sub: 'Mon lieu', ar: '', lat: p.lat, lng: p.lng, city });
  const addPlacePins = () => { for (const q of extraPins.filter((x) => x.kind === 'place')) { ov.remove(q.s); q.s.material.map.dispose(); q.s.material.dispose(); } extraPins = extraPins.filter((x) => x.kind !== 'place');
    for (const p of ctx.places()) { if (!near(p)) continue; const [x, z] = xz(p.lat, p.lng); const s = badge(p.n.length > 16 ? p.n.slice(0, 15) + '…' : p.n, { bg: '#fff', fg: '#10202f', fs: 24, ring: '#27c4ae' }); s.position.set(x, 3, z); ov.add(s); extraPins.push({ s, p: new T.Vector3(x, 3, z), kind: 'place', g: placeG(p) }); } st.visT = 0; };
  const light = () => {
    const ph = window.__p3ph, sp = ph ? { el: { day: 48, gold: 7, dusk: -2.5, dawn: 1.5, night: -30 }[ph] ?? 48, az: ph === 'gold' ? 248 : 140 } : sunPos(Date.now(), sc.o[0], sc.o[1]), m = mood(sp.el), nt = m.night;
    const el = nt > 0.6 ? 58 : Math.max(sp.el, 16), az = nt > 0.6 ? 215 : sp.az, dir = new T.Vector3(Math.sin(rad(az)) * Math.cos(rad(el)), Math.sin(rad(el)), -Math.cos(rad(az)) * Math.cos(rad(el)));
    st.sunDir = dir; sun.color.copy(m.sun); sun.intensity = m.si; hemi.color.copy(m.hs); hemi.groundColor.copy(m.hg); hemi.intensity = m.hi; scene.fog.color.copy(m.fog);
    const u = sky.material.uniforms; u.top.value.copy(m.top); u.hor.value.copy(m.hor); u.sc.value.copy(m.sun); u.night.value = nt; u.sun.value.set(Math.sin(rad(sp.az)) * Math.cos(rad(Math.max(sp.el, -4))), Math.sin(rad(sp.el)), -Math.cos(rad(sp.az)) * Math.cos(rad(Math.max(sp.el, -4)))); if (nt > 0.6) u.sun.value.copy(dir);
    const e = world.extra; e.mats.win.emissiveIntensity = nt * 1.5; e.mats.plain.emissiveIntensity = nt * 0.16; e.mats.glass.emissiveIntensity = nt * 0.25; e.minMat.emissiveIntensity = nt * 0.75; e.glowPts.material.opacity = nt; if (e.clock) e.clock.emissiveIntensity = 0.2 + nt * 1.6; if (e.green) e.green.material.emissiveIntensity = 0.05 + nt * 0.5; if (e.sdMat) e.sdMat.emissiveIntensity = nt * 0.22; if (e.body) e.body.material.forEach((m) => (m.emissiveIntensity = nt * 0.16));
    flood.intensity = nt * 520; flood.position.set(...e.flood); if (e.umb) { e.umb(nt < 0.5); e.umbMat.emissiveIntensity = nt * 0.3; }
    ren.toneMappingExposure = lerp(0.8, 1.05, nt); st.night = nt;
    if (ctx.story) { e.mats.plain.color.set('#ecd9b8'); e.mats.win.color.set('#d9c29c'); e.mats.glass.color.set('#c9d2d6'); }
    if (ctx.story && nt > 0.3) { sun.intensity *= lerp(1, 0.07, nt); hemi.intensity *= lerp(1, 0.13, nt); e.mats.win.emissiveIntensity = nt * 5.5; e.mats.plain.emissiveIntensity = nt * 0.05; e.minMat.emissiveIntensity = nt * 3.2; if (e.green) e.green.material.emissiveIntensity = nt * 1.6; if (e.clock) e.clock.emissiveIntensity = nt * 4; if (e.body) e.body.material.forEach((m) => (m.emissiveIntensity = nt * 0.3)); flood.intensity = nt * 520; ren.toneMappingExposure = lerp(0.9, 0.78, nt); scene.fog.density = 0.0004; } else if (ctx.story) scene.fog.density = 0.0005;
  };
  const cap = (t) => { const c = $('#p3cap'); $('#p3capt').textContent = t; c.classList.remove('on'); void c.offsetWidth; c.classList.add('on'); };
  const tween = (to, ms) => new Promise((res) => { const from = { ...st.cam }, dA = to.az != null ? angD(from.az, to.az) : 0, t0 = performance.now(); st.tw = { res, step: (now) => { const k = Math.min(1, (now - t0) / ms), e = ease(k); for (const p of ['x', 'z', 'tilt']) if (to[p] != null) st.cam[p] = lerp(from[p], to[p], e); if (to.dist != null) st.cam.dist = Math.exp(lerp(Math.log(from.dist), Math.log(to.dist), e)); if (to.az != null) st.cam.az = from.az + dA * e; if (k >= 1) { st.tw = null; res(); } } }; });
  // position filtrée : lisse le bruit du GPS, ignore les sauts aberrants, pondère par la précision annoncée
  const startSim = () => { if (!st.path || st.path.length < 2 || !tgt) return; const pts = st.path.map((p) => p.slice()), cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    st.seq++; st.tw = null; st.flying = 0; st.simRet = st.start; st.start = null; st.sim = { pts, cum, s: 0, t: performance.now(), end: 0 }; st.arrived = false; st.said = ''; st.hud = ''; st.free = 0; simStep(performance.now()); st.pathAt = null; route(); st.mode = 'guide'; toast('Simulation : Nour te guide comme si tu marchais'); say(`Simulation. Direction ${tgt.t}. ${st.steps && st.steps[0] ? st.steps[0].txt + '.' : ''}`); };
  const stopSim = () => { if (!st.sim) return; st.sim = null; st.fp = null; st.rawSeen = null; st.head = null; st.hud = ''; st.start = st.simRet || null; st.simRet = null; st.mode = 'free'; route(); };
  const simStep = (now) => { const m = st.sim, L = m.cum[m.cum.length - 1], dt = Math.min(0.2, (now - m.t) / 1000); m.t = now; m.s = Math.min(L, m.s + 1.35 * 7 * dt); let i = 1; while (i < m.pts.length - 1 && m.cum[i] < m.s) i++; const k = (m.s - m.cum[i - 1]) / Math.max(1e-6, m.cum[i] - m.cum[i - 1]), x = lerp(m.pts[i - 1][0], m.pts[i][0], k), z = lerp(m.pts[i - 1][1], m.pts[i][1], k), kx = 111320 * Math.cos(rad(sc.o[0]));
    st.fp = { lat: sc.o[0] - z / 110574, lng: sc.o[1] + x / kx, acc: 5 }; const hb = (deg(Math.atan2(m.pts[i][0] - m.pts[i - 1][0], -(m.pts[i][1] - m.pts[i - 1][1]))) + 360) % 360; st.head = st.head == null ? hb : st.head + angD(st.head, hb) * 0.2;
    if (m.s >= L) { if (!m.end) m.end = now; else if (now - m.end > 4500) { stopSim(); toast('Simulation terminée'); } } };
  const upPos = () => { if (st.sim) return simStep(performance.now()); const r = NAV.pos; if (!r || !sc || !near(r)) { st.fp = null; return; } if (r === st.rawSeen) return; st.rawSeen = r; const a = r.acc || 20;
    if (!st.fp || geoDist(st.fp, r) > 160) { st.fp = { lat: r.lat, lng: r.lng, acc: a }; return; }
    if (a > 70 && st.fp.acc < 40 && (st.badN = (st.badN || 0) + 1) < 6) return; st.badN = 0;
    const k = a < 12 ? 0.75 : a < 25 ? 0.5 : a < 45 ? 0.28 : 0.12; st.fp = { lat: lerp(st.fp.lat, r.lat, k), lng: lerp(st.fp.lng, r.lng, k), acc: lerp(st.fp.acc, a, 0.5) };
    if (st.head0 == null && r.sp > 0.8 && r.hd != null && !isNaN(r.hd)) st.gpsHead = r.hd; else if (!(r.sp > 0.5)) st.gpsHead = null; };
  const mePos = () => st.fp || null;
  const fitDist = (span) => (span / 2 / Math.tan(rad(cam.fov / 2))) * (cam.aspect < 1 ? 1 / cam.aspect : 1) * 0.62;
  const applyCam = () => { const c = st.cam, t = rad(clamp(c.tilt, 1, 82)), a = rad(c.az), fx = Math.sin(a), fz = -Math.cos(a); cam.position.set(c.x - fx * c.dist * Math.sin(t), c.dist * Math.cos(t), c.z - fz * c.dist * Math.sin(t)); cam.near = Math.max(2, c.dist * 0.02); cam.far = 30000; cam.updateProjectionMatrix(); cam.lookAt(c.x, 0, c.z);
    const h = clamp(c.dist * 0.9, 160, 950); sun.target.position.set(c.x, 0, c.z); sun.position.copy(sun.target.position).addScaledVector(st.sunDir, 1600); const s = sun.shadow.camera; if (Math.abs(s.right - h) > h * 0.15) { s.left = -h; s.right = h; s.top = h; s.bottom = -h; s.near = 100; s.far = 3600; s.updateProjectionMatrix(); } };
  const pxS = (px) => (px / innerHeight) * 2 * Math.tan(rad(cam.fov / 2));
  const sizeSprite = (s, k = 1) => s.scale.set(pxS(s.userData.w * k), pxS(s.userData.h * k), 1);
  const visUpd = () => {
    const c = st.cam, zoom = c.dist < 520, d2 = (p) => (p.x - c.x) ** 2 + (p.z - c.z) ** 2;
    const nb = new Set(pins.slice().sort((a, b) => d2(a.p) - d2(b.p)).slice(0, zoom ? 16 : 0).map((p) => p.g.id));
    for (const p of pins) { const sel = tgt && tgt.id === p.g.id; p.vis = sel || (!zoom && p.g.main) || nb.has(p.g.id); p.s.visible = p.vis; if (p.vis) sizeSprite(p.s, sel ? 1.25 : 1); }
    for (const p of extraPins) { p.vis = true; sizeSprite(p.s); } if (startS && startS.visible) sizeSprite(startS);
    const showL = c.dist < 900, ln = labels.slice().sort((a, b) => d2(a) - d2(b)).slice(0, 7);
    for (const l of labels) { const on = showL && ln.includes(l) && d2(l) < (c.dist * 0.9) ** 2; if (on && !l.s) { l.s = label(l.name.length > 26 ? l.name.slice(0, 25) + '…' : l.name); l.s.position.set(l.x, l.h + 4, l.z); ov.add(l.s); } if (l.s) { l.s.visible = on; if (on) sizeSprite(l.s, 0.8); } }
    const showP = c.dist < 380, pn = pois.slice().sort((a, b) => d2(a) - d2(b)).slice(0, 12);
    for (const q of pois) { const sel = tgt && tgt.poi === q, on = sel || (showP && pn.includes(q)); if (on && !q.s) { q.s = badge({ wc: 'WC', abl: 'Abl.', asc: 'Asc.', esc: 'Esc.', eau: 'Eau' }[q.k], { bg: { wc: '#27c4ae', abl: '#27c4ae', asc: '#e2ad48', esc: '#8a8fa0', eau: '#27c4ae' }[q.k], fg: '#fff', fs: 20, dot: false }); q.s.position.set(q.x, 2, q.z); ov.add(q.s); q.p = new T.Vector3(q.x, 2, q.z); } if (q.s) { q.s.visible = on; q.vis = on; if (on) sizeSprite(q.s, 0.9); } }
  };
  const wcSex = (q) => (/wom|femme|نساء|ladies/i.test(q.name) ? 'femmes' : /\bmen|homme|رجال|gents/i.test(q.name) ? 'hommes' : '');
  const poiTarget = (q) => { const kx = 111320 * Math.cos(rad(sc.o[0])); return { id: 'poi' + q.k + Math.round(q.x) + '_' + Math.round(q.z), t: { wc: (city === 'md' ? 'Toilettes et ablutions' : 'Toilettes') + (wcSex(q) ? ' ' + wcSex(q) : '') + (/^\d+$/.test(q.name) ? ' n° ' + q.name : ''), abl: 'Ablutions' + (wcSex(q) ? ' ' + wcSex(q) : ''), asc: 'Ascenseur', esc: 'Escalator', eau: 'Point d’eau' }[q.k], sub: q.k === 'wc' || q.k === 'abl' ? (q.wc ? 'accessibles en fauteuil' : '') : q.name || '', ar: '', lat: sc.o[0] - q.z / 110574, lng: sc.o[1] + q.x / kx, city, poi: q, lv: q.lv }; };
  const route = () => {
    const me = st.start || mePos(); st.path = null; st.pathLen = 0; if (routeM) { ov.remove(routeM); routeM.geometry.dispose(); routeM = null; }
    if (startS) startS.visible = false;
    if (!me || !tgt) return; if (st.start) { if (!startS) { startS = badge('Départ', { bg: '#fff', fg: '#10202f', fs: 24, ring: '#e2ad48' }); ov.add(startS); } const q0 = xz(me.lat, me.lng); startS.position.set(q0[0], 3, q0[1]); startS.visible = true; sizeSprite(startS); } const a = xz(me.lat, me.lng), b = xz(tgt.lat, tgt.lng), gn = sc.gn, nearest = (p) => { let bi = -1, bd = 1e9; for (let i = 0; i < gn.length; i += 2) { const d = (gn[i] - p[0]) ** 2 + (-gn[i + 1] - p[1]) ** 2; if (d < bd) { bd = d; bi = i / 2; } } return [bi, Math.sqrt(bd)]; };
    let pts = [a, b]; const [na, da] = nearest(a), [nb, db] = nearest(b), straight = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (straight > 40 && da < 90 && db < 90) { const p = dijkstra(sc, sc.adj, na, nb, st.wheel); if (p) { const mid = p.map((i) => [gn[2 * i], -gn[2 * i + 1]]); let len = da + db; for (let i = 1; i < mid.length; i++) len += Math.hypot(mid[i][0] - mid[i - 1][0], mid[i][1] - mid[i - 1][1]); if (len < straight * 3.2 + 150) pts = [a, ...smooth(mid), b]; } }
    let L = 0; const cum = [0]; for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); cum.push(L); }
    st.path = pts; st.pathLen = L; st.cum = cum; st.seg = 0; st.pathAt = { lat: me.lat, lng: me.lng }; mkSteps();
    const pos = [], uv = [], idx = []; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)]; let dx = q[0] - o[0], dz = q[1] - o[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; pos.push(p[0] - dz, 1.2, p[1] + dx, p[0] + dz, 1.2, p[1] - dx); uv.push(cum[i] / 10, 0, cum[i] / 10, 1); if (i) { const k = 2 * i; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.userData = { pts };
    routeM = new T.Mesh(g, new T.MeshBasicMaterial({ map: dashT, transparent: true, depthTest: false, side: T.DoubleSide })); routeM.renderOrder = 25; routeM.frustumCulled = false; ov.add(routeM);
  };
  const brgP = (p, q) => (deg(Math.atan2(q[0] - p[0], -(q[1] - p[1]))) + 360) % 360;
  const nameAt = (p) => { let best = null, bd = 42; for (const q of pins) { const d = Math.hypot(q.p.x - p[0], q.p.z - p[1]); if (d < bd) { bd = d; best = (q.g.nums && q.g.nums.length > 1 ? 'au niveau des ' : 'au niveau de la ') + q.g.t.toLowerCase(); } } if (best) return best;
    bd = 55; for (const l of labels) { const d = Math.hypot(l.x - p[0], l.z - p[1]); if (d < bd) { bd = d; best = 'devant ' + l.name; } } if (best) return best;
    bd = 30; for (const l of lieux()) { if (!/Hôtel|Supermarché|Pharmacie|Centre commercial|Souk|Hôpital|Station/.test(l.cat)) continue; const d = Math.hypot(l.x - p[0], l.z - p[1]); if (d < bd) { bd = d; best = 'devant ' + l.n; } } return best; };
  const mkSteps = () => { const pts = st.path, cum = st.cum, S0 = []; st.steps = S0; st.said2 = {}; if (!pts || pts.length < 2) return;
    S0.push({ at: 0, ic: 0, txt: `Pars vers ${cardinal(brgP(pts[0], pts[1]))}` });
    for (let i = 1; i < pts.length - 1; i++) { const t = angD(brgP(pts[i - 1], pts[i]), brgP(pts[i], pts[i + 1])), a = Math.abs(t); if (a < 30 || cum[i] - S0[S0.length - 1].at < 14 || cum[cum.length - 1] - cum[i] < 12) continue; const side = t > 0 ? 'droite' : 'gauche', lm = nameAt(pts[i]);
      S0.push({ at: cum[i], ic: t > 0 ? 1 : -1, txt: (a > 135 ? 'Fais demi-tour' : a < 58 ? `Prends légèrement à ${side}` : `Tourne à ${side}`) + (lm ? ' ' + lm : '') }); }
    S0.push({ at: cum[cum.length - 1], ic: 2, txt: `Arrivée : ${tgt.t}${tgt.sub && tgt.num ? ' · ' + tgt.sub : ''}` }); };
  const progress = () => { // où j'en suis sur le chemin
    const me = mePos(), pts = st.path, cum = st.cum; if (!me || !pts || pts.length < 2 || st.start) return null; const a = xz(me.lat, me.lng); let bi = 0, bt = 0, bd = 1e9;
    for (let i = 0; i < pts.length - 1; i++) { const dx = pts[i + 1][0] - pts[i][0], dz = pts[i + 1][1] - pts[i][1], l2 = dx * dx + dz * dz || 1e-6, t = clamp(((a[0] - pts[i][0]) * dx + (a[1] - pts[i][1]) * dz) / l2, 0, 1), d = Math.hypot(pts[i][0] + dx * t - a[0], pts[i][1] + dz * t - a[1]); if (d < bd - 0.01) { bd = d; bi = i; bt = t; } }
    const px = pts[bi][0] + (pts[bi + 1][0] - pts[bi][0]) * bt, pz = pts[bi][1] + (pts[bi + 1][1] - pts[bi][1]) * bt;
    const s = cum[bi] + bt * (cum[bi + 1] - cum[bi]), L = cum[cum.length - 1], nx = st.steps.find((x) => x.at > s + 4) || st.steps[st.steps.length - 1]; return { s, off: bd, rem: L - s, L, nx, to: Math.max(0, nx.at - s), px, pz }; };
  const speak = (k, t, vib) => { if (st.said2[k]) return; st.said2[k] = 1; if (vib) buzz(vib); say(t); };
  const mNum = (d) => (d < 1000 ? Math.max(10, Math.round(d / 10) * 10) + ' mètres' : (d / 1000).toFixed(1).replace('.', ',') + ' kilomètres');
  const ghost = (on) => { if (!world || st.ghost === on) return; st.ghost = on; for (const k of ['win', 'glass']) { const m = world.extra.mats[k]; m.transparent = on; m.opacity = on ? 0.3 : 1; m.depthWrite = !on; m.needsUpdate = true; } };
  const stepsSheet = () => { const L = st.steps || []; const el = document.getElementById('sheet'); if (!el || !L.length) return; ctx.sheet(`<span class="kicker" style="color:var(--teal)">${st.start ? 'De ' + esc(st.start.t) : 'De ta position'}</span><h2 style="margin-top:6px">Vers ${esc(tgt.t)}</h2><p class="muted" style="font-size:13px;margin:4px 0 10px">${fmtDist(st.pathLen)} · ≈ ${Math.max(1, Math.round(st.pathLen / (st.wheel ? 55 : 70)))} min${st.wheel ? ' en fauteuil, sans marches' : ' à pied'}</p><ol class="p3steps">${L.map((x, i) => `<li><span class="si s${x.ic}"></span><span><b>${esc(x.txt)}</b>${i < L.length - 1 ? `<small>puis ${fmtDist(L[i + 1].at - x.at)}</small>` : ''}</span></li>`).join('')}</ol><p class="muted" style="font-size:12px;margin-top:10px">Chemin calculé sur les plans OpenStreetMap. Sur place, les agents peuvent fermer un passage : suis alors leurs indications, Nour recalcule.</p>`); };
  const routeWidth = () => { if (!routeM) return; const w = clamp(st.cam.dist * 0.0036, 0.9, 7); dashT.repeat.x = 2.2 / w; const pts = routeM.geometry.userData.pts, pos = routeM.geometry.attributes.position; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)]; let dx = q[0] - o[0], dz = q[1] - o[1]; const l = Math.hypot(dx, dz) || 1; dx = (dx / l) * w; dz = (dz / l) * w; pos.setXYZ(2 * i, p[0] - dz, 1.2, p[1] + dx); pos.setXYZ(2 * i + 1, p[0] + dz, 1.2, p[1] - dx); } pos.needsUpdate = true; };
  const ahead = () => { // cap à suivre : point du chemin ~18 m devant
    const me = mePos(); if (!me || !tgt) return null; if (!st.path || st.path.length < 3) return geoBear(me, tgt);
    const a = xz(me.lat, me.lng), pts = st.path; let bi = 0, bd = 1e9; for (let i = 0; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - a[0], pts[i][1] - a[1]); if (d < bd) { bd = d; bi = i; } }
    let j = bi; while (j < pts.length - 1 && Math.hypot(pts[j][0] - a[0], pts[j][1] - a[1]) < 18) j++; const p = pts[j]; return (deg(Math.atan2(p[0] - a[0], -(p[1] - a[1]))) + 360) % 360;
  };
  const setTarget = (g, quiet) => { if (tgt && g && tgt.id !== g.id) st.prev = tgt; if (!g) st.start = null; if (st.start && g && st.start.id === g.id) st.start = null; tgt = g; st.arrived = false; st.said = ''; st.hud = ''; ctx.onTarget(g); route(); if (g) { const [x, z] = xz(g.lat, g.lng); beam.position.set(x, 0, z); ring.position.set(x, 1.4, z); } beam.visible = ring.visible = !!g; st.visT = 0; if (!quiet) { if (st.start) fly(); else intro(false); } };
  const setStart = (g) => { st.start = g; st.pickStart = false; st.hud = ''; route(); fly(); };
  const lvTxt = (lv) => (!lv || lv === '0' ? '' : lv === '-1' ? 'Sous-sol' : lv === '0.5' ? 'Mezzanine' : /^\d+$/.test(lv) ? `Niveau ${lv}` : '');
  const hud = () => {
    if (ctx.story) return; const h = $('#p3hud'), me = mePos(), p = me || NAV.pos;
    if (!tgt) { const key = 'idle' + city + !!me + st.wheel; if (st.hud === key) return; st.hud = key;
      h.innerHTML = `<div class="p3hi"><b>${city === 'md' ? 'Masjid an-Nabawî' : 'Masjid al-Harâm'}</b><small>${me ? 'Touche une porte ou choisis ci-dessous : Nour te guide.' : 'Touche une porte pour la voir. Le guidage démarre sur place.'}</small></div>
        <div class="p3chips">${(S.trips || []).filter((x) => x.b.city === city).map((x, i) => `<button class="pl trip" data-trip="${i}">${esc((x.a.t.length > 14 ? x.a.t.slice(0, 13) + '…' : x.a.t) + ' → ' + (x.b.t.length > 14 ? x.b.t.slice(0, 13) + '…' : x.b.t))}</button>`).join('')}<button data-q="near">Porte la plus proche</button><button data-q="lieux">Mes lieux</button><button data-q="wc">Toilettes</button><button data-q="abl">Ablutions</button><button data-q="asc">Ascenseur</button><button data-q="eau">Eau</button><button data-q="faut" class="${st.wheel ? 'on' : ''}">Fauteuil</button>${city === 'mk' ? '<a href="#/kaaba">Repères du tawaf</a>' : ''}<button data-q="perdu">Je suis perdu</button></div>`;
      h.classList.add('on'); h.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => quick(b.dataset.q))); h.querySelectorAll('[data-trip]').forEach((b) => (b.onclick = () => { const x = (S.trips || []).filter((y) => y.b.city === city)[+b.dataset.trip]; if (!x) return; buzz(10); const m0 = mePos(); if (m0 && geoDist(m0, x.b) > 25) { st.start = null; setTarget(x.b); } else { st.start = null; setTarget(x.b, true); setStart(x.a); } })); return; }
    if (st.start) { const L0 = st.pathLen, key = ['trip', st.start.id, tgt.id, Math.round(L0), st.wheel].join('|'); if (st.hud === key) return; st.hud = key;
      h.innerHTML = `<div class="p3row"><span class="p3num" style="font-size:15px">A→B</span><div class="p3hm"><small>De ${esc(st.start.t)} à ${esc(tgt.t)}${tgt.sub ? ' · ' + esc(tgt.sub) : ''}</small><b>${fmtDist(L0)}</b><em>≈ ${Math.max(1, Math.round(L0 / (st.wheel ? 55 : 70)))} min${st.wheel ? ' en fauteuil' : ' à pied'}</em></div><button class="p3x" id="p3x" aria-label="Arrêter">✕</button></div>
        <div class="p3chips"><button id="p3sim">Simuler le guidage</button><button id="p3fly" class="pl">Revoir le survol</button><button id="p3steps">Étapes</button><button id="p3inv">Inverser</button><button id="p3fav">Garder ce trajet</button><button id="p3mine">Partir de ma position</button><button id="p3st">Changer le départ</button><button id="p3wh" class="${st.wheel ? 'on' : ''}">Fauteuil</button></div>`;
      h.classList.add('on'); $('#p3x').onclick = () => { setTarget(null, true); st.mode = 'free'; }; $('#p3sim').onclick = () => startSim(); $('#p3fly').onclick = () => fly(); $('#p3steps').onclick = stepsSheet; $('#p3inv').onclick = () => { const a = st.start, b = tgt; st.start = null; setTarget(a, true); setStart(b); }; $('#p3fav').onclick = () => { const cp = (g) => ({ id: g.id, t: g.t, sub: g.sub || '', ar: g.ar || '', num: g.num || '', lat: g.lat, lng: g.lng, city: g.city }); S.trips = [{ a: cp(st.start), b: cp(tgt) }, ...(S.trips || []).filter((x) => !(x.a.id === st.start.id && x.b.id === tgt.id))].slice(0, 4); ctx.save(); buzz(15); toast('Trajet gardé : tu le retrouves en bas de la carte'); }; $('#p3mine').onclick = () => { st.start = null; st.hud = ''; route(); intro(false); }; $('#p3st').onclick = () => askStart(); $('#p3wh').onclick = () => quick('faut'); return; }
    const d = p ? geoDist(p, tgt) : null, far = !p || (!me && d > 20000), brg = ahead() ?? (p ? geoBear(p, tgt) : 0), rel = angD(st.head != null ? st.head : st.cam.az, brg);
    const dir = st.head == null ? 'Cap ' + cardinal(brg).replace(/^(le |la |l’)/, '') : Math.abs(rel) < 18 ? 'Tout droit' : Math.abs(rel) < 50 ? (rel > 0 ? 'Légèrement à droite' : 'Légèrement à gauche') : Math.abs(rel) < 135 ? (rel > 0 ? 'À droite' : 'À gauche') : 'Demi-tour';
    const G = !far && me ? progress() : null; st.G = G; const arrived = !far && d != null && d < 15, walk = G ? Math.max(d, G.rem) : me && st.pathLen ? Math.max(d, st.pathLen) : d;
    const arr = h.querySelector('.p3arr'); if (arr) arr.style.setProperty('--r', rel + 'deg');
    const bar = h.querySelector('.p3bar i'); if (bar && G) bar.style.width = clamp(100 - (G.rem / G.L) * 100, 2, 100) + '%';
    const key = [tgt.id, far, arrived, d == null ? -1 : Math.round(walk / (walk > 200 ? 10 : 2)), dir, st.wheel, me ? (me.acc < 15 ? 0 : me.acc < 35 ? 1 : 2) + '' + Math.round(me.acc / 5) : '', G ? G.nx.at + '/' + Math.round(G.to / (G.to > 100 ? 10 : 5)) : ''].join('|'); if (key === st.hud) return; st.hud = key;
    const g = tgt, maps = `https://www.google.com/maps/dir/?api=1&destination=${g.lat},${g.lng}&travelmode=walking`, tags = [!near(g) ? 'Hors de la carte : flèche et distance ici, trajet dans Google Maps' : '', st.sim ? 'Simulation · marche accélérée' : '', lvTxt(g.lv), g.wc ? 'Accès fauteuil' : '', g.fem ? 'Entrée des femmes' : '', city === 'md' && /^md/.test(g.id) ? 'De plain-pied' : ''].filter(Boolean);
    h.innerHTML = `<div class="p3row">${far || d == null ? `<span class="p3num">${esc(g.num || '➤')}</span>` : arrived ? `<span class="p3ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>` : `<span class="p3arr" style="--r:${rel}deg"><svg viewBox="0 0 40 40"><path d="M20 3l11 30-11-7-11 7z" fill="currentColor"/></svg></span>`}
      <div class="p3hm"><small>${esc(g.t)}${g.sub ? ' · ' + esc(g.sub) : ''} <span dir="rtl">${esc(g.ar || '')}</span></small>
      ${arrived ? `<b>Tu es arrivé</b><em>${esc(g.t)}</em>` : far || d == null ? `<b class="sm">${d == null ? esc(g.t) : fmtDist(d)}</b><em>${d == null ? 'Active ta localisation pour être guidé' : 'Le guidage s’active quand tu es sur place'}</em>` : G ? `<b>${G.nx.ic === 2 ? fmtDist(walk) : G.to < 12 ? 'Maintenant' : 'Dans ' + fmtDist(G.to)}</b><em>${esc(G.nx.ic === 2 ? (G.rem > 60 ? (st.head == null || Math.abs(rel) < 50 ? 'Continue' : dir) + ' jusqu’à : ' + tgt.t : 'Tu y es presque : ' + tgt.t) : G.nx.txt)}</em><small class="p3rem">Reste ${fmtDist(walk)} · ≈ ${Math.max(1, Math.round(walk / (st.wheel ? 55 : 70)))} min${st.wheel ? ' en fauteuil' : ''}</small>` : `<b>${fmtDist(walk)}</b><em>${dir} · ≈ ${Math.max(1, Math.round(walk / (st.wheel ? 55 : 70)))} min${st.wheel ? ' en fauteuil' : ' à pied'}</em>`}</div>
      <button class="p3x" id="p3x" aria-label="Arrêter">✕</button></div>
      ${G ? '<div class="p3bar"><i style="width:' + clamp(100 - (G.rem / G.L) * 100, 2, 100) + '%"></i></div>' : ''}
      ${tags.length ? `<div class="p3tags">${tags.map((t) => `<i>${t}</i>`).join('')}</div>` : ''}
      ${me && !far ? `<div class="p3gps ${me.acc < 15 ? 'ok' : me.acc < 35 ? 'mid' : 'bad'}"><i></i>${me.acc < 15 ? `GPS précis · ± ${Math.round(me.acc)} m` : me.acc < 35 ? `GPS moyen · ± ${Math.round(me.acc)} m` : `GPS faible · ± ${Math.round(me.acc)} m : sous les toits, suis les étapes et les numéros des portes`}</div>` : ''}
      <div class="p3chips">${st.prev && st.prev.id !== g.id && st.prev.city === city ? `<button id="p3prev">Partir de ${esc(st.prev.t.length > 18 ? st.prev.t.slice(0, 17) + '…' : st.prev.t)}</button>` : ''}${st.steps && st.steps.length > 1 && !far ? '<button id="p3steps" class="pl">Étapes</button>' : ''}<button id="p3st" ${st.prev && st.prev.id !== g.id ? 'class="pl"' : ''}>Choisir le départ</button><button id="p3wh" class="pl ${st.wheel ? 'on' : ''}">Fauteuil</button><button id="p3save" class="pl">Enregistrer</button><a href="${maps}" target="_blank" rel="noopener">Google Maps</a></div>`;
    h.classList.add('on');
    $('#p3x').onclick = () => { if (st.sim) stopSim(); setTarget(null, true); st.mode = 'free'; };
    $('#p3wh').onclick = () => quick('faut'); $('#p3st').onclick = () => askStart(); if ($('#p3steps')) $('#p3steps').onclick = stepsSheet; if ($('#p3prev')) $('#p3prev').onclick = () => { buzz(10); setStart(st.prev); };
    $('#p3save').onclick = () => { if (!S.places) S.places = []; if (S.places.some((x) => x.port === g.id)) { toast('Déjà dans tes lieux'); return; } S.places = [{ id: 'p' + Date.now(), n: g.t + (g.sub ? ' · ' + g.sub : ''), ic: 'porte', lat: g.lat, lng: g.lng, t: Date.now(), port: g.id }, ...S.places]; ctx.save(); buzz(15); toast('Ajoutée à tes lieux'); };
    if (G && !arrived && st.mode === 'guide') { const n = G.nx, k = n.at.toFixed(0);
      if (n.ic !== 2 && G.to < 14) speak('now' + k, n.txt.replace(/^Prends/, 'Prends').replace(/^Tourne/, 'Tourne') + ' maintenant.', [30, 60, 30]); else if (n.ic !== 2 && G.to < 55 && G.to > 22) speak('soon' + k, `Dans ${mNum(G.to)}, ${n.txt.charAt(0).toLowerCase() + n.txt.slice(1)}.`, 15); else if (n.ic === 2 && G.rem < 60 && G.rem > 25) speak('end', `${tgt.t} est à ${mNum(G.rem)}.`, 15);
      const now = performance.now(); if (G.off > 38 && (p.acc || 0) < 45) { if (!st.offT) st.offT = now; else if (now - st.offT > 7000) { st.offT = 0; route(); st.hud = ''; say('Je recalcule le chemin.'); buzz(20); } } else st.offT = 0; }
    if (!far && d != null && arrived && !st.arrived) { st.arrived = true; buzz([40, 70, 40]); say(`Tu es arrivé : ${g.t}.`); $('#p3').classList.add('arrive'); setTimeout(() => $('#p3') && $('#p3').classList.remove('arrive'), 2600); }
  };
  const quick = (q) => {
    buzz(8); const me = mePos();
    if (q === 'lieux') return ctx.openPlaces(); if (q === 'perdu') return ctx.openLost();
    if (q === 'faut') { st.wheel = !st.wheel; S.acc = st.wheel; ctx.save(); st.hud = ''; route(); toast(st.wheel ? 'Itinéraires sans marches ni escalators' : 'Mode fauteuil désactivé'); return; }
    const ref = me ? xz(me.lat, me.lng) : [st.cam.x, st.cam.z], d = (x, z) => Math.hypot(x - ref[0], z - ref[1]);
    if (q === 'near') { let L = pins; if (st.wheel && pins.some((p) => p.g.wc)) L = pins.filter((p) => p.g.wc); const b = L.slice().sort((a, c) => d(a.p.x, a.p.z) - d(c.p.x, c.p.z))[0]; if (b) setTarget(b.g); return; }
    const kinds = q === 'abl' && city === 'md' ? ['wc'] : [q]; let L = pois.filter((p) => kinds.includes(p.k)); if ((q === 'wc' || q === 'abl') && st.wheel && L.some((p) => p.wc)) L = L.filter((p) => p.wc);
    L.sort((a, c) => d(a.x, a.z) - d(c.x, c.z)); const b = L[0];
    if (q === 'wc' || q === 'abl') { const rows = (city === 'md' ? L.slice(0, 3) : ['hommes', 'femmes', ''].map((sx) => L.find((p) => wcSex(p) === sx)).filter(Boolean)).map((p) => ({ g: poiTarget(p), dd: d(p.x, p.z), n: q === 'abl' && city === 'mk' ? 'Abl.' : 'WC', b: p.wc ? ' · fauteuil' : '' }));
      const malls = lieux().filter((l) => /Centre commercial|Souk/.test(l.cat)).map((l) => ({ g: lieuG(l, 'Toilettes à l’intérieur en général, à confirmer sur place'), dd: d(l.x, l.z), n: '▣', b: ' · toilettes probables', a: l.n })).sort((a, c) => a.dd - c.dd).slice(0, 2);
      const all = [...rows.sort((a, c) => a.dd - c.dd), ...malls]; if (all.length) { const res = $('#p3res'); res.innerHTML = all.map((r, i) => `<button data-i="${i}"><span class="pnum">${r.n}</span><span><b>${esc(r.a || r.g.t)}</b><small>${me ? 'à ' + fmtDist(r.dd) : 'près du centre de la carte'}${r.b}</small></span></button>`).join(''); res.querySelectorAll('[data-i]').forEach((bt) => (bt.onclick = () => { res.innerHTML = ''; setTarget(all[+bt.dataset.i].g); })); return; } }
    if (!b) { toast(city === 'md' ? 'Non renseigné à Médine dans OpenStreetMap' : 'Aucun repère de ce type ici'); return; } setTarget(poiTarget(b));
  };
  const askStart = () => { st.pickStart = true; inp.placeholder = 'Départ : hôtel, porte, lieu…'; inp.value = ''; inp.focus(); toast('Tape ton point de départ'); };
  const fly = async () => { // survol : le trajet en perspective, puis parcouru comme à pied
    const my = ++st.seq, ok = () => alive && my === st.seq; if (!st.path || st.path.length < 2 || !tgt) return; st.mode = 'intro';
    const pts = st.path, cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const L = cum[cum.length - 1] || 1;
    const at = (u) => { const d = clamp(u, 0, 1) * L; let i = 1; while (i < pts.length - 1 && cum[i] < d) i++; const k = (d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; };
    const brg = (p, q) => (deg(Math.atan2(q[0] - p[0], -(q[1] - p[1]))) + 360) % 360, a = pts[0], b = pts[pts.length - 1], mins = Math.max(1, Math.round(L / (st.wheel ? 55 : 70)));
    cap(`${fmtDist(L)} · ≈ ${mins} min`); await tween({ x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, dist: fitDist(Math.hypot(a[0] - b[0], a[1] - b[1]) * 1.5 + 140), tilt: 38, az: brg(a, b) }, 1700); if (!ok()) return;
    await tween({ az: st.cam.az + 18 }, 1500); if (!ok()) return;
    cap('Départ : ' + (st.start ? st.start.t : 'ta position')); await tween({ x: a[0], z: a[1], dist: 300, tilt: 46, az: brg(at(0), at(30 / L)) }, 1700); if (!ok()) return;
    st.flying = my; cap('Survol du trajet'); const dur = clamp(L / 34, 7, 26) * 1000;
    await new Promise((res) => { const t0 = performance.now(); st.tw = { res, step: (now) => { const k = Math.min(1, (now - t0) / dur), u = k * k * (3 - 2 * k), p = at(u), q = at(u + 32 / L); st.cam.x = p[0]; st.cam.z = p[1]; if (u < 1 - 8 / L) st.cam.az += angD(st.cam.az, brg(p, q)) * 0.07; if (k >= 1) { st.tw = null; res(); } } }; }); if (!ok()) return;
    cap('Arrivée : ' + tgt.t); buzz(15); await tween({ dist: 260, tilt: 52, az: st.cam.az + 60 }, 2400); if (!ok()) return;
    st.flying = 0; st.mode = !st.start && mePos() ? 'guide' : 'free';
  };
  const intro = async (full) => {
    const my = ++st.seq, ok = () => alive && my === st.seq; st.mode = 'intro'; const D0 = fitDist(city === 'mk' ? 760 : 520), me = mePos();
    const A0 = city === 'mk' ? 205 : 8, cz0 = city === 'mk' ? -40 : -60;
    if (full) { Object.assign(st.cam, { x: 0, z: cz0, dist: D0 * 1.9, az: A0 - 70, tilt: 70 }); cap('Vue d’ensemble'); await tween({ az: A0, dist: D0 * 1.05, tilt: 68 }, 3400); if (!ok()) return; cap('Vue du ciel'); await tween({ tilt: 3, dist: D0 * 0.95 }, 1700); if (!ok()) return; }
    if (!tgt) { cap(`${PORTES[city].length} portes`); await tween({ tilt: 64, dist: D0 * 0.78, x: 0, z: cz0, az: A0 }, 1500); st.mode = 'free'; return; }
    if (!near(tgt)) { cap(tgt.t); st.mode = 'free'; return; }
    const b = xz(tgt.lat, tgt.lng), a = me ? xz(me.lat, me.lng) : null; cap(tgt.t + (tgt.sub ? ' · ' + tgt.sub : ''));
    const cx = a ? (a[0] + b[0]) / 2 : b[0], cz = a ? (a[1] + b[1]) / 2 : b[1], span = a ? Math.hypot(a[0] - b[0], a[1] - b[1]) * 1.5 + 90 : 240, brg = me ? geoBear(me, tgt) : st.cam.az;
    await tween({ x: cx, z: cz, dist: fitDist(span), tilt: 52, az: brg }, 1900); if (!ok()) return;
    if (me) { cap('Guidage'); st.mode = 'guide'; if (!st.said) { st.said = tgt.id; const d = st.pathLen || geoDist(me, tgt); say(`Direction ${tgt.t}, à ${mNum(d)}. ${st.steps && st.steps[0] ? st.steps[0].txt + '.' : ''}`); } } else st.mode = 'free';
  };
  const follow = () => { const me = mePos(); if (!me) return null; const a = xz(me.lat, me.lng), d = tgt ? geoDist(me, tgt) : 150; return { x: a[0], z: a[1], az: st.head != null ? st.head : ahead() ?? st.cam.az, tilt: 50, dist: clamp(d * 1.5 + 90, 130, 480) }; };
  let last = performance.now();
  const loop = (now) => {
    raf = 0; if (!alive || !ctx.isActive()) return; raf = requestAnimationFrame(loop); const dt = Math.min(0.1, (now - last) / 1000); last = now; if (!world) return;
    upPos();
    if (st.tw) st.tw.step(now); else if (st.mode === 'guide' && now > st.free) { const f = follow(); if (f) { const k = 1 - Math.pow(0.001, dt); st.cam.x = lerp(st.cam.x, f.x, k); st.cam.z = lerp(st.cam.z, f.z, k); st.cam.az += angD(st.cam.az, f.az) * k; st.cam.tilt = lerp(st.cam.tilt, f.tilt, k); st.cam.dist = lerp(st.cam.dist, f.dist, k * 0.6); } }
    if (st.orbit && !st.tw && !pts.size) { st.cam.az += st.orbit * dt; if (ctx.story && st.cam.dist > (st.dollyMin || 0)) st.cam.dist *= 1 - 0.007 * dt; }
    $('#p3re').hidden = !(st.mode === 'guide' && now <= st.free); $('#p3n').style.transform = `rotate(${-st.cam.az}deg)`;
    ghost(st.mode === 'guide' || !!st.flying); const wk = st.mode === 'guide' && !!tgt; if (wk !== st.wake) { st.wake = wk; try { ctx.keepAwake(wk); } catch {} } applyCam(); for (const f of world.extra.upd) f(dt);
    const me = mePos(); meG.visible = !!me; if (me) { let [x, z] = xz(me.lat, me.lng); const s = clamp(st.cam.dist * 0.016, 1.2, 30), u = meG.userData; if (st.mode === 'guide' && st.G && st.G.off < Math.max(10, (me.acc || 15) * 0.7)) { x = lerp(meG.position.x, st.G.px, 0.25); z = lerp(meG.position.z, st.G.pz, 0.25); } else if (meG.visible) { x = lerp(meG.position.x, x, 0.2); z = lerp(meG.position.z, z, 0.2); } meG.position.set(x, 1.6, z); u.w.scale.setScalar(s); u.d.scale.setScalar(s); u.acc.scale.setScalar(Math.max(s * 1.6, Math.min(me.acc || 0, 80))); u.cone.visible = st.head != null; u.cone.scale.setScalar(s * 4.2); u.cone.rotation.z = -rad(st.head || 0);
      if (tgt && !st.start && !st.pathAt) { route(); st.hud = ''; } }
    if (tgt) { const s = clamp(st.cam.dist * 0.012, 0.8, 16), pu = 1 + 0.25 * Math.sin(now / 300); beam.scale.set(s, 420, s); beam.position.y = 210; beam.material.opacity = 0.34 + 0.12 * Math.sin(now / 500); ring.scale.setScalar(s * 3.2 * pu); }
    routeWidth(); dashT.offset.x -= dt * 0.9;
    if (now - st.visT > 300) { st.visT = now; visUpd(); if (window.__p3ph !== st.ph) { st.ph = window.__p3ph; light(); } }
    hud(); ren.render(scene, cam);
    st.fps.push(dt); if (st.fps.length > 90) { const avg = st.fps.reduce((a, b) => a + b, 0) / st.fps.length; st.fps = []; if (avg > 0.045 && !st.low) { st.low = true; ren.setPixelRatio(1); sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } size(); } }
  };
  // gestes
  const pts = new Map(); let g0 = null, down = null;
  const stopTween = () => { st.flying = 0; if (st.tw) { st.tw = null; st.seq++; if (st.mode === 'intro') st.mode = tgt && mePos() ? 'guide' : 'free'; } };
  cvs.addEventListener('pointerdown', (e) => { cvs.setPointerCapture?.(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false }; g0 = null; stopTween(); });
  cvs.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId), cur = { x: e.clientX, y: e.clientY }; pts.set(e.pointerId, cur); const c = st.cam;
    if (down && Math.hypot(cur.x - down.x, cur.y - down.y) > 7) down.moved = true; if (down && down.moved) st.free = performance.now() + 9000;
    if (pts.size === 1 && down && down.moved) { const k = (2 * c.dist * Math.tan(rad(cam.fov / 2))) / innerHeight, dx = (cur.x - prev.x) * k, dy = ((cur.y - prev.y) * k) / Math.max(0.35, Math.cos(rad(c.tilt))), a = rad(c.az); c.x -= dx * Math.cos(a) - dy * Math.sin(a); c.z -= dx * Math.sin(a) + dy * Math.cos(a); const R = sc.R + 100; c.x = clamp(c.x, -R, R); c.z = clamp(c.z, -R, R); }
    else if (pts.size === 2) { const [a, b] = [...pts.values()], g = { d: Math.hypot(b.x - a.x, b.y - a.y), a: Math.atan2(b.y - a.y, b.x - a.x), my: (a.y + b.y) / 2 }; if (g0) { c.dist = clamp((c.dist * g0.d) / g.d, 45, 3200); c.az -= deg(g.a - g0.a); c.tilt = clamp(c.tilt - (g.my - g0.my) * 0.3, 0, 80); } g0 = g; if (down) down.moved = true; }
  });
  const pick = (x, y) => { let best = null, bd = 34; const v = new T.Vector3(), r = cvs.getBoundingClientRect(); for (const p of [...pins, ...extraPins, ...pois.filter((q) => q.vis)]) { if (!p.vis || !p.p) continue; v.copy(p.p).project(cam); if (v.z > 1) continue; const sx = r.left + ((v.x + 1) / 2) * r.width, sy = r.top + ((1 - v.y) / 2) * r.height - (p.s ? 14 : 0), d = Math.hypot(sx - x, sy - y); if (d < bd) { bd = d; best = p; } } return best; };
  const up = (e) => { pts.delete(e.pointerId); g0 = null; if (!pts.size && down && !down.moved && performance.now() - down.t < 500) { const p = pick(e.clientX, e.clientY); if (p) { buzz(10); setTarget(p.g || poiTarget(p)); } } if (!pts.size) down = null; };
  cvs.addEventListener('pointerup', up); cvs.addEventListener('pointercancel', (e) => { pts.delete(e.pointerId); g0 = null; down = null; });
  cvs.addEventListener('wheel', (e) => { e.preventDefault(); stopTween(); st.cam.dist = clamp(st.cam.dist * (e.deltaY < 0 ? 0.88 : 1.13), 45, 3200); st.free = performance.now() + 9000; }, { passive: false });
  $('#p3re').onclick = () => { st.free = 0; buzz(8); };
  $('#p3n').onclick = () => { stopTween(); st.free = performance.now() + 9000; tween({ az: 0, tilt: Math.min(st.cam.tilt, 30) }, 600); };
  $('#p3city').onclick = async () => { city = city === 'mk' ? 'md' : 'mk'; tgt = null; history.replaceState(null, '', '#/porte?c=' + city); await build(); intro(true); };
  const inp = $('#p3in'), res = $('#p3res');
  const CATS = [['Mosquées', 'mosquée'], ['Lieux de visite', 'visite'], ['Restaurants', 'resto'], ['Cafés', 'café'], ['Supermarchés', 'supermarché'], ['Pharmacies', 'pharmacie'], ['Souks', 'souk'], ['Argent', 'argent'], ['Hôtels', 'hôtel'], ['Turc', 'turc'], ['Poulet', 'poulet'], ['Burger', 'burger'], ['Pizza', 'pizza'], ['Indonésien', 'indonésien'], ['Poisson', 'poisson'], ['Glaces', 'glaces'], ['Dattes', 'dattes'], ['Cadeaux', 'cadeaux'], ['Carte SIM', 'sim']];
  const cats = () => { res.innerHTML = `<div class="p3cats">${CATS.map(([a, b]) => `<button data-cat="${b}">${a}</button>`).join('')}</div>`; res.querySelectorAll('[data-cat]').forEach((b) => (b.onpointerdown = (e) => { e.preventDefault(); inp.value = b.dataset.cat; inp.oninput(); })); };
  inp.onfocus = () => { if (!inp.value.trim()) cats(); }; inp.onblur = () => setTimeout(() => { if (!inp.value.trim() && res.querySelector('.p3cats')) res.innerHTML = ''; }, 200);
  inp.oninput = () => { const t = nrm(inp.value).trim(); if (!t) { if (document.activeElement === inp) cats(); else res.innerHTML = ''; return; }
    const G = PORTES.all.filter((g) => (g.num && g.num.split('-').some((x) => x === t || x.startsWith(t))) || g.k.includes(t) || nrm(g.t).includes(t)).sort((a, b) => (a.city === city ? 0 : 1) - (b.city === city ? 0 : 1)).slice(0, 4).map((g) => ({ g, n: g.num || '•', a: g.sub || g.t, b: `${g.t} · ${g.city === 'md' ? 'Médine' : 'La Mecque'}` }));
    const me0 = mePos(), ref = me0 ? xz(me0.lat, me0.lng) : [st.cam.x, st.cam.z], dd = (l) => Math.hypot(l.x - ref[0], l.z - ref[1]), ws = t.split(' ').filter((w) => w.length > 1);
    const Lb = t.length < 3 ? [] : lieux().filter((l) => ws.every((w) => l.k.includes(w))).sort((a, b) => dd(a) - dd(b)).slice(0, 5).map((l) => ({ g: lieuG(l), n: '▣', a: l.n, b: `${l.cat} · ${me0 ? 'à ' + fmtDist(dd(l)) : city === 'md' ? 'Médine' : 'La Mecque'}` }));
    const Pl = ctx.places().filter((p) => nrm(p.n).includes(t)).slice(0, 2).map((p) => ({ g: placeG(p), n: '★', a: p.n, b: 'Mon lieu' }));
    const Q = [['wc', 'toilettes wc'], ['abl', 'ablutions woudou wudu'], ['asc', 'ascenseur'], ['eau', 'eau zamzam fontaine']].filter(([, k]) => t.length > 1 && k.split(' ').some((w) => w.startsWith(t))).map(([q, k]) => ({ q, n: '➤', a: k.split(' ')[0][0].toUpperCase() + k.split(' ')[0].slice(1) + ' les plus proches', b: 'Le plus proche de toi' }));
    const W = t.length >= 3 && navigator.onLine ? [{ web: inp.value.trim(), n: '⌕', a: `Chercher « ${inp.value.trim()} » plus loin`, b: 'Recherche en ligne dans toute la ville' }] : [];
    const L = [...G, ...Pl, ...Q, ...Lb].slice(0, 7).concat(W); res.innerHTML = L.length ? L.map((x, i) => `<button data-i="${i}"><span class="pnum ${x.g && x.g.fem ? 'fem' : ''}">${esc(x.n)}</span><span><b>${esc(x.a)}</b><small>${esc(x.b)}</small></span></button>`).join('') : '<p>Aucun résultat</p>';
    res.querySelectorAll('[data-i]').forEach((b) => (b.onclick = async () => { const x = L[+b.dataset.i]; if (x.web) return web(x.web); inp.value = ''; res.innerHTML = ''; inp.blur(); if (st.pickStart && x.g && x.g.city === city) { inp.placeholder = 'Porte, hôtel, resto, souk…'; return setStart(x.g); } if (x.q) return quick(x.q); if (x.g.city !== city) { city = x.g.city; tgt = x.g; await build(); intro(true); } else setTarget(x.g); })); };
  const web = async (qs) => { res.innerHTML = '<p>Recherche en ligne…</p>'; try { const o = sc.o, r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=6&accept-language=fr&bounded=1&viewbox=${o[1] - 0.2},${o[0] + 0.2},${o[1] + 0.2},${o[0] - 0.2}&q=${encodeURIComponent(qs)}`), J = await r.json();
      if (!J.length) { res.innerHTML = '<p>Rien trouvé en ligne. Essaie un autre nom, ou Google Maps.</p>'; return; }
      res.innerHTML = J.map((x, i) => `<button data-w="${i}"><span class="pnum">⌕</span><span><b>${esc(x.display_name.split(',')[0])}</b><small>${esc(x.display_name.split(',').slice(1, 3).join(',').trim())}</small></span></button>`).join('') + '<p style="font-size:11px">© contributeurs OpenStreetMap</p>';
      res.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { const x = J[+b.dataset.w]; inp.value = ''; res.innerHTML = ''; inp.blur(); setTarget({ id: 'web' + x.place_id, t: x.display_name.split(',')[0], sub: 'Résultat en ligne', ar: '', lat: +x.lat, lng: +x.lon, city }); })); } catch { res.innerHTML = '<p>Recherche en ligne impossible pour l’instant.</p>'; } };
  const onNav = () => { if (st.sim) return; if (NAV.head != null) { st.head0 = NAV.head; st.head = st.head == null ? NAV.head : st.head + angD(st.head, NAV.head) * 0.35; } else if (st.gpsHead != null) st.head = st.head == null ? st.gpsHead : st.head + angD(st.head, st.gpsHead) * 0.3; };
  ctx.navStart(onNav);
  const askComp = () => { if (NAV.needPerm && st.head == null && !st.asked) { st.asked = true; try { NAV.needPerm(); } catch {} } }; askComp(); view.addEventListener('pointerdown', askComp, { capture: true, once: true });
  addEventListener('resize', size);
  const api = { destroy() { alive = false; if (ctx.story) window.__p3ph = undefined; try { ctx.keepAwake(false); } catch {} cancelAnimationFrame(raf); removeEventListener('resize', size); try { scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { for (const k of ['map', 'emissiveMap']) if (m[k]) m[k].dispose(); m.dispose(); }); }); ren.dispose(); ren.forceContextLoss(); } catch {} }, st, setHead: (v) => { st.head = v; st.hud = ''; }, pickId: (id) => setTarget(PORTES.all.find((g) => g.id === id)), refreshPlaces: () => { if (sc) addPlacePins(); }, pickPlace: (p) => setTarget(placeG(p)), setStart, fly, startSim, debugPins: () => { const v = new T.Vector3(), r = cvs.getBoundingClientRect(); return pins.filter((p) => p.vis).map((p) => { v.copy(p.p).project(cam); return [Math.round(r.left + ((v.x + 1) / 2) * r.width), Math.round(r.top + ((1 - v.y) / 2) * r.height), p.g.id]; }).filter((q) => q[1] > 140 && q[1] < 700 && q[0] > 30 && q[0] < 380); } };
  await build();
  if (ctx.query) { inp.value = ctx.query; inp.oninput(); }
  if (ctx.near && !tgt) { const p = NAV.pos || (await ctx.getPos().catch(() => null)); if (p && near(p)) { const a = xz(p.lat, p.lng); const b = pins.slice().sort((u, v) => Math.hypot(u.p.x - a[0], u.p.z - a[1]) - Math.hypot(v.p.x - a[0], v.p.z - a[1]))[0]; if (b) setTarget(b.g, true); } }
  api.view = async (v) => { if (v.city && v.city !== city) { city = v.city; tgt = null; await build(); if (v.jump) Object.assign(st.cam, v.jump); } const my = ++st.seq; st.orbit = 0; await tween({ x: v.x, z: v.z, dist: v.dist, az: v.az, tilt: v.tilt }, v.ms || 2600); if (st.seq !== my) return; if (v.to) { await new Promise((r) => setTimeout(r, v.hold || 900)); if (st.seq !== my) return; await tween(v.to, v.toMs || 15000); if (st.seq !== my) return; } st.dollyMin = (v.to && v.to.dist || v.dist) * 0.8; st.orbit = v.orbit || 0; };
  api.phase = (ph) => { window.__p3ph = ph; st.ph = ph; if (world) light(); };
  raf = requestAnimationFrame(loop); if (ctx.story) { st.mode = 'free'; Object.assign(st.cam, { x: 0, z: 0, dist: 2600, az: 120, tilt: 74 }); } else intro(true);
  return api;
}
