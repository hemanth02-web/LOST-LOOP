/* LostLoop – interactive 3D model of the RV University Mysuru campus.
   Modelled from the official campus render (YV Architects): building positions, heights and
   materials are approximate. Uses three.js (MIT licence), bundled locally in /vendor/three. */
import * as THREE from '../vendor/three/three.module.min.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';

const S = 10;                                   // map pixels per 3D unit (same layout as the 2D plan)
const P = (x, y) => [(x - 500) / S, (y - 340) / S];

/* ---------- procedural textures ---------- */
function facade(widthUnits, heightUnits, o) {
  const cols = Math.max(2, Math.round(widthUnits / (o.colW || 1.1)));
  const floors = Math.max(1, Math.round(heightUnits / (o.floorH || 0.75)));
  const cw = 32, fh = 28;
  const c = document.createElement('canvas');
  c.width = Math.min(1024, cols * cw); c.height = Math.min(1024, floors * fh);
  const g = c.getContext('2d'), sx = c.width / cols, sy = c.height / floors;
  g.fillStyle = o.wall; g.fillRect(0, 0, c.width, c.height);
  for (let f = 0; f < floors; f++) {
    if (o.band) { g.fillStyle = o.band; g.fillRect(0, f * sy + sy * 0.82, c.width, sy * 0.18); }
    for (let k = 0; k < cols; k++) {
      if (o.accent && (k % 5 === 2)) { g.fillStyle = o.accent; g.fillRect(k * sx, f * sy, sx, sy); continue; }
      g.fillStyle = o.win; g.fillRect(k * sx + sx * 0.18, f * sy + sy * 0.22, sx * 0.64, sy * 0.5);
    }
  }
  if (o.glass) { g.fillStyle = 'rgba(140,190,225,.55)'; g.fillRect(0, 0, c.width, c.height); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function stripes(a, b, n) {
  const c = document.createElement('canvas'); c.width = 16; c.height = 256;
  const g = c.getContext('2d');
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(0, i * 256 / n, 16, 256 / n); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const mat = (color, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, extra || {}));

/* ---------- campus data (pixel coords of the 2D plan, heights in units) ---------- */
const WHITE = { wall: '#f4f1ec', win: '#55657a', band: '#e2ddd4', roof: '#e6e2db' };
const HOSTEL = { wall: '#f3eee8', win: '#5b6878', accent: '#d9825a', roof: '#e8e2da', floorH: 0.62 };
const BUILDINGS = [
  { x: 92, y: 330, w: 74, d: 120, h: 11, s: { wall: '#ececed', win: '#8e9aa8', roof: '#d9d9db', floorH: 0.8 } },          // faculty housing
  { x: 176, y: 129, w: 52, d: 118, h: 15, s: HOSTEL }, { x: 234, y: 120, w: 52, d: 124, h: 16, s: HOSTEL }, { x: 292, y: 124, w: 52, d: 112, h: 14, s: HOSTEL }, // boys' hostel
  { x: 386, y: 86, w: 56, d: 88, h: 15, s: HOSTEL }, { x: 446, y: 86, w: 56, d: 88, h: 16, s: HOSTEL },                // girls' hostel
  { x: 507, y: 77, w: 58, d: 58, h: 6, s: WHITE },                                                                          // school of business
  { x: 591, y: 49, w: 66, d: 54, h: 5, s: WHITE },                                                                          // school of management
  { x: 606, y: 149, w: 80, d: 62, h: 4.5, s: { wall: '#eef2f5', win: '#6f9cc0', roof: '#d6dde3', glass: true } },        // library
  { x: 817, y: 93, w: 98, d: 66, h: 6, s: WHITE },                                                                          // allied health
  { x: 922, y: 191, w: 80, d: 92, h: 6, s: WHITE },                                                                         // pharmacy
  { x: 776, y: 191, w: 172, d: 26, h: 5.5, s: WHITE }, { x: 776, y: 287, w: 172, d: 26, h: 5.5, s: WHITE },                // engineering (courtyard block)
  { x: 703, y: 239, w: 26, d: 70, h: 5.5, s: WHITE }, { x: 849, y: 239, w: 26, d: 70, h: 5.5, s: WHITE },
  { x: 615, y: 330, w: 42, d: 28, h: 4.5, r: -0.35, s: WHITE }, { x: 655, y: 343, w: 42, d: 30, h: 4.5, s: WHITE }, { x: 694, y: 356, w: 42, d: 28, h: 4.5, r: 0.4, s: WHITE }, // pure & applied sciences
  { x: 215, y: 424, w: 64, d: 44, h: 2.2, s: { wall: '#f6e5c8', win: '#7a6a55', roof: '#c9b38f' } },                     // south cafe + pavilion
  { x: 441, y: 439, w: 118, d: 78, h: 4.5, s: { wall: '#3d4148', win: '#22252a', roof: '#4e5259', colW: 2.2 } },          // sports complex
  { x: 736, y: 478, w: 56, d: 40, h: 2.2, s: WHITE },                                                                       // post office
  { x: 471, y: 585, w: 102, d: 74, h: 4.5, s: { wall: '#e4d8c4', win: '#6d5d4a', band: '#cdbfa6', roof: '#d1c4ad' } },  // administrative block
  { x: 838, y: 587, w: 76, d: 54, h: 2.4, s: WHITE }                                                                        // guest house
];
/* label anchor height for each location id */
const LABEL_H = {
  'Faculty Housing': 12.5, "Boys' Hostel": 17.5, "Girls' Hostel": 17.5, 'School of Business': 7.5, 'School of Management': 9.5,
  'Library': 6, 'North Café': 14.5, 'School of Allied Health Sciences': 7.5, 'School of Pharmacy': 7.5, 'School of Engineering': 7,
  'School of Pure & Applied Sciences': 6, 'Stadium': 3, 'South Café & Pavilion': 3.8, 'Sports Complex': 6.5, 'Auditorium': 7.5,
  'Post Office': 3.8, 'Administrative Block': 6, 'Guest House': 4, 'Main Gate & Parking': 2.5
};

function box(scene, b) {
  const [cx, cz] = P(b.x, b.y), w = b.w / S, d = b.d / S, h = b.h;
  const fw = facade(w, h, b.s), fd = facade(d, h, b.s), roof = mat(b.s.roof || '#ddd');
  const side = (t) => mat('#ffffff', { map: t });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side(fd), side(fd), roof, roof, side(fw), side(fw)]);
  m.position.set(cx, h / 2, cz); if (b.r) m.rotation.y = -b.r;
  m.castShadow = m.receiveShadow = true; scene.add(m);
  const top = new THREE.Mesh(new THREE.BoxGeometry(w * 0.3, 0.6, d * 0.25), mat('#cfcac2'));   // roof services block
  top.position.set(cx, h + 0.3, cz); if (b.r) top.rotation.y = -b.r; top.castShadow = true; scene.add(top);
}

function flat(scene, shape, color, y) {
  const m = new THREE.Mesh(new THREE.ShapeGeometry(shape, 48), mat(color, { side: THREE.DoubleSide }));
  m.rotation.x = Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m;
}
const ellipse = (cx, cz, rx, rz) => { const s = new THREE.Shape(); s.absellipse(cx, cz, rx, rz, 0, Math.PI * 2, false); return s; };
function strip(scene, x1, y1, x2, y2, width, color, y) {
  const [a, b] = P(x1, y1), [c, d] = P(x2, y2), len = Math.hypot(c - a, d - b);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(len, width), mat(color));
  m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(d - b, c - a);
  m.position.set((a + c) / 2, y, (b + d) / 2); m.receiveShadow = true; scene.add(m); return m;
}

function buildCampus(scene) {
  // ground
  const g = new THREE.Mesh(new THREE.PlaneGeometry(220, 160), mat('#9cc483')); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
  const campus = new THREE.Shape(); campus.moveTo(-49, -33); campus.lineTo(49, -33); campus.lineTo(49, 33); campus.lineTo(-49, 33); campus.lineTo(-49, -33);
  flat(scene, campus, '#b9db9f', 0.01);
  // future expansion areas
  const fe = (pts) => { const s = new THREE.Shape(); pts.forEach((p, i) => { const [x, z] = P(p[0], p[1]); i ? s.lineTo(x, z) : s.moveTo(x, z); }); return s; };
  flat(scene, fe([[30, 500], [320, 505], [345, 660], [30, 660]]), '#d3e6c2', 0.02);
  flat(scene, fe([[905, 545], [990, 545], [990, 665], [905, 665]]), '#d3e6c2', 0.02);
  // ring road + spurs
  const [rcx, rcz] = P(400, 335);
  const ring = ellipse(rcx, rcz, 27.2, 20.2); ring.holes.push(ellipse(rcx, rcz, 25.2, 18.2));
  flat(scene, ring, '#d9d4c7', 0.03);
  [[662, 330, 705, 330], [560, 145, 560, 210], [640, 600, 470, 525], [640, 600, 745, 662], [150, 330, 120, 330], [400, 143, 400, 118], [235, 190, 235, 160]]
    .forEach((r) => strip(scene, r[0], r[1], r[2], r[3], 2, '#d9d4c7', 0.03));
  // main road (flyover side) with lane marks
  strip(scene, 690, 700, 1010, 470, 3.6, '#8f8c84', 0.05);
  for (let i = 0; i < 12; i++) { const t = (i + 0.5) / 12; strip(scene, 690 + 320 * t - 6, 700 - 230 * t + 4.3, 690 + 320 * t + 6, 700 - 230 * t - 4.3, 0.18, '#f4f1e8', 0.06); }
  // entrance plaza with flag
  const [px, pz] = P(640, 598);
  flat(scene, ellipse(px, pz, 3, 3), '#e8e3d6', 0.04);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.5), mat('#9a9a9a')); pole.position.set(px, 2.25, pz); pole.castShadow = true; scene.add(pole);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), mat('#f58b2a', { side: THREE.DoubleSide })); flag.position.set(px + 0.72, 4, pz); scene.add(flag);
  // stadium: track, field, low stand, twin arches
  const [sx, sz] = P(385, 285);
  const track = ellipse(sx, sz, 15, 8.8); track.holes.push(ellipse(sx, sz, 12.4, 6.6)); flat(scene, track, '#cf7a61', 0.05);
  flat(scene, ellipse(sx, sz, 12.4, 6.6), '#5fb35a', 0.05);
  const lines = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(14.5, 6.6)), new THREE.LineBasicMaterial({ color: '#eaf7e6' }));
  lines.rotation.x = -Math.PI / 2; lines.position.set(sx, 0.07, sz); scene.add(lines);
  const stand = ellipse(sx, sz, 15.8, 9.6); stand.holes.push(ellipse(sx, sz, 15, 8.8));
  const st = new THREE.Mesh(new THREE.ExtrudeGeometry(stand, { depth: 0.7, bevelEnabled: false, curveSegments: 48 }), mat('#d8d3c9'));
  st.rotation.x = Math.PI / 2; st.position.y = 0.7; st.castShadow = st.receiveShadow = true; scene.add(st);
  const archMat = mat('#ffffff', { roughness: 0.4 });
  [[-1, 1], [1, 1]].forEach(([k]) => {
    const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, a = Math.PI * t; pts.push(new THREE.Vector3(sx - 15.5 * Math.cos(a) * 1.02, 9.5 * Math.sin(a), sz + k * (4.2 - 8.4 * t) * 0.9)); }
    const arch = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.22, 8, false), archMat); arch.castShadow = true; scene.add(arch);
  });
  // buildings
  BUILDINGS.forEach((b) => box(scene, b));
  // auditorium: drum + cone roof
  const [ax, az] = P(605, 500);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 2.8, 48), mat('#ffffff', { map: facade(35, 2.8, { wall: '#efe9e0', win: '#4f5a66', colW: 1.2 }) }));
  drum.position.set(ax, 1.4, az); drum.castShadow = drum.receiveShadow = true; scene.add(drum);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(6.6, 3.6, 48), mat('#6b5a4e')); cone.position.set(ax, 4.6, az); cone.castShadow = true; scene.add(cone);
  // overhead water tank + north cafe
  const [ox, oz] = P(700, 92);
  const cafe = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 1.8, 40), mat('#dfe9ef', { roughness: 0.3 })); cafe.position.set(ox, 0.9, oz); cafe.castShadow = true; scene.add(cafe);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.9, 11, 32), mat('#ffffff', { map: stripes('#9c4a32', '#f1e6dc', 14) })); shaft.position.set(ox, 5.5, oz); shaft.castShadow = true; scene.add(shaft);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 2.2, 1.6, 40), mat('#f1ece6')); tank.position.set(ox, 11.6, oz); tank.castShadow = true; scene.add(tank);
  // guest house pool + bus parking
  const [gx, gz] = P(838, 635); flat(scene, ellipse(gx, gz, 2.6, 1.2), '#8fd0e8', 0.05);
  for (let i = 0; i < 5; i++) { const [bx, bz] = P(525 + i * 14, 642); const bus = new THREE.Mesh(new THREE.BoxGeometry(1, 0.9, 2.6), mat('#f2c94c')); bus.position.set(bx, 0.45, bz); bus.castShadow = true; scene.add(bus); }
  // trees (instanced), kept clear of buildings, roads and the stadium
  const blocked = (x, y) => {
    if (((x - 385) / 165) ** 2 + ((y - 285) / 100) ** 2 < 1) return true;
    const rr = ((x - 400) / 262) ** 2 + ((y - 335) / 192) ** 2; if (rr > 0.86 && rr < 1.16) return true;
    if (Math.abs((y - 700) + (x - 690) * 230 / 320) < 26 && x > 640) return true;
    return BUILDINGS.some((b) => Math.abs(x - b.x) < b.w / 2 + 14 && Math.abs(y - b.y) < b.d / 2 + 14) ||
      Math.hypot(x - 605, y - 500) < 76 || Math.hypot(x - 700, y - 92) < 42 || Math.hypot(x - 640, y - 598) < 44 || (x > 505 && x < 600 && y > 625);
  };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spots = [];
  for (let i = 0; i < 2600 && spots.length < 340; i++) { const x = rnd() * 1000, y = rnd() * 680; if (!blocked(x, y)) spots.push([x, y]); }
  for (let i = 0; i < 60; i++) spots.push([rnd() * 1300 - 150, rnd() < 0.5 ? -60 - rnd() * 90 : 700 + rnd() * 90]);
  const crown = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), mat('#ffffff'), spots.length);
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.16, 1), mat('#7a5a3c'), spots.length);
  const o = new THREE.Object3D(), col = new THREE.Color(), greens = ['#5e9e4e', '#6fae57', '#4f8f45', '#7fb862', '#8fbf5f'];
  spots.forEach(([x, y], i) => {
    const [tx, tz] = P(x, y), sc = 0.8 + rnd() * 0.9;
    o.position.set(tx, 0.5 * sc, tz); o.scale.set(1, sc, 1); o.rotation.set(0, 0, 0); o.updateMatrix(); trunk.setMatrixAt(i, o.matrix);
    o.position.set(tx, 1.2 * sc + 0.5, tz); o.scale.set(sc, sc * 1.1, sc); o.updateMatrix(); crown.setMatrixAt(i, o.matrix);
    crown.setColorAt(i, col.set(greens[Math.floor(rnd() * greens.length)]));
  });
  crown.castShadow = trunk.castShadow = true; scene.add(trunk); scene.add(crown);
}

/* ---------- public API ---------- */
export function mount(container, locs, counts, onSelect) {
  const test = document.createElement('canvas');
  if (!(test.getContext('webgl2') || test.getContext('webgl'))) throw new Error('WebGL is not available');

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#dce8f1'); scene.fog = new THREE.Fog('#dce8f1', 120, 230);
  scene.add(new THREE.HemisphereLight('#eef6ff', '#6f8f52', 1.15));
  const sun = new THREE.DirectionalLight('#fff3df', 2.2); sun.position.set(-45, 70, 25); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 55, bottom: -55, near: 10, far: 220 }); sun.shadow.bias = -0.0004;
  scene.add(sun);
  buildCampus(scene);
  const solids = []; scene.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && o.castShadow) solids.push(o); });
  const ray = new THREE.Raycaster(); let frame = 0;

  const camera = new THREE.PerspectiveCamera(34, 1, 1, 600);
  const HOME = { pos: new THREE.Vector3(14, 62, 92), target: new THREE.Vector3(2, 0, 2) };
  camera.position.copy(HOME.pos);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(HOME.target); controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minDistance = 35; controls.maxDistance = 170; controls.minPolarAngle = 0.25; controls.maxPolarAngle = 1.22;
  controls.screenSpacePanning = false;

  // HTML labels (accessible buttons) that follow their buildings
  const layer = document.createElement('div'); layer.className = 'm3-labels'; container.appendChild(layer);
  const items = locs.map((l) => {
    const c = counts[l.id] || { lost: 0, found: 0 };
    const b = document.createElement('button'); b.type = 'button'; b.className = 'm3-pin';
    b.setAttribute('aria-label', l.id + ': ' + c.lost + ' lost, ' + c.found + ' found');
    b.innerHTML = '<span class="m3-ic" aria-hidden="true"></span><span class="m3-t"></span>' +
      (c.lost ? '<i class="m3-b l">' + c.lost + '</i>' : '') + (c.found ? '<i class="m3-b f">' + c.found + '</i>' : '');
    b.querySelector('.m3-ic').textContent = l.icon; b.querySelector('.m3-t').textContent = l.short || l.id;
    b.addEventListener('click', () => onSelect(l.id));
    layer.appendChild(b);
    const [x, z] = P(l.x, l.y);
    return { el: b, p: new THREE.Vector3(x, LABEL_H[l.id] || 4, z) };
  });

  const v = new THREE.Vector3();
  function place() {
    const w = container.clientWidth, h = container.clientHeight, check = (frame++ % 8) === 0;
    items.forEach((it) => {
      if (check) {   // dim labels whose building is hidden behind another one from this angle
        const dir = v.copy(it.p).sub(camera.position), dist = dir.length();
        ray.set(camera.position, dir.normalize()); ray.far = dist - 1.2;
        const hidden = ray.intersectObjects(solids, false).length > 0;
        it.el.classList.toggle('m3-behind', hidden);
      }
      v.copy(it.p).project(camera);
      const vis = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
      it.el.style.display = vis ? '' : 'none';
      if (vis) { it.el.style.transform = 'translate(' + ((v.x + 1) / 2 * w) + 'px,' + ((1 - v.y) / 2 * h) + 'px) translate(-50%,-100%)'; it.el.style.zIndex = String(1000 - Math.round(v.z * 1000)); }
    });
  }
  function resize() {
    const w = container.clientWidth, h = container.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.copy(HOME.pos).multiplyScalar(w / h < 1.2 ? 1.6 : 1);    // pull back on narrow screens
    container.classList.toggle('m3-compact', w < 560);
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(container); resize();

  let alive = true;
  renderer.setAnimationLoop(() => {
    if (!container.isConnected) { dispose(); return; }
    controls.update(); renderer.render(scene, camera); place();
  });
  function dispose() {
    if (!alive) return; alive = false;
    renderer.setAnimationLoop(null); ro.disconnect(); controls.dispose();
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => { if (x.map) x.map.dispose(); x.dispose(); }); });
    renderer.dispose();
  }
  return {
    reset() { camera.position.copy(HOME.pos); controls.target.copy(HOME.target); resize(); },
    dispose
  };
}
