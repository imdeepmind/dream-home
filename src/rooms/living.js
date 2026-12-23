import * as THREE from 'three';
import { FT, FLOOR_Y } from '../plan.js';

function createRoundedBoxShape(w, d, r) {
  const hw = w / 2;
  const hd = d / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return shape;
}

function buildRoundedSlab(w, h, d, radius, bevel, mat, bevelSegments = 3) {
  const shape = createRoundedBoxShape(w * FT, d * FT, radius * FT);
  const depth = Math.max(0.01, h - bevel * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: depth * FT,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel * FT,
    bevelSize: bevel * FT,
    bevelSegments,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, (-depth / 2) * FT, 0);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function buildTVSetup(mats) {
  // Local coords: centered on X, back flush at z = 0 (North wall), faces +Z (into living room)
  const group = new THREE.Group();

  // --- Low media console ---
  const cw = 8.8;
  const cd = 1.5;
  const legH = 0.38;
  const bodyH = 1.18;
  const topT = 0.09;
  const consoleTopY = legH + bodyH + topT;

  // Slim matte dark legs (6 legs for wide span)
  for (const lx of [-cw / 2 + 0.35, 0, cw / 2 - 0.35]) {
    for (const lz of [0.22, cd - 0.22]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045 * FT, 0.032 * FT, legH * FT, 10),
        mats.darkMetal
      );
      leg.position.set(lx * FT, (legH / 2) * FT, lz * FT);
      leg.castShadow = true;
      group.add(leg);
    }
  }

  // Console body carcass
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(cw * FT, bodyH * FT, (cd - 0.06) * FT),
    mats.wood
  );
  body.position.set(0, (legH + bodyH / 2) * FT, ((cd - 0.06) / 2) * FT);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Top slab
  const top = new THREE.Mesh(
    new THREE.BoxGeometry((cw + 0.08) * FT, topT * FT, (cd + 0.06) * FT),
    mats.woodDark
  );
  top.position.set(0, (legH + bodyH + topT / 2) * FT, (cd / 2 + 0.02) * FT);
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  // 4 front panels: 2 side cabinet doors + 2 center drawers/doors with slim brushed handles
  const gap = 0.05;
  const doorW = (cw - gap * 5) / 4;
  const faceH = bodyH - 0.1;
  const frontZ = cd - 0.03;

  for (let i = 0; i < 4; i++) {
    const dx = -cw / 2 + gap + doorW / 2 + i * (doorW + gap);
    const isCenter = i === 1 || i === 2;

    if (isCenter) {
      // Recessed dark slatted center bay with horizontal shelf
      const recess = new THREE.Mesh(
        new THREE.BoxGeometry(doorW * FT, faceH * FT, 0.04 * FT),
        mats.matteDark
      );
      recess.position.set(dx * FT, (legH + bodyH / 2) * FT, (frontZ - 0.01) * FT);
      group.add(recess);

      const midShelf = new THREE.Mesh(
        new THREE.BoxGeometry(doorW * FT, 0.05 * FT, 0.14 * FT),
        mats.woodDark
      );
      midShelf.position.set(dx * FT, (legH + bodyH / 2) * FT, (frontZ - 0.04) * FT);
      group.add(midShelf);
    } else {
      const door = new THREE.Mesh(
        new THREE.BoxGeometry(doorW * FT, faceH * FT, 0.05 * FT),
        mats.woodDark
      );
      door.position.set(dx * FT, (legH + bodyH / 2) * FT, frontZ * FT);
      group.add(door);

      const handleX = dx + (i === 0 ? doorW / 2 - 0.22 : -doorW / 2 + 0.22);
      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.04 * FT, 0.44 * FT, 0.06 * FT),
        mats.brushedMetal
      );
      handle.position.set(handleX * FT, (legH + bodyH / 2 + 0.15) * FT, (frontZ + 0.05) * FT);
      group.add(handle);
    }
  }

  // Minimal soundbar sitting on console centered under TV
  const sb = new THREE.Mesh(
    new THREE.BoxGeometry(3.8 * FT, 0.22 * FT, 0.28 * FT),
    mats.matteDark
  );
  sb.position.set(0, (consoleTopY + 0.11) * FT, 0.65 * FT);
  sb.castShadow = true;
  group.add(sb);

  // --- Wall-mounted 85" OLED TV (6.8 x 3.85 ft) ---
  const tvW = 6.8;
  const tvH = 3.85;
  const tvD = 0.09;
  const tvCenterY = consoleTopY + 0.8 + tvH / 2; // eye-level ~4.38 ft center
  const tvZ = 0.26;

  // Wall mount spacer bracket
  const mount = new THREE.Mesh(
    new THREE.BoxGeometry(1.8 * FT, 1.0 * FT, 0.22 * FT),
    mats.darkMetal
  );
  mount.position.set(0, tvCenterY * FT, 0.11 * FT);
  group.add(mount);

  // Slim matte black outer bezel / chassis
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(tvW * FT, tvH * FT, tvD * FT),
    mats.darkMetal
  );
  bezel.position.set(0, tvCenterY * FT, tvZ * FT);
  bezel.castShadow = true;
  group.add(bezel);

  // Glossy dark screen glass panel slightly proud of bezel rim
  const screen = new THREE.Mesh(
    new THREE.BoxGeometry((tvW - 0.12) * FT, (tvH - 0.14) * FT, 0.02 * FT),
    mats.tvScreen
  );
  screen.position.set(0, (tvCenterY + 0.01) * FT, (tvZ + tvD / 2 + 0.005) * FT);
  group.add(screen);

  return group;
}

function buildCoffeeTable(mats) {
  // Local coords: centered at (0, 0, 0), rests at y = 0
  const table = new THREE.Group();
  const w = 4.8;
  const d = 2.8;
  const h = 1.35;
  const topT = 0.14;

  // Rounded wood tabletop
  const top = buildRoundedSlab(w, topT, d, 0.22, 0.02, mats.wood);
  top.position.y = (h - topT / 2) * FT;
  table.add(top);

  // Lower recessed shelf for clean storage
  const shelfY = 0.42;
  const shelf = buildRoundedSlab(w - 0.75, 0.08, d - 0.65, 0.12, 0.01, mats.woodDark);
  shelf.position.y = shelfY * FT;
  table.add(shelf);

  // Four slim matte dark steel vertical legs + bottom cross-runners
  const legH = h - topT;
  const ix = w / 2 - 0.42;
  const iz = d / 2 - 0.36;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.1 * FT, legH * FT, 0.1 * FT),
        mats.darkMetal
      );
      leg.position.set((sx * ix) * FT, (legH / 2) * FT, (sz * iz) * FT);
      leg.castShadow = true;
      leg.receiveShadow = true;
      table.add(leg);
    }

    const runner = new THREE.Mesh(
      new THREE.BoxGeometry(0.08 * FT, 0.08 * FT, (iz * 2) * FT),
      mats.darkMetal
    );
    runner.position.set((sx * ix) * FT, (shelfY - 0.06) * FT, 0);
    table.add(runner);
  }

  return table;
}

function buildSofa({ seats = 3, width, mats }) {
  // Local coords: width along X, depth (3.35 ft) along Z, front faces -Z
  const sofa = new THREE.Group();
  const W = width;
  const D = 3.35;
  const legH = 0.42;
  const baseH = 0.22;
  const plinthY = legH + baseH; // 0.64 ft
  const armW = 0.58;
  const armH = 2.08;
  const backT = 0.64;
  const backH = 2.6;
  const innerW = W - armW * 2;

  // Tapered warm walnut legs (6 for 3-seater, 4 for 2-seater)
  const legXs = seats >= 3 ? [-W / 2 + 0.38, 0, W / 2 - 0.38] : [-W / 2 + 0.38, W / 2 - 0.38];
  for (const lx of legXs) {
    for (const lz of [-D / 2 + 0.36, D / 2 - 0.36]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08 * FT, 0.045 * FT, legH * FT, 14),
        mats.woodDark
      );
      leg.position.set(lx * FT, (legH / 2) * FT, lz * FT);
      leg.castShadow = true;
      sofa.add(leg);
    }
  }

  // Sculpted walnut base frame rail
  const rail = buildRoundedSlab(W, baseH, D, 0.12, 0.02, mats.woodDark, 2);
  rail.position.set(0, (legH + baseH / 2) * FT, 0);
  sofa.add(rail);

  // Upholstered lower seat deck with subtle front overhang
  const deckH = 0.36;
  const deck = buildRoundedSlab(innerW + 0.08, deckH, D - backT + 0.04, 0.08, 0.03, mats.sofaFabric, 3);
  deck.position.set(0, (plinthY + deckH / 2) * FT, (-backT / 2) * FT);
  sofa.add(deck);

  // Structural wrap-around rear backrest shell (+Z side)
  const backShellH = backH - plinthY;
  const backShell = buildRoundedSlab(W, backShellH, backT, 0.18, 0.06, mats.sofaFabric, 4);
  backShell.position.set(0, (plinthY + backShellH / 2) * FT, (D / 2 - backT / 2) * FT);
  sofa.add(backShell);

  // Wide padded modern armrests with plush rounded top bolsters
  const armBodyH = armH - plinthY;
  for (const side of [-1, 1]) {
    const armX = side * (W / 2 - armW / 2);
    const arm = buildRoundedSlab(armW, armBodyH, D, 0.14, 0.06, mats.sofaFabric, 4);
    arm.position.set(armX * FT, (plinthY + armBodyH / 2) * FT, 0);
    sofa.add(arm);

    // Subtle soft side bolster tucked inside each arm
    const bolster = buildRoundedSlab(0.28, 0.65, D - backT - 0.55, 0.12, 0.07, mats.sofaCushion, 3);
    bolster.position.set(
      (side * (innerW / 2 - 0.1)) * FT,
      (plinthY + deckH + 0.62) * FT,
      (-backT / 2 + 0.1) * FT
    );
    sofa.add(bolster);
  }

  // Deep pillowy seat cushions (top surface ~1.64 ft = 19.7 in)
  const cushionGap = 0.06;
  const seatW = (innerW - cushionGap * (seats + 1)) / seats;
  const seatD = D - backT - 0.02;
  const seatH = 0.64;
  const seatBaseY = plinthY + deckH;

  for (let i = 0; i < seats; i++) {
    const sx = -innerW / 2 + cushionGap + seatW / 2 + i * (seatW + cushionGap);
    const cushion = buildRoundedSlab(seatW, seatH, seatD, 0.16, 0.08, mats.sofaCushion, 4);
    cushion.position.set(sx * FT, (seatBaseY + seatH / 2) * FT, (-backT / 2 - 0.04) * FT);
    sofa.add(cushion);

    // Subtle top piped welt accent seam across cushion center
    const seam = new THREE.Mesh(
      new THREE.BoxGeometry((seatW - 0.35) * FT, 0.025 * FT, 0.04 * FT),
      mats.sofaFabric
    );
    seam.position.set(sx * FT, (seatBaseY + seatH - 0.005) * FT, (-backT / 2 - 0.04) * FT);
    sofa.add(seam);
  }

  // Plush slightly-reclined back cushions
  const backCushH = 1.38;
  const backCushD = 0.62;
  for (let i = 0; i < seats; i++) {
    const bx = -innerW / 2 + cushionGap + seatW / 2 + i * (seatW + cushionGap);
    const bc = buildRoundedSlab(seatW, backCushH, backCushD, 0.16, 0.09, mats.sofaCushion, 4);
    bc.position.set(
      bx * FT,
      (seatBaseY + seatH + backCushH / 2 - 0.12) * FT,
      (D / 2 - backT - backCushD / 2 + 0.06) * FT
    );
    bc.rotation.x = 0.17;
    sofa.add(bc);
  }

  // Throw pillows in both corners (paired accent slate + warm cream)
  for (const side of [-1, 1]) {
    const pillow = buildRoundedSlab(1.22, 0.34, 1.18, 0.14, 0.09, mats.throwPillow, 3);
    pillow.position.set(
      (side * (innerW / 2 - 0.56)) * FT,
      (seatBaseY + seatH + 0.5) * FT,
      (D / 2 - backT - 0.72) * FT
    );
    pillow.rotation.set(Math.PI / 2 - 0.25, side * -0.45, side * 0.16);
    sofa.add(pillow);
  }

  // Extra warm lumbar pillow on 3-seater center
  if (seats >= 3) {
    const centerPillow = buildRoundedSlab(1.55, 0.28, 0.78, 0.12, 0.07, mats.throwPillowLight, 3);
    centerPillow.position.set(
      0,
      (seatBaseY + seatH + 0.34) * FT,
      (D / 2 - backT - 0.62) * FT
    );
    centerPillow.rotation.set(Math.PI / 2 - 0.28, 0.06, 0);
    sofa.add(centerPillow);
  }

  return sofa;
}

function buildSofaBookcase(mats) {
  // Tall, wide built-in bookcase flush against South wall behind the sofa
  // Local coords: width (16.5 ft) along X, depth (1.35 ft) along Z, rests at y = 0
  const unit = new THREE.Group();
  const W = 16.5;
  const D = 1.35;
  const H = 8.8;
  const plinthH = 0.25;
  const shelfT = 0.09;
  const bays = 6;
  const tiers = 6; // tall 6x6 library grid

  // Dark metal recessed plinth base
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry((W - 0.16) * FT, plinthH * FT, (D - 0.16) * FT),
    mats.darkMetal
  );
  plinth.position.set(0, (plinthH / 2) * FT, 0);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  unit.add(plinth);

  const bodyBottom = plinthH;
  const bodyH = H - bodyBottom - shelfT;

  // Vertical side frames & bay dividers (open front & back so light flows through!)
  for (let i = 0; i <= bays; i++) {
    const x = -W / 2 + 0.06 + ((W - 0.12) * i) / bays;
    const isOuter = i === 0 || i === bays;

    // Slim dark steel vertical frame posts front & back
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.08 * FT, bodyH * FT, 0.08 * FT),
        mats.darkMetal
      );
      post.position.set(x * FT, (bodyBottom + bodyH / 2) * FT, (sz * (D / 2 - 0.05)) * FT);
      post.castShadow = true;
      unit.add(post);
    }

    // Solid wood side/divider slab slightly inset
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry((isOuter ? 0.08 : 0.06) * FT, bodyH * FT, (D - 0.14) * FT),
      mats.woodDark
    );
    panel.position.set(x * FT, (bodyBottom + bodyH / 2) * FT, 0);
    panel.castShadow = true;
    panel.receiveShadow = true;
    unit.add(panel);
  }

  // Back panel flush against the rear wall (+Z side)
  const backPanel = new THREE.Mesh(
    new THREE.BoxGeometry(W * FT, bodyH * FT, 0.05 * FT),
    mats.matteDark
  );
  backPanel.position.set(0, (bodyBottom + bodyH / 2) * FT, (D / 2 - 0.025) * FT);
  backPanel.receiveShadow = true;
  unit.add(backPanel);

  // Horizontal shelves (bottom + mid shelves + top counter surface)
  for (let t = 0; t <= tiers; t++) {
    const sy = bodyBottom + shelfT / 2 + (bodyH * t) / tiers;
    const isTop = t === tiers;
    const shelf = new THREE.Mesh(
      new THREE.BoxGeometry((isTop ? W + 0.08 : W) * FT, (isTop ? 0.11 : shelfT) * FT, (isTop ? D + 0.06 : D) * FT),
      isTop ? mats.wood : mats.wood
    );
    shelf.position.set(0, sy * FT, 0);
    shelf.castShadow = true;
    shelf.receiveShadow = true;
    unit.add(shelf);
  }

  return unit;
}

export function buildLivingFurniture(parent) {
  const group = new THREE.Group();
  const baseY = FLOOR_Y.ground;
  const centerX = 9.0; // aligned cleanly with TV, coffee table, sofa & bookcase

  const mats = {
    wood: new THREE.MeshStandardMaterial({ color: 0x8b6240, roughness: 0.54, metalness: 0.04 }),
    woodDark: new THREE.MeshStandardMaterial({ color: 0x67462d, roughness: 0.58, metalness: 0.04 }),
    matteDark: new THREE.MeshStandardMaterial({ color: 0x262b30, roughness: 0.72, metalness: 0.15 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x202429, roughness: 0.42, metalness: 0.68 }),
    brushedMetal: new THREE.MeshStandardMaterial({ color: 0xc2c8cf, roughness: 0.28, metalness: 0.85 }),
    tvScreen: new THREE.MeshStandardMaterial({
      color: 0x0d1015,
      roughness: 0.08,
      metalness: 0.42,
    }),
    sofaFabric: new THREE.MeshStandardMaterial({ color: 0x625f59, roughness: 0.94, metalness: 0.0 }),
    sofaCushion: new THREE.MeshStandardMaterial({ color: 0x76726b, roughness: 0.94, metalness: 0.0 }),
    throwPillow: new THREE.MeshStandardMaterial({ color: 0x4c5d68, roughness: 0.92, metalness: 0.0 }),
    throwPillowLight: new THREE.MeshStandardMaterial({ color: 0xd9d2c5, roughness: 0.92, metalness: 0.0 }),
  };

  // TV + low media console touching North wall (z = 0.25)
  const tv = buildTVSetup(mats);
  tv.position.set(centerX * FT, baseY * FT, 0.25 * FT);
  group.add(tv);

  // Coffee table centered cleanly between the 3-seater and 2-seater sofas
  const table = buildCoffeeTable(mats);
  table.position.set(9.4 * FT, baseY * FT, 8.2 * FT);
  group.add(table);

  // 5-seater setup (3 + 2):
  // Main 3-seater sofa facing North toward TV (x: 5.3..14.7, z: 11.48..14.83)
  const sofa3 = buildSofa({ seats: 3, width: 9.4, mats });
  sofa3.position.set(10.0 * FT, baseY * FT, 13.15 * FT);
  group.add(sofa3);

  // Matching 2-seater loveseat along the West glass wall side, facing East (+X) into the room
  const sofa2 = buildSofa({ seats: 2, width: 6.4, mats });
  sofa2.position.set(3.15 * FT, baseY * FT, 7.7 * FT);
  sofa2.rotation.y = -Math.PI / 2; // local -Z (front) rotates to +X (East)
  group.add(sofa2);

  // Tall, wide bookcase attached flush to the South wall behind the sofa (x: 0.75..17.25, z: 22.4..23.75)
  const bookcase = buildSofaBookcase(mats);
  bookcase.position.set(centerX * FT, baseY * FT, (23.75 - 1.35 / 2) * FT);
  group.add(bookcase);

  parent.add(group);
  return group;
}
