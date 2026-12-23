import * as THREE from 'three';
import { FT, FLOOR_Y, HOUSE, LAYOUT } from '../plan.js';

function buildSideStorage({ width, depth, height, mats }) {
  // Local coords: width along X, depth along Z, back flush at z = 0, drawers face +Z
  const unit = new THREE.Group();
  const plinthH = 0.25;
  const plinthInset = 0.14;
  const topT = 0.1;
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

  // Main wood carcass
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width * FT, bodyH * FT, (depth - 0.05) * FT),
    mats.wood
  );
  body.position.set(0, (plinthH + bodyH / 2) * FT, ((depth - 0.05) / 2) * FT);
  body.castShadow = true;
  body.receiveShadow = true;
  unit.add(body);

  // Top slab with tiny overhang
  const top = new THREE.Mesh(
    new THREE.BoxGeometry((width + 0.06) * FT, topT * FT, (depth + 0.05) * FT),
    mats.woodDark
  );
  top.position.set(0, (height - topT / 2) * FT, (depth / 2 + 0.02) * FT);
  top.castShadow = true;
  top.receiveShadow = true;
  unit.add(top);

  // 3 wide spacious drawers facing +Z
  const gap = 0.05;
  const drawers = 3;
  const dh = (bodyH - gap * (drawers + 1)) / drawers;
  for (let i = 0; i < drawers; i++) {
    const dy = plinthH + gap + dh / 2 + i * (dh + gap);
    const face = new THREE.Mesh(
      new THREE.BoxGeometry((width - 0.14) * FT, dh * FT, 0.05 * FT),
      mats.woodDark
    );
    face.position.set(0, dy * FT, (depth - 0.01) * FT);
    unit.add(face);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.95 * FT, 0.04 * FT, 0.06 * FT),
      mats.brushedMetal
    );
    handle.position.set(0, (dy + dh * 0.18) * FT, (depth + 0.045) * FT);
    unit.add(handle);
  }

  return unit;
}

function buildGiantCloset({ width, depth, height, mats }) {
  // Full wall-to-wall, floor-to-ceiling clothes closet
  // Local coords: width along X, depth along Z, back flush at z = 0 (South wall), doors face +Z (later rotated to face North -Z)
  const closet = new THREE.Group();
  const plinthH = 0.22;
  const crownH = 0.18;
  const mainH = 7.55; // full-height hanging clothes doors (y: 0.22..7.77)
  const upperBottom = plinthH + mainH + 0.05;
  const upperH = height - crownH - upperBottom; // overhead luggage/linen cabinets up to ceiling

  // Recessed toe-kick plinth
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(width * FT, plinthH * FT, (depth - 0.18) * FT),
    mats.darkMetal
  );
  plinth.position.set(0, (plinthH / 2) * FT, ((depth - 0.18) / 2) * FT);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  closet.add(plinth);

  // Main carcass spanning entire room width & height
  const bodyH = height - plinthH - crownH;
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width * FT, bodyH * FT, (depth - 0.06) * FT),
    mats.closetCarcass
  );
  body.position.set(0, (plinthH + bodyH / 2) * FT, ((depth - 0.06) / 2) * FT);
  body.castShadow = true;
  body.receiveShadow = true;
  closet.add(body);

  // Top filler / ceiling reveal strip flush at y = 10 ft
  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(width * FT, crownH * FT, depth * FT),
    mats.closetTrim
  );
  crown.position.set(0, (height - crownH / 2) * FT, (depth / 2) * FT);
  crown.receiveShadow = true;
  closet.add(crown);

  // 10 crisp full-width vertical doors (5 pairs) — main hanging doors + overhead storage doors
  const doorCount = 10;
  const gap = 0.05;
  const doorW = (width - gap * (doorCount + 1)) / doorCount;
  const frontZ = depth - 0.025;

  for (let i = 0; i < doorCount; i++) {
    const dx = -width / 2 + gap + doorW / 2 + i * (doorW + gap);
    const pairSide = i % 2 === 0 ? 1 : -1; // handles meet neatly in each pair

    // Main hanging-clothes door
    const mainDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorW * FT, mainH * FT, 0.055 * FT),
      mats.closetDoor
    );
    mainDoor.position.set(dx * FT, (plinthH + mainH / 2) * FT, frontZ * FT);
    mainDoor.castShadow = true;
    mainDoor.receiveShadow = true;
    closet.add(mainDoor);

    // Tall sleek vertical handle
    const handleX = dx + pairSide * (doorW / 2 - 0.16);
    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.04 * FT, 2.2 * FT, 0.065 * FT),
      mats.brushedMetal
    );
    handle.position.set(handleX * FT, 4.1 * FT, (frontZ + 0.06) * FT);
    closet.add(handle);

    // Overhead storage cabinet door (floor-to-ceiling)
    const upperDoor = new THREE.Mesh(
      new THREE.BoxGeometry(doorW * FT, upperH * FT, 0.055 * FT),
      mats.closetDoorUpper
    );
    upperDoor.position.set(dx * FT, (upperBottom + upperH / 2) * FT, frontZ * FT);
    upperDoor.castShadow = true;
    upperDoor.receiveShadow = true;
    closet.add(upperDoor);

    // Subtle upper handle near bottom edge of upper door
    const upperHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.04 * FT, 0.48 * FT, 0.065 * FT),
      mats.brushedMetal
    );
    upperHandle.position.set(handleX * FT, (upperBottom + 0.42) * FT, (frontZ + 0.06) * FT);
    closet.add(upperHandle);
  }

  return closet;
}

function buildSlidingGlassPanel(panelW, panelH, frameT, mats) {
  const panel = new THREE.Group();

  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(0.06 * FT, (panelH - frameT * 2) * FT, (panelW - frameT * 2) * FT),
    mats.glass
  );
  glass.position.y = (panelH / 2) * FT;
  panel.add(glass);

  // Outer perimeter aluminum frame bars
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(0.14 * FT, frameT * FT, panelW * FT),
    mats.darkMetal
  );
  top.position.y = (panelH - frameT / 2) * FT;
  panel.add(top);

  const bot = new THREE.Mesh(
    new THREE.BoxGeometry(0.14 * FT, frameT * FT, panelW * FT),
    mats.darkMetal
  );
  bot.position.y = (frameT / 2) * FT;
  panel.add(bot);

  for (const sz of [-1, 1]) {
    const stile = new THREE.Mesh(
      new THREE.BoxGeometry(0.14 * FT, panelH * FT, frameT * FT),
      mats.darkMetal
    );
    stile.position.set(0, (panelH / 2) * FT, (sz * (panelW / 2 - frameT / 2)) * FT);
    panel.add(stile);
  }

  return panel;
}

function buildSlidingBalconyWall({ x, zStart, zEnd, height, baseY, mats }) {
  const group = new THREE.Group();
  const totalW = zEnd - zStart; // 21.0 ft (z: 0.4..21.4)
  const panelW = totalW / 4; // 5.25 ft per panel (4 panels total)
  const frameT = 0.14;
  const trackOffset = 0.14; // offset inner/outer tracks so center doors slide past outer panels

  // Floor recessed double track & top header track
  const floorTrack = new THREE.Mesh(
    new THREE.BoxGeometry(0.5 * FT, 0.08 * FT, totalW * FT),
    mats.darkMetal
  );
  floorTrack.position.set(x * FT, (baseY + 0.04) * FT, ((zStart + zEnd) / 2) * FT);
  group.add(floorTrack);

  const headTrack = new THREE.Mesh(
    new THREE.BoxGeometry(0.5 * FT, 0.14 * FT, totalW * FT),
    mats.darkMetal
  );
  headTrack.position.set(x * FT, (baseY + height - 0.07) * FT, ((zStart + zEnd) / 2) * FT);
  group.add(headTrack);

  // Outer fixed panels (index 0 & 3) on outer (West) track
  const fixedNorth = buildSlidingGlassPanel(panelW, height - 0.14, frameT, mats);
  fixedNorth.position.set((x - trackOffset / 2) * FT, (baseY + 0.06) * FT, (zStart + panelW / 2) * FT);
  group.add(fixedNorth);

  const fixedSouth = buildSlidingGlassPanel(panelW, height - 0.14, frameT, mats);
  fixedSouth.position.set((x - trackOffset / 2) * FT, (baseY + 0.06) * FT, (zEnd - panelW / 2) * FT);
  group.add(fixedSouth);

  // Center sliding door panels (index 1 & 2) on inner (East) track
  const slideNorth = buildSlidingGlassPanel(panelW + 0.12, height - 0.14, frameT, mats);
  const northClosedZ = zStart + panelW * 1.5;
  const northOpenZ = zStart + panelW * 0.52;
  slideNorth.position.set((x + trackOffset / 2) * FT, (baseY + 0.06) * FT, northClosedZ * FT);
  group.add(slideNorth);

  const slideSouth = buildSlidingGlassPanel(panelW + 0.12, height - 0.14, frameT, mats);
  const southClosedZ = zStart + panelW * 2.5;
  const southOpenZ = zEnd - panelW * 0.52;
  slideSouth.position.set((x + trackOffset / 2) * FT, (baseY + 0.06) * FT, southClosedZ * FT);
  group.add(slideSouth);

  // Slim vertical brushed metal pull handles on both sliding doors
  for (const [panel, side] of [[slideNorth, 1], [slideSouth, -1]]) {
    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.24 * FT, 1.4 * FT, 0.05 * FT),
      mats.brushedMetal
    );
    handle.position.set(0, 3.6 * FT, (side * (panelW / 2 - 0.25)) * FT);
    panel.add(handle);
  }

  // Tag clickable sliding door panels for raycast toggle
  const clickable = [];
  for (const panel of [slideNorth, slideSouth]) {
    panel.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.action = 'toggleBalcony';
        clickable.push(obj);
      }
    });
  }

  return {
    group,
    clickable,
    slideNorth,
    slideSouth,
    northClosedZ,
    northOpenZ,
    southClosedZ,
    southOpenZ,
  };
}

export function buildMasterRoom(parent, colliders) {
  const group = new THREE.Group();
  const baseY = FLOOR_Y.first;
  const westInnerX = LAYOUT.balconyX + 0.25; // 6.25
  const eastInnerX = LAYOUT.masterWallX - 0.165; // 25.835
  const northInnerZ = 0.25;
  const southInnerZ = LAYOUT.masterSouthZ - 0.25; // 18.25 (Master South wall separating front balcony)
  const roomW = eastInnerX - westInnerX; // 19.585 ft

  const mats = {
    wood: new THREE.MeshStandardMaterial({ color: 0x8b6240, roughness: 0.56 }),
    woodDark: new THREE.MeshStandardMaterial({ color: 0x67462d, roughness: 0.6 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.42, metalness: 0.68 }),
    brushedMetal: new THREE.MeshStandardMaterial({ color: 0xc2c8cf, roughness: 0.26, metalness: 0.86 }),
    closetCarcass: new THREE.MeshStandardMaterial({ color: 0x5c4636, roughness: 0.65 }),
    closetTrim: new THREE.MeshStandardMaterial({ color: 0xe6e2db, roughness: 0.88 }),
    closetDoor: new THREE.MeshStandardMaterial({ color: 0xe2ddd4, roughness: 0.62 }),
    closetDoorUpper: new THREE.MeshStandardMaterial({ color: 0xd9d3c9, roughness: 0.68 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x88c4de,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.0,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  };

  // --- 1. Left & right storage spaces flanking the bed + nightstands, touching North wall ---
  // Left nightstand ends at x=10.29; right nightstand ends at x=21.79
  const sideW = 3.5;
  const sideD = 1.65;
  const sideH = 3.4;

  const leftStorage = buildSideStorage({ width: sideW, depth: sideD, height: sideH, mats });
  leftStorage.position.set(8.27 * FT, baseY * FT, northInnerZ * FT);
  group.add(leftStorage);

  const rightStorage = buildSideStorage({ width: sideW, depth: sideD, height: sideH, mats });
  rightStorage.position.set(23.81 * FT, baseY * FT, northInnerZ * FT);
  group.add(rightStorage);

  // --- 2. Giant wall-to-wall, floor-to-ceiling clothes closet opposite the bed ---
  const closetD = 2.2;
  const closet = buildGiantCloset({
    width: roomW,
    depth: closetD,
    height: HOUSE.ceilingHeight,
    mats,
  });
  closet.position.set(((westInnerX + eastInnerX) / 2) * FT, baseY * FT, southInnerZ * FT);
  closet.rotation.y = Math.PI; // back against South wall (23.75), doors face North (-Z) toward bed
  group.add(closet);

  // Add collision box for the giant closet
  colliders.first.push({
    minX: westInnerX,
    maxX: eastInnerX,
    minZ: southInnerZ - closetD,
    maxZ: southInnerZ,
  });

  // --- 3. Complete sliding glass wall to balcony (z: 0.4..16.05, leaves closet end solid) ---
  const slideStart = 0.4;
  const slideEnd = 16.05; // meets giant closet front (18.25 - 2.2)
  const slidePanelW = (slideEnd - slideStart) / 4;
  const openStart = slideStart + slidePanelW;
  const openEnd = slideEnd - slidePanelW;

  const balconySlider = buildSlidingBalconyWall({
    x: LAYOUT.balconyX,
    zStart: slideStart,
    zEnd: slideEnd,
    height: HOUSE.ceilingHeight - 0.6,
    baseY,
    mats,
  });
  group.add(balconySlider.group);

  // Dynamic collider for the center opening (removed when open so you can walk onto balcony)
  const centerOpenCollider = {
    minX: LAYOUT.balconyX - 0.25,
    maxX: LAYOUT.balconyX + 0.25,
    minZ: openStart,
    maxZ: openEnd,
  };
  colliders.first.push(centerOpenCollider);

  // Outer fixed glass panels always collide
  colliders.first.push({
    minX: LAYOUT.balconyX - 0.25,
    maxX: LAYOUT.balconyX + 0.25,
    minZ: slideStart,
    maxZ: openStart,
  });
  colliders.first.push({
    minX: LAYOUT.balconyX - 0.25,
    maxX: LAYOUT.balconyX + 0.25,
    minZ: openEnd,
    maxZ: slideEnd,
  });

  parent.add(group);

  let isOpen = false;
  let openProgress = 0;

  return {
    clickable: balconySlider.clickable,
    get isOpen() {
      return isOpen;
    },
    toggleBalcony() {
      isOpen = !isOpen;
      // Disable center collider while open so you can walk straight out onto the balcony
      const idx = colliders.first.indexOf(centerOpenCollider);
      if (isOpen && idx !== -1) {
        colliders.first.splice(idx, 1);
      } else if (!isOpen && idx === -1) {
        colliders.first.push(centerOpenCollider);
      }
      return isOpen;
    },
    update(dt) {
      const target = isOpen ? 1 : 0;
      if (Math.abs(openProgress - target) < 0.001) {
        openProgress = target;
      } else {
        openProgress = THREE.MathUtils.lerp(openProgress, target, Math.min(1, dt * 6));
      }
      const nz = THREE.MathUtils.lerp(balconySlider.northClosedZ, balconySlider.northOpenZ, openProgress);
      const sz = THREE.MathUtils.lerp(balconySlider.southClosedZ, balconySlider.southOpenZ, openProgress);
      balconySlider.slideNorth.position.z = nz * FT;
      balconySlider.slideSouth.position.z = sz * FT;
    },
  };
}
