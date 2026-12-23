import * as THREE from 'three';
import { FT, FLOOR_Y } from '../plan.js';

function buildBed({ width, length, mats }) {
  // Local coords: centered on X, headboard back flush at z = 0, bed extends to +Z
  const bed = new THREE.Group();
  const hbT = 0.28; // headboard thickness
  const hbH = 3.8; // headboard height (~45.6 in)
  const frameH = 0.85; // platform frame top
  const mattH = 0.72; // mattress thickness
  const framePad = 0.2; // wood frame rim beyond mattress

  // Headboard touching z = 0
  const hb = new THREE.Mesh(
    new THREE.BoxGeometry((width + framePad * 2) * FT, hbH * FT, hbT * FT),
    mats.headboard
  );
  hb.position.set(0, (hbH / 2) * FT, (hbT / 2) * FT);
  hb.castShadow = true;
  hb.receiveShadow = true;
  bed.add(hb);

  // Subtle wood headboard trim cap & sides
  const hbTrim = new THREE.Mesh(
    new THREE.BoxGeometry((width + framePad * 2 + 0.08) * FT, 0.1 * FT, (hbT + 0.05) * FT),
    mats.woodDark
  );
  hbTrim.position.set(0, (hbH + 0.05) * FT, (hbT / 2) * FT);
  bed.add(hbTrim);

  // Platform base (slightly recessed legs/plinth underneath)
  const baseW = width + framePad * 2;
  const baseL = length - hbT;
  const plinthH = 0.3;

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry((baseW - 0.35) * FT, plinthH * FT, (baseL - 0.35) * FT),
    mats.darkMetal
  );
  plinth.position.set(0, (plinthH / 2) * FT, (hbT + baseL / 2) * FT);
  plinth.castShadow = true;
  bed.add(plinth);

  // Main wooden platform deck
  const deckH = frameH - plinthH;
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(baseW * FT, deckH * FT, baseL * FT),
    mats.wood
  );
  deck.position.set(0, (plinthH + deckH / 2) * FT, (hbT + baseL / 2) * FT);
  deck.castShadow = true;
  deck.receiveShadow = true;
  bed.add(deck);

  // Mattress
  const mattL = baseL - 0.2;
  const matt = new THREE.Mesh(
    new THREE.BoxGeometry(width * FT, mattH * FT, mattL * FT),
    mats.sheet
  );
  matt.position.set(0, (frameH + mattH / 2) * FT, (hbT + mattL / 2) * FT);
  matt.castShadow = true;
  matt.receiveShadow = true;
  bed.add(matt);

  // Folded blanket / duvet covering the lower ~68% of the mattress
  const duvetL = mattL * 0.68;
  const duvet = new THREE.Mesh(
    new THREE.BoxGeometry((width + 0.16) * FT, (mattH * 0.55) * FT, duvetL * FT),
    mats.duvet
  );
  duvet.position.set(
    0,
    (frameH + mattH - mattH * 0.22) * FT,
    (hbT + mattL - duvetL / 2 + 0.05) * FT
  );
  duvet.castShadow = true;
  duvet.receiveShadow = true;
  bed.add(duvet);

  // Crisp folded sheet cuff at top edge of duvet
  const cuff = new THREE.Mesh(
    new THREE.BoxGeometry((width + 0.18) * FT, 0.14 * FT, 0.62 * FT),
    mats.sheet
  );
  cuff.position.set(
    0,
    (frameH + mattH + 0.04) * FT,
    (hbT + mattL - duvetL + 0.25) * FT
  );
  bed.add(cuff);

  // Two sleeping pillows
  const pillowW = (width - 0.7) / 2;
  const pillowD = 1.25;
  for (const side of [-1, 1]) {
    const pillow = new THREE.Mesh(
      new THREE.BoxGeometry(pillowW * FT, 0.36 * FT, pillowD * FT),
      mats.pillow
    );
    pillow.position.set(
      (side * (pillowW / 2 + 0.14)) * FT,
      (frameH + mattH + 0.16) * FT,
      (hbT + pillowD / 2 + 0.18) * FT
    );
    pillow.rotation.x = 0.08;
    pillow.castShadow = true;
    bed.add(pillow);
  }

  return bed;
}

function buildNightstand(mats) {
  // Local coords: centered on X, back flush at z = 0, extends to +Z, rests at y = 0
  const ns = new THREE.Group();
  const w = 1.8;
  const d = 1.5;
  const h = 1.85;
  const legH = 0.55;
  const bodyH = h - legH;

  // Four slim dark legs
  for (const sx of [-1, 1]) {
    for (const sz of [0.18, d - 0.18]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045 * FT, 0.032 * FT, legH * FT, 10),
        mats.darkMetal
      );
      leg.position.set((sx * (w / 2 - 0.16)) * FT, (legH / 2) * FT, sz * FT);
      leg.castShadow = true;
      ns.add(leg);
    }
  }

  // Cabinet box
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(w * FT, bodyH * FT, d * FT),
    mats.wood
  );
  box.position.set(0, (legH + bodyH / 2) * FT, (d / 2) * FT);
  box.castShadow = true;
  box.receiveShadow = true;
  ns.add(box);

  // Two drawer fronts + brushed metal pulls facing +Z
  const gap = 0.05;
  const dh = (bodyH - gap * 3) / 2;
  for (let i = 0; i < 2; i++) {
    const dy = legH + gap + dh / 2 + i * (dh + gap);
    const face = new THREE.Mesh(
      new THREE.BoxGeometry((w - 0.14) * FT, dh * FT, 0.04 * FT),
      mats.woodDark
    );
    face.position.set(0, dy * FT, (d + 0.02) * FT);
    ns.add(face);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.45 * FT, 0.035 * FT, 0.05 * FT),
      mats.brushedMetal
    );
    handle.position.set(0, (dy + 0.02) * FT, (d + 0.055) * FT);
    ns.add(handle);
  }

  return ns;
}

function buildBedsideLamp(mats) {
  // Local coords: centered at (0, 0, 0), rests at y = 0
  const lamp = new THREE.Group();

  // Ceramic base
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2 * FT, 0.28 * FT, 0.62 * FT, 20),
    mats.lampBase
  );
  base.position.y = 0.31 * FT;
  base.castShadow = true;
  lamp.add(base);

  // Slim metal neck
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03 * FT, 0.035 * FT, 0.38 * FT, 12),
    mats.brushedMetal
  );
  stem.position.y = 0.78 * FT;
  lamp.add(stem);

  // Warm linen drum shade
  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36 * FT, 0.44 * FT, 0.68 * FT, 24, 1, true),
    mats.lampShade
  );
  shade.position.y = 1.18 * FT;
  lamp.add(shade);

  // Soft warm glow bulb sphere inside shade
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.09 * FT, 12, 12),
    mats.bulb
  );
  bulb.position.y = 1.08 * FT;
  lamp.add(bulb);

  // Subtle warm local light (no shadow map cost)
  const light = new THREE.PointLight(0xffdfb0, 0.45, 5.5, 2);
  light.position.y = 1.15 * FT;
  lamp.add(light);

  return lamp;
}

function placeBedSet(parent, { centerX, wallZ, baseY, width, length, mats }) {
  const set = new THREE.Group();

  const bed = buildBed({ width, length, mats });
  bed.position.set(centerX * FT, baseY * FT, wallZ * FT);
  set.add(bed);

  const framePad = 0.2;
  const nsW = 1.8;
  const nsD = 1.5;
  const nsH = 1.85;
  const gap = 0.35;
  const offsetX = width / 2 + framePad + gap + nsW / 2;

  for (const side of [-1, 1]) {
    const nx = centerX + side * offsetX;
    const ns = buildNightstand(mats);
    ns.position.set(nx * FT, baseY * FT, wallZ * FT);
    set.add(ns);

    const lamp = buildBedsideLamp(mats);
    lamp.position.set(nx * FT, (baseY + nsH) * FT, (wallZ + nsD / 2) * FT);
    set.add(lamp);
  }

  parent.add(set);
}

function buildCupboard({ width, depth, height, mats }) {
  // Local coords: width along X, depth along Z, front doors face +Z, rests at y = 0
  const unit = new THREE.Group();
  const plinthH = 0.25;
  const plinthInset = 0.12;
  const topT = 0.08;
  const bodyH = height - plinthH - topT;

  // Recessed base plinth
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry((width - 0.06) * FT, plinthH * FT, (depth - plinthInset) * FT),
    mats.darkMetal
  );
  plinth.position.set(0, (plinthH / 2) * FT, (-plinthInset / 2) * FT);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  unit.add(plinth);

  // Main carcass
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width * FT, bodyH * FT, depth * FT),
    mats.wood
  );
  body.position.set(0, (plinthH + bodyH / 2) * FT, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  unit.add(body);

  // Top cap
  const top = new THREE.Mesh(
    new THREE.BoxGeometry((width + 0.06) * FT, topT * FT, (depth + 0.06) * FT),
    mats.woodDark
  );
  top.position.set(0, (height - topT / 2) * FT, 0.02 * FT);
  top.castShadow = true;
  top.receiveShadow = true;
  unit.add(top);

  // Double doors with subtle seam + vertical brushed metal handles
  const doorGap = 0.05;
  const doorW = (width - doorGap * 3) / 2;
  const doorH = bodyH - 0.1;
  const doorY = plinthH + bodyH / 2;
  for (const side of [-1, 1]) {
    const dx = side * (doorW / 2 + doorGap / 2);
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(doorW * FT, doorH * FT, 0.05 * FT),
      mats.woodDark
    );
    door.position.set(dx * FT, doorY * FT, (depth / 2 + 0.025) * FT);
    door.castShadow = true;
    unit.add(door);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.04 * FT, 0.75 * FT, 0.06 * FT),
      mats.brushedMetal
    );
    handle.position.set((side * 0.18) * FT, (doorY + 0.15) * FT, (depth / 2 + 0.08) * FT);
    unit.add(handle);
  }

  return unit;
}

export function buildBedroomsFurniture(parent) {
  const baseY = FLOOR_Y.first;
  const northInnerZ = 0.25; // North exterior wall (z=0, thickness 0.5)

  const masterMats = {
    wood: new THREE.MeshStandardMaterial({ color: 0x8b6240, roughness: 0.58 }),
    woodDark: new THREE.MeshStandardMaterial({ color: 0x6b4a30, roughness: 0.62 }),
    headboard: new THREE.MeshStandardMaterial({ color: 0x4b5159, roughness: 0.92 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x24282e, roughness: 0.45, metalness: 0.6 }),
    brushedMetal: new THREE.MeshStandardMaterial({ color: 0xc2c8cf, roughness: 0.28, metalness: 0.85 }),
    sheet: new THREE.MeshStandardMaterial({ color: 0xf4f2ed, roughness: 0.95 }),
    pillow: new THREE.MeshStandardMaterial({ color: 0xfaf8f4, roughness: 0.95 }),
    duvet: new THREE.MeshStandardMaterial({ color: 0x5c6e7a, roughness: 0.92 }),
    lampBase: new THREE.MeshStandardMaterial({ color: 0xd8d2c7, roughness: 0.65 }),
    lampShade: new THREE.MeshStandardMaterial({
      color: 0xf6ecd8,
      emissive: 0xffd292,
      emissiveIntensity: 0.35,
      roughness: 0.9,
      side: THREE.DoubleSide,
    }),
    bulb: new THREE.MeshBasicMaterial({ color: 0xfff0cc }),
  };

  const guestMats = {
    ...masterMats,
    duvet: new THREE.MeshStandardMaterial({ color: 0x7d8a7e, roughness: 0.92 }),
    headboard: new THREE.MeshStandardMaterial({ color: 0x6d6962, roughness: 0.92 }),
  };

  // Master bedroom: inner x = 6.25..25.835 -> center 16.04 ft, King bed touching North wall
  placeBedSet(parent, {
    centerX: 16.04,
    wallZ: northInnerZ,
    baseY,
    width: 6.8,
    length: 7.0,
    mats: masterMats,
  });

  // Guest room: inner x = 40.165..53.75 -> center 46.96 ft, Queen bed touching North wall
  placeBedSet(parent, {
    centerX: 46.96,
    wallZ: northInnerZ,
    baseY,
    width: 5.5,
    length: 6.8,
    mats: guestMats,
  });

  // Guest room cupboard in South-East corner (opposite the door at x=40, z=7.5..11)
  const cupW = 3.5;
  const cupD = 1.8;
  const cupH = 6.0;
  const cupboard = buildCupboard({ width: cupW, depth: cupD, height: cupH, mats: guestMats });
  cupboard.position.set(
    (53.75 - cupD / 2) * FT, // back flush against East wall (53.75)
    baseY * FT,
    (11.835 - cupW / 2) * FT // side flush against South divider wall (11.835)
  );
  cupboard.rotation.y = -Math.PI / 2; // doors face West (-X), directly opposite the door
  parent.add(cupboard);
}
