import * as THREE from 'three';
import {
  FT,
  HOUSE,
  LAYOUT,
  FLOOR_Y,
  STAIR,
  GROUND_WALLS,
  GROUND_GLASS_PARTITIONS,
  FIRST_WALLS,
  GROUND_BLOCKS,
  FIRST_BLOCKS,
} from './plan.js';
import { buildOfficeFurniture } from './rooms/office.js';
import { buildBedroomsFurniture } from './rooms/bedrooms.js';
import { buildWashroomFeatures } from './rooms/washroom.js';
import { buildLivingFurniture } from './rooms/living.js';
import { buildMasterRoom } from './rooms/master.js';
import { buildLandingFurniture } from './rooms/landing.js';
import { buildKitchenFurniture } from './rooms/kitchen.js';
import { createArchitectureMaterials, applyWorldBoxUVs } from './materials.js';
import { buildRoomDimensions } from './roomDimensions.js';

const arch = createArchitectureMaterials();

const materials = {
  wall: arch.wallInterior,
  wallExt: arch.wallExterior,
  wallEdge: new THREE.LineBasicMaterial({
    color: 0x8d8982,
    transparent: true,
    opacity: 0.25,
  }),
  floorGround: arch.makeWoodFloorMat(40 / 8, 24 / 8), // 1 tile = 8x8 ft => exact 8 in oak planks
  floorWet: arch.makeTileMat(14 / 4, 24 / 4), // 2x2 ft pale stone tiles
  floorFirst: (() => {
    // ExtrudeGeometry uses meter UVs (1 unit = 1 m = 3.281 ft); tile every 8 ft
    const r = 1 / (8 * FT);
    return arch.makeWoodFloorMat(r, r);
  })(),
  floorBalconySide: arch.makeDeckMat(6 / 4, 24 / 4),
  floorBalconyFront: arch.makeDeckMat(20 / 4, 5.5 / 4),
  slabEdge: arch.wallExterior,
  glass: new THREE.MeshPhysicalMaterial({
    color: 0x7cb8d6,
    transparent: true,
    opacity: 0.26,
    roughness: 0.08,
    metalness: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
  frame: new THREE.MeshStandardMaterial({
    color: 0x2c3339,
    roughness: 0.45,
    metalness: 0.55,
  }),
  doorLeaf: new THREE.MeshStandardMaterial({
    color: 0xb99a78,
    roughness: 0.65,
  }),
  block: new THREE.MeshStandardMaterial({
    color: 0xd9cbb3,
    roughness: 0.85,
  }),
  blockEdge: new THREE.LineBasicMaterial({
    color: 0x8f8068,
    transparent: true,
    opacity: 0.45,
  }),
  stairTread: new THREE.MeshStandardMaterial({
    color: 0xb2875e,
    roughness: 0.55,
  }),
  yard: arch.grass,
  roof: arch.roofTop,
  ruler: new THREE.MeshBasicMaterial({
    color: 0xc2412f,
  }),
};

// Map wall IDs to which BoxGeometry face(s) are exterior facade
const EXTERIOR_FACES = {
  'g-north': ['-z'],
  'g-south': ['+z'],
  'g-west': ['-x'],
  'g-east': ['+x'],
  'f-north': ['-z'],
  'f-south': ['+z'],
  'f-master-south': ['+z'],
  'f-east': ['+x'],
  'f-balcony-wall': ['-x'],
  'f-landing-west': ['-x'],
};

function getWallFaceMaterials(wallId) {
  const ext = EXTERIOR_FACES[wallId];
  if (!ext) return materials.wall; // both sides interior plaster
  return [
    ext.includes('+x') ? materials.wallExt : materials.wall,
    ext.includes('-x') ? materials.wallExt : materials.wall,
    materials.wallExt, // top
    materials.wall, // bottom
    ext.includes('+z') ? materials.wallExt : materials.wall,
    ext.includes('-z') ? materials.wallExt : materials.wall,
  ];
}

function addBoxWithEdges(parent, w, h, d, x, y, z, mat, edgeMat = materials.wallEdge) {
  const geo = new THREE.BoxGeometry(w * FT, h * FT, d * FT);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x * FT, y * FT, z * FT);
  const isGlass = mat === materials.glass;
  mesh.castShadow = !isGlass;
  mesh.receiveShadow = !isGlass;
  parent.add(mesh);

  if (edgeMat) {
    const edges = new THREE.EdgesGeometry(geo);
    const line = new THREE.LineSegments(edges, edgeMat);
    mesh.add(line);
  }
  return mesh;
}

function addWallCollider(colliders, floor, minX, maxX, minZ, maxZ) {
  colliders[floor].push({ minX, maxX, minZ, maxZ });
}

function buildWallDefinition(parent, colliders, floorName, baseY, wall) {
  const h = HOUSE.ceilingHeight;
  const t = wall.thickness;
  const openings = [...(wall.openings || [])].sort((a, b) => a.from - b.from);
  const wallMats = getWallFaceMaterials(wall.id);
  const extSides = EXTERIOR_FACES[wall.id] || [];
  const baseboardH = 0.38; // 4.5 in interior skirting trim
  const baseboardT = 0.06;

  const addBaseboardOnSegment = (segFrom, segTo) => {
    const len = segTo - segFrom;
    if (len <= 0.05) return;
    const mid = (segFrom + segTo) / 2;
    const by = baseY + baseboardH / 2;

    if (wall.axis === 'x') {
      // Only add skirting on interior sides (not exterior facade)
      if (!extSides.includes('+z')) {
        addBoxWithEdges(parent, len, baseboardH, baseboardT, mid, by, wall.pos + t / 2 + baseboardT / 2, arch.baseboard, null);
      }
      if (!extSides.includes('-z')) {
        addBoxWithEdges(parent, len, baseboardH, baseboardT, mid, by, wall.pos - t / 2 - baseboardT / 2, arch.baseboard, null);
      }
    } else {
      if (!extSides.includes('+x')) {
        addBoxWithEdges(parent, baseboardT, baseboardH, len, wall.pos + t / 2 + baseboardT / 2, by, mid, arch.baseboard, null);
      }
      if (!extSides.includes('-x')) {
        addBoxWithEdges(parent, baseboardT, baseboardH, len, wall.pos - t / 2 - baseboardT / 2, by, mid, arch.baseboard, null);
      }
    }
  };

  const addSolidSegment = (segFrom, segTo, yBottom, yTop, collide) => {
    const len = segTo - segFrom;
    const segH = yTop - yBottom;
    if (len <= 0.001 || segH <= 0.001) return;

    const mid = (segFrom + segTo) / 2;
    const yMid = baseY + (yBottom + yTop) / 2;

    if (wall.axis === 'x') {
      const geo = new THREE.BoxGeometry(len * FT, segH * FT, t * FT);
      applyWorldBoxUVs(geo, len, segH, t, 8);
      const mesh = new THREE.Mesh(geo, wallMats);
      mesh.position.set(mid * FT, yMid * FT, wall.pos * FT);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      if (collide) {
        addWallCollider(colliders, floorName, segFrom, segTo, wall.pos - t / 2, wall.pos + t / 2);
      }
    } else {
      const geo = new THREE.BoxGeometry(t * FT, segH * FT, len * FT);
      applyWorldBoxUVs(geo, t, segH, len, 8);
      const mesh = new THREE.Mesh(geo, wallMats);
      mesh.position.set(wall.pos * FT, yMid * FT, mid * FT);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      if (collide) {
        addWallCollider(colliders, floorName, wall.pos - t / 2, wall.pos + t / 2, segFrom, segTo);
      }
    }

    if (yBottom <= 0.01) {
      addBaseboardOnSegment(segFrom, segTo);
    }
  };

  let cursor = wall.from;

  for (const op of openings) {
    // Wall segment before opening
    if (op.from > cursor) {
      addSolidSegment(cursor, op.from, 0, h, true);
    }

    const opLen = op.to - op.from;
    const opMid = (op.from + op.to) / 2;

    // Sill below opening
    if (op.bottom > 0) {
      addSolidSegment(op.from, op.to, 0, op.bottom, true);
    }

    // Lintel above opening
    if (op.top < h) {
      addSolidSegment(op.from, op.to, op.top, h, false);
    }

    if (op.kind === 'glass') {
      const glassH = op.top - op.bottom;
      const yMid = baseY + (op.bottom + op.top) / 2;
      const glassT = 0.08;

      if (wall.axis === 'x') {
        addBoxWithEdges(parent, opLen, glassH, glassT, opMid, yMid, wall.pos, materials.glass, null);
        // Bottom/top mullions
        addBoxWithEdges(parent, opLen, 0.14, 0.26, opMid, baseY + op.bottom + 0.07, wall.pos, materials.frame, null);
        addBoxWithEdges(parent, opLen, 0.14, 0.26, opMid, baseY + op.top - 0.07, wall.pos, materials.frame, null);
        // Side frames + center mullion for windows
        addBoxWithEdges(parent, 0.14, glassH, 0.24, op.from + 0.07, yMid, wall.pos, materials.frame, null);
        addBoxWithEdges(parent, 0.14, glassH, 0.24, op.to - 0.07, yMid, wall.pos, materials.frame, null);
        if (opLen >= 4.5) {
          addBoxWithEdges(parent, 0.12, glassH, 0.2, opMid, yMid, wall.pos, materials.frame, null);
        }
        // Subtle protruding sill for elevated windows
        if (op.bottom > 0.5) {
          addBoxWithEdges(parent, opLen + 0.25, 0.1, t + 0.28, opMid, baseY + op.bottom - 0.02, wall.pos, materials.slabEdge, materials.wallEdge);
        }
        addWallCollider(colliders, floorName, op.from, op.to, wall.pos - t / 2, wall.pos + t / 2);
      } else {
        addBoxWithEdges(parent, glassT, glassH, opLen, wall.pos, yMid, opMid, materials.glass, null);
        addBoxWithEdges(parent, 0.26, 0.14, opLen, wall.pos, baseY + op.bottom + 0.07, opMid, materials.frame, null);
        addBoxWithEdges(parent, 0.26, 0.14, opLen, wall.pos, baseY + op.top - 0.07, opMid, materials.frame, null);
        addBoxWithEdges(parent, 0.24, glassH, 0.14, wall.pos, yMid, op.from + 0.07, materials.frame, null);
        addBoxWithEdges(parent, 0.24, glassH, 0.14, wall.pos, yMid, op.to - 0.07, materials.frame, null);
        // Simple vertical mullions every ~6 ft on large glass walls, center mullion on medium windows
        if (opLen > 8) {
          const panels = Math.round(opLen / 5.8);
          for (let i = 1; i < panels; i++) {
            const mp = op.from + (opLen * i) / panels;
            addBoxWithEdges(parent, 0.16, glassH, 0.14, wall.pos, yMid, mp, materials.frame, null);
          }
        } else if (opLen >= 4.5) {
          addBoxWithEdges(parent, 0.2, glassH, 0.12, wall.pos, yMid, opMid, materials.frame, null);
        }
        if (op.bottom > 0.5) {
          addBoxWithEdges(parent, t + 0.28, 0.1, opLen + 0.25, wall.pos, baseY + op.bottom - 0.02, opMid, materials.slabEdge, materials.wallEdge);
        }
        addWallCollider(colliders, floorName, wall.pos - t / 2, wall.pos + t / 2, op.from, op.to);
      }
    } else if (op.kind === 'door') {
      // Crisp walnut door casing jambs & header around opening
      const jambT = 0.14;
      const casingD = t + 0.14;
      if (wall.axis === 'x') {
        addBoxWithEdges(parent, jambT, op.top, casingD, op.from + jambT / 2, baseY + op.top / 2, wall.pos, arch.doorFrame, null);
        addBoxWithEdges(parent, jambT, op.top, casingD, op.to - jambT / 2, baseY + op.top / 2, wall.pos, arch.doorFrame, null);
        addBoxWithEdges(parent, opLen, jambT, casingD, opMid, baseY + op.top - jambT / 2, wall.pos, arch.doorFrame, null);
      } else {
        addBoxWithEdges(parent, casingD, op.top, jambT, wall.pos, baseY + op.top / 2, op.from + jambT / 2, arch.doorFrame, null);
        addBoxWithEdges(parent, casingD, op.top, jambT, wall.pos, baseY + op.top / 2, op.to - jambT / 2, arch.doorFrame, null);
        addBoxWithEdges(parent, casingD, jambT, opLen, wall.pos, baseY + op.top - jambT / 2, opMid, arch.doorFrame, null);
      }

      // Subtle thin door leaf(s) swung 90 deg open (non-colliding so you can walk right through)
      const leafT = 0.14;
      const leafH = op.top - 0.08;
      const swingDir = op.swing || 1;
      const yMid = baseY + leafH / 2;

      if (op.double) {
        const leafLen = opLen / 2 - 0.08;
        for (const hingePos of [op.from, op.to]) {
          if (wall.axis === 'x') {
            addBoxWithEdges(
              parent,
              leafT,
              leafH,
              leafLen,
              hingePos,
              yMid,
              wall.pos + (swingDir * leafLen) / 2,
              materials.doorLeaf,
              null
            );
          } else {
            addBoxWithEdges(
              parent,
              leafLen,
              leafH,
              leafT,
              wall.pos + (swingDir * leafLen) / 2,
              yMid,
              hingePos,
              materials.doorLeaf,
              null
            );
          }
        }
      } else {
        const leafLen = opLen - 0.15;
        const hingePos = op.hinge === 'to' ? op.to : op.from;

        if (wall.axis === 'x') {
          addBoxWithEdges(
            parent,
            leafT,
            leafH,
            leafLen,
            hingePos,
            yMid,
            wall.pos + (swingDir * leafLen) / 2,
            materials.doorLeaf,
            null
          );
        } else {
          addBoxWithEdges(
            parent,
            leafLen,
            leafH,
            leafT,
            wall.pos + (swingDir * leafLen) / 2,
            yMid,
            hingePos,
            materials.doorLeaf,
            null
          );
        }
      }
    }

    cursor = op.to;
  }

  if (cursor < wall.to) {
    addSolidSegment(cursor, wall.to, 0, h, true);
  }
}

function buildSlabWithStairHole(parent, bottomY, thickness, mat, holeRadius) {
  // Shape is in (x, -z) plane, then rotated -PI/2 around X so local +Y maps to -Z
  // Using (x, -z): rotating -PI/2 around X sends (x, y, z_local) -> (x, z_local, -y)
  // So y_local = -z gives world Z = z!
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(HOUSE.width * FT, 0);
  shape.lineTo(HOUSE.width * FT, -HOUSE.depth * FT);
  shape.lineTo(0, -HOUSE.depth * FT);
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(STAIR.cx * FT, -STAIR.cz * FT, holeRadius * FT, 0, Math.PI * 2, false);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness * FT,
    bevelEnabled: false,
    curveSegments: 48,
  });
  geo.rotateX(-Math.PI / 2);

  const mesh = new THREE.Mesh(geo, [mat, materials.slabEdge]);
  mesh.position.y = bottomY * FT;
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildSpiralStair(parent) {
  const totalRise = FLOOR_Y.first; // 10.75 ft
  const stepRise = totalRise / STAIR.steps;
  const angleStep = STAIR.sweep / STAIR.steps;
  const treadThick = 0.14;

  // Central pole
  const poleHeight = totalRise + 3.5;
  const poleGeo = new THREE.CylinderGeometry(
    STAIR.poleRadius * FT,
    STAIR.poleRadius * FT,
    poleHeight * FT,
    24
  );
  const pole = new THREE.Mesh(poleGeo, materials.frame);
  pole.position.set(STAIR.cx * FT, (poleHeight / 2) * FT, STAIR.cz * FT);
  pole.castShadow = true;
  pole.receiveShadow = true;
  parent.add(pole);

  // Wedge treads + outer handrail posts + helical handrail points
  const railPoints = [];
  for (let i = 0; i < STAIR.steps; i++) {
    const a0 = STAIR.startAngle + i * angleStep;
    const a1 = a0 + angleStep * 1.04; // slight overlap so treads visually connect
    const topY = (i + 1) * stepRise;

    const rIn = STAIR.poleRadius * FT;
    const rOut = STAIR.outerRadius * FT;

    const treadShape = new THREE.Shape();
    treadShape.moveTo(Math.cos(a0) * rIn, -Math.sin(a0) * rIn);
    treadShape.lineTo(Math.cos(a0) * rOut, -Math.sin(a0) * rOut);
    treadShape.absarc(0, 0, rOut, -a0, -a1, true);
    treadShape.lineTo(Math.cos(a1) * rIn, -Math.sin(a1) * rIn);
    treadShape.absarc(0, 0, rIn, -a1, -a0, false);

    const geo = new THREE.ExtrudeGeometry(treadShape, {
      depth: treadThick * FT,
      bevelEnabled: false,
      curveSegments: 8,
    });
    geo.rotateX(-Math.PI / 2);

    const tread = new THREE.Mesh(geo, materials.stairTread);
    tread.position.set(STAIR.cx * FT, (topY - treadThick) * FT, STAIR.cz * FT);
    tread.castShadow = true;
    tread.receiveShadow = true;
    parent.add(tread);

    // Subtle thin vertical baluster
    const aMid = a0 + angleStep * 0.5;
    const px = STAIR.cx + Math.cos(aMid) * (STAIR.outerRadius - 0.12);
    const pz = STAIR.cz + Math.sin(aMid) * (STAIR.outerRadius - 0.12);
    const postH = 3.0;
    addBoxWithEdges(parent, 0.08, postH, 0.08, px, topY + postH / 2, pz, materials.frame, null);
    railPoints.push(new THREE.Vector3(px * FT, (topY + postH) * FT, pz * FT));
  }

  // Smooth spiral handrail tube
  const curve = new THREE.CatmullRomCurve3(railPoints);
  const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.06 * FT, 8, false);
  const tube = new THREE.Mesh(tubeGeo, materials.frame);
  parent.add(tube);

  // First-floor stairwell guardrail ring (leave entry opening around angle 0..0.45 rad)
  const guardY = FLOOR_Y.first;
  const guardR = (STAIR.outerRadius + 0.08) * FT;
  const railH = 3.2;
  const gapStart = 0; // top step meets the east/north side
  const gapEnd = (Math.PI * 2) / STAIR.steps * 1.6;
  const arcSpan = Math.PI * 2 - (gapEnd - gapStart);

  const ringPoints = [];
  const segs = 36;
  for (let i = 0; i <= segs; i++) {
    const a = gapEnd + (arcSpan * i) / segs;
    const rx = STAIR.cx * FT + Math.cos(a) * guardR;
    const rz = STAIR.cz * FT + Math.sin(a) * guardR;
    ringPoints.push(new THREE.Vector3(rx, (guardY + railH) * FT, rz));

    if (i % 6 === 0) {
      addBoxWithEdges(
        parent,
        0.08,
        railH,
        0.08,
        rx / FT,
        guardY + railH / 2,
        rz / FT,
        materials.frame,
        null
      );
    }
  }
  const guardCurve = new THREE.CatmullRomCurve3(ringPoints);
  const guardTube = new THREE.Mesh(
    new THREE.TubeGeometry(guardCurve, 48, 0.06 * FT, 8, false),
    materials.frame
  );
  parent.add(guardTube);
}

function buildBalconyRailing(parent) {
  const y = FLOOR_Y.first;
  const h = 3.3;
  const glassH = 3.1;
  const bw = LAYOUT.balconyX;
  const mx = LAYOUT.masterWallX;
  const d = HOUSE.depth;

  // West railing (x = 0, z = 0..depth) — side balcony outer edge
  addBoxWithEdges(parent, 0.1, glassH, d, 0.05, y + glassH / 2, d / 2, materials.glass, null);
  addBoxWithEdges(parent, 0.16, 0.12, d, 0.05, y + h, d / 2, materials.frame, null);

  // North railing (z = 0, x = 0..balconyX) — side balcony north end
  addBoxWithEdges(parent, bw, glassH, 0.1, bw / 2, y + glassH / 2, 0.05, materials.glass, null);
  addBoxWithEdges(parent, bw, 0.12, 0.16, bw / 2, y + h, 0.05, materials.frame, null);

  // South railing (z = depth, x = 0..masterWallX) — connects side balcony & front balcony seamlessly
  addBoxWithEdges(parent, mx, glassH, 0.1, mx / 2, y + glassH / 2, d - 0.05, materials.glass, null);
  addBoxWithEdges(parent, mx, 0.12, 0.16, mx / 2, y + h, d - 0.05, materials.frame, null);
}

function buildScaleRuler(parent) {
  // Exact 10 ft reference bar outside the main entrance so scale is unmistakable
  const startX = 15;
  const z = HOUSE.depth + 3.5;
  addBoxWithEdges(parent, 10, 0.06, 0.25, startX + 5, 0.03, z, materials.ruler, null);
  addBoxWithEdges(parent, 0.18, 0.08, 1.0, startX, 0.04, z, materials.ruler, null);
  addBoxWithEdges(parent, 0.18, 0.08, 1.0, startX + 10, 0.04, z, materials.ruler, null);

  // Canvas sprite label "10 ft"
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c2412f';
  ctx.font = 'bold 40px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('10 ft', 128, 32);

  const tex = new THREE.CanvasTexture(canvas);
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2 * FT, 0.8 * FT),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.set((startX + 5) * FT, 0.05 * FT, (z + 1.1) * FT);
  parent.add(plane);
}

export function buildHome(scene) {
  const groundGroup = new THREE.Group();
  const firstGroup = new THREE.Group();
  const roofGroup = new THREE.Group();
  const groundBlocksGroup = new THREE.Group();
  const firstBlocksGroup = new THREE.Group();

  const colliders = {
    ground: [],
    first: [],
  };

  // Surrounding ground plane + 1 ft subtle architectural grid
  const cx = HOUSE.width / 2;
  const cz = HOUSE.depth / 2;
  const yardGeo = new THREE.PlaneGeometry(180 * FT, 180 * FT);
  const yard = new THREE.Mesh(yardGeo, materials.yard);
  yard.rotation.x = -Math.PI / 2;
  yard.position.set(cx * FT, -0.05 * FT, cz * FT);
  yard.receiveShadow = true;
  scene.add(yard);

  buildScaleRuler(scene);

  // --- GROUND FLOOR ---
  const mainW = LAYOUT.eastWallX;
  const washW = HOUSE.width - LAYOUT.eastWallX;
  addBoxWithEdges(groundGroup, mainW, 0.2, HOUSE.depth, mainW / 2, -0.1, cz, materials.floorGround, null);
  addBoxWithEdges(groundGroup, washW, 0.2, HOUSE.depth, LAYOUT.eastWallX + washW / 2, -0.1, cz, materials.floorWet, null);

  for (const wall of GROUND_WALLS) {
    buildWallDefinition(groundGroup, colliders, 'ground', FLOOR_Y.ground, wall);
  }

  for (const g of GROUND_GLASS_PARTITIONS) {
    const dx = g.x2 - g.x1;
    const dz = g.z2 - g.z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(len * FT, g.height * FT, 0.06 * FT),
      materials.glass
    );
    mesh.position.set(((g.x1 + g.x2) / 2) * FT, (g.height / 2) * FT, ((g.z1 + g.z2) / 2) * FT);
    mesh.rotation.y = -angle;
    groundGroup.add(mesh);
  }

  // Spiral staircase connects Ground -> First floor
  buildSpiralStair(groundGroup);

  // Ground layout blocks (minimal untextured boxes)
  for (const b of GROUND_BLOCKS) {
    addBoxWithEdges(
      groundBlocksGroup,
      b.w,
      b.h,
      b.d,
      b.x + b.w / 2,
      b.h / 2,
      b.z + b.d / 2,
      materials.block,
      materials.blockEdge
    );
  }
  groundGroup.add(groundBlocksGroup);

  // --- FIRST FLOOR ---
  // Slab with circular stair cutout (from y=10.0 to y=10.75)
  buildSlabWithStairHole(
    firstGroup,
    HOUSE.ceilingHeight,
    HOUSE.slabThickness,
    materials.floorFirst,
    STAIR.outerRadius
  );

  // Balcony slatted teak decking overlay (L-shaped: side balcony + front balcony under master)
  addBoxWithEdges(firstGroup, LAYOUT.balconyX, 0.04, HOUSE.depth, LAYOUT.balconyX / 2, FLOOR_Y.first + 0.02, cz, materials.floorBalconySide, null);
  const frontBalW = LAYOUT.masterWallX - LAYOUT.balconyX;
  const frontBalD = HOUSE.depth - LAYOUT.masterSouthZ;
  addBoxWithEdges(
    firstGroup,
    frontBalW,
    0.04,
    frontBalD,
    LAYOUT.balconyX + frontBalW / 2,
    FLOOR_Y.first + 0.02,
    LAYOUT.masterSouthZ + frontBalD / 2,
    materials.floorBalconyFront,
    null
  );

  for (const wall of FIRST_WALLS) {
    buildWallDefinition(firstGroup, colliders, 'first', FLOOR_Y.first, wall);
  }

  buildBalconyRailing(firstGroup);

  // Balcony outer boundary collision on 1st floor so you don't walk off the edge
  addWallCollider(colliders, 'first', -0.4, 0.1, 0, HOUSE.depth); // west rail
  addWallCollider(colliders, 'first', 0, LAYOUT.balconyX, -0.4, 0.1); // north rail
  addWallCollider(colliders, 'first', 0, LAYOUT.masterWallX, HOUSE.depth - 0.1, HOUSE.depth + 0.4); // south rail (full L-balcony)

  // First floor layout blocks
  for (const b of FIRST_BLOCKS) {
    addBoxWithEdges(
      firstBlocksGroup,
      b.w,
      b.h,
      b.d,
      b.x + b.w / 2,
      FLOOR_Y.first + b.h / 2,
      b.z + b.d / 2,
      materials.block,
      materials.blockEdge
    );
  }
  firstGroup.add(firstBlocksGroup);

  // Designed rooms
  buildLivingFurniture(groundGroup);
  buildKitchenFurniture(groundGroup);
  buildWashroomFeatures(groundGroup);
  buildOfficeFurniture(firstGroup);
  buildBedroomsFurniture(firstGroup);
  buildLandingFurniture(firstGroup);
  const master = buildMasterRoom(firstGroup, colliders);
  const roomDims = buildRoomDimensions(groundGroup, firstGroup);

  // --- ROOF (L-shaped with dark architectural fascia trim) ---
  const roofY = FLOOR_Y.first + HOUSE.ceilingHeight + 0.25;
  const roofMats = [arch.fascia, arch.fascia, materials.roof, arch.ceiling, arch.fascia, arch.fascia];
  // Over Master bedroom (x: 6..26, z: 0..18.5)
  const masterRoofW = LAYOUT.masterWallX - LAYOUT.balconyX + 0.4;
  const masterRoofD = LAYOUT.masterSouthZ + 0.8;
  addBoxWithEdges(
    roofGroup,
    masterRoofW,
    0.55,
    masterRoofD,
    LAYOUT.balconyX - 0.4 + masterRoofW / 2,
    roofY,
    -0.4 + masterRoofD / 2,
    roofMats,
    null
  );
  // Over Center landing + Guest + Office (x: 26..54, z: 0..24)
  const eastRoofW = HOUSE.width - LAYOUT.masterWallX + 0.4;
  addBoxWithEdges(
    roofGroup,
    eastRoofW,
    0.55,
    HOUSE.depth + 0.8,
    LAYOUT.masterWallX + eastRoofW / 2,
    roofY,
    cz,
    roofMats,
    null
  );

  scene.add(groundGroup);
  scene.add(firstGroup);
  scene.add(roofGroup);

  return {
    groundGroup,
    firstGroup,
    roofGroup,
    groundBlocksGroup,
    firstBlocksGroup,
    colliders,
    master,
    roomDims,
  };
}
