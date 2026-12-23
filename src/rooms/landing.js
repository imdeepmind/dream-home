import * as THREE from 'three';
import { FT, FLOOR_Y, LAYOUT } from '../plan.js';

function buildHallStorage({ width, depth, height, mats }) {
  // Low wall-to-wall built-in storage credenza running cleanly beneath the North window
  // Local coords: width along X, depth along Z, back flush at z = 0, doors face +Z
  const unit = new THREE.Group();
  const plinthH = 0.24;
  const plinthInset = 0.14;
  const topT = 0.11;
  const bodyH = height - plinthH - topT;

  // Recessed dark plinth base
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry((width - 0.1) * FT, plinthH * FT, (depth - plinthInset) * FT),
    mats.darkMetal
  );
  plinth.position.set(0, (plinthH / 2) * FT, ((depth - plinthInset) / 2) * FT);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  unit.add(plinth);

  // Main carcass
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width * FT, bodyH * FT, (depth - 0.05) * FT),
    mats.wood
  );
  body.position.set(0, (plinthH + bodyH / 2) * FT, ((depth - 0.05) / 2) * FT);
  body.castShadow = true;
  body.receiveShadow = true;
  unit.add(body);

  // Continuous walnut top slab
  const top = new THREE.Mesh(
    new THREE.BoxGeometry((width + 0.06) * FT, topT * FT, (depth + 0.06) * FT),
    mats.woodDark
  );
  top.position.set(0, (height - topT / 2) * FT, (depth / 2 + 0.02) * FT);
  top.castShadow = true;
  top.receiveShadow = true;
  unit.add(top);

  // 6 cabinet doors (3 symmetrical pairs) + slim brushed handles
  const doorCount = 6;
  const gap = 0.05;
  const doorW = (width - gap * (doorCount + 1)) / doorCount;
  const doorH = bodyH - 0.1;
  const doorY = plinthH + bodyH / 2;

  for (let i = 0; i < doorCount; i++) {
    const dx = -width / 2 + gap + doorW / 2 + i * (doorW + gap);
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(doorW * FT, doorH * FT, 0.05 * FT),
      mats.woodDark
    );
    door.position.set(dx * FT, doorY * FT, (depth - 0.01) * FT);
    unit.add(door);

    const pairSide = i % 2 === 0 ? 1 : -1;
    const handleX = dx + pairSide * (doorW / 2 - 0.18);
    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.04 * FT, 0.55 * FT, 0.06 * FT),
      mats.brushedMetal
    );
    handle.position.set(handleX * FT, (doorY + 0.2) * FT, (depth + 0.045) * FT);
    unit.add(handle);
  }

  return unit;
}

function buildBeanBag(mats) {
  // Sculpted plush lounge bean bag chair, front faces +Z, rests cleanly at y = 0
  const bag = new THREE.Group();

  // Organic slouching teardrop profile via SphereGeometry vertex sculpting
  const geo = new THREE.SphereGeometry(1.75 * FT, 32, 24);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x / (1.75 * FT); // -1..1
    const ny = v.y / (1.75 * FT); // -1..1
    const nz = v.z / (1.75 * FT); // -1..1

    // Slightly wider plump base, tapered relaxed upper back
    const widthScale = ny < 0 ? 1.06 - ny * 0.08 : 1.06 - ny * 0.28;
    let x = v.x * widthScale;
    let z = v.z * (ny < 0 ? 1.12 : 0.98);
    let y = v.y * 0.78;

    // Flatten the bottom gently so it sits solidly on the floor
    if (ny < -0.55) {
      y = -0.55 * 1.75 * FT * 0.78 + (ny + 0.55) * 0.18 * FT;
    }

    // Slouch backwards (-Z) to create a backrest & scoop out the front seat pocket (+Z)
    if (ny > 0) {
      z -= ny * 0.42 * FT;
      if (nz > -0.1) {
        y -= ny * Math.max(0, nz + 0.1) * 0.58 * FT;
      } else {
        // Subtle rise for relaxed back support
        y += ny * Math.abs(nz + 0.1) * 0.38 * FT;
      }
    }

    // Soft organic fabric wrinkles around lower equator
    const wave = Math.sin(Math.atan2(nz, nx) * 5.0 + ny * 3.0) * 0.025 * FT;
    x += nx * wave;
    z += nz * wave;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  geo.computeBoundingBox();
  const minY = geo.boundingBox.min.y;

  const mesh = new THREE.Mesh(geo, mats.beanBag);
  mesh.position.y = -minY;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  bag.add(mesh);

  return bag;
}

export function buildLandingFurniture(parent) {
  const group = new THREE.Group();
  const baseY = FLOOR_Y.first;
  const hallCenterX = (LAYOUT.masterWallX + LAYOUT.eastWallX) / 2; // 33.0
  const northInnerZ = 0.25;

  const mats = {
    wood: new THREE.MeshStandardMaterial({ color: 0x8b6240, roughness: 0.56 }),
    woodDark: new THREE.MeshStandardMaterial({ color: 0x67462d, roughness: 0.6 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.42, metalness: 0.68 }),
    brushedMetal: new THREE.MeshStandardMaterial({ color: 0xc2c8cf, roughness: 0.26, metalness: 0.86 }),
    beanBag: new THREE.MeshStandardMaterial({ color: 0x9a5d48, roughness: 0.96, metalness: 0.0 }),
  };

  // Low storage credenza spanning North hall wall beneath the window (x: 26.3..39.7)
  const storage = buildHallStorage({
    width: 13.4,
    depth: 1.65,
    height: 2.7, // flush right under the 2.8 ft window sill
    mats,
  });
  storage.position.set(hallCenterX * FT, baseY * FT, northInnerZ * FT);
  group.add(storage);

  // Cozy sculpted bean bag lounging near the sunny North window
  const beanBag = buildBeanBag(mats);
  beanBag.position.set(30.8 * FT, baseY * FT, 4.8 * FT);
  beanBag.rotation.y = 0.55; // angled naturally toward the hall & stairs
  group.add(beanBag);

  parent.add(group);
  return group;
}
