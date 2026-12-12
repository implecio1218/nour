/* Nour · voyage vu de l'espace (three.js, hors ligne). Images de la Terre : NASA (Blue Marble, Black Marble), domaine public. */
import * as T from './vendor/three.module.min.js';

const R = Math.PI / 180;
const P = { FR: [48.86, 2.35, 'Paris'], JED: [21.54, 39.17, 'Djeddah'], MK: [21.4225, 39.8262, 'La Mecque'], MD: [24.4672, 39.6112, 'Médine'] };
const v3 = (lat, lon, r = 1) => { const ph = (90 - lat) * R, th = (90 - lon) * R; return new T.Vector3(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)); };
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const slerp = (a, b, t) => { const w = a.angleTo(b), s = Math.sin(w); if (s < 1e-6) return a.clone(); return a.clone().multiplyScalar(Math.sin((1 - t) * w) / s).add(b.clone().multiplyScalar(Math.sin(t * w) / s)); };
let TEX = null;
const load = (u) => new Promise((ok, ko) => new T.TextureLoader().load(u, (t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; ok(t); }, undefined, ko));
export const warm = () => (TEX = TEX || Promise.all([load('data/terre/jour.jpg'), load('data/terre/nuit.jpg'), load('data/terre/hedjaz.jpg')]).catch((e) => { TEX = null; throw e; }));

const VS = `varying vec2 vUv; varying vec3 vN; varying vec3 vP; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const FS = `uniform sampler2D day; uniform sampler2D night; uniform vec3 sun; uniform float isP; varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){ vec3 n=normalize(vN); float d=dot(n,normalize(sun)); float lit=smoothstep(-.18,.32,d);
  vec3 c=texture2D(day,vUv).rgb; float g=dot(c,vec3(.3,.59,.11));
  vec3 moon=mix(vec3(g),c,.55)*vec3(.34,.42,.62)*.62; vec3 col=mix(moon,c*1.06,lit);
  float a=1.;
  if(isP<.5){ vec3 l=texture2D(night,vUv).rgb; float li=max(l.r,max(l.g,l.b)); col+=vec3(1.,.74,.42)*pow(li,1.25)*2.1*(1.-lit); }
  else { vec2 e=min(vUv,1.-vUv); a=smoothstep(0.,.07,e.x)*smoothstep(0.,.07,e.y); }
  vec3 v=normalize(cameraPosition-vP); float f=pow(1.-max(dot(n,v),0.),3.2);
  col+=vec3(.25,.5,1.)*f*(.25+.75*lit)*.9; col=mix(col,vec3(1.,.55,.28),smoothstep(.0,.22,d)*smoothstep(.42,.12,d)*.16);
  gl_FragColor=vec4(col,a); }`;
const AFS = `uniform vec3 sun; varying vec3 vN; varying vec3 vP; void main(){ vec3 n=normalize(vN); vec3 v=normalize(cameraPosition-vP); float f=pow(max(0.,.74+dot(n,v)),5.); float d=dot(n,normalize(sun)); gl_FragColor=vec4(mix(vec3(.16,.3,.75),vec3(.45,.72,1.),smoothstep(-.3,.5,d))*f*(.35+.65*smoothstep(-.4,.4,d)),1.); }`;
const glow = (c1, c2) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, c1); g.addColorStop(0.25, c2); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); };

export async function voyage(host, from, to, label, sub, opt = {}) {
  const [day, night, hed] = await warm();
  const el = document.createElement('div'); el.className = 'prvoy g3';
  el.innerHTML = `<canvas></canvas><div class="pvlab"></div><div class="pvflash"></div><div class="pvtx"><small></small><b></b></div>`;
  el.querySelector('small').textContent = sub || 'Le voyage'; el.querySelector('b').textContent = label;
  host.appendChild(el);
  const cv = el.querySelector('canvas'), W = () => el.clientWidth || innerWidth, H = () => el.clientHeight || innerHeight;
  const rn = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  rn.setPixelRatio(Math.min(devicePixelRatio || 1, opt.dpr || 2)); rn.setSize(W(), H(), false); rn.setClearColor(0x02040b, 1);
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(46, W() / H(), 0.002, 60);
  const A = v3(P[from][0], P[from][1]), B = v3(P[to][0], P[to][1]), ang = A.angleTo(B), far = ang > 0.3;
  const sun = far ? v3(14, -72) : v3(12, -33);
  // étoiles
  { const n = 2600, p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, t = Math.random() * 6.283, r = Math.sqrt(1 - u * u); p[i * 3] = 40 * r * Math.cos(t); p[i * 3 + 1] = 40 * u; p[i * 3 + 2] = 40 * r * Math.sin(t); s[i] = Math.random(); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('s', new T.BufferAttribute(s, 1));
    sc.add(new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { pr: { value: rn.getPixelRatio() } }, vertexShader: `attribute float s; varying float vs; uniform float pr; void main(){ vs=s; gl_PointSize=(.8+s*s*2.6)*pr; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying float vs; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(mix(vec3(.75,.85,1.),vec3(1.,.93,.8),vs),smoothstep(.5,.0,d)*(.35+.65*vs)); }` }))); }
  // Terre
  const um = (o) => ({ day: { value: o.day }, night: { value: night }, sun: { value: sun }, isP: { value: o.patch } });
  const earth = new T.Mesh(new T.SphereGeometry(1, 160, 96), new T.ShaderMaterial({ uniforms: um({ day, patch: 0 }), vertexShader: VS, fragmentShader: FS }));
  earth.rotation.y = -Math.PI / 2; sc.add(earth);
  { const lo0 = 36.9, lo1 = 42.2, la0 = 19.3, la1 = 26.4; const g = new T.SphereGeometry(1.0004, 48, 64, (lo0 + 180) * R, (lo1 - lo0) * R, (90 - la1) * R, (la1 - la0) * R);
    const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: um({ day: hed, patch: 1 }), vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false })); m.rotation.y = -Math.PI / 2; m.renderOrder = 1; sc.add(m); }
  { const m = new T.Mesh(new T.SphereGeometry(1.045, 96, 64), new T.ShaderMaterial({ uniforms: { sun: { value: sun } }, vertexShader: VS, fragmentShader: AFS, side: T.BackSide, blending: T.AdditiveBlending, transparent: true, depthWrite: false })); sc.add(m); }
  // arc
  const hMax = far ? 0.16 : 0.0002, N = 220, pts = [];
  if (far) for (let i = 0; i <= N; i++) { const t = i / N; pts.push(slerp(A, B, t).multiplyScalar(1.0012 + Math.sin(Math.PI * t) * hMax)); }
  else { // couloir côtier approximatif (Djeddah, puis le long de la mer Rouge), posé au sol
    const mk = v3(P.MK[0], P.MK[1]), md = v3(P.MD[0], P.MD[1]), way = [mk, v3(21.56, 39.2), v3(22.45, 39.15), v3(23.55, 39.3), md]; if (from === 'MD') way.reverse();
    const c0 = new T.CatmullRomCurve3(way, false, 'centripetal'); for (let i = 0; i <= N; i++) pts.push(c0.getPoint(i / N).normalize().multiplyScalar(1.0012)); }
  const curve = new T.CatmullRomCurve3(pts), rad = far ? 0.0018 : 0.00022;
  const tube = new T.Mesh(new T.TubeGeometry(curve, N, rad, 8, false), new T.MeshBasicMaterial({ color: 0xffd58a, transparent: true, opacity: 0.95 })); tube.renderOrder = 3; tube.geometry.setDrawRange(0, 0); sc.add(tube);
  const halo = new T.Mesh(new T.TubeGeometry(curve, N, rad * 3.2, 8, false), new T.MeshBasicMaterial({ color: 0xffb860, transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false })); halo.renderOrder = 2; halo.geometry.setDrawRange(0, 0); sc.add(halo);
  const idxN = tube.geometry.index.count, idxH = halo.geometry.index.count;
  const gt = glow('rgba(255,255,255,1)', 'rgba(255,214,140,.85)'), spr = (s, o = 1) => { const m = new T.Sprite(new T.SpriteMaterial({ map: gt, blending: T.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: o, sizeAttenuation: false })); m.scale.setScalar(s); m.renderOrder = 5; sc.add(m); return m; };
  const k = 1, head = spr(0.045), sa = spr(0.03, 0.9), sb = spr(0.05, 1); sa.position.copy(A).multiplyScalar(1.002); sb.position.copy(B).multiplyScalar(1.002);
  // étiquettes
  const lab = el.querySelector('.pvlab'), names = [from, to].concat(from === 'FR' && to === 'JED' ? ['MK'] : to === 'MD' && from === 'FR' ? ['MK'] : []).map((id) => { const d = document.createElement('span'); d.textContent = P[id][2]; if (id === to) d.className = 'to'; lab.appendChild(d); return { d, p: v3(P[id][0], P[id][1], 1.003), id }; });
  // caméra
  const up = B.clone().sub(A).normalize(), a0 = far ? 0.7 : 0.05, aM = far ? 1.75 : 0.085, a1 = far ? 0.42 : 0.045, lagF = far ? 0.16 : 1.5;
  const frame = (t) => {
    const u = ease(sm(0.1, 0.9, t)), c = slerp(A, B, u), alt = t < 0.5 ? a0 + (aM - a0) * ease(sm(0.02, 0.5, t)) : aM + (a1 - aM) * ease(sm(0.5, 0.97, t));
    const back = c.clone().addScaledVector(up, -alt * lagF * (0.55 + 0.45 * Math.sin(Math.PI * t))).normalize();
    cam.position.copy(back).multiplyScalar(1 + alt); cam.up.copy(up); cam.lookAt(c.clone().addScaledVector(up, alt * 0.18)); cam.rotateZ((far ? 0.07 : 0.04) * Math.sin(Math.PI * 2 * t));
    const pr = ease(sm(0.16, 0.86, t)); let n = Math.floor(pr * N) * (idxN / N); tube.geometry.setDrawRange(0, n - (n % 3)); n = Math.floor(pr * N) * (idxH / N); halo.geometry.setDrawRange(0, n - (n % 3));
    head.position.copy(curve.getPoint(Math.min(1, pr))); { const fo = 1 - sm(0.84, 0.96, t); tube.material.opacity = 0.95 * fo; halo.material.opacity = 0.16 * fo; } head.material.opacity = sm(0.14, 0.2, t) * (1 - sm(0.9, 0.97, t));
    const pu = 1 + 0.35 * Math.sin(t * 40); sb.scale.setScalar(0.05 * pu * (1 + 0.8 * sm(0.8, 1, t)));
    rn.render(sc, cam);
    const w = W(), h = H(), cp = cam.position; for (const o of names) { const q = o.p.clone().project(cam), vis = o.p.clone().sub(cp).dot(o.p) < 0 && q.z < 1; const show = vis && (o.id === from ? t < 0.5 : o.id === to ? t > 0.42 : t > 0.55); o.d.style.opacity = show ? 1 : 0; o.d.style.transform = `translate(${(q.x * 0.5 + 0.5) * w}px, ${(-q.y * 0.5 + 0.5) * h}px)`; }
  };
  const DUR = opt.dur || (far ? 8200 : 7000);
  if (opt.manual) { frame(0); return { frame, el, dur: DUR, end: () => { rn.dispose(); el.remove(); } }; }
  await new Promise((res) => { let t0 = 0, raf = 0; const onr = () => { cam.aspect = W() / H(); cam.updateProjectionMatrix(); rn.setSize(W(), H(), false); }; addEventListener('resize', onr);
    const stop = () => { cancelAnimationFrame(raf); removeEventListener('resize', onr); el.onclick = null; setTimeout(() => { try { rn.dispose(); rn.forceContextLoss(); } catch {} el.remove(); }, 900); res(); };
    const tick = (now) => { if (!el.isConnected) { cancelAnimationFrame(raf); removeEventListener('resize', onr); try { rn.dispose(); } catch {} return res(); } t0 = t0 || now; const t = Math.min(1, (now - t0) / DUR); frame(t); if (t > (far ? 0.9 : 0.93)) el.classList.add('out'); if (t >= 1) return stop(); raf = requestAnimationFrame(tick); };
    el.onclick = () => { t0 = performance.now() - DUR * 0.93; }; raf = requestAnimationFrame(tick); });
}
