import * as THREE from 'three';

let cachedPlasticBump: THREE.CanvasTexture | null = null;

/**
 * Menghasilkan bump map mikro-grain prosedural untuk permukaan plastik HDPE realistis.
 */
export function getPlasticBumpTexture(): THREE.CanvasTexture {
  if (cachedPlasticBump) return cachedPlasticBump;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;
    // Pseudo-random deterministic grain
    let seed = 1337;
    for (let i = 0; i < data.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const v = 118 + ((seed >>> 24) % 24);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  cachedPlasticBump = tex;
  return tex;
}
