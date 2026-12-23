import * as THREE from 'three';

function makeSeededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function configureRepeat(tex, isColor = true) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 8;
  return tex;
}

// --- Warm interior painted plaster ---
function createInteriorPlaster() {
  const size = 512;
  const rand = makeSeededRandom(11);
  const col = document.createElement('canvas');
  const bump = document.createElement('canvas');
  col.width = bump.width = size;
  col.height = bump.height = size;

  const cCtx = col.getContext('2d');
  const bCtx = bump.getContext('2d');

  cCtx.fillStyle = '#f2ede4';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Soft cloudy trowel variation
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 10 + rand() * 34;
    const delta = (rand() - 0.5) * 10;
    const alpha = 0.04 + rand() * 0.05;
    cCtx.fillStyle = delta > 0 ? `rgba(255,252,246,${alpha})` : `rgba(185,176,162,${alpha})`;
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    const bv = Math.floor(128 + delta * 3);
    bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.08)`;
    bCtx.beginPath();
    bCtx.arc(x, y, r * 0.7, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Fine matte mineral grain
  const img = cCtx.getImageData(0, 0, size, size);
  const bImg = bCtx.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rand() - 0.5) * 6;
    img.data[i] = Math.min(255, Math.max(0, img.data[i] + n));
    img.data[i + 1] = Math.min(255, Math.max(0, img.data[i + 1] + n));
    img.data[i + 2] = Math.min(255, Math.max(0, img.data[i + 2] + n));
    const bn = Math.min(255, Math.max(0, bImg.data[i] + n * 2.2));
    bImg.data[i] = bImg.data[i + 1] = bImg.data[i + 2] = bn;
  }
  cCtx.putImageData(img, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const map = configureRepeat(new THREE.CanvasTexture(col), true);
  const bumpMap = configureRepeat(new THREE.CanvasTexture(bump), false);

  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.004,
    roughness: 0.92,
    metalness: 0.0,
  });
}

// --- Architectural textured exterior stucco / render ---
function createExteriorStucco() {
  const size = 512;
  const rand = makeSeededRandom(29);
  const col = document.createElement('canvas');
  const bump = document.createElement('canvas');
  col.width = bump.width = size;
  col.height = bump.height = size;

  const cCtx = col.getContext('2d');
  const bCtx = bump.getContext('2d');

  // Warm modern light-stone architectural facade
  cCtx.fillStyle = '#d8d0c3';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle horizontal architectural render banding
  for (let y = 0; y < size; y += 64) {
    cCtx.fillStyle = y % 128 === 0 ? 'rgba(255,250,242,0.06)' : 'rgba(130,120,108,0.05)';
    cCtx.fillRect(0, y, size, 64);
  }

  // Coarser mineral stucco speckles & troweled patches
  for (let i = 0; i < 1200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 4 + rand() * 20;
    const bright = rand() > 0.5;
    cCtx.fillStyle = bright ? 'rgba(246,241,232,0.07)' : 'rgba(128,118,105,0.08)';
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    const bv = bright ? 165 : 92;
    bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.12)`;
    bCtx.beginPath();
    bCtx.arc(x, y, r * 0.5, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Fine sand grit
  const img = cCtx.getImageData(0, 0, size, size);
  const bImg = bCtx.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rand() - 0.5) * 14;
    img.data[i] = Math.min(255, Math.max(0, img.data[i] + n));
    img.data[i + 1] = Math.min(255, Math.max(0, img.data[i + 1] + n));
    img.data[i + 2] = Math.min(255, Math.max(0, img.data[i + 2] + n));
    const bn = Math.min(255, Math.max(0, bImg.data[i] + n * 3.0));
    bImg.data[i] = bImg.data[i + 1] = bImg.data[i + 2] = bn;
  }
  cCtx.putImageData(img, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  // Subtle exterior architectural reveal joints (every half-tile)
  cCtx.strokeStyle = 'rgba(110,102,92,0.2)';
  cCtx.lineWidth = 2;
  bCtx.strokeStyle = 'rgba(40,40,40,0.45)';
  bCtx.lineWidth = 2;
  for (let y = 0; y < size; y += 256) {
    cCtx.beginPath();
    cCtx.moveTo(0, y + 1);
    cCtx.lineTo(size, y + 1);
    cCtx.stroke();
    bCtx.beginPath();
    bCtx.moveTo(0, y + 1);
    bCtx.lineTo(size, y + 1);
    bCtx.stroke();
  }

  const map = configureRepeat(new THREE.CanvasTexture(col), true);
  const bumpMap = configureRepeat(new THREE.CanvasTexture(bump), false);

  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.012,
    roughness: 0.94,
    metalness: 0.0,
  });
}

// --- Warm natural oak hardwood plank floor (1 tile = 8 x 8 ft => 12 planks x 8 in wide) ---
function createWoodFloor() {
  const size = 1024;
  const rand = makeSeededRandom(73);
  const col = document.createElement('canvas');
  const bump = document.createElement('canvas');
  const rough = document.createElement('canvas');
  col.width = bump.width = rough.width = size;
  col.height = bump.height = rough.height = size;

  const cCtx = col.getContext('2d');
  const bCtx = bump.getContext('2d');
  const rCtx = rough.getContext('2d');

  const rows = 12; // ~8 in wide planks when tiled at 8 ft
  const rowH = size / rows;

  cCtx.fillStyle = '#9c7550';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#b4b4b4';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#7e7e7e';
  rCtx.fillRect(0, 0, size, size);

  for (let row = 0; row < rows; row++) {
    const y0 = row * rowH;
    // Staggered plank joints per row
    const numPlanks = 2;
    const offset = ((row * 317) % size);
    const segs = [];
    for (let p = 0; p < numPlanks; p++) {
      const xStart = (offset + p * (size / numPlanks)) % size;
      segs.push({ xStart, len: size / numPlanks });
    }

    const drawPlank = (x, w, toneShift) => {
      const baseR = 176 + toneShift;
      const baseG = 136 + Math.floor(toneShift * 0.8);
      const baseB = 96 + Math.floor(toneShift * 0.62);

      cCtx.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
      cCtx.fillRect(x, y0, w, rowH);

      // Roughness subtle variation per plank (0.42..0.56)
      const rv = Math.floor(110 + (rand() - 0.5) * 32);
      rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.fillRect(x, y0, w, rowH);

      // Fine longitudinal wood grain fibers
      const grainCount = 46;
      for (let g = 0; g < grainCount; g++) {
        const gy = y0 + rand() * rowH;
        const dark = rand() > 0.35;
        const alpha = 0.04 + rand() * 0.09;
        cCtx.strokeStyle = dark
          ? `rgba(74,48,26,${alpha})`
          : `rgba(222,190,148,${alpha * 0.85})`;
        cCtx.lineWidth = 0.8 + rand() * 1.8;
        cCtx.beginPath();
        cCtx.moveTo(x, gy);
        const amp = 1.5 + rand() * 4;
        const freq = 0.008 + rand() * 0.015;
        const phase = rand() * Math.PI * 2;
        for (let sx = x + 32; sx <= x + w; sx += 32) {
          cCtx.lineTo(sx, gy + Math.sin(sx * freq + phase) * amp);
        }
        cCtx.stroke();

        // Matching fine bump lines
        const bv = dark ? 150 : 196;
        bCtx.strokeStyle = `rgba(${bv},${bv},${bv},0.12)`;
        bCtx.lineWidth = 1;
        bCtx.beginPath();
        bCtx.moveTo(x, gy);
        bCtx.lineTo(x + w, gy + Math.sin(phase) * 2);
        bCtx.stroke();
      }

      // Vertical end-joint bevel
      cCtx.fillStyle = 'rgba(58,38,22,0.52)';
      cCtx.fillRect(x, y0, 2, rowH);
      bCtx.fillStyle = '#383838';
      bCtx.fillRect(x, y0, 3, rowH);
    };

    for (const seg of segs) {
      const tone = Math.floor((rand() - 0.5) * 34);
      if (seg.xStart + seg.len <= size) {
        drawPlank(seg.xStart, seg.len, tone);
      } else {
        const part1 = size - seg.xStart;
        drawPlank(seg.xStart, part1, tone);
        drawPlank(0, seg.len - part1, tone);
      }
    }

    // Horizontal plank bevel groove
    cCtx.fillStyle = 'rgba(54,35,20,0.48)';
    cCtx.fillRect(0, y0, size, 2.5);
    cCtx.fillStyle = 'rgba(230,202,165,0.16)';
    cCtx.fillRect(0, y0 + 2.5, size, 1.5);

    bCtx.fillStyle = '#303030';
    bCtx.fillRect(0, y0, size, 3);
    rCtx.fillStyle = '#cfcfcf';
    rCtx.fillRect(0, y0, size, 3);
  }

  const map = configureRepeat(new THREE.CanvasTexture(col), true);
  const bumpMap = configureRepeat(new THREE.CanvasTexture(bump), false);
  const roughnessMap = configureRepeat(new THREE.CanvasTexture(rough), false);

  return { map, bumpMap, roughnessMap };
}

// --- Large-format matte stone porcelain tile for washroom (1 tile = 4 x 4 ft => 2x2 tiles) ---
function createStoneTile() {
  const size = 512;
  const rand = makeSeededRandom(101);
  const col = document.createElement('canvas');
  const bump = document.createElement('canvas');
  col.width = bump.width = size;
  col.height = bump.height = size;
  const cCtx = col.getContext('2d');
  const bCtx = bump.getContext('2d');

  cCtx.fillStyle = '#b4b8b9'; // grout base
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#404040';
  bCtx.fillRect(0, 0, size, size);

  const cells = 2;
  const cell = size / cells;
  const grout = 5;

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const shade = Math.floor((rand() - 0.5) * 14);
      cCtx.fillStyle = `rgb(${214 + shade},${222 + shade},${224 + shade})`;
      cCtx.fillRect(c * cell + grout / 2, r * cell + grout / 2, cell - grout, cell - grout);

      bCtx.fillStyle = '#c8c8c8';
      bCtx.fillRect(c * cell + grout / 2, r * cell + grout / 2, cell - grout, cell - grout);

      // Subtle mineral flecks
      for (let k = 0; k < 180; k++) {
        const px = c * cell + grout + rand() * (cell - grout * 2);
        const py = r * cell + grout + rand() * (cell - grout * 2);
        const rad = 1 + rand() * 5;
        cCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(130,145,150,0.08)';
        cCtx.beginPath();
        cCtx.arc(px, py, rad, 0, Math.PI * 2);
        cCtx.fill();
      }
    }
  }

  return {
    map: configureRepeat(new THREE.CanvasTexture(col), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(bump), false),
  };
}

// --- Outdoor slatted teak/composite decking for balcony ---
function createBalconyDeck() {
  const size = 512;
  const rand = makeSeededRandom(211);
  const col = document.createElement('canvas');
  const bump = document.createElement('canvas');
  col.width = bump.width = size;
  col.height = bump.height = size;
  const cCtx = col.getContext('2d');
  const bCtx = bump.getContext('2d');

  const slats = 8;
  const slatH = size / slats;

  cCtx.fillStyle = '#3b2e23';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#202020';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < slats; i++) {
    const y0 = i * slatH + 4;
    const h = slatH - 8;
    const shift = Math.floor((rand() - 0.5) * 20);
    cCtx.fillStyle = `rgb(${138 + shift},${108 + Math.floor(shift * 0.8)},${80 + Math.floor(shift * 0.6)})`;
    cCtx.fillRect(0, y0, size, h);
    bCtx.fillStyle = '#c4c4c4';
    bCtx.fillRect(0, y0, size, h);

    for (let g = 0; g < 16; g++) {
      cCtx.fillStyle = rand() > 0.4 ? 'rgba(60,40,22,0.12)' : 'rgba(200,170,135,0.08)';
      cCtx.fillRect(0, y0 + rand() * h, size, 1.5);
    }
  }

  return {
    map: configureRepeat(new THREE.CanvasTexture(col), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(bump), false),
  };
}

// --- Subtle lawn/yard grass ---
function createGrass() {
  const size = 512;
  const rand = makeSeededRandom(307);
  const col = document.createElement('canvas');
  col.width = col.height = size;
  const ctx = col.getContext('2d');

  ctx.fillStyle = '#a8b89b';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const bright = rand() > 0.45;
    ctx.fillStyle = bright ? 'rgba(190,206,174,0.22)' : 'rgba(116,136,102,0.22)';
    ctx.fillRect(x, y, 2 + rand() * 3, 2 + rand() * 6);
  }

  const map = configureRepeat(new THREE.CanvasTexture(col), true);
  map.repeat.set(22, 22);
  return new THREE.MeshStandardMaterial({
    map,
    roughness: 0.98,
    metalness: 0.0,
  });
}

// Helper to scale box face UVs in world-space feet so plaster/stucco/wood density never stretches
export function applyWorldBoxUVs(geometry, wFt, hFt, dFt, tileFt = 8) {
  const pos = geometry.attributes.position;
  const norm = geometry.attributes.normal;
  const uv = geometry.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const x = pos.getX(i) / 0.3048;
    const y = pos.getY(i) / 0.3048;
    const z = pos.getZ(i) / 0.3048;

    let u = 0;
    let v = 0;
    if (ny > 0.5) {
      // top / bottom
      u = (x + wFt / 2) / tileFt;
      v = (z + dFt / 2) / tileFt;
    } else if (nx > 0.5) {
      // +/- X face
      u = (z + dFt / 2) / tileFt;
      v = (y + hFt / 2) / tileFt;
    } else {
      // +/- Z face
      u = (x + wFt / 2) / tileFt;
      v = (y + hFt / 2) / tileFt;
    }
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
}

export function createArchitectureMaterials() {
  const wallInterior = createInteriorPlaster();
  const wallExterior = createExteriorStucco();
  const woodFloorTex = createWoodFloor();
  const stoneTileTex = createStoneTile();
  const deckTex = createBalconyDeck();

  const makeWoodFloorMat = (rx = 1, ry = 1) => {
    const map = woodFloorTex.map.clone();
    const bumpMap = woodFloorTex.bumpMap.clone();
    const roughnessMap = woodFloorTex.roughnessMap.clone();
    map.needsUpdate = bumpMap.needsUpdate = roughnessMap.needsUpdate = true;
    map.repeat.set(rx, ry);
    bumpMap.repeat.set(rx, ry);
    roughnessMap.repeat.set(rx, ry);
    return new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.008,
      roughnessMap,
      roughness: 0.72,
      metalness: 0.02,
    });
  };

  const makeTileMat = (rx = 1, ry = 1) => {
    const map = stoneTileTex.map.clone();
    const bumpMap = stoneTileTex.bumpMap.clone();
    map.needsUpdate = bumpMap.needsUpdate = true;
    map.repeat.set(rx, ry);
    bumpMap.repeat.set(rx, ry);
    return new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.008,
      roughness: 0.65,
      metalness: 0.03,
    });
  };

  const makeDeckMat = (rx = 1, ry = 1) => {
    const map = deckTex.map.clone();
    const bumpMap = deckTex.bumpMap.clone();
    map.needsUpdate = bumpMap.needsUpdate = true;
    map.repeat.set(rx, ry);
    bumpMap.repeat.set(rx, ry);
    return new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.015,
      roughness: 0.85,
      metalness: 0.0,
    });
  };

  return {
    wallInterior,
    wallExterior,
    woodFloorTex,
    makeWoodFloorMat,
    makeTileMat,
    makeDeckMat,
    grass: createGrass(),
    baseboard: new THREE.MeshStandardMaterial({
      color: 0x5c4634, // warm walnut skirting grounding walls to oak floor
      roughness: 0.58,
      metalness: 0.04,
    }),
    doorFrame: new THREE.MeshStandardMaterial({
      color: 0x453528,
      roughness: 0.55,
      metalness: 0.05,
    }),
    fascia: new THREE.MeshStandardMaterial({
      color: 0x2d343a,
      roughness: 0.55,
      metalness: 0.35,
    }),
    roofTop: new THREE.MeshStandardMaterial({
      color: 0xc8c3ba,
      roughness: 0.96,
    }),
    ceiling: new THREE.MeshStandardMaterial({
      color: 0xf6f3ee,
      roughness: 0.95,
    }),
  };
}
