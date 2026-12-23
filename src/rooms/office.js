import * as THREE from 'three';
import { FT, FLOOR_Y } from '../plan.js';

// Subtle procedural wood grain texture for the desk top
function createWoodTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#8b6240';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < canvas.height; y++) {
    const wave = Math.sin(y * 0.12) * 8 + Math.sin(y * 0.03) * 14;
    const tone = Math.floor(wave + (Math.random() - 0.5) * 6);
    const r = Math.min(255, Math.max(0, 134 + tone));
    const g = Math.min(255, Math.max(0, 94 + Math.floor(tone * 0.72)));
    const b = Math.min(255, Math.max(0, 62 + Math.floor(tone * 0.5)));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y, canvas.width, 1);
  }

  // Subtle plank lines
  ctx.fillStyle = 'rgba(55, 34, 18, 0.22)';
  for (let i = 1; i < 4; i++) {
    ctx.fillRect(0, i * (canvas.height / 4), canvas.width, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildDesk(mats) {
  const desk = new THREE.Group();
  const W = 5.2; // exact requested width (ft)
  const D = 2.6; // deep spacious desk (ft)
  const H = 2.5; // 30 in standard height
  const topT = 0.12; // ~1.44 in solid wood slab

  // Desktop slab with subtle chamfer via ExtrudeGeometry
  const topShape = new THREE.Shape();
  const hw = (W * FT) / 2;
  const hd = (D * FT) / 2;
  const cr = 0.06 * FT;
  topShape.moveTo(-hw + cr, -hd);
  topShape.lineTo(hw - cr, -hd);
  topShape.quadraticCurveTo(hw, -hd, hw, -hd + cr);
  topShape.lineTo(hw, hd - cr);
  topShape.quadraticCurveTo(hw, hd, hw - cr, hd);
  topShape.lineTo(-hw + cr, hd);
  topShape.quadraticCurveTo(-hw, hd, -hw, hd - cr);
  topShape.lineTo(-hw, -hd + cr);
  topShape.quadraticCurveTo(-hw, -hd, -hw + cr, -hd);

  const topGeo = new THREE.ExtrudeGeometry(topShape, {
    depth: (topT - 0.02) * FT,
    bevelEnabled: true,
    bevelThickness: 0.01 * FT,
    bevelSize: 0.01 * FT,
    bevelSegments: 2,
  });
  topGeo.rotateX(-Math.PI / 2);

  const topMesh = new THREE.Mesh(topGeo, mats.wood);
  topMesh.position.y = (H - topT + 0.01) * FT;
  topMesh.castShadow = true;
  topMesh.receiveShadow = true;
  desk.add(topMesh);

  // Dark steel U-frame legs (inset 0.25 ft from left/right ends)
  const legH = H - topT;
  const legT = 0.12;
  const legInset = 0.25;
  const legDepth = D - 0.35;

  for (const side of [-1, 1]) {
    const lx = side * (W / 2 - legInset);

    // Front & back vertical posts
    for (const end of [-1, 1]) {
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(legT * FT, legH * FT, legT * FT),
        mats.darkMetal
      );
      post.position.set(lx * FT, (legH / 2) * FT, (end * (legDepth / 2 - legT / 2)) * FT);
      post.castShadow = true;
      post.receiveShadow = true;
      desk.add(post);
    }

    // Bottom horizontal sled runner
    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(legT * FT, 0.09 * FT, legDepth * FT),
      mats.darkMetal
    );
    foot.position.set(lx * FT, 0.045 * FT, 0);
    foot.castShadow = true;
    foot.receiveShadow = true;
    desk.add(foot);

    // Top mounting bar
    const topBar = new THREE.Mesh(
      new THREE.BoxGeometry(legT * FT, 0.09 * FT, legDepth * FT),
      mats.darkMetal
    );
    topBar.position.set(lx * FT, (legH - 0.045) * FT, 0);
    desk.add(topBar);
  }

  // Rear crossbar (under-desk stability beam)
  const beamW = W - legInset * 2 - legT;
  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(beamW * FT, 0.22 * FT, 0.08 * FT),
    mats.darkMetal
  );
  beam.position.set(0, (legH - 0.28) * FT, (D / 2 - 0.3) * FT);
  beam.castShadow = true;
  desk.add(beam);

  // Integrated under-desk drawer cabinet on the right side (inside the frame)
  const cabW = 1.25;
  const cabD = D - 0.55;
  const cabH = 1.45;
  const cabX = W / 2 - legInset - legT / 2 - cabW / 2 - 0.06;
  const cabY = legH - cabH / 2 - 0.06;

  const cabinet = new THREE.Mesh(
    new THREE.BoxGeometry(cabW * FT, cabH * FT, cabD * FT),
    mats.matteDark
  );
  cabinet.position.set(cabX * FT, cabY * FT, 0);
  cabinet.castShadow = true;
  cabinet.receiveShadow = true;
  desk.add(cabinet);

  // 3 drawer fronts + slim brushed metal handles facing -Z (the seated user)
  const drawerCount = 3;
  const gap = 0.04;
  const dh = (cabH - gap * (drawerCount + 1)) / drawerCount;
  for (let i = 0; i < drawerCount; i++) {
    const dy = cabY - cabH / 2 + gap + dh / 2 + i * (dh + gap);
    const face = new THREE.Mesh(
      new THREE.BoxGeometry((cabW - 0.08) * FT, dh * FT, 0.04 * FT),
      mats.woodDark
    );
    face.position.set(cabX * FT, dy * FT, (-cabD / 2 - 0.02) * FT);
    desk.add(face);

    const handle = new THREE.Mesh(
      new THREE.BoxGeometry(0.42 * FT, 0.03 * FT, 0.05 * FT),
      mats.brushedMetal
    );
    handle.position.set(cabX * FT, (dy + dh * 0.16) * FT, (-cabD / 2 - 0.055) * FT);
    desk.add(handle);
  }

  return desk;
}

function buildErgonomicChair(mats) {
  // Chair local forward (+Z) faces the desk
  const chair = new THREE.Group();

  const seatY = 1.55; // ~18.6 in seat height
  const baseHubY = 0.24;

  // 5-star caster base
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const armLen = 1.02;

    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(0.11 * FT, 0.09 * FT, armLen * FT),
      mats.brushedMetal
    );
    arm.position.set(
      Math.sin(angle) * (armLen / 2) * FT,
      (baseHubY - 0.04) * FT,
      Math.cos(angle) * (armLen / 2) * FT
    );
    arm.rotation.y = angle;
    arm.rotation.x = 0.08;
    arm.castShadow = true;
    chair.add(arm);

    // Dual-wheel caster
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09 * FT, 0.09 * FT, 0.12 * FT, 14),
      mats.darkMetal
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.rotation.y = angle;
    wheel.position.set(
      Math.sin(angle) * (armLen - 0.04) * FT,
      0.09 * FT,
      Math.cos(angle) * (armLen - 0.04) * FT
    );
    wheel.castShadow = true;
    chair.add(wheel);
  }

  // Central hub + pneumatic gas lift cylinder
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14 * FT, 0.16 * FT, 0.22 * FT, 18),
    mats.darkMetal
  );
  hub.position.y = (baseHubY + 0.05) * FT;
  chair.add(hub);

  const stemH = seatY - 0.34;
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08 * FT, 0.1 * FT, stemH * FT, 16),
    mats.darkMetal
  );
  stem.position.y = (0.34 + stemH / 2) * FT;
  stem.castShadow = true;
  chair.add(stem);

  // Under-seat tilt mechanism plate
  const mech = new THREE.Mesh(
    new THREE.BoxGeometry(0.8 * FT, 0.18 * FT, 0.85 * FT),
    mats.darkMetal
  );
  mech.position.set(0, (seatY - 0.15) * FT, -0.05 * FT);
  chair.add(mech);

  // Height adjustment lever
  const lever = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02 * FT, 0.02 * FT, 0.48 * FT, 8),
    mats.darkMetal
  );
  lever.rotation.z = Math.PI / 2;
  lever.position.set(0.55 * FT, (seatY - 0.18) * FT, 0.05 * FT);
  chair.add(lever);

  // Contoured seat cushion (rounded rectangle)
  const sw = 1.72 * FT;
  const sd = 1.62 * FT;
  const cr = 0.22 * FT;
  const seatShape = new THREE.Shape();
  seatShape.moveTo(-sw / 2 + cr, -sd / 2);
  seatShape.lineTo(sw / 2 - cr, -sd / 2);
  seatShape.quadraticCurveTo(sw / 2, -sd / 2, sw / 2, -sd / 2 + cr);
  seatShape.lineTo(sw / 2, sd / 2 - cr);
  seatShape.quadraticCurveTo(sw / 2, sd / 2, sw / 2 - cr, sd / 2);
  seatShape.lineTo(-sw / 2 + cr, sd / 2);
  seatShape.quadraticCurveTo(-sw / 2, sd / 2, -sw / 2, sd / 2 - cr);
  seatShape.lineTo(-sw / 2, -sd / 2 + cr);
  seatShape.quadraticCurveTo(-sw / 2, -sd / 2, -sw / 2 + cr, -sd / 2);

  const seatGeo = new THREE.ExtrudeGeometry(seatShape, {
    depth: 0.16 * FT,
    bevelEnabled: true,
    bevelThickness: 0.04 * FT,
    bevelSize: 0.04 * FT,
    bevelSegments: 3,
  });
  seatGeo.rotateX(-Math.PI / 2);

  const seat = new THREE.Mesh(seatGeo, mats.fabric);
  seat.position.set(0, (seatY - 0.06) * FT, 0.06 * FT);
  seat.castShadow = true;
  seat.receiveShadow = true;
  chair.add(seat);

  // Armrests (left & right L-supports + padded tops)
  for (const side of [-1, 1]) {
    const ax = side * 0.96;
    const armBottom = seatY - 0.14;
    const armTop = seatY + 0.62;
    const postH = armTop - armBottom;

    const armPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.09 * FT, postH * FT, 0.14 * FT),
      mats.darkMetal
    );
    armPost.position.set(ax * FT, (armBottom + postH / 2) * FT, -0.05 * FT);
    armPost.castShadow = true;
    chair.add(armPost);

    const armConnector = new THREE.Mesh(
      new THREE.BoxGeometry(0.28 * FT, 0.08 * FT, 0.14 * FT),
      mats.darkMetal
    );
    armConnector.position.set((side * 0.82) * FT, (armBottom + 0.04) * FT, -0.05 * FT);
    chair.add(armConnector);

    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.24 * FT, 0.07 * FT, 0.92 * FT),
      mats.armPad
    );
    pad.position.set(ax * FT, (armTop + 0.03) * FT, 0.12 * FT);
    pad.castShadow = true;
    chair.add(pad);
  }

  // Spine bracket curving up behind seat
  const spine = new THREE.Mesh(
    new THREE.BoxGeometry(0.28 * FT, 0.95 * FT, 0.1 * FT),
    mats.brushedMetal
  );
  spine.position.set(0, (seatY + 0.36) * FT, -0.82 * FT);
  spine.rotation.x = -0.18;
  spine.castShadow = true;
  chair.add(spine);

  const spineFoot = new THREE.Mesh(
    new THREE.BoxGeometry(0.28 * FT, 0.1 * FT, 0.48 * FT),
    mats.brushedMetal
  );
  spineFoot.position.set(0, (seatY - 0.12) * FT, -0.62 * FT);
  chair.add(spineFoot);

  // Mesh backrest frame (slight recline -0.1 rad)
  const backGroup = new THREE.Group();
  backGroup.position.set(0, (seatY + 1.15) * FT, -0.86 * FT);
  backGroup.rotation.x = -0.12;

  const bw = 1.56;
  const bh = 1.88;
  const frameT = 0.09;

  // Outer backrest rim
  const backMesh = new THREE.Mesh(
    new THREE.BoxGeometry((bw - 0.14) * FT, (bh - 0.14) * FT, 0.05 * FT),
    mats.meshBack
  );
  backMesh.castShadow = true;
  backGroup.add(backMesh);

  for (const s of [-1, 1]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(frameT * FT, bh * FT, 0.1 * FT),
      mats.darkMetal
    );
    rail.position.x = (s * (bw / 2 - frameT / 2)) * FT;
    backGroup.add(rail);
  }
  const topBar = new THREE.Mesh(
    new THREE.BoxGeometry(bw * FT, frameT * FT, 0.1 * FT),
    mats.darkMetal
  );
  topBar.position.y = (bh / 2 - frameT / 2) * FT;
  backGroup.add(topBar);

  const botBar = new THREE.Mesh(
    new THREE.BoxGeometry(bw * FT, frameT * FT, 0.1 * FT),
    mats.darkMetal
  );
  botBar.position.y = (-bh / 2 + frameT / 2) * FT;
  backGroup.add(botBar);

  // Lumbar support pad
  const lumbar = new THREE.Mesh(
    new THREE.BoxGeometry(1.18 * FT, 0.24 * FT, 0.11 * FT),
    mats.armPad
  );
  lumbar.position.set(0, -0.34 * FT, -0.02 * FT);
  backGroup.add(lumbar);

  // Headrest
  const neck = new THREE.Mesh(
    new THREE.BoxGeometry(0.14 * FT, 0.34 * FT, 0.07 * FT),
    mats.darkMetal
  );
  neck.position.set(0, (bh / 2 + 0.12) * FT, -0.02 * FT);
  backGroup.add(neck);

  const headrest = new THREE.Mesh(
    new THREE.BoxGeometry(0.95 * FT, 0.42 * FT, 0.13 * FT),
    mats.fabric
  );
  headrest.position.set(0, (bh / 2 + 0.42) * FT, 0.05 * FT);
  headrest.rotation.x = 0.15;
  headrest.castShadow = true;
  backGroup.add(headrest);

  chair.add(backGroup);

  return chair;
}

function buildShelfUnit({ length, depth, height, bays, tiers, topIsDesk, mats }) {
  // Local coords: length along X, depth along Z, open front faces +Z, rests at y = 0
  const group = new THREE.Group();
  const plinthH = 0.22;
  const plinthInset = 0.14;
  const panelT = 0.08;
  const backT = 0.05;
  const topT = topIsDesk ? 0.12 : 0.1;

  // Recessed plinth base
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry((length - 0.06) * FT, plinthH * FT, (depth - plinthInset) * FT),
    mats.darkMetal
  );
  plinth.position.set(0, (plinthH / 2) * FT, (-plinthInset / 2) * FT);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  const bodyBottom = plinthH;
  const bodyTop = height - topT;
  const bodyH = bodyTop - bodyBottom;
  const innerD = depth - backT;

  // Back panel
  const back = new THREE.Mesh(
    new THREE.BoxGeometry(length * FT, bodyH * FT, backT * FT),
    mats.matteDark
  );
  back.position.set(0, (bodyBottom + bodyH / 2) * FT, (-depth / 2 + backT / 2) * FT);
  back.receiveShadow = true;
  group.add(back);

  // Outer vertical side panels + internal bay dividers
  for (let i = 0; i <= bays; i++) {
    const x = -length / 2 + panelT / 2 + ((length - panelT) * i) / bays;
    const isOuter = i === 0 || i === bays;
    const div = new THREE.Mesh(
      new THREE.BoxGeometry(panelT * FT, bodyH * FT, innerD * FT),
      isOuter ? mats.matteDark : mats.woodDark
    );
    div.position.set(x * FT, (bodyBottom + bodyH / 2) * FT, (backT / 2) * FT);
    div.castShadow = true;
    div.receiveShadow = true;
    group.add(div);
  }

  // Bottom shelf + intermediate horizontal shelves (tiers = number of open rows)
  const bayWidth = (length - panelT * (bays + 1)) / bays;
  for (let t = 0; t < tiers; t++) {
    const sy = bodyBottom + panelT / 2 + ((bodyH - panelT) * t) / tiers;
    const shelfMat = t === 0 ? mats.matteDark : mats.woodDark;
    const shelfDepth = t === 0 ? innerD : innerD - 0.04;
    const shelfZ = t === 0 ? backT / 2 : backT / 2 - 0.02;

    if (t === 0) {
      const baseShelf = new THREE.Mesh(
        new THREE.BoxGeometry(length * FT, panelT * FT, shelfDepth * FT),
        shelfMat
      );
      baseShelf.position.set(0, sy * FT, shelfZ * FT);
      baseShelf.castShadow = true;
      baseShelf.receiveShadow = true;
      group.add(baseShelf);
    } else {
      for (let b = 0; b < bays; b++) {
        const bx = -length / 2 + panelT + bayWidth / 2 + b * (bayWidth + panelT);
        const shelf = new THREE.Mesh(
          new THREE.BoxGeometry(bayWidth * FT, (panelT * 0.85) * FT, shelfDepth * FT),
          shelfMat
        );
        shelf.position.set(bx * FT, sy * FT, shelfZ * FT);
        shelf.castShadow = true;
        shelf.receiveShadow = true;
        group.add(shelf);
      }
    }
  }

  // Top slab (continuous wood desk counter on the window-side credenza, clean cap on tall shelf)
  const topOverhang = topIsDesk ? 0.08 : 0.02;
  const topMat = topIsDesk ? mats.woodLong : mats.matteDark;
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(length * FT, topT * FT, (depth + topOverhang) * FT),
    topMat
  );
  top.position.set(0, (height - topT / 2) * FT, (topOverhang / 2) * FT);
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  return group;
}

export function buildOfficeFurniture(parent) {
  const group = new THREE.Group();
  const baseY = FLOOR_Y.first;

  const woodTex = createWoodTexture();
  const woodTexLong = createWoodTexture();
  woodTexLong.wrapS = THREE.RepeatWrapping;
  woodTexLong.wrapT = THREE.RepeatWrapping;
  woodTexLong.repeat.set(2.2, 1);

  const mats = {
    wood: new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.48,
      metalness: 0.04,
    }),
    woodLong: new THREE.MeshStandardMaterial({
      map: woodTexLong,
      roughness: 0.48,
      metalness: 0.04,
    }),
    woodDark: new THREE.MeshStandardMaterial({
      color: 0x6b4a30,
      roughness: 0.55,
      metalness: 0.04,
    }),
    matteDark: new THREE.MeshStandardMaterial({
      color: 0x2a2e33,
      roughness: 0.72,
      metalness: 0.15,
    }),
    darkMetal: new THREE.MeshStandardMaterial({
      color: 0x22262b,
      roughness: 0.42,
      metalness: 0.65,
    }),
    brushedMetal: new THREE.MeshStandardMaterial({
      color: 0xbec5cc,
      roughness: 0.28,
      metalness: 0.85,
    }),
    fabric: new THREE.MeshStandardMaterial({
      color: 0x363b42,
      roughness: 0.9,
      metalness: 0.0,
    }),
    meshBack: new THREE.MeshStandardMaterial({
      color: 0x2c3138,
      roughness: 0.85,
      transparent: true,
      opacity: 0.92,
    }),
    armPad: new THREE.MeshStandardMaterial({
      color: 0x202328,
      roughness: 0.65,
      metalness: 0.05,
    }),
  };

  // Big 5.2 ft wide desk centered under the South window (x: 44..50 -> center 47)
  const desk = buildDesk(mats);
  desk.position.set(47.0 * FT, baseY * FT, 22.15 * FT);
  group.add(desk);

  // Nice ergonomic chair positioned in front of the desk, slightly angled
  const chair = buildErgonomicChair(mats);
  chair.position.set(46.7 * FT, baseY * FT, 19.65 * FT);
  chair.rotation.y = 0.22; // gentle casual swivel (~12.5 deg)
  group.add(chair);

  // Right wall (East, window side): low bookshelf up to window sill (2.72 ft) so top acts as a desk/counter
  const rightShelfDepth = 1.6;
  const rightShelf = buildShelfUnit({
    length: 11.5, // z: 12.2..23.7 (full wall length)
    depth: rightShelfDepth,
    height: 2.72, // flush under East window sill (bottom 2.8 ft, trim 2.73 ft)
    bays: 6,
    tiers: 2,
    topIsDesk: true,
    mats,
  });
  rightShelf.position.set((53.75 - rightShelfDepth / 2) * FT, baseY * FT, 17.95 * FT);
  rightShelf.rotation.y = -Math.PI / 2; // open side faces West (-X) into room
  group.add(rightShelf);

  // Left wall (West, door wall): tall bookshelf from South wall up to the office door (z: 16.75..23.75)
  const leftShelfDepth = 1.25;
  const leftShelf = buildShelfUnit({
    length: 7.0, // z: 16.75..23.75 (0.25 ft clear of door edge at z=16.5)
    depth: leftShelfDepth,
    height: 8.2, // aligns with window head height
    bays: 3,
    tiers: 6,
    topIsDesk: false,
    mats,
  });
  leftShelf.position.set((40.165 + leftShelfDepth / 2) * FT, baseY * FT, 20.25 * FT);
  leftShelf.rotation.y = Math.PI / 2; // open side faces East (+X) into room
  group.add(leftShelf);

  parent.add(group);
  return group;
}
