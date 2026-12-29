// La empresa en miniatura que vive dentro del escudo del inicio. El escudo de la portada (shield.js) es la muralla; el suelo es el
// plano XY y Z es la altura, así que visto desde arriba sigue siendo el logotipo (la cámara la mueve shield.js).
// El modelo está hecho en Blender y su luz viene ya calculada en una imagen por tema (public/empresa/): se ve como los
// renders de producto y aquí solo se dibuja, sin luces ni sombras en vivo. Los ataques, los proyectores y los bloques de
// datos se modelan igual (archivos sueltas.*); la cúpula, las estelas, los enlaces y los focos se calculan aquí.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { url } from './url.js';

const ss = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
const outBack = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
const Z0 = -0.2; // suelo dentro de la muralla

const V = 1; // subir al cambiar los archivos de public/empresa
const COLORS = {
  light: { dome: 0x6610f2, hot: 0x3a00b8, link: 0x6610f2, packet: 0x6610f2, trail: 0x1d1d1f, shard: 0x2b2a33, bit: 0x7c3aed, shadow: 0.55 },
  dark: { dome: 0x8f66ff, hot: 0xf0e9ff, link: 0x9b7bff, packet: 0xffffff, trail: 0xffffff, shard: 0xc9c6d6, bit: 0xc4a8ff, shadow: 0.8 },
};

const RACKS = [0.95, 0.3].flatMap((y) => [-1.31, -1.02, -0.73, -0.44].map((x) => [x, y])).concat([[-0.98, -0.4], [-0.7, -0.4], [-0.42, -0.4]]);
const VAULT = [0.86, 1.05];  // copia dentro de la empresa
const OFFSITE = [2.6, -1.05]; // copia fuera
const LED_Z = [0.587, 0.569, 0.541, 0.523, 0.478, 0.443, 0.408, 0.363, 0.328]; // alturas de los equipos con focos

const v = new THREE.Vector3();
const obj = new THREE.Object3D();
const curve = (a, b, z) => new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z), new THREE.Vector3(...b));

// Placas de la cúpula: el dual de una esfera de triángulos (hexágonos parejos y unos cuantos pentágonos), solo la mitad de
// arriba. cell = centro de la placa; rim va de 0 en el borde a 1 en el centro.
function tiles() {
  const g = new THREE.IcosahedronGeometry(1, 7);
  g.deleteAttribute('uv');
  g.deleteAttribute('normal');
  const sphere = mergeVertices(g, 1e-4);
  const pos = sphere.attributes.position;
  const ix = sphere.index.array;
  const around = Array.from({ length: pos.count }, () => []);
  for (let f = 0; f < ix.length; f += 3) {
    const c = new THREE.Vector3();
    for (let k = 0; k < 3; k++) c.add(v.fromBufferAttribute(pos, ix[f + k]));
    c.normalize();
    for (let k = 0; k < 3; k++) around[ix[f + k]].push(c);
  }
  const P = []; const C = []; const R = [];
  const x = new THREE.Vector3(); const y = new THREE.Vector3();
  around.forEach((list, i) => {
    const c = new THREE.Vector3().fromBufferAttribute(pos, i);
    if (c.z < -0.12) return;
    x.subVectors(list[0], c).normalize();
    y.crossVectors(c, x);
    const turn = (q) => { v.subVectors(q, c); return Math.atan2(v.dot(y), v.dot(x)); };
    list.sort((a, b) => turn(a) - turn(b));
    list.forEach((a, k) => {
      const b = list[(k + 1) % list.length];
      P.push(...c, ...a, ...b);
      C.push(...c, ...c, ...c);
      R.push(1, 0, 0);
    });
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  out.setAttribute('cell', new THREE.Float32BufferAttribute(C, 3));
  out.setAttribute('rim', new THREE.Float32BufferAttribute(R, 1));
  g.dispose();
  sphere.dispose();
  return out;
}

// small: teléfono, con la imagen de luz a menor tamaño (menos memoria).
export function buildCity(theme, { small = false } = {}) {
  const group = new THREE.Group();
  const mats = {};
  const lit = (name) => (mats[name] ??= new THREE.MeshBasicMaterial({ toneMapped: false }));

  const inst = (geo, material, n) => {
    const m = new THREE.InstancedMesh(geo, material, n);
    m.frustumCulled = false;
    group.add(m);
    return m;
  };
  // Materiales del modelo: todos usan la misma imagen de luz. Los que aparecen con transparencia van aparte.
  const baked = (opts) => new THREE.MeshBasicMaterial({ toneMapped: false, ...opts });
  Object.assign(mats, {
    model: baked(), rack: baked(),
    piso: baked({ transparent: true }), piso2: baked({ transparent: true }),
    ground: baked({ transparent: true, depthWrite: false, color: 0x140a2e }),
    loose: baked(),
    // Los ataques giran: su luz pareja viene en la imagen y la dirección la ponen las luces de la escena.
    attack: new THREE.MeshLambertMaterial({ flatShading: true, toneMapped: false, emissive: 0xffffff, emissiveIntensity: 0.45 }),
  });
  const FADES = ['piso', 'piso2']; // en orden de dibujo
  const models = []; // { mesh, size, pieces: [{ group, delay, x, y, z, rz, s, g }] }
  let loadedAt = 0;
  let mode = theme;
  const lights = {}; // imagen de luz por tema, ya en camino o cargada
  const texture = async (file, { linear = false } = {}) => {
    const res = await fetch(url(`empresa/${file}?v=${V}`));
    if (!res.ok) throw new Error(`${file}: ${res.status}`);
    const t = new THREE.Texture(await createImageBitmap(await res.blob()));
    t.flipY = false; // las coordenadas ya vienen volteadas
    t.colorSpace = linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  };
  let upload = () => {};
  const useLight = async (name) => {
    const [t, l] = await (lights[name] ??= Promise.all([texture(`luz-${name}${small ? '-chica' : ''}.webp`), texture(`sueltas-${name}.webp`)]));
    upload(t);
    upload(l);
    if (mode !== name) return;
    for (const k of ['model', 'rack', ...FADES]) mats[k].map = t;
    mats.loose.map = mats.attack.map = mats.attack.emissiveMap = l;
  };

  // De los archivos empacados a una geometría por malla.
  const unpack = (info, bin) => {
    const uvAt = Math.ceil((info.v * 6) / 4) * 4;
    return info.mallas.map(([v0, vn, i0, n]) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Int16Array(bin, v0 * 6, vn * 3), 3, true));
      geo.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(bin, uvAt + v0 * 4, vn * 2), 2, true));
      geo.setIndex(new THREE.BufferAttribute(new Uint16Array(bin, uvAt + info.v * 4 + i0 * 2, n), 1));
      return geo;
    });
  };
  const loose = {}; // piezas sueltas por nombre: { mesh, size }

  // Se pide cuando el logo ya está en pantalla. Si algo falla, quedan el escudo, la cúpula y los textos.
  async function load(renderer, camera, scene) {
    const get = async (file) => { const res = await fetch(url(`empresa/${file}?v=${V}`)); if (!res.ok) throw new Error(`${file}: ${res.status}`); return res; };
    upload = (t) => renderer.initTexture(t);
    const [info, bin, info2, bin2, shade] = await Promise.all([
      get('empresa.json').then((res) => res.json()), get('empresa.bin').then((res) => res.arrayBuffer()),
      get('sueltas.json').then((res) => res.json()), get('sueltas.bin').then((res) => res.arrayBuffer()), texture('sombra.webp', { linear: true }), useLight(mode),
    ]);
    const geos = unpack(info, bin);
    info.mallas.forEach(([, , , , size], k) => {
      if (!info.piezas.some((q) => q[0] === k)) return; // mallas que ya no se usan
      const pieces = info.piezas.filter((q) => q[0] === k).map(([, g, delay, x, y, z, rz, s]) => ({ group: g, delay, x, y, z, rz, s, g: -1 }));
      const kind = pieces[0].group;
      const mesh = inst(geos[k], FADES.includes(kind) ? mats[kind] : kind === 'gabinete' ? mats.rack : mats.model, pieces.length);
      mesh.renderOrder = FADES.indexOf(kind) * 0.1;
      models.push({ mesh, size, pieces });
    });
    const count = { virus: 8, glitch: 7, dardo: 7, emisor: POSTS, cubo: CUBES * 2, cubo2: CUBES };
    unpack(info2, bin2).forEach((geo, k) => {
      const name = info2.piezas[k][1];
      loose[name] = { mesh: inst(geo, k < 3 ? mats.attack : mats.loose, count[name]), size: info2.mallas[k][4] };
      loose[name].mesh.visible = false;
    });
    mats.ground.alphaMap = shade;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), mats.ground);
    ground.geometry.attributes.uv.array.forEach((n, i, a) => { if (i % 2) a[i] = 1 - n; });
    ground.position.z = -0.27;
    ground.renderOrder = -1;
    group.add(ground);
    await useLight(mode); // por si cambió el tema mientras cargaba
    await renderer.compileAsync(group, camera, scene);
    loadedAt = performance.now();
  }

  // Las piezas brotan del suelo: grow dice, por grupo, de 0 (bajo el suelo) a 1.
  function raise(grow) {
    for (const { mesh, size, pieces } of models) {
      let dirty = false;
      let any = false;
      for (const q of pieces) {
        const g = grow[q.group];
        any ||= g > 0.001;
        if (g !== q.g) { q.g = g; dirty = true; }
      }
      mesh.visible = any;
      if (!any || !dirty) continue;
      pieces.forEach((q, i) => {
        const k = FADES.includes(q.group) ? 1 : Math.max(0.0001, outBack(ss(q.delay * 0.5, q.delay * 0.5 + 0.5, q.g)));
        const wide = Math.min(1, k * 5) * q.s * size; // al hundirse también se encogen: no dejan huella plana
        obj.position.set(q.x, q.y, q.z);
        obj.rotation.set(0, 0, q.rz);
        obj.scale.set(wide, wide, k * q.s * size);
        obj.updateMatrix();
        mesh.setMatrixAt(i, obj.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  }

  const sphere = new THREE.IcosahedronGeometry(1, 2);
  const units = RACKS.flatMap(([x, y]) => LED_Z.map((z) => [x, y - 0.139, Z0 + z]));
  const leds = inst(new THREE.BoxGeometry(1, 1, 1), lit('led'), units.length * 2);
  for (let i = 0; i < units.length * 2; i++) leds.setColorAt(i, new THREE.Color()); // desde el inicio, para no recompilar después

  // Enlaces de la empresa a sus islas: se dibujan con el recorrido y por ellos viajan los datos.
  const hq = [0.92, 0, 0.8];
  const links = [curve(hq, [2.42, 1.62, 0.44], 1.9), curve(hq, [-2.5, 1.65, 0.14], 2.2)];
  const tubes = links.map((c) => {
    const m = new THREE.Mesh(new THREE.TubeGeometry(c, 48, 0.016, 6), lit('link'));
    group.add(m);
    return m;
  });
  const PACKETS = 7; // por enlace
  const packets = inst(sphere, lit('packet'), PACKETS * links.length);

  // Datos: cubos que van de los servidores a la copia interna, de ahí a la externa y, tras la falla, de regreso.
  const CUBES = 18;
  // Uno de cada tres bloques es claro. Detrás de cada uno, en vuelo, va una estela de bits.
  const used = { cubo: 0, cubo2: 0 };
  const cubeOf = Array.from({ length: CUBES * 3 }, (_, n) => {
    const kind = (n + Math.floor(n / 3)) % 3 === 2 ? 'cubo2' : 'cubo'; // en diagonal
    return [kind, used[kind]++];
  });
  const BITS = 7;
  const bits = inst(new THREE.BoxGeometry(1, 1, 1), lit('bit'), CUBES * 3 * BITS);
  const slotOf = (x, y, i) => [x + ((i % 3) - 1) * 0.15, y + ((Math.floor(i / 3) % 3) - 1) * 0.15, Z0 + 0.12 + Math.floor(i / 9) * 0.15];
  const src = (i) => { const [x, y] = RACKS[(i * 5) % RACKS.length]; return [x, y, 0.42]; };
  const flights = [
    Array.from({ length: CUBES }, (_, i) => curve(src(i), slotOf(...VAULT, i), 1.2)),
    Array.from({ length: CUBES }, (_, i) => curve(slotOf(...VAULT, i), slotOf(...OFFSITE, i), 1.7)),
    Array.from({ length: CUBES }, (_, i) => curve(slotOf(...OFFSITE, i), src(i), 2.3)),
  ];

  // Cúpula de placas de energía: se arma de abajo hacia arriba y cada golpe enciende las placas de alrededor. Lo que toca a
  // una placa entera (encendido, ola, destello) se calcula por vértice: en teléfono casi no cuesta.
  const HITS = 8;
  const hits = Array.from({ length: HITS }, () => new THREE.Vector4(0, 0, 0, 1));
  const domeSize = new THREE.Vector3(3.12, 3.02, 1.85);
  mats.dome = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: false,
    uniforms: { uColor: { value: new THREE.Color() }, uHot: { value: new THREE.Color() }, uK: { value: 0 }, uTime: { value: 0 }, uHits: { value: hits }, uSize: { value: domeSize } },
    vertexShader: `uniform vec3 uSize; uniform float uK; uniform float uTime; uniform vec4 uHits[${HITS}];
      attribute vec3 cell; attribute float rim;
      varying vec3 vN; varying vec3 vV; varying float vZ; varying float vRim; varying float vOn; varying float vWave; varying float vFlash; varying float vIdle;
      void main() {
        vec3 c = cell * uSize;
        float seed = fract(sin(dot(cell, vec3(12.99, 78.23, 37.72))) * 43758.5);
        vOn = smoothstep(0.0, 0.3, uK * 1.75 - max(cell.z, 0.0) - seed * 0.4);
        vIdle = pow(0.5 + 0.5 * sin(uTime * (0.5 + seed) + seed * 40.0), 8.0);
        vWave = 0.0; vFlash = 0.0;
        for (int i = 0; i < ${HITS}; i++) {
          float d = distance(c, uHits[i].xyz); float age = uHits[i].w; float w = (d - age * 1.7) * 3.6;
          vWave += exp(-w * w) * (1.0 - age); vFlash += exp(-d * d * 9.0) * pow(1.0 - age, 2.5) * step(0.0001, 1.0 - age);
        }
        // La placa golpeada se hunde un poco y las que se están armando llegan desde afuera.
        vec3 p = position * uSize * (1.0 + (1.0 - vOn) * 0.12 - 0.035 * min(vFlash, 1.0) + 0.012 * vWave);
        vRim = rim; vZ = position.z * uSize.z; vN = normalize(normalMatrix * (position / uSize));
        vec4 m = modelViewMatrix * vec4(p, 1.0); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m;
      }`,
    fragmentShader: `uniform vec3 uColor; uniform vec3 uHot;
      varying vec3 vN; varying vec3 vV; varying float vZ; varying float vRim; varying float vOn; varying float vWave; varying float vFlash; varying float vIdle;
      void main() {
        vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0); vec3 e = normalize(vV);
        float side = pow(1.0 - abs(dot(n, e)), 2.6);
        float w = fwidth(vRim);
        float line = 1.0 - smoothstep(0.045, 0.045 + w * 1.5, vRim); // junta entre placas
        float bevel = exp(-vRim * 5.0);
        float shine = pow(max(dot(reflect(-e, n), normalize(vec3(-0.45, 0.75, 0.5))), 0.0), 40.0) * 0.55;
        float wave = min(vWave, 1.0); float flash = min(vFlash, 1.0);
        float a = 0.035 + 0.42 * side + line * (0.2 + 0.5 * side) + bevel * (0.07 + 0.25 * side) + vIdle * 0.09 + shine;
        a += wave * (0.16 + 0.5 * bevel + 0.4 * line) + flash * 0.75;
        a *= gl_FrontFacing ? 1.0 : 0.35;
        vec3 col = mix(uColor, uHot, clamp(flash * 0.9 + wave * line * 0.6, 0.0, 1.0));
        gl_FragColor = vec4(mix(col, vec3(1.0), shine), min(a, 0.95) * vOn * smoothstep(0.0, 0.1, vZ));
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(tiles(), mats.dome);
  dome.position.set(0, -0.05, Z0 - 0.05);
  dome.renderOrder = 2;
  dome.frustumCulled = false;
  group.add(dome);
  // Al pie, un aro de luz y los proyectores que la sostienen.
  const POSTS = 16;
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1, 0.0035, 6, 96), lit('halo'));
  halo.scale.set(domeSize.x, domeSize.y, 3);
  halo.position.copy(dome.position);
  group.add(halo);

  // Ataques: tres tipos, cada uno con su estela, que se rompen en pedazos contra la cúpula.
  const THREATS = 22;
  const KINDS = ['virus', 'glitch', 'dardo'];
  const dirs = Array.from({ length: THREATS }, (_, i) => {
    const a = 3.75 + ((i * 0.618) % 1) * 4; // por todos lados menos por la izquierda de la pantalla, donde va el texto
    const e = 0.2 + 0.75 * ((i * 0.414) % 1);
    return new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e));
  });
  const UP = new THREE.Vector3(0, 0, 1);
  const FRONT = new THREE.Vector3(-0.64, -0.77, 0); // hacia la cámara de esa parada
  // Cono abierto que se afina y se apaga hacia atrás (+Z), con la cabeza en el origen.
  const tail = new THREE.CylinderGeometry(0.08, 1, 1, 8, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5);
  tail.setAttribute('color', new THREE.Float32BufferAttribute(Array.from(tail.attributes.position.array).flatMap((_, i, p) => (i % 3 ? [] : [1, 1, 1, p[i + 2] < 0.5 ? 0.42 : 0])), 4));
  mats.trail = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, toneMapped: false });
  const trails = inst(tail, mats.trail, THREATS);
  trails.renderOrder = 3;
  const SHARDS = 9; // por golpe
  const shards = inst(new THREE.TetrahedronGeometry(1, 0), (mats.shard = new THREE.MeshLambertMaterial({ flatShading: true })), HITS * SHARDS);
  const burst = Array.from({ length: SHARDS }, (_, k) => new THREE.Vector3(Math.cos(k * 2.4), Math.sin(k * 2.4), 0.5 + ((k * 0.37) % 1) * 0.9).multiplyScalar(0.5 + ((k * 0.618) % 1) * 0.6));
  const turn = new THREE.Quaternion();
  const spin = new THREE.Quaternion();
  const euler = new THREE.Euler();

  const paint = (name) => {
    mode = name;
    const c = COLORS[name];
    mats.trail.color.set(c.trail);
    mats.shard.color.set(c.shard);
    mats.bit.color.set(c.bit);
    mats.halo.color.set(c.dome);
    mats.led.color.set(0xffffff); // el color de cada foco va por instancia
    mats.link.color.set(c.link);
    mats.packet.color.set(c.packet);
    mats.dome.uniforms.uColor.value.set(c.dome);
    mats.dome.uniforms.uHot.value.set(c.hot);
    if (loadedAt) useLight(name).catch((err) => console.warn('[defynia] Sin la luz del otro tema.', err));
  };
  paint(theme);

  const LED = [new THREE.Color(0x22c55e), new THREE.Color(0xa15cff), new THREE.Color(0x33333b)];
  const grow = {};
  let tick = -1;

  // u: lugar en el recorrido (0 = portada, 1 = su empresa, 2–5 = los cuatro verbos, 6 = cierre).
  function update(u, time) {
    const end = 1 - ss(5.2, 5.55, u); // al final todo baja y queda el logotipo
    const here = loadedAt ? ss(0, 700, time - loadedAt) : 0; // si llega tarde, entra con suavidad
    const g = ss(0.35, 1, u) * end;
    const base = ss(0.15, 0.5, u) * (1 - ss(5.35, 5.6, u)); // el suelo: primero en llegar y último en irse
    group.visible = base > 0.001;
    if (!group.visible) return;
    const at = (i) => THREE.MathUtils.clamp((u - i + 0.42) / 0.84, 0, 1); // avance dentro de la parada i

    mats.piso.opacity = here * base;
    mats.ground.opacity = COLORS[mode].shadow * base * here;
    grow.piso = here * base;
    grow.ciudad = g * here;

    // 2 · Protegemos
    const guard = ss(1.5, 1.8, u) * (1 - ss(2.35, 2.6, u));
    dome.visible = halo.visible = guard > 0.001;
    trails.visible = shards.visible = dome.visible && here > 0;
    for (const k of [...KINDS, 'emisor']) if (loose[k]) loose[k].mesh.visible = dome.visible;
    if (dome.visible) {
      mats.dome.uniforms.uK.value = guard;
      mats.dome.uniforms.uTime.value = time / 1000;
      halo.scale.set(domeSize.x * guard, domeSize.y * guard, 3);
      for (const x of hits) x.w = 1;
    }
    if (trails.visible) {
      const { mesh: posts, size: postSize } = loose.emisor;
      for (let i = 0; i < POSTS; i++) {
        const a = ((i + 0.5) / POSTS) * Math.PI * 2;
        const k = Math.max(0.0001, outBack(ss((i % 4) * 0.08, 0.6 + (i % 4) * 0.08, guard)) * here);
        obj.position.set(Math.cos(a) * (domeSize.x + 0.02), Math.sin(a) * (domeSize.y + 0.02) + dome.position.y, dome.position.z - 0.03);
        obj.rotation.set(0, 0, a - Math.PI / 2); // la cara encendida, hacia el centro
        obj.scale.setScalar(postSize * k);
        obj.updateMatrix();
        posts.setMatrixAt(i, obj.matrix);
      }
      posts.instanceMatrix.needsUpdate = true;

      let h = 0;
      dirs.forEach((dir, i) => {
        const t = (time * 0.00034 + i / THREATS) % 1;
        const fly = Math.min(1, t / 0.72);
        const age = Math.max(0, (t - 0.72) / 0.28);
        const kind = KINDS[i % 3];
        v.copy(dir).multiply(domeSize);
        turn.setFromUnitVectors(UP, dir);
        if (age > 0 && h < HITS) {
          hits[h].set(v.x, v.y, v.z, age);
          const out = 1 - (1 - age) ** 3; // salen rápido y se frenan
          burst.forEach((b, k) => {
            obj.position.copy(b).multiplyScalar(out * 0.62).applyQuaternion(turn).add(v).add(dome.position);
            obj.rotation.set(time * 0.004 + k, time * 0.003 + k * 2, i);
            obj.scale.setScalar(Math.max(0.0001, guard * (0.022 + 0.026 * ((k * 0.73) % 1)) * (1 - age)));
            obj.updateMatrix();
            shards.setMatrixAt(h * SHARDS + k, obj.matrix);
          });
          h++;
        }
        const size = Math.max(0.0001, guard * here * Math.min(1, fly * 5) * (age > 0 ? 0 : 1) * (1.45 + 0.65 * ((i * 0.37) % 1)));
        // Los que vienen de frente salen de más cerca: si no, cruzan la barra de pasos.
        obj.position.copy(v).multiplyScalar(1.03 + (1 - fly) * (1.1 - 0.65 * Math.max(0, dir.dot(FRONT)))).add(dome.position);
        // El dardo apunta a la cúpula y gira sobre su eje; los demás dan tumbos.
        if (kind === 'dardo') obj.quaternion.copy(turn).multiply(spin.setFromEuler(euler.set(Math.PI, 0, time * 0.004 + i)));
        else obj.rotation.set(time * 0.0013 + i, time * 0.001 + i * 2, i);
        obj.scale.setScalar(size * loose[kind].size);
        obj.updateMatrix();
        loose[kind].mesh.setMatrixAt(Math.floor(i / 3), obj.matrix);
        obj.quaternion.copy(turn);
        obj.scale.set(size * 0.04, size * 0.04, Math.max(0.0001, size * 0.55));
        obj.updateMatrix();
        trails.setMatrixAt(i, obj.matrix);
      });
      shards.count = h * SHARDS;
      for (const m of [trails, shards, ...KINDS.map((k) => loose[k].mesh)]) m.instanceMatrix.needsUpdate = true;
    }

    // 3 · Conectamos
    const net = ss(2.5, 2.95, u) * (1 - ss(3.4, 3.7, u));
    grow.sucursal = grow.casa = net * here;
    const draw = Math.min(at(3), 1 - ss(3.35, 3.6, u));
    const live = ss(0.35, 0.6, draw);
    tubes.forEach((m, i) => {
      m.visible = draw > 0.12;
      m.geometry.setDrawRange(0, Math.floor((ss(0.12 + i * 0.12, 0.45 + i * 0.12, draw) * m.geometry.index.count) / 36) * 36);
    });
    packets.visible = live > 0.001;
    if (packets.visible) {
      for (let i = 0; i < PACKETS * links.length; i++) {
        const k = i % PACKETS;
        let t = (time * 0.00022 + k / PACKETS) % 1;
        if (k % 2) t = 1 - t; // ida y vuelta
        links[Math.floor(i / PACKETS)].getPoint(t, obj.position);
        obj.rotation.set(0, 0, 0);
        obj.scale.setScalar(0.042 * live * ss(0, 0.08, t) * ss(0, 0.08, 1 - t) + 0.0001);
        obj.updateMatrix();
        packets.setMatrixAt(i, obj.matrix);
      }
      packets.instanceMatrix.needsUpdate = true;
    }

    // 4 · Modernizamos
    const swap = at(4);
    grow.viejo = g * here * (1 - ss(0.2, 0.36, swap));
    mats.piso2.opacity = grow.piso2 = ss(0.24, 0.42, swap) * end * here;
    const up = ss(0.27, 0.56, swap) * end;
    grow.gabinete = grow.charola = up * here;

    // 5 · Respaldamos
    const save = THREE.MathUtils.clamp((u - 4.45) / 0.7, 0, 1);
    const fail = ss(0.6, 0.64, save) * (1 - ss(0.68, 0.78, save));
    mats.rack.color.setScalar(1 - 0.72 * fail);
    grow.copia = ss(4.5, 4.85, u) * end * here;
    grow.boveda = ss(4.45, 4.75, u) * end * here;
    raise(grow);
    bits.visible = here > 0 && save > 0.001 && end > 0.001;
    for (const k of ['cubo', 'cubo2']) if (loose[k]) loose[k].mesh.visible = bits.visible;
    if (bits.visible) {
      let flying = 0;
      const span = [[0.12, 0.4], [0.32, 0.6], [0.68, 0.92]];
      flights.forEach((list, f) => list.forEach((c, i) => {
        const a = span[f][0] + (i / CUBES) * (span[f][1] - span[f][0]) * 0.6;
        const t = ss(a, a + (span[f][1] - span[f][0]) * 0.4, save);
        const n = f * CUBES + i;
        const [kind, slot] = cubeOf[n];
        const air = Math.sin(Math.PI * t); // 0 en reposo, 1 a medio vuelo
        c.getPoint(t, obj.position);
        obj.rotation.set(air * 0.5, air * -0.35, (1 - t) * Math.PI);
        // Las que regresan desaparecen al entrar en los servidores; las copias se quedan.
        const size = f === 2 ? ss(0, 0.1, t) * (1 - ss(0.9, 1, t)) : ss(0, 0.1, t);
        obj.scale.setScalar(Math.max(0.0001, loose[kind].size * size * (1 + 0.25 * air) * end));
        obj.updateMatrix();
        loose[kind].mesh.setMatrixAt(slot, obj.matrix);
        for (let b = 0; b < BITS && air > 0.01; b++) { // solo los que van en el aire
          c.getPoint(Math.max(0, t - (b + 1.6) * 0.035), obj.position);
          const s = 0.03 * air ** 0.5 * (1 - b / BITS) * end;
          obj.position.x += Math.sin(n * 3 + b * 5) * 0.03;
          obj.position.z += Math.cos(n * 5 + b * 3) * 0.03;
          obj.rotation.set(0, 0, 0);
          obj.scale.setScalar(Math.max(0.0001, s));
          obj.updateMatrix();
          bits.setMatrixAt(flying++, obj.matrix);
        }
      }));
      bits.count = flying;
      for (const m of [bits, loose.cubo.mesh, loose.cubo2.mesh]) m.instanceMatrix.needsUpdate = true;
    }

    // Focos de los gabinetes: parpadean; en la falla se apagan.
    leds.visible = up * here > 0.95;
    const now = Math.floor(time / 140);
    if (leds.visible && now !== tick) {
      tick = now;
      units.forEach((un, i) => {
        for (let s = 0; s < 2; s++) {
          const n = i * 2 + s;
          obj.position.set(un[0] + (s ? 0.079 : 0.068), un[1], un[2]);
          obj.rotation.set(0, 0, 0);
          obj.scale.set(0.006, 0.004, 0.006);
          obj.updateMatrix();
          leds.setMatrixAt(n, obj.matrix);
          leds.setColorAt(n, LED[fail > 0.5 || (n * 7 + now * (1 + (n % 3))) % 11 < 3 ? 2 : s]);
        }
      });
      leds.instanceMatrix.needsUpdate = true;
      leds.instanceColor.needsUpdate = true;
    }
  }

  return {
    group, update, paint, load,
    // Puntos donde se cuelgan las etiquetas (textos en site.js → hero.viaje.etiquetas).
    anchors: {
      oficinas: [0.92, 0, 0.95], servidores: [-0.86, 0.5, 0.12], oficina: [0.92, 0, 0.95], sucursal: [2.42, 1.62, 0.56], remoto: [-2.5, 1.65, 0.26],
      gabinetes: [-0.85, 0.95, 0.54], interna: [...VAULT, 0.3], externa: [...OFFSITE, 0.3], falla: [-0.85, 0.5, 0.5],
    },
    dispose() {
      group.traverse((m) => { m.geometry?.dispose(); if (m.isInstancedMesh) m.dispose(); });
      Object.values(mats).forEach((m) => { m.alphaMap?.dispose(); m.dispose(); });
      Object.values(lights).forEach((p) => p.then((all) => all.forEach((t) => t.dispose()), () => {}));
    },
  };
}
