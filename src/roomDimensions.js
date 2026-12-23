import * as THREE from 'three';
import { FT, FLOOR_Y, HOUSE, LAYOUT } from './plan.js';

function createLabelPlane(title, dims, area, xFt, yFt, zFt, maxW = 7.5) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Soft translucent rounded card so text is crisp over oak wood, tile, and decking
  const pad = 16;
  const r = 28;
  const w = canvas.width - pad * 2;
  const h = canvas.height - pad * 2;
  ctx.fillStyle = 'rgba(20, 32, 40, 0.72)';
  ctx.beginPath();
  ctx.moveTo(pad + r, pad);
  ctx.lineTo(pad + w - r, pad);
  ctx.quadraticCurveTo(pad + w, pad, pad + w, pad + r);
  ctx.lineTo(pad + w, pad + h - r);
  ctx.quadraticCurveTo(pad + w, pad + h, pad + w - r, pad + h);
  ctx.lineTo(pad + r, pad + h);
  ctx.quadraticCurveTo(pad, pad + h, pad, pad + h - r);
  ctx.lineTo(pad, pad + r);
  ctx.quadraticCurveTo(pad, pad, pad + r, pad);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#f8f5ef';
  ctx.font = 'bold 42px system-ui, -apple-system, sans-serif';
  ctx.fillText(title, canvas.width / 2, 74);

  ctx.fillStyle = '#ffd59a';
  ctx.font = 'bold 50px system-ui, -apple-system, sans-serif';
  ctx.fillText(dims, canvas.width / 2, 138);

  if (area) {
    ctx.fillStyle = 'rgba(235, 240, 244, 0.85)';
    ctx.font = '600 30px system-ui, -apple-system, sans-serif';
    ctx.fillText(area, canvas.width / 2, 194);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });

  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(maxW * FT, (maxW / 2) * FT),
    mat
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.set(xFt * FT, yFt * FT, zFt * FT);
  return plane;
}

function addCrossAxisLines(group, minX, maxX, minZ, maxZ, yFt, color = 0x1f3440) {
  const pts = [
    // Horizontal span line (X)
    new THREE.Vector3(minX * FT, yFt * FT, ((minZ + maxZ) / 2) * FT),
    new THREE.Vector3(maxX * FT, yFt * FT, ((minZ + maxZ) / 2) * FT),
    // Vertical span line (Z)
    new THREE.Vector3(((minX + maxX) / 2) * FT, yFt * FT, minZ * FT),
    new THREE.Vector3(((minX + maxX) / 2) * FT, yFt * FT, maxZ * FT),
  ];
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.42 });
  group.add(new THREE.LineSegments(geo, mat));
}

export function buildRoomDimensions(groundGroup, firstGroup) {
  const groundDims = new THREE.Group();
  const firstDims = new THREE.Group();
  const gy = FLOOR_Y.ground + 0.04;
  const fy = FLOOR_Y.first + 0.06;

  // --- GROUND FLOOR (clear interior dimensions) ---
  // Entire open hall: x 0.25..39.835 (39.59 ft), z 0.25..23.75 (23.5 ft)
  groundDims.add(createLabelPlane('Living / Kitchen / Dining', '39.6 × 23.5 ft', '930 sq ft clear', 20.0, gy, 18.0, 9.0));
  addCrossAxisLines(groundDims, 0.35, 39.75, 0.35, 23.65, gy - 0.01);

  // Living sub-area label
  groundDims.add(createLabelPlane('Living Zone', '18 × 23.5 ft', '423 sq ft', 9.2, gy, 19.2, 6.2));

  // Kitchen / Dining sub-area label
  groundDims.add(createLabelPlane('Kitchen / Dining', '21.8 × 23.5 ft', '512 sq ft', 29.2, gy, 12.6, 6.4));

  // Washroom dry zone
  groundDims.add(createLabelPlane('Washroom (Full)', '13.6 × 23.5 ft', '319 sq ft clear', 46.8, gy, 12.6, 6.2));
  addCrossAxisLines(groundDims, 40.25, 53.65, 0.35, 23.65, gy - 0.01);

  // Shower & Bathtub wet split
  groundDims.add(createLabelPlane('Shower', '6.8 × 6.3 ft', '43 sq ft', 43.6, gy, 3.8, 4.4));
  groundDims.add(createLabelPlane('Bathtub', '6.8 × 6.3 ft', '42 sq ft', 50.4, gy, 5.1, 4.4));

  // Compact SE WC room
  groundDims.add(createLabelPlane('WC', '3.6 × 5.3 ft', '19 sq ft', 52.0, gy, 20.6, 3.1));

  // --- FIRST FLOOR (clear interior dimensions) ---
  // Master bedroom: x 6.25..25.835 (19.59 ft), z 0.25..18.25 (18.0 ft)
  firstDims.add(createLabelPlane('Master Bedroom', '19.6 × 18.0 ft', '353 sq ft clear', 16.0, fy, 11.8, 7.6));
  addCrossAxisLines(firstDims, 6.35, 25.75, 0.35, 18.15, fy - 0.01);

  // Side balcony: x 0..6, z 0..24
  firstDims.add(createLabelPlane('Side Balcony', '6 × 24 ft', '144 sq ft', 3.0, fy, 11.5, 4.8));

  // Front balcony: x 6..26, z 18.5..24
  firstDims.add(createLabelPlane('Front Balcony', '20 × 5.5 ft', '110 sq ft', 16.0, fy, 21.25, 6.2));

  // Open hall / landing: x 26.165..39.835 (13.67 ft), z 0.25..23.75 (23.5 ft)
  firstDims.add(createLabelPlane('Open Hall / Landing', '13.7 × 23.5 ft', '321 sq ft clear', 33.0, fy, 10.2, 6.8));
  addCrossAxisLines(firstDims, 26.25, 39.75, 0.35, 23.65, fy - 0.01);

  // Guest room: x 40.165..53.75 (13.59 ft), z 0.25..11.835 (11.59 ft)
  firstDims.add(createLabelPlane('Guest Room', '13.6 × 11.6 ft', '157 sq ft clear', 47.0, fy, 9.2, 6.4));
  addCrossAxisLines(firstDims, 40.25, 53.65, 0.35, 11.75, fy - 0.01);

  // Office: x 40.165..53.75 (13.59 ft), z 12.165..23.75 (11.59 ft)
  firstDims.add(createLabelPlane('Office', '13.6 × 11.6 ft', '157 sq ft clear', 47.0, fy, 16.2, 6.4));
  addCrossAxisLines(firstDims, 40.25, 53.65, 12.25, 23.65, fy - 0.01);

  // Start hidden until toggled on
  groundDims.visible = false;
  firstDims.visible = false;

  groundGroup.add(groundDims);
  firstGroup.add(firstDims);

  return {
    setVisible(v) {
      groundDims.visible = v;
      firstDims.visible = v;
    },
  };
}
