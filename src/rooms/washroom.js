import * as THREE from 'three';
import { FT, FLOOR_Y, HOUSE, LAYOUT } from '../plan.js';

function createStadiumShape(length, width, segments = 20) {
  const shape = new THREE.Shape();
  const r = width / 2;
  const straight = Math.max(0, length - width);
  const hx = straight / 2;

  shape.absarc(hx, 0, r, -Math.PI / 2, Math.PI / 2, false);
  shape.absarc(-hx, 0, r, Math.PI / 2, (Math.PI * 3) / 2, false);
  shape.closePath();
  return shape;
}

function buildGlassPanel({ x1, z1, x2, z2, height, baseY, mats }) {
  const group = new THREE.Group();
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dz, dx);
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;

  // Tempered glass pane
  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(len * FT, height * FT, 0.05 * FT),
    mats.glass
  );
  glass.position.set(0, (height / 2) * FT, 0);
  group.add(glass);

  // Slim matte dark aluminum U-channel bottom & top trim + edge frames
  const frameT = 0.08;
  const bottomBar = new THREE.Mesh(
    new THREE.BoxGeometry(len * FT, frameT * FT, 0.1 * FT),
    mats.frame
  );
  bottomBar.position.set(0, (frameT / 2) * FT, 0);
  group.add(bottomBar);

  const topBar = new THREE.Mesh(
    new THREE.BoxGeometry(len * FT, frameT * FT, 0.1 * FT),
    mats.frame
  );
  topBar.position.set(0, (height - frameT / 2) * FT, 0);
  group.add(topBar);

  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(frameT * FT, height * FT, 0.1 * FT),
      mats.frame
    );
    post.position.set((side * (len / 2 - frameT / 2)) * FT, (height / 2) * FT, 0);
    group.add(post);
  }

  group.position.set(cx * FT, baseY * FT, cz * FT);
  group.rotation.y = -angle;
  return group;
}

function buildBathtub(mats) {
  // Local coords: length along X, width along Z, rests at y = 0
  const tub = new THREE.Group();
  const L = 5.6;
  const W = 2.65;
  const H = 1.95;
  const rimT = 0.18;
  const floorT = 0.24;

  // Solid rounded bottom slab
  const baseShape = createStadiumShape(L * FT, W * FT);
  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: floorT * FT,
    bevelEnabled: false,
    curveSegments: 24,
  });
  baseGeo.rotateX(-Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, mats.ceramic);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  tub.add(baseMesh);

  // Hollowed curved side walls (outer stadium minus inner stadium hole)
  const wallShape = createStadiumShape(L * FT, W * FT);
  const innerHole = createStadiumShape((L - rimT * 2) * FT, (W - rimT * 2) * FT);
  wallShape.holes.push(innerHole);

  const wallGeo = new THREE.ExtrudeGeometry(wallShape, {
    depth: (H - floorT - 0.03) * FT,
    bevelEnabled: true,
    bevelThickness: 0.03 * FT,
    bevelSize: 0.02 * FT,
    bevelSegments: 2,
    curveSegments: 24,
  });
  wallGeo.rotateX(-Math.PI / 2);
  const wallMesh = new THREE.Mesh(wallGeo, mats.ceramic);
  wallMesh.position.y = floorT * FT;
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  tub.add(wallMesh);

  // Subtle drain disc inside tub floor
  const drain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11 * FT, 0.11 * FT, 0.02 * FT, 18),
    mats.chrome
  );
  drain.position.set(0, (floorT + 0.01) * FT, 0);
  tub.add(drain);

  return tub;
}

function buildTubFiller(mats) {
  // Floor-mounted freestanding tub faucet
  const group = new THREE.Group();

  const flange = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2 * FT, 0.24 * FT, 0.06 * FT, 20),
    mats.chrome
  );
  flange.position.y = 0.03 * FT;
  group.add(flange);

  const stemH = 2.85;
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055 * FT, 0.065 * FT, stemH * FT, 16),
    mats.chrome
  );
  stem.position.y = (stemH / 2) * FT;
  stem.castShadow = true;
  group.add(stem);

  // Horizontal spout curving forward toward +Z (toward tub center)
  const spout = new THREE.Mesh(
    new THREE.BoxGeometry(0.09 * FT, 0.07 * FT, 0.68 * FT),
    mats.chrome
  );
  spout.position.set(0, (stemH - 0.06) * FT, 0.34 * FT);
  spout.castShadow = true;
  group.add(spout);

  const spoutTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04 * FT, 0.04 * FT, 0.1 * FT, 12),
    mats.chrome
  );
  spoutTip.position.set(0, (stemH - 0.12) * FT, 0.64 * FT);
  group.add(spoutTip);

  // Mixer handle
  const handle = new THREE.Mesh(
    new THREE.BoxGeometry(0.28 * FT, 0.04 * FT, 0.04 * FT),
    mats.chrome
  );
  handle.position.set(0.14 * FT, (stemH - 0.32) * FT, 0);
  group.add(handle);

  return group;
}

function buildRainShower(mats) {
  // Wall-mounted on North wall (local back at z = 0, extends into +Z)
  const group = new THREE.Group();

  // Vertical riser pipe
  const pipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035 * FT, 0.035 * FT, 3.8 * FT, 12),
    mats.chrome
  );
  pipe.position.set(0, 5.4 * FT, 0.14 * FT);
  pipe.castShadow = true;
  group.add(pipe);

  // Horizontal arm from top of pipe
  const arm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032 * FT, 0.032 * FT, 1.35 * FT, 12),
    mats.chrome
  );
  arm.rotation.x = Math.PI / 2;
  arm.position.set(0, 7.25 * FT, 0.72 * FT);
  group.add(arm);

  // Overhead square rain shower head
  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.95 * FT, 0.06 * FT, 0.95 * FT),
    mats.chrome
  );
  head.position.set(0, 7.12 * FT, 1.32 * FT);
  head.castShadow = true;
  group.add(head);

  // Mixer valve plate & lever
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.45 * FT, 0.55 * FT, 0.06 * FT),
    mats.chrome
  );
  plate.position.set(0, 3.55 * FT, 0.03 * FT);
  group.add(plate);

  const lever = new THREE.Mesh(
    new THREE.BoxGeometry(0.05 * FT, 0.24 * FT, 0.14 * FT),
    mats.chrome
  );
  lever.position.set(0, 3.55 * FT, 0.12 * FT);
  group.add(lever);

  return group;
}

function buildVanityUnit(mats) {
  // Local coords: total width (7.0 ft) along X, depth (1.9 ft) along Z, back flush at z = 0, faces +Z
  const vanity = new THREE.Group();
  const W = 7.0;
  const D = 1.9;
  const counterH = 2.8;
  const topT = 0.12;
  const plinthH = 0.35;
  const cabH = counterH - plinthH - topT;

  // Recessed dark plinth base
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry((W - 0.1) * FT, plinthH * FT, (D - 0.22) * FT),
    mats.frame
  );
  plinth.position.set(0, (plinthH / 2) * FT, ((D - 0.22) / 2) * FT);
  plinth.castShadow = true;
  vanity.add(plinth);

  // Lower storage cabinet carcass
  const carcass = new THREE.Mesh(
    new THREE.BoxGeometry(W * FT, cabH * FT, (D - 0.06) * FT),
    mats.wood
  );
  carcass.position.set(0, (plinthH + cabH / 2) * FT, ((D - 0.06) / 2) * FT);
  carcass.castShadow = true;
  carcass.receiveShadow = true;
  vanity.add(carcass);

  // Lower storage fronts: 2 doors left (1.8 ft ea?) + center wide 2-tier drawers (2.4 ft) + 2 doors right
  const gap = 0.05;
  const frontZ = D - 0.04;
  const sideZoneW = 2.1; // each side around center basin
  const centerW = W - sideZoneW * 2 - gap * 4;
  const faceH = cabH - 0.1;
  const baseMidY = plinthH + cabH / 2;

  // Center 2 deep drawers under the basin
  const dh = (faceH - gap) / 2;
  for (let i = 0; i < 2; i++) {
    const dy = plinthH + 0.05 + dh / 2 + i * (dh + gap);
    const drawer = new THREE.Mesh(
      new THREE.BoxGeometry(centerW * FT, dh * FT, 0.05 * FT),
      mats.woodDark
    );
    drawer.position.set(0, dy * FT, frontZ * FT);
    vanity.add(drawer);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.65 * FT, 0.04 * FT, 0.06 * FT),
      mats.chrome
    );
    handle.position.set(0, (dy + dh * 0.2) * FT, (frontZ + 0.055) * FT);
    vanity.add(handle);
  }

  // Left & right side storage cabinet doors (2 doors per side = 4 doors total)
  for (const side of [-1, 1]) {
    const zoneCenter = side * (W / 2 - sideZoneW / 2 - gap);
    const doorW = (sideZoneW - gap) / 2;
    for (const inner of [-1, 1]) {
      const dx = zoneCenter + inner * (doorW / 2 + gap / 2);
      const door = new THREE.Mesh(
        new THREE.BoxGeometry(doorW * FT, faceH * FT, 0.05 * FT),
        mats.woodDark
      );
      door.position.set(dx * FT, baseMidY * FT, frontZ * FT);
      vanity.add(door);

      const handleX = zoneCenter + inner * 0.16;
      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.04 * FT, 0.52 * FT, 0.06 * FT),
        mats.chrome
      );
      handle.position.set(handleX * FT, (baseMidY + 0.25) * FT, (frontZ + 0.055) * FT);
      vanity.add(handle);
    }
  }

  // Countertop slab
  const counter = new THREE.Mesh(
    new THREE.BoxGeometry((W + 0.06) * FT, topT * FT, (D + 0.06) * FT),
    mats.stone
  );
  counter.position.set(0, (counterH - topT / 2) * FT, (D / 2 + 0.02) * FT);
  counter.castShadow = true;
  counter.receiveShadow = true;
  vanity.add(counter);

  // Rectangular vessel wash basin centered on countertop
  const basinW = 2.2;
  const basinD = 1.32;
  const basinH = 0.42;
  const rimT = 0.1;
  const basinCenterZ = D * 0.54;

  const basinShape = new THREE.Shape();
  basinShape.moveTo((-basinW / 2) * FT, (-basinD / 2) * FT);
  basinShape.lineTo((basinW / 2) * FT, (-basinD / 2) * FT);
  basinShape.lineTo((basinW / 2) * FT, (basinD / 2) * FT);
  basinShape.lineTo((-basinW / 2) * FT, (basinD / 2) * FT);
  basinShape.closePath();

  const innerHole = new THREE.Path();
  innerHole.moveTo((-basinW / 2 + rimT) * FT, (-basinD / 2 + rimT) * FT);
  innerHole.lineTo((basinW / 2 - rimT) * FT, (-basinD / 2 + rimT) * FT);
  innerHole.lineTo((basinW / 2 - rimT) * FT, (basinD / 2 - rimT) * FT);
  innerHole.lineTo((-basinW / 2 + rimT) * FT, (basinD / 2 - rimT) * FT);
  innerHole.closePath();
  basinShape.holes.push(innerHole);

  const basinGeo = new THREE.ExtrudeGeometry(basinShape, {
    depth: basinH * FT,
    bevelEnabled: true,
    bevelThickness: 0.02 * FT,
    bevelSize: 0.02 * FT,
    bevelSegments: 2,
  });
  basinGeo.rotateX(-Math.PI / 2);

  const basinWalls = new THREE.Mesh(basinGeo, mats.ceramic);
  basinWalls.position.set(0, counterH * FT, basinCenterZ * FT);
  basinWalls.castShadow = true;
  basinWalls.receiveShadow = true;
  vanity.add(basinWalls);

  const basinFloor = new THREE.Mesh(
    new THREE.BoxGeometry((basinW - 0.1) * FT, 0.06 * FT, (basinD - 0.1) * FT),
    mats.ceramic
  );
  basinFloor.position.set(0, (counterH + 0.03) * FT, basinCenterZ * FT);
  vanity.add(basinFloor);

  const basinDrain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08 * FT, 0.08 * FT, 0.02 * FT, 16),
    mats.chrome
  );
  basinDrain.position.set(0, (counterH + 0.065) * FT, basinCenterZ * FT);
  vanity.add(basinDrain);

  // Basin faucet
  const faucetBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065 * FT, 0.075 * FT, 0.68 * FT, 16),
    mats.chrome
  );
  faucetBase.position.set(0, (counterH + 0.34) * FT, 0.22 * FT);
  faucetBase.castShadow = true;
  vanity.add(faucetBase);

  const faucetSpout = new THREE.Mesh(
    new THREE.BoxGeometry(0.08 * FT, 0.06 * FT, 0.52 * FT),
    mats.chrome
  );
  faucetSpout.position.set(0, (counterH + 0.64) * FT, 0.46 * FT);
  vanity.add(faucetSpout);

  // --- Big mirror + left & right wall storage cabinets (y = 3.3..7.3 ft) ---
  const upperBottom = 3.3;
  const upperH = 4.0;
  const upperMidY = upperBottom + upperH / 2;

  // Center big mirror (3.4 ft wide x 4.0 ft tall)
  const mirW = 3.4;
  const frameB = 0.08;
  const mirFrame = new THREE.Mesh(
    new THREE.BoxGeometry((mirW + frameB * 2) * FT, (upperH + frameB * 2) * FT, 0.09 * FT),
    mats.frame
  );
  mirFrame.position.set(0, upperMidY * FT, 0.045 * FT);
  mirFrame.castShadow = true;
  vanity.add(mirFrame);

  const mirGlass = new THREE.Mesh(
    new THREE.BoxGeometry(mirW * FT, upperH * FT, 0.04 * FT),
    mats.mirror
  );
  mirGlass.position.set(0, upperMidY * FT, 0.09 * FT);
  vanity.add(mirGlass);

  // Left & right side wall storage cabinets flanking the mirror
  const sideCabW = 1.55;
  const sideCabD = 0.85;
  const sideGap = 0.25;
  for (const side of [-1, 1]) {
    const cx = side * (mirW / 2 + sideGap + sideCabW / 2);

    const box = new THREE.Mesh(
      new THREE.BoxGeometry(sideCabW * FT, upperH * FT, sideCabD * FT),
      mats.wood
    );
    box.position.set(cx * FT, upperMidY * FT, (sideCabD / 2) * FT);
    box.castShadow = true;
    box.receiveShadow = true;
    vanity.add(box);

    const door = new THREE.Mesh(
      new THREE.BoxGeometry((sideCabW - 0.1) * FT, (upperH - 0.1) * FT, 0.05 * FT),
      mats.woodDark
    );
    door.position.set(cx * FT, upperMidY * FT, (sideCabD + 0.025) * FT);
    vanity.add(door);

    // Handle on the inner side near the mirror
    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.04 * FT, 0.65 * FT, 0.06 * FT),
      mats.chrome
    );
    handle.position.set(
      (cx - side * (sideCabW / 2 - 0.18)) * FT,
      (upperBottom + 1.0) * FT,
      (sideCabD + 0.08) * FT
    );
    vanity.add(handle);
  }

  return vanity;
}

function buildToilet(mats) {
  // Local coords: centered on X, tank back flush at z = 0, bowl faces +Z, rests at y = 0
  const toilet = new THREE.Group();

  // Cistern tank
  const tankW = 1.35;
  const tankD = 0.62;
  const tankH = 1.35;
  const tankY = 1.32;

  const tank = new THREE.Mesh(
    new THREE.BoxGeometry(tankW * FT, tankH * FT, tankD * FT),
    mats.ceramic
  );
  tank.position.set(0, (tankY + tankH / 2) * FT, (tankD / 2) * FT);
  tank.castShadow = true;
  tank.receiveShadow = true;
  toilet.add(tank);

  const lid = new THREE.Mesh(
    new THREE.BoxGeometry((tankW + 0.06) * FT, 0.09 * FT, (tankD + 0.06) * FT),
    mats.ceramic
  );
  lid.position.set(0, (tankY + tankH + 0.045) * FT, (tankD / 2 + 0.01) * FT);
  toilet.add(lid);

  // Flush button plate on top of tank
  const btn = new THREE.Mesh(
    new THREE.BoxGeometry(0.28 * FT, 0.03 * FT, 0.12 * FT),
    mats.chrome
  );
  btn.position.set(0, (tankY + tankH + 0.1) * FT, (tankD / 2) * FT);
  toilet.add(btn);

  // Pedestal base
  const ped = new THREE.Mesh(
    new THREE.BoxGeometry(0.95 * FT, 1.15 * FT, 1.55 * FT),
    mats.ceramic
  );
  ped.position.set(0, 0.575 * FT, 0.92 * FT);
  ped.castShadow = true;
  ped.receiveShadow = true;
  toilet.add(ped);

  // Oval bowl + seat lid
  const bowlGeo = new THREE.CylinderGeometry(0.62 * FT, 0.48 * FT, 0.52 * FT, 20);
  bowlGeo.scale(1.0, 1.0, 1.32);
  const bowl = new THREE.Mesh(bowlGeo, mats.ceramic);
  bowl.position.set(0, 1.2 * FT, 1.48 * FT);
  bowl.castShadow = true;
  toilet.add(bowl);

  const seatGeo = new THREE.CylinderGeometry(0.64 * FT, 0.64 * FT, 0.08 * FT, 20);
  seatGeo.scale(1.0, 1.0, 1.34);
  const seat = new THREE.Mesh(seatGeo, mats.ceramic);
  seat.position.set(0, 1.48 * FT, 1.48 * FT);
  toilet.add(seat);

  return toilet;
}

export function buildWashroomFeatures(parent) {
  const group = new THREE.Group();
  const baseY = FLOOR_Y.ground;
  const glassH = 7.5;
  const westInnerX = LAYOUT.eastWallX + 0.165; // 40.165
  const eastInnerX = HOUSE.width - 0.25; // 53.75
  const northInnerZ = 0.25;
  const splitX = 47.0; // midpoint split between walk-in shower & bathtub
  const frontZ = LAYOUT.showerZ; // 6.5

  const mats = {
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x8cc6de,
      transparent: true,
      opacity: 0.26,
      roughness: 0.08,
      metalness: 0.0,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    frame: new THREE.MeshStandardMaterial({
      color: 0x262d33,
      roughness: 0.4,
      metalness: 0.72,
    }),
    ceramic: new THREE.MeshStandardMaterial({
      color: 0xf7f6f3,
      roughness: 0.22,
      metalness: 0.04,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0xc9d0d6,
      roughness: 0.2,
      metalness: 0.9,
    }),
    drain: new THREE.MeshStandardMaterial({
      color: 0x707880,
      roughness: 0.35,
      metalness: 0.75,
    }),
    wood: new THREE.MeshStandardMaterial({
      color: 0x8b6240,
      roughness: 0.56,
    }),
    woodDark: new THREE.MeshStandardMaterial({
      color: 0x6b4a30,
      roughness: 0.6,
    }),
    stone: new THREE.MeshStandardMaterial({
      color: 0xeae7e2,
      roughness: 0.32,
      metalness: 0.05,
    }),
    mirror: new THREE.MeshStandardMaterial({
      color: 0xe4eef4,
      roughness: 0.04,
      metalness: 0.96,
    }),
  };

  // --- Glass partition walls ---
  // Center divider separating walk-in shower (West) and bathtub (East)
  group.add(
    buildGlassPanel({
      x1: splitX,
      z1: northInnerZ,
      x2: splitX,
      z2: frontZ,
      height: glassH,
      baseY,
      mats,
    })
  );

  // Front glass panel for walk-in shower (leaves 2.8 ft open walk-in entry at x: 44.2..47.0)
  group.add(
    buildGlassPanel({
      x1: westInnerX,
      z1: frontZ,
      x2: 44.2,
      z2: frontZ,
      height: glassH,
      baseY,
      mats,
    })
  );

  // Front glass panel for bathtub zone (leaves 3.0 ft open entry at x: 47.0..50.0)
  group.add(
    buildGlassPanel({
      x1: 50.0,
      z1: frontZ,
      x2: eastInnerX,
      z2: frontZ,
      height: glassH,
      baseY,
      mats,
    })
  );

  // --- Left half (x: 40.165..47.0): Walk-in shower ---
  const shower = buildRainShower(mats);
  shower.position.set(42.8 * FT, baseY * FT, northInnerZ * FT);
  group.add(shower);

  // Slim linear floor drain
  const drain = new THREE.Mesh(
    new THREE.BoxGeometry(3.2 * FT, 0.02 * FT, 0.26 * FT),
    mats.drain
  );
  drain.position.set(43.2 * FT, (baseY + 0.01) * FT, 0.85 * FT);
  group.add(drain);

  // --- Right half (x: 47.0..53.75): Freestanding bathtub ---
  const tub = buildBathtub(mats);
  tub.position.set(50.5 * FT, baseY * FT, 2.75 * FT);
  group.add(tub);

  // Floor-mounted tub filler standing behind the tub near the North wall
  const filler = buildTubFiller(mats);
  filler.position.set(50.5 * FT, baseY * FT, 1.12 * FT);
  group.add(filler);

  // --- Vanity + wash basin + lower storage + big mirror + left/right wall cabinets ---
  // Mounted along East wall (x = 53.75), centered at z = 12.75 (aligned with main washroom door z: 11..14.5)
  const vanity = buildVanityUnit(mats);
  vanity.position.set(eastInnerX * FT, baseY * FT, 12.75 * FT);
  vanity.rotation.y = -Math.PI / 2; // local +Z faces West (-X) into washroom
  group.add(vanity);

  // --- Toilet inside the compact SE corner WC room (x: 50.165..53.75, z: 18.415..23.75) ---
  const toilet = buildToilet(mats);
  toilet.position.set(52.0 * FT, baseY * FT, (HOUSE.depth - 0.25) * FT);
  toilet.rotation.y = Math.PI; // back against South wall, bowl faces North toward WC door
  group.add(toilet);

  parent.add(group);
  return group;
}
