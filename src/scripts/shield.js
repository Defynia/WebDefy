// Logo 3D del inicio: el escudo y, a su derecha, «defynia», igual que el logotipo (portafolio DEFYNIA).
// Entrada (una vez por visita): con el logo completo al centro, se arman las piezas del escudo y aparecen las letras.
// Después (dock): las letras se deshacen y el escudo se posa en su hueco del hero (.hero-slot), donde sigue al puntero.
// Con el scroll empieza el recorrido: el escudo se acuesta, se vuelve la muralla de una empresa en miniatura (city.js),
// la cámara pasa por los cuatro verbos y al final regresa el logo completo. El scroll es el del navegador; la cámara lo
// alcanza con suavidad. El lienzo cubre toda la pantalla: nada se escala en píxeles.
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { animate, createTimeline } from 'animejs';
import { buildCity } from './city.js';
import { loadReflections } from './reflejos.js';
import { track } from './scroll.js';
import { url as publicUrl } from './url.js';

const { clamp, lerp, degToRad } = THREE.MathUtils;
const ss = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
const outBack = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

export const ASSEMBLE_MS = 2000; // lo que dura la entrada completa: escudo, letras y destello

const SCALE = 0.01;
const DIST = 13;           // distancia de la cámara
const GAP = 0.35;          // espacio entre escudo y letras, en alturas del escudo (como en el logotipo)
const EXTRUDE = { depth: 0.42, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.03, bevelSegments: 6, curveSegments: 1 };
const EXTRUDE_WORD = { ...EXTRUDE, depth: 0.3, bevelThickness: 0.025, bevelSize: 0.008, bevelSegments: 3 }; // bisel fino: las letras no se tocan
const PIECE_DIR = { left: [-1, 0.1], stem: [0, -1], arm: [1, 0.3], right: [1, -0.1] };
const PURPLE = [0x6610f2, 0x4a12b8]; // cara y canto
// La luz principal: en el logo de frente y, en el recorrido, del lado de la cámara y con el sol de la miniatura. Junto con los
// reflejos, que giran con la vista (aim), mantiene el mismo morado metálico en todas las paradas.
const KEY = { radius: 5.8, theta: 1.03, z: 6 }; // alrededor del eje Z
const KEY_TRIP = { radius: 5.1, theta: -2.47, z: 7 };
const INK = { light: [0x1d1d1f, 0x000000], dark: [0xf5f5f7, 0xb8b8c0] }; // letras, por tema: cara y canto

// Paradas del recorrido: hacia dónde mira la cámara (t), desde qué lado (az) y altura (el) en grados, y cuánto espacio debe
// caber (w × h, unidades de la escena). La 0 y la última ven el escudo de frente: desde arriba, la empresa es el logo.
const STOPS = [
  { t: [0, 0, 0], az: 0, el: 90 },
  { t: [0, 0, 0.1], az: -24, el: 40, w: 4.5, h: 3.7 },
  { t: [0, 0, 0.25], az: -40, el: 20, w: 7.3, h: 4.2 },
  { t: [0, 0.55, 0.3], az: 14, el: 34, w: 7.4, h: 4.6 },
  { t: [-0.5, 0, 0.05], az: -16, el: 36, w: 3.3, h: 3.1 },
  { t: [0.75, 0.05, 0.1], az: 24, el: 38, w: 5.2, h: 3.7 },
  { t: [0, 0, 0], az: 0, el: 90 },
];
export const LAST = STOPS.length - 1;
export const TAIL = 0.35; // tramo final de scroll con el logo ya quieto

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

// gl: contexto WebGL2 ya abierto (Hero.jsx). slot: el hueco del hero donde descansa el escudo. intro: empieza con el logo completo al centro.
// section: la sección alta cuyo scroll mueve el recorrido. onStep(i): cambió la parada. tags: etiquetas HTML por ancla.
// Devuelve { dock, dispose }. dock() lleva el escudo a su hueco (si todavía no hay 3D, lo arma ya ahí).
export function mountShield(stage, { gl, slot, pointer, intro, section, onStep, tags, onReady, onFail }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: gl.canvas, context: gl });
  } catch (err) {
    console.warn('[defynia] WebGL no disponible; se queda el logo fijo.', err);
    onFail();
    return { dock() {}, dispose() {} };
  }
  renderer.debug.checkShaderErrors = import.meta.env.DEV; // revisarlos detiene la página hasta que la GPU termina de compilar
  const small = matchMedia('(max-width: 56rem)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.75 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  scene.environmentIntensity = 0.7;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  let envs = [];
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  const rim = new THREE.DirectionalLight(0xd9ccff, 1.4);
  rim.position.set(-5, 2, -4);
  scene.add(key, rim);

  const rig = new THREE.Group();
  const shieldG = new THREE.Group();
  const wordG = new THREE.Group();
  rig.add(shieldG, wordG);
  scene.add(rig);

  const edge = new THREE.Color(0x8b5cf6);
  const materials = [];
  const inkMats = []; // los de las letras: cambian de color con el tema
  const inkColors = () => INK[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'];
  let city = null;
  const paintTheme = () => { city?.paint(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'); const [face, side] = inkColors(); for (const [f, s] of inkMats) { f.color.set(face); s.color.set(side); } };
  addEventListener('defy-theme', paintTheme);
  const makeMats = (u, [face, side]) => {
    const m = [
      dissolvable(new THREE.MeshPhysicalMaterial({ color: face, metalness: 0.1, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.55 }), u),
      dissolvable(new THREE.MeshPhysicalMaterial({ color: side, metalness: 0.35, roughness: 0.26, clearcoat: 0.5, clearcoatRoughness: 0.15 }), u),
    ];
    materials.push(...m);
    return m;
  };

  const pieces = [];
  const letters = [];
  const box = new THREE.Vector2(1, 1);  // tamaño del logo completo, en unidades de la escena
  const mark = new THREE.Vector2(1, 1); // tamaño del escudo solo
  const vis = { w: 1, h: 1, px: new THREE.Vector2(1, 1) }; // lo que ve la cámara y su tamaño en píxeles
  const rest = { x: 0, y: 0, w: 1, h: 1 }; // el hueco del hero, en unidades de la escena
  // t: piezas del escudo · w: letras · g: destello · k: 0 = logo al centro, 1 = escudo en su hueco
  // u: lugar en el recorrido, de 0 a LAST, que alcanza con suavidad a to (el scroll).
  const state = { t: 0, w: 0, g: 0, k: intro ? 0 : 1, u: 0, to: 0, step: -1, mx: 0, my: 0, smx: 0, smy: 0, ready: false, visible: true, disposed: false };
  let raf = 0;
  const anims = [];
  const pause = () => new Promise((r) => setTimeout(r)); // preparar el 3D en pasos cortos: entre uno y otro la página responde
  const loader = new SVGLoader();
  const reflections = loadReflections(publicUrl('empresa/reflejos.bin')).catch(() => null); // navegador viejo o sin red: se calculan aquí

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
        const mats = makeMats(u, purple ? PURPLE : inkColors());
        if (!purple) inkMats.push(mats);
        const mesh = new THREE.Mesh(geo, mats);
        mesh.userData = { id, u, home: new THREE.Vector3(c.x - center.x, c.y - center.y, 0) };
        mesh.position.copy(mesh.userData.home);
        mesh.visible = false;
        list.push(mesh);
        group.add(mesh);
      }
      return all.getSize(new THREE.Vector3());
    };
    const sh = build(shield, shieldG, pieces);
    await pause();
    // Las letras miden lo mismo que el escudo de alto (de la parte de arriba de la «d» a la cola de la «y»).
    const raw = new THREE.Box2();
    word.paths.forEach((path) => path.toShapes().forEach((s) => s.getPoints(8).forEach((v) => raw.expandByPoint(v))));
    const wd = build(word, wordG, letters, { scale: sh.y / (raw.max.y - raw.min.y), ink: true, split: 'i' });
    const gap = GAP * sh.y;
    mark.set(sh.x, sh.y);
    box.set(sh.x + gap + wd.x, sh.y);
    shieldG.position.x = -box.x / 2 + sh.x / 2;
    wordG.position.x = box.x / 2 - wd.x / 2;
    await pause();
    city = buildCity(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark', { small });
    shieldG.add(city.group);

    const xs = letters.map((m) => m.userData.home.x);
    const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
    for (const m of letters) m.userData.xn = (m.userData.home.x - x0) / (x1 - x0);

    await pause();
    if (state.disposed) return;
    envs = await reflections;
    if (state.disposed) return;
    if (!envs) {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const soft = new RoomEnvironment();
      soft.traverse((m) => { if (m.isPointLight) m.intensity = 260; else if (m.material?.emissiveIntensity > 1) m.material.emissiveIntensity = 1; });
      envs = [new RoomEnvironment(), soft].map((room) => pmrem.fromScene(room, 0.04).texture);
      pmrem.dispose();
    }
    const [studioEnv, softEnv] = envs;
    scene.environment = studioEnv;
    // Las caras del escudo y sus costados llevan reflejo propio (pose). Los costados quedan frente a las lámparas del estudio
    // y se verían blancos: el suyo las tiene atenuadas.
    for (const { material: [face, side] } of pieces) { face.envMap = studioEnv; side.envMap = softEnv; side.envMapIntensity = 1.3; }
    resize();
    return renderer.compileAsync(scene, camera).then(() => {
      if (state.disposed) return;
      stage.prepend(renderer.domElement);
      resize();
      state.ready = true;
      onReady();
      // Con el logo completo: escudo, letras y destello. Si ya está en su hueco: solo el escudo y el destello.
      const tl = createTimeline({ defaults: { ease: 'linear' } }).add(state, { t: [0, 1], duration: 1100 }, 100);
      if (state.k < 1) tl.add(state, { w: [0, 1], duration: 900 }, 700).add(state, { g: [0, 1], duration: 500 }, ASSEMBLE_MS - 500);
      else tl.add(state, { g: [0, 1], duration: 500 }, 900);
      anims.push(tl);
      raf = requestAnimationFrame(loop);
      city.load(renderer, camera, scene).catch((err) => console.warn('[defynia] La empresa en miniatura no cargó.', err));
    });
  }).catch((err) => { console.warn('[defynia] No se pudo cargar el logo.', err); onFail(); });

  // Cámara de una parada en esta pantalla: distancia para que quepa w × h en la zona libre de texto (a la derecha en
  // escritorio, arriba en teléfono) y corrimiento de la imagen hacia esa zona, en fracciones de pantalla.
  const shot = ({ t, az, el, w, h }) => {
    if (!w) return { t, az, el, dist: DIST, sx: 0, sy: 0 };
    const tall = vis.w < vis.h;
    const room = clamp(1 - 290 / vis.px.y, 0.42, 0.58); // en teléfono, lo que deja libre el texto de abajo
    // En escritorio, dónde acaba el texto (fracción del ancho): .wrap mide hasta 88rem y .trip-text, 25rem o 34vw.
    const W = vis.px.x;
    const text = (Math.max(0, W - 1408) / 2 + Math.min(64, W * 0.045) + Math.min(400, W * 0.34) + 24) / W;
    const unit = DIST / Math.min((vis.w * (tall ? 1.12 : 1 - text)) / w, (vis.h * (tall ? room : 0.82)) / h);
    return { t, az, el, dist: unit, sx: tall ? 0 : text / 2, sy: tall ? room / 2 - 0.42 : 0.01 };
  };
  const FACE = new THREE.Vector3(0, 0, 1);
  const glint = new THREE.Vector3();
  const studio = new THREE.Quaternion();
  const turned = new THREE.Euler();
  function aim(u) {
    const i = Math.min(LAST - 1, Math.floor(u));
    const f = u - i;
    const m = lerp(ss(0.18, 0.82, f), f, 0.12); // se detiene casi por completo en cada parada
    const [a, b] = [shot(STOPS[i]), shot(STOPS[i + 1])];
    const mix = (n) => lerp(a[n], b[n], m);
    const roam = ss(0.3, 1, u) * (1 - ss(5.2, 5.8, u)); // el puntero mueve un poco la cámara solo durante el recorrido
    const az = degToRad(mix('az') + state.smx * 14 * roam);
    const el = degToRad(Math.min(90, mix('el') + state.smy * 8 * roam));
    const dist = Math.exp(lerp(Math.log(a.dist), Math.log(b.dist), m)) * (1 + 0.08 * (1 - ss(0, 0.9, state.t)));
    const [x, y, z] = a.t.map((n, j) => lerp(n, b.t[j], m));
    camera.position.set(x + dist * Math.cos(el) * Math.sin(az), y - dist * Math.cos(el) * Math.cos(az), z + dist * Math.sin(el));
    camera.up.set(-Math.sin(el) * Math.sin(az), Math.sin(el) * Math.cos(az), Math.cos(el));
    camera.lookAt(x, y, z);
    // La cara del escudo refleja siempre la misma parte del estudio que de frente.
    glint.set(-Math.cos(el) * Math.sin(az), Math.cos(el) * Math.cos(az), Math.sin(el));
    turned.setFromQuaternion(studio.setFromUnitVectors(FACE, glint));
    for (const { material } of pieces) for (const m of material) m.envMapRotation.copy(turned);
    const { width: W, height: H } = renderer.domElement;
    camera.setViewOffset(W, H, -mix('sx') * W, -mix('sy') * H, W, H);
  }

  function pose(time) {
    const { t, g, u } = state;
    city.update(u, time);
    const closing = u > LAST / 2; // de regreso: el logo se arma al centro, no en el hueco
    const k = closing ? 0 : state.k;
    const w = closing ? ss(5.55, 5.95, u) : state.w;
    const out = ss(0.05, 0.75, u) * (1 - ss(5.25, 5.9, u)); // 0 = logo, 1 = muralla de la empresa
    const glow = Math.sin(g * Math.PI);
    // Del logo completo al centro (s0) al escudo solo dentro de su hueco (s1).
    const s0 = Math.min(((vis.w < vis.h ? 0.84 : 0.5) * vis.w) / box.x, (0.3 * vis.h) / box.y);
    const s1 = Math.min((0.9 * rest.w) / mark.x, (0.62 * rest.h) / mark.y);
    const s = lerp(lerp(s0, s1, k), 1, out);
    rig.scale.setScalar(s * (1 + 0.025 * glow));
    rig.position.set(lerp(lerp(0, rest.x - shieldG.position.x * s1, k), -shieldG.position.x, out), lerp(closing ? 0.13 * vis.h : lerp(0, rest.y, k), 0, out), 0);

    // Al centro se inclina el logo entero; ya en su hueco, solo el escudo (sobre su propio centro).
    const rx = state.smy * 0.08 * (1 - out);
    const ry = (state.smx * 0.12 + Math.sin(time * 0.0005) * (0.02 + 0.08 * k) + (1 - ss(0, 0.6, t)) * -0.25) * (1 - out);
    rig.rotation.set(rx * (1 - k), ry * (1 - k), 0);
    shieldG.rotation.set(rx * k * 1.8, ry * k * 1.8, 0);

    // Rodea el escudo por la derecha: en línea recta pasaría por donde se refleja a la cámara y lo pondría pálido un instante.
    const turn = lerp(KEY.theta, KEY_TRIP.theta, out);
    const reach = lerp(KEY.radius, KEY_TRIP.radius, out);
    key.position.set(Math.cos(turn) * reach, Math.sin(turn) * reach, lerp(KEY.z, KEY_TRIP.z, out));

    pieces.forEach((mesh, i) => {
      const [face, side] = mesh.material;
      face.envMapIntensity = lerp(0.7, 0.45, out);
      // Vistos casi de canto, los costados barnizados se vuelven espejo y se ven grises: en el recorrido llevan menos barniz.
      side.clearcoat = lerp(0.5, 0.03, out);
      side.specularIntensity = lerp(1, 0.12, out);
      side.metalness = lerp(0.35, 0.08, out);
      const { u: un, home, id } = mesh.userData;
      const a = i * 0.16;
      const pc = ss(a, a + 0.52, t);
      const back = 1 - outBack(pc);
      const [dx, dy] = PIECE_DIR[id] || [0, 0];
      mesh.position.set(home.x + dx * back * 0.6, home.y + dy * back * 0.6, 0);
      un.uDissolve.value = 1 - pc;
      un.uGlow.value = 0.55 * glow;
      mesh.visible = pc > 0.001;
    });
    const gone = ss(0, 0.5, k); // al posarse el escudo, las letras se deshacen
    for (const mesh of letters) {
      const { u: un, home, xn } = mesh.userData;
      const li = ss(xn * 0.6, xn * 0.6 + 0.4, w);
      mesh.position.copy(home);
      mesh.position.y += (1 - outBack(li)) * -0.6;
      un.uDissolve.value = Math.max(1 - li, gone);
      mesh.visible = un.uDissolve.value < 0.999;
    }
  }

  // Etiquetas HTML pegadas a su punto de la escena: así son texto nítido y no pesan en la GPU.
  const point = new THREE.Vector3();
  function placeTags() {
    const { x: W, y: H } = vis.px;
    for (const { el, ancla, paso, de, a } of tags) {
      const on = state.step === paso && state.u - paso + 0.5 >= de && state.u - paso + 0.5 <= a;
      if (on !== el.hasAttribute('data-on')) el.toggleAttribute('data-on', on);
      if (!on) continue;
      point.set(...city.anchors[ancla]).applyMatrix4(shieldG.matrixWorld).project(camera);
      el.style.transform = `translate(${((point.x + 1) / 2) * W}px, ${((1 - point.y) / 2) * H}px)`;
    }
  }

  // Si el equipo no alcanza a dibujar a tiempo mientras se mueve, baja la resolución.
  const pace = { sum: 0, n: 0 };
  function adapt(dt) {
    if (dt > 200) return; // pestaña en segundo plano o tirón aislado
    pace.sum += dt;
    if (++pace.n < 40) return;
    const slow = pace.sum / pace.n > 21;
    pace.sum = pace.n = 0;
    if (!slow) return;
    const ratio = renderer.getPixelRatio();
    if (ratio > 1.25) { renderer.setPixelRatio(Math.max(1.25, ratio * 0.8)); resize(); }
  }

  let last = 0;
  function loop(time) {
    raf = 0;
    if (state.disposed || !state.visible) return;
    raf = requestAnimationFrame(loop);
    const dt = time - last;
    const near = Math.abs(state.to - state.u) < 0.0005;
    const still = near && state.k === 1 && state.g === 1 && Math.abs(state.mx - state.smx) + Math.abs(state.my - state.smy) < 0.004;
    if (still && dt < 30) return; // en reposo, 30 cuadros por segundo: cuida la batería
    last = time;
    const step = clamp(dt, 0, 60) / 1000;
    state.u = near ? state.to : lerp(state.u, state.to, 1 - Math.exp(-step * 7));
    state.smx += (state.mx - state.smx) * (1 - Math.exp(-step * 4));
    state.smy += (state.my - state.smy) * (1 - Math.exp(-step * 4));
    if (!still) adapt(dt);
    // La portada se quita antes de que el escudo llegue a su texto y el cierre espera a que el escudo le deje lugar.
    const now = state.u < 0.3 ? 0 : state.u > LAST - 0.25 ? LAST : state.u > LAST - 0.6 ? LAST - 0.5 : clamp(Math.round(state.u), 1, LAST - 1);
    if (now !== state.step) { state.step = now; onStep(now); }
    aim(state.u);
    pose(time);
    renderer.render(scene, camera);
    placeTags();
  }

  function resize() {
    const a = stage.getBoundingClientRect();
    const b = slot.getBoundingClientRect(); // se mide antes de setSize: después obligaría a recalcular la página
    if (!a.width || !a.height) return;
    renderer.setSize(a.width, a.height, false);
    vis.px.set(a.width, a.height);
    camera.aspect = a.width / a.height;
    vis.h = 2 * DIST * Math.tan(degToRad(camera.fov / 2));
    vis.w = vis.h * camera.aspect;
    // El hueco lo define el CSS (derecha en escritorio, arriba en celular): de píxeles a unidades de la escena.
    const u = vis.w / a.width;
    rest.x = (b.left + b.width / 2 - a.left - a.width / 2) * u;
    rest.y = (a.top + a.height / 2 - b.top - b.height / 2) * u;
    rest.w = b.width * u;
    rest.h = b.height * u;
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  ro.observe(slot);
  const io = new IntersectionObserver(([e]) => {
    state.visible = e.isIntersecting;
    // Con la hora de requestAnimationFrame: llamarlo directo daba un tiempo negativo y la cámara se perdía al regresar.
    if (state.visible && !raf && state.ready) raf = requestAnimationFrame(loop);
  });
  io.observe(stage);
  const offScroll = track(section, { enter: 'top top', leave: 'bottom bottom', onUpdate: (p) => {
    state.to = Math.min(LAST, p * (LAST + TAIL));
    if (!state.ready) state.u = state.to; // al volver a media página no se repite el camino
  } });
  const onMove = (e) => { state.mx = e.clientX / innerWidth - 0.5; state.my = e.clientY / innerHeight - 0.5; };
  if (pointer) addEventListener('pointermove', onMove, { passive: true });

  return {
    dock() {
      if (state.k === 1 || anims.dock) return;
      if (!state.ready) { state.k = 1; return; }
      anims.dock = animate(state, { k: 1, duration: 1100, ease: 'inOut(3)' });
    },
    dispose() {
      state.disposed = true;
      cancelAnimationFrame(raf);
      anims.forEach((a) => a.pause());
      anims.dock?.pause();
      city?.dispose();
      ro.disconnect(); io.disconnect(); offScroll();
      removeEventListener('pointermove', onMove);
      removeEventListener('defy-theme', paintTheme);
      for (const m of [...pieces, ...letters]) m.geometry.dispose();
      materials.forEach((m) => m.dispose());
      envs?.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
