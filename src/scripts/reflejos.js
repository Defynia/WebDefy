// Reflejos del escudo del inicio (RoomEnvironment de three.js), ya calculados en public/empresa/reflejos.bin: calcularlos en
// cada visita detenía la página. Trae dos cubos seguidos, el del estudio y el suave (lámparas atenuadas), en RGB9E5 y con gzip.
import * as THREE from 'three';

const V = 1; // subir al cambiar el archivo
const LEVELS = [128, 64, 32, 16, 8, 4];

export async function loadReflections(url) {
  const res = await fetch(`${url}?v=${V}`);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const bin = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  let at = 0;
  const face = (n) => { const t = new THREE.DataTexture(new Uint32Array(bin, at, n * n), n, n); at += n * n * 4; return t; };
  const cube = (n) => Array.from({ length: 6 }, () => face(n));
  // El nivel más fino (256) va en negro: solo lo leen materiales con rugosidad menor a 0.11, y el escudo no tiene.
  const blank = new THREE.DataTexture(new Uint32Array(256 * 256), 256, 256);
  return [0, 1].map(() => {
    const t = new THREE.CubeTexture(Array(6).fill(blank), THREE.CubeReflectionMapping, THREE.ClampToEdgeWrapping, THREE.ClampToEdgeWrapping,
      THREE.LinearFilter, THREE.LinearMipmapLinearFilter, THREE.RGBFormat, THREE.UnsignedInt5999Type, 1, THREE.LinearSRGBColorSpace);
    t.mipmaps = LEVELS.map((n) => ({ image: cube(n) }));
    t.generateMipmaps = false;
    t.isPMREMTexture = true;        // ya trae sus niveles de rugosidad
    t.isRenderTargetTexture = true; // misma orientación que si se calculara aquí
    t.needsUpdate = true;
    return t;
  });
}
