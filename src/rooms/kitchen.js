import * as THREE from 'three';
import { FT, FLOOR_Y, LAYOUT } from '../plan.js';

function createRoundedRect(w, d, r) {
  const hw = w / 2;
  const hd = d / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hd);
  s.lineTo(hw - r, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.lineTo(hw, hd - r);
  s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.lineTo(-hw, -hd + r);
  s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return s;
}

function buildCabinetRun({ length, depth, height, doors, mats, includeBacksplash = true }) {
  // Local coords: length along X, depth along Z, back flush at z = 0, fronts face +Z
  const group = new THREE.Group();
  const plinthH = 0.28;
  const plinthInset = 0.16;
  const topT = 0.12;
  const bodyH = height - plinthH - topT;

  // Recessed toe-kick plinth
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(length * FT, plinthH * FT, (depth - plinthInset) * FT),
    mats.darkMetal
  );
  plinth.position.set(0, (plinthH / 2) * FT, ((depth - plinthInset) / 2) * FT);
  plinth.receiveShadow = true;
  group.add(plinth);

  // Lower cabinet carcass
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(length * FT, bodyH * FT, (depth - 0.06) * FT),
    mats.wood
  );
  body.position.set(0, (plinthH + bodyH / 2) * FT, ((depth - 0.06) / 2) * FT);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Cabinet doors + slim brushed bar handles
  const gap = 0.05;
  const doorW = (length - gap * (doors + 1)) / doors;
  const doorH = bodyH - 0.1;
  const doorY = plinthH + bodyH / 2;
  for (let i = 0; i < doors; i++) {
    const dx = -length / 2 + gap + doorW / 2 + i * (doorW + gap);
    const face = new THREE.Mesh(
      new THREE.BoxGeometry(doorW * FT, doorH * FT, 0.05 * FT),
      mats.woodDark
    );
    face.position.set(dx * FT, doorY * FT, (depth - 0.02) * FT);
    group.add(face);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.45 * FT, 0.035 * FT, 0.055 * FT),
      mats.chrome
    );
    handle.position.set(dx * FT, (plinthH + bodyH - 0.22) * FT, (depth + 0.035) * FT);
    group.add(handle);
  }

  // Stone/quartz countertop slab
  const counter = new THREE.Mesh(
    new THREE.BoxGeometry((length + 0.04) * FT, topT * FT, (depth + 0.08) * FT),
    mats.stone
  );
  counter.position.set(0, (height - topT / 2) * FT, (depth / 2 + 0.03) * FT);
  counter.castShadow = true;
  counter.receiveShadow = true;
  group.add(counter);

  // Subtle matching stone backsplash lip
  if (includeBacksplash) {
    const bs = new THREE.Mesh(
      new THREE.BoxGeometry(length * FT, 0.35 * FT, 0.06 * FT),
      mats.stone
    );
    bs.position.set(0, (height + 0.175) * FT, 0.03 * FT);
    group.add(bs);
  }

  return group;
}

function buildUpperCabinets({ length, depth, height, doors, mats }) {
  // Local coords: length along X, depth along Z, back flush at z = 0, rests at y = 0
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(length * FT, height * FT, (depth - 0.05) * FT),
    mats.upperCab
  );
  body.position.set(0, (height / 2) * FT, ((depth - 0.05) / 2) * FT);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const gap = 0.05;
  const doorW = (length - gap * (doors + 1)) / doors;
  for (let i = 0; i < doors; i++) {
    const dx = -length / 2 + gap + doorW / 2 + i * (doorW + gap);
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(doorW * FT, (height - 0.08) * FT, 0.045 * FT),
      mats.upperCabDoor
    );
    door.position.set(dx * FT, (height / 2) * FT, (depth - 0.01) * FT);
    group.add(door);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.42 * FT, 0.03 * FT, 0.05 * FT),
      mats.chrome
    );
    handle.position.set(dx * FT, 0.22 * FT, (depth + 0.035) * FT);
    group.add(handle);
  }

  return group;
}

function buildFridge(mats) {
  // French-door stainless fridge: 3.1 ft W x 2.55 ft D x 6.3 ft H, back flush at z = 0, faces +Z
  const fridge = new THREE.Group();
  const W = 3.1;
  const D = 2.55;
  const H = 6.3;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(W * FT, H * FT, (D - 0.22) * FT),
    mats.darkMetal
  );
  body.position.set(0, (H / 2) * FT, ((D - 0.22) / 2) * FT);
  body.castShadow = true;
  body.receiveShadow = true;
  fridge.add(body);

  const freezerH = 1.95;
  const freezer = new THREE.Mesh(
    new THREE.BoxGeometry((W - 0.06) * FT, freezerH * FT, 0.2 * FT),
    mats.stainless
  );
  freezer.position.set(0, (freezerH / 2 + 0.08) * FT, (D - 0.1) * FT);
  freezer.castShadow = true;
  fridge.add(freezer);

  const freezerHandle = new THREE.Mesh(
    new THREE.BoxGeometry(2.1 * FT, 0.06 * FT, 0.1 * FT),
    mats.chrome
  );
  freezerHandle.position.set(0, (freezerH - 0.12) * FT, (D + 0.07) * FT);
  fridge.add(freezerHandle);

  const doorH = H - freezerH - 0.18;
  const doorW = (W - 0.12) / 2;
  const doorY = freezerH + 0.14 + doorH / 2;
  for (const side of [-1, 1]) {
    const dx = side * (doorW / 2 + 0.03);
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(doorW * FT, doorH * FT, 0.2 * FT),
      mats.stainless
    );
    door.position.set(dx * FT, doorY * FT, (D - 0.1) * FT);
    door.castShadow = true;
    fridge.add(door);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.06 * FT, 1.9 * FT, 0.1 * FT),
      mats.chrome
    );
    handle.position.set((side * 0.18) * FT, (doorY - 0.25) * FT, (D + 0.07) * FT);
    fridge.add(handle);
  }

  const disp = new THREE.Mesh(
    new THREE.BoxGeometry(0.58 * FT, 0.95 * FT, 0.06 * FT),
    mats.matteDark
  );
  disp.position.set(-0.82 * FT, (doorY - 0.5) * FT, (D - 0.01) * FT);
  fridge.add(disp);

  return fridge;
}

function buildSinkAndFaucet(mats) {
  const sink = new THREE.Group();

  const rim = new THREE.Mesh(
    new THREE.BoxGeometry(2.7 * FT, 0.04 * FT, 1.65 * FT),
    mats.stainless
  );
  rim.position.y = 0.01 * FT;
  sink.add(rim);

  const basin = new THREE.Mesh(
    new THREE.BoxGeometry(2.45 * FT, 0.05 * FT, 1.38 * FT),
    mats.sinkInterior
  );
  basin.position.y = 0.02 * FT;
  sink.add(basin);

  const divider = new THREE.Mesh(
    new THREE.BoxGeometry(0.08 * FT, 0.06 * FT, 1.38 * FT),
    mats.stainless
  );
  divider.position.y = 0.025 * FT;
  sink.add(divider);

  for (const sx of [-0.6, 0.6]) {
    const drain = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09 * FT, 0.09 * FT, 0.02 * FT, 14),
      mats.chrome
    );
    drain.position.set(sx * FT, 0.05 * FT, 0);
    sink.add(drain);
  }

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045 * FT, 0.055 * FT, 0.9 * FT, 14),
    mats.chrome
  );
  stem.position.set(0, 0.45 * FT, -0.92 * FT);
  stem.castShadow = true;
  sink.add(stem);

  const archCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0, 0.88 * FT, -0.92 * FT),
    new THREE.Vector3(0, 1.45 * FT, -0.52 * FT),
    new THREE.Vector3(0, 0.98 * FT, -0.18 * FT)
  );
  const arch = new THREE.Mesh(
    new THREE.TubeGeometry(archCurve, 20, 0.038 * FT, 10, false),
    mats.chrome
  );
  arch.castShadow = true;
  sink.add(arch);

  return sink;
}

function buildCooktopOvenAndHood(mats) {
  const group = new THREE.Group();

  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(2.6 * FT, 0.05 * FT, 1.8 * FT),
    mats.glassBlack
  );
  plate.position.set(0, 3.025 * FT, 1.18 * FT);
  group.add(plate);

  for (const bx of [-0.65, 0.65]) {
    for (const bz of [0.76, 1.56]) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.22 * FT, 0.28 * FT, 24),
        mats.burnerRing
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(bx * FT, 3.055 * FT, bz * FT);
      group.add(ring);
    }
  }

  const ovenFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.45 * FT, 2.15 * FT, 0.08 * FT),
    mats.stainless
  );
  ovenFrame.position.set(0, 1.55 * FT, 2.31 * FT);
  group.add(ovenFrame);

  const ovenGlass = new THREE.Mesh(
    new THREE.BoxGeometry(1.95 * FT, 1.35 * FT, 0.04 * FT),
    mats.glassBlack
  );
  ovenGlass.position.set(0, 1.42 * FT, 2.35 * FT);
  group.add(ovenGlass);

  const ovenHandle = new THREE.Mesh(
    new THREE.BoxGeometry(1.8 * FT, 0.06 * FT, 0.12 * FT),
    mats.chrome
  );
  ovenHandle.position.set(0, 2.26 * FT, 2.41 * FT);
  group.add(ovenHandle);

  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(2.9 * FT, 0.35 * FT, 1.9 * FT),
    mats.stainless
  );
  canopy.position.set(0, 5.68 * FT, 0.95 * FT);
  canopy.castShadow = true;
  group.add(canopy);

  const flue = new THREE.Mesh(
    new THREE.BoxGeometry(1.0 * FT, 4.15 * FT, 0.95 * FT),
    mats.stainless
  );
  flue.position.set(0, 7.93 * FT, 0.48 * FT);
  flue.castShadow = true;
  group.add(flue);

  return group;
}

function buildDiningChair(mats) {
  const chair = new THREE.Group();
  const seatY = 1.5;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055 * FT, 0.036 * FT, seatY * FT, 10),
        mats.darkMetal
      );
      leg.position.set((sx * 0.62) * FT, (seatY / 2) * FT, (sz * 0.58) * FT);
      leg.rotation.z = sx * -0.07;
      leg.rotation.x = sz * 0.07;
      leg.castShadow = true;
      chair.add(leg);
    }
  }

  const seatGeo = new THREE.ExtrudeGeometry(createRoundedRect(1.52 * FT, 1.44 * FT, 0.18 * FT), {
    depth: 0.14 * FT,
    bevelEnabled: true,
    bevelThickness: 0.04 * FT,
    bevelSize: 0.04 * FT,
    bevelSegments: 2,
  });
  seatGeo.rotateX(-Math.PI / 2);
  const seat = new THREE.Mesh(seatGeo, mats.chairFabric);
  seat.position.y = (seatY - 0.04) * FT;
  seat.castShadow = true;
  seat.receiveShadow = true;
  chair.add(seat);

  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038 * FT, 0.045 * FT, 1.1 * FT, 10),
      mats.darkMetal
    );
    post.position.set((sx * 0.52) * FT, (seatY + 0.55) * FT, -0.68 * FT);
    post.rotation.x = -0.14;
    post.castShadow = true;
    chair.add(post);
  }

  const backGeo = new THREE.ExtrudeGeometry(createRoundedRect(1.58 * FT, 0.62 * FT, 0.14 * FT), {
    depth: 0.08 * FT,
    bevelEnabled: true,
    bevelThickness: 0.025 * FT,
    bevelSize: 0.025 * FT,
    bevelSegments: 2,
  });
  const back = new THREE.Mesh(backGeo, mats.wood);
  back.position.set(0, (seatY + 1.08) * FT, -0.78 * FT);
  back.rotation.x = -0.14;
  back.castShadow = true;
  chair.add(back);

  return chair;
}

function buildDiningSet(mats) {
  const set = new THREE.Group();
  const W = 5.6;
  const D = 3.2;
  const H = 2.5;
  const topT = 0.14;

  const topGeo = new THREE.ExtrudeGeometry(createRoundedRect(W * FT, D * FT, 0.22 * FT), {
    depth: (topT - 0.03) * FT,
    bevelEnabled: true,
    bevelThickness: 0.015 * FT,
    bevelSize: 0.015 * FT,
    bevelSegments: 2,
  });
  topGeo.rotateX(-Math.PI / 2);
  const top = new THREE.Mesh(topGeo, mats.wood);
  top.position.y = (H - topT + 0.015) * FT;
  top.castShadow = true;
  top.receiveShadow = true;
  set.add(top);

  const apron = new THREE.Mesh(
    new THREE.BoxGeometry((W - 1.0) * FT, 0.18 * FT, (D - 0.9) * FT),
    mats.darkMetal
  );
  apron.position.y = (H - topT - 0.09) * FT;
  set.add(apron);

  const legH = H - topT;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11 * FT, 0.065 * FT, legH * FT, 14),
        mats.woodDark
      );
      leg.position.set((sx * (W / 2 - 0.55)) * FT, (legH / 2) * FT, (sz * (D / 2 - 0.48)) * FT);
      leg.rotation.z = sx * -0.08;
      leg.rotation.x = sz * 0.08;
      leg.castShadow = true;
      leg.receiveShadow = true;
      set.add(leg);
    }
  }

  const chairOffsets = [
    { x: -1.35, z: -1.95, rot: 0.06 },
    { x: 1.35, z: -1.95, rot: -0.08 },
    { x: -1.35, z: 1.95, rot: Math.PI - 0.05 },
    { x: 1.35, z: 1.95, rot: Math.PI + 0.09 },
  ];
  for (const c of chairOffsets) {
    const chair = buildDiningChair(mats);
    chair.position.set(c.x * FT, 0, c.z * FT);
    chair.rotation.y = c.rot;
    set.add(chair);
  }

  return set;
}

export function buildKitchenFurniture(parent) {
  const group = new THREE.Group();
  const baseY = FLOOR_Y.ground;
  const northInnerZ = 0.25;
  const eastInnerX = LAYOUT.eastWallX - 0.165; // 39.835

  const mats = {
    wood: new THREE.MeshStandardMaterial({ color: 0x8b6240, roughness: 0.52, metalness: 0.04 }),
    woodDark: new THREE.MeshStandardMaterial({ color: 0x67462d, roughness: 0.58, metalness: 0.04 }),
    stone: new THREE.MeshStandardMaterial({ color: 0xebe8e2, roughness: 0.3, metalness: 0.05 }),
    upperCab: new THREE.MeshStandardMaterial({ color: 0xe3ded5, roughness: 0.7 }),
    upperCabDoor: new THREE.MeshStandardMaterial({ color: 0xd9d3c9, roughness: 0.65 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.45, metalness: 0.65 }),
    matteDark: new THREE.MeshStandardMaterial({ color: 0x1e2227, roughness: 0.7 }),
    stainless: new THREE.MeshStandardMaterial({ color: 0xc8cfd6, roughness: 0.28, metalness: 0.85 }),
    sinkInterior: new THREE.MeshStandardMaterial({ color: 0x8e979f, roughness: 0.35, metalness: 0.8 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xd5dbe0, roughness: 0.18, metalness: 0.92 }),
    glassBlack: new THREE.MeshStandardMaterial({ color: 0x121519, roughness: 0.08, metalness: 0.55 }),
    burnerRing: new THREE.MeshBasicMaterial({ color: 0x586068, side: THREE.DoubleSide }),
    chairFabric: new THREE.MeshStandardMaterial({ color: 0x5d666e, roughness: 0.92 }),
  };

  // --- French-door stainless fridge at left end of kitchen (x: 22.8..25.9, z: 0.25..2.8) ---
  const fridge = buildFridge(mats);
  fridge.position.set(24.35 * FT, baseY * FT, northInnerZ * FT);
  group.add(fridge);

  // --- North base counter run (x: 26.0..39.835 -> length 13.835 ft, depth 2.3 ft) ---
  const northLen = eastInnerX - 26.0;
  const northRun = buildCabinetRun({
    length: northLen,
    depth: 2.3,
    height: 3.0,
    doors: 6,
    mats,
  });
  northRun.position.set((26.0 + northLen / 2) * FT, baseY * FT, northInnerZ * FT);
  group.add(northRun);

  // Induction cooktop + built-in oven + chimney range hood (x = 27.6, between fridge & North window x: 29.5..36.5)
  const range = buildCooktopOvenAndHood(mats);
  range.position.set(27.6 * FT, baseY * FT, northInnerZ * FT);
  group.add(range);

  // Undermount double-bowl sink centered under the North window (x: 29.5..36.5 -> center 33.0)
  const sink = buildSinkAndFaucet(mats);
  sink.position.set(33.0 * FT, (baseY + 3.0) * FT, (northInnerZ + 1.25) * FT);
  group.add(sink);

  // --- East L-return base counter run along bathroom wall (z: 2.55..9.8, length 7.25 ft, depth 2.3 ft) ---
  const eastLen = 9.8 - 2.55;
  const eastRun = buildCabinetRun({
    length: eastLen,
    depth: 2.3,
    height: 3.0,
    doors: 3,
    mats,
  });
  eastRun.position.set(eastInnerX * FT, baseY * FT, (2.55 + eastLen / 2) * FT);
  eastRun.rotation.y = -Math.PI / 2;
  group.add(eastRun);

  // Upper wall cabinets along East bathroom wall (z: 2.8..9.6, y: 4.9..7.9)
  const upperEast = buildUpperCabinets({
    length: 6.8,
    depth: 1.15,
    height: 3.0,
    doors: 4,
    mats,
  });
  upperEast.position.set(eastInnerX * FT, (baseY + 4.9) * FT, 6.2 * FT);
  upperEast.rotation.y = -Math.PI / 2;
  group.add(upperEast);

  // --- 4-seater dining table + chairs (centered at x = 29.2, z = 8.4) ---
  const dining = buildDiningSet(mats);
  dining.position.set(29.2 * FT, baseY * FT, 8.4 * FT);
  group.add(dining);

  parent.add(group);
  return group;
}
