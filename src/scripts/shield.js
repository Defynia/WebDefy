// Logo 3D del inicio: el escudo y, a su derecha, «defynia», igual que el logotipo (portafolio DEFYNIA).
// Entrada al cargar con anime.js: se arman las piezas del escudo y después aparecen las letras, de izquierda a derecha.
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { animate } from 'animejs';
import { url as publicUrl } from './url.js';

const ss = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
const outBack = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

const SCALE = 0.01;
const GAP = 0.35;          // espacio entre escudo y letras, en alturas del escudo (como en el logotipo)
const FIT = [0.92, 0.6];   // ancho y alto máximos del logo dentro de .hero__stage
const EXTRUDE = { depth: 0.42, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.03, bevelSegments: 6, curveSegments: 1 };
const EXTRUDE_WORD = { ...EXTRUDE, depth: 0.3, bevelThickness: 0.025, bevelSize: 0.008, bevelSegments: 3 }; // bisel fino: las letras no se tocan
const PIECE_DIR = { left: [-1, 0.1], stem: [0, -1], arm: [1, 0.3], right: [1, -0.1] };
const PURPLE = { face: 0x6610f2, side: 0x4a12b8 };
const INK = { light: [0x1d1d1f, 0x000000], dark: [0xf5f5f7, 0xb8b8c0] }; // letras: cara y canto

const NOISE = `
float dHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float dNoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(dHash(i), dHash(i + vec3(1, 0, 0)), f.x), mix(dHash(i + vec3(0, 1, 0)), dHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(dHash(i + vec3(0, 0, 1)), dHash(i + vec3(1, 0, 1)), f.x), mix(dHash(i + vec3(0, 1, 1)), dHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}`;

// Material que aparece «disolviéndose» con ruido y un borde morado encendido.
function dissolvable(mat, u) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vDPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDPos = position;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vDPos;\nuniform float uDissolve;\nuniform float uGlow;\nuniform vec3 uEdge;\n${NOISE}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float dn = dNoise(vDPos * 6.0) * 0.7 + dNoise(vDPos * 18.0) * 0.3;
float dc = uDissolve * 1.16 - 0.08;
if (dn < dc) discard;
float de = 1.0 - smoothstep(dc, dc + 0.07, dn);
totalEmissiveRadiance += uEdge * (de * step(0.001, uDissolve) * 2.5 + uGlow);`);
  };
  mat.customProgramCacheKey = () => 'defy-dissolve';
  return mat;
}

// Se extruye ya a su tamaño final: escalar después engordaría el bisel y las letras se encimarían.
function extrude(shapes, scale, opts = EXTRUDE) {
  const flip = (pts) => pts.map((v) => new THREE.Vector2(v.x * scale, -v.y * scale));
  const geo = new THREE.ExtrudeGeometry(shapes.map((s) => {
    const shape = new THREE.Shape(flip(s.getPoints(24)));
    shape.holes = s.holes.map((h) => new THREE.Path(flip(h.getPoints(24))));
    return shape;
  }), opts);
  geo.computeBoundingBox();
  return geo;
}

function blobTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(0,0,0,1)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function mountShield(stage, { mobile, pointer }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('[defynia] WebGL no disponible; se queda el logo fijo.', err);
    return () => {};
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.className = 'shield-canvas';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  let envRT = null;
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(3, 5, 6);
  const rim = new THREE.DirectionalLight(0xd9ccff, 1.4);
  rim.position.set(-5, 2, -4);
  scene.add(key, rim);

  const rig = new THREE.Group();
  const shieldG = new THREE.Group();
  const wordG = new THREE.Group();
  rig.add(shieldG, wordG);
  scene.add(rig);
  const blobTex = blobTexture();
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, toneMapped: false }));
  blob.renderOrder = -1;
  scene.add(blob);

  const edge = new THREE.Color(0x8b5cf6);
  const materials = [];
  const inkMats = [];
  const makeMats = (u, [face, side], ink) => {
    const m = [
      dissolvable(new THREE.MeshPhysicalMaterial({ color: face, metalness: 0.1, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.55 }), u),
      dissolvable(new THREE.MeshPhysicalMaterial({ color: side, metalness: 0.35, roughness: 0.26, clearcoat: 0.5, clearcoatRoughness: 0.15 }), u),
    ];
    materials.push(...m);
    if (ink) inkMats.push(m);
    return m;
  };

  const pieces = [];
  const letters = [];
  const box = new THREE.Vector2(1, 1); // tamaño del logo completo, en unidades de la escena
  const state = { t: 0, mx: 0, my: 0, smx: 0, smy: 0, visible: true, disposed: false };
  let raf = 0;
  const loader = new SVGLoader();

  Promise.all([loader.loadAsync(publicUrl('assets/logo-shield.svg')), loader.loadAsync(publicUrl('assets/wordmark.svg'))]).then(async ([shield, word]) => {
    if (state.disposed) return;
    // Cada pieza o letra es una malla centrada en sí misma; `home` guarda su lugar dentro del grupo.
    const build = (data, group, list, { scale = SCALE, ink = false, split = '' } = {}) => {
      const opts = ink ? EXTRUDE_WORD : EXTRUDE;
      const parts = data.paths.flatMap((path) => {
        const id = path.userData.node.id;
        const shapes = path.toShapes();
        // La «i» se separa en palo y punto: el punto va morado, como en el logotipo.
        if (id === split && shapes.length > 1) {
          const geos = shapes.map((s) => [id, extrude([s], scale, opts)]);
          geos.sort((a, b) => b[1].boundingBox.max.y - a[1].boundingBox.max.y);
          return geos.map(([gid, geo], k) => [gid, geo, k === 0 ? 'dot' : '']);
        }
        return [[id, extrude(shapes, scale, opts)]];
      });
      const all = new THREE.Box3();
      parts.forEach(([, geo]) => all.union(geo.boundingBox));
      const center = all.getCenter(new THREE.Vector3());
      for (const [id, geo, kind] of parts) {
        const c = geo.boundingBox.getCenter(new THREE.Vector3());
        geo.translate(-c.x, -c.y, -c.z);
        const u = { uDissolve: { value: 1 }, uGlow: { value: 0 }, uEdge: { value: edge } };
        const purple = !ink || kind === 'dot';
        const mesh = new THREE.Mesh(geo, makeMats(u, purple ? [PURPLE.face, PURPLE.side] : INK.light, !purple));
        mesh.userData = { id, u, home: new THREE.Vector3(c.x - center.x, c.y - center.y, 0) };
        mesh.position.copy(mesh.userData.home);
        list.push(mesh);
        group.add(mesh);
      }
      return all.getSize(new THREE.Vector3());
    };
    const sh = build(shield, shieldG, pieces);
    // Las letras miden lo mismo que el escudo de alto (de la parte de arriba de la «d» a la cola de la «y»).
    const raw = new THREE.Box2();
    word.paths.forEach((path) => path.toShapes().forEach((s) => s.getPoints(8).forEach((v) => raw.expandByPoint(v))));
    const wd = build(word, wordG, letters, { scale: sh.y / (raw.max.y - raw.min.y), ink: true, split: 'i' });
    const ww = wd.x, gap = GAP * sh.y;
    box.set(sh.x + gap + ww, sh.y);
    shieldG.position.x = -box.x / 2 + sh.x / 2;
    wordG.position.x = box.x / 2 - ww / 2;
    const xs = letters.map((m) => m.userData.home.x);
    const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
    for (const m of letters) m.userData.xn = (m.userData.home.x - x0) / (x1 - x0);

    await new Promise((r) => setTimeout(r));
    if (state.disposed) return;
    const pmrem = new THREE.PMREMGenerator(renderer);
    envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    pmrem.dispose();
    scene.environment = envRT.texture;
    resize();
    paintTheme();
    return renderer.compileAsync(scene, camera).then(() => {
      if (state.disposed) return;
      stage.prepend(renderer.domElement);
      stage.dataset.state = 'ready';
      resize();
      animate(state, { t: [0, 1], duration: 3200, ease: 'linear', delay: 150, onComplete: () => { stage.dataset.done = ''; } });
      loop();
    });
  }).catch((err) => console.warn('[defynia] No se pudo cargar el logo.', err));

  const root = document.documentElement;
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme === 'dark' || (!root.dataset.theme && mq.matches);
  function paintTheme() {
    const dark = isDark();
    renderer.toneMappingExposure = dark ? 1.2 : 1.0;
    scene.environmentIntensity = dark ? 0.7 : 0.42;
    blob.material.opacity = dark ? 0 : 0.14;
    const [face, side] = dark ? INK.dark : INK.light;
    for (const [f, s] of inkMats) { f.color.set(face); s.color.set(side); }
  }

  const visible = { w: 1, h: 1 };
  // t de 0 a 1: escudo de 0 a 0.5 (pieza por pieza), letras de 0.4 a 0.9, destello al final.
  function pose(time) {
    const { t } = state;
    const s = Math.min((FIT[0] * visible.w) / box.x, (FIT[1] * visible.h) / box.y);
    const glow = Math.sin(ss(0.88, 1, t) * Math.PI);
    rig.scale.setScalar(s * (1 + 0.025 * glow));

    state.smx += (state.mx - state.smx) * 0.06;
    state.smy += (state.my - state.smy) * 0.06;
    const sway = Math.sin(time * 0.0005) * 0.02;
    rig.rotation.set(state.smy * 0.08, state.smx * 0.12 + sway + (1 - ss(0, 0.6, t)) * -0.25, 0);

    pieces.forEach((mesh, i) => {
      const { u, home, id } = mesh.userData;
      const a = i * 0.08;
      const pc = ss(a, a + 0.26, t);
      const back = 1 - outBack(pc);
      const [dx, dy] = PIECE_DIR[id] || [0, 0];
      mesh.position.set(home.x + dx * back * 0.6, home.y + dy * back * 0.6, 0);
      u.uDissolve.value = 1 - pc;
      u.uGlow.value = 0.55 * glow;
      mesh.visible = pc > 0.001;
    });
    for (const mesh of letters) {
      const { u, home, xn } = mesh.userData;
      const a = 0.4 + xn * 0.3;
      const li = ss(a, a + 0.2, t);
      mesh.position.copy(home);
      mesh.position.y += (1 - outBack(li)) * -0.6;
      u.uDissolve.value = 1 - li;
      mesh.visible = li > 0.001;
    }

    const hw = (box.x * s) / 2, hh = (box.y * s) / 2;
    blob.position.set(0, -hh * 1.1, -0.5);
    blob.scale.set(hw * 2.1, hh * 0.5, 1);
  }

  function loop(time = 0) {
    raf = 0;
    if (state.disposed || !state.visible) return;
    camera.position.z = state.dist * (1 + 0.08 * (1 - ss(0, 0.9, state.t)));
    pose(time);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    state.dist = 13;
    camera.position.set(0, 0, state.dist);
    camera.updateProjectionMatrix();
    visible.h = 2 * state.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    visible.w = visible.h * camera.aspect;
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  const io = new IntersectionObserver(([e]) => {
    state.visible = e.isIntersecting;
    if (state.visible && !raf && stage.dataset.state === 'ready') loop();
  });
  io.observe(stage);
  const onMove = (e) => { state.mx = e.clientX / innerWidth - 0.5; state.my = e.clientY / innerHeight - 0.5; };
  if (pointer) addEventListener('pointermove', onMove, { passive: true });
  addEventListener('defy-theme', paintTheme);
  mq.addEventListener('change', paintTheme);

  return () => {
    state.disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    removeEventListener('pointermove', onMove);
    removeEventListener('defy-theme', paintTheme);
    mq.removeEventListener('change', paintTheme);
    for (const m of [...pieces, ...letters]) m.geometry.dispose();
    materials.forEach((m) => m.dispose());
    blob.geometry.dispose(); blob.material.dispose(); blobTex.dispose();
    envRT?.dispose();
    renderer.dispose();
    renderer.domElement.remove();
    delete stage.dataset.state;
  };
}
