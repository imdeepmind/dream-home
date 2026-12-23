// All dimensions in feet (1 Three.js unit = 1 meter via FT).
//   x: 0 (left / West) -> 54 (right / East)
//   z: 0 (top / North) -> 24 (bottom / South)
//   y: height above ground floor surface (0 ft)

export const FT = 0.3048;

export const HOUSE = {
  width: 54,
  depth: 24,
  ceilingHeight: 10, // clear floor-to-ceiling height (ft)
  slabThickness: 0.75, // 9 in slab between floors
  extWallThickness: 0.5, // 6 in exterior walls
  intWallThickness: 0.33, // 4 in interior walls
  doorHeight: 7,
  eyeHeight: 5.5, // standing eye height (ft)
  walkSpeed: 4.8, // ft/s comfortable indoor pace
  runSpeed: 10, // ft/s with Shift
};

// Key vertical partition X lines & Z lines (ft)
export const LAYOUT = {
  balconyX: 6, // 0..6 ft side balcony (6 × 24)
  masterWallX: 26, // 6..26 ft master (20 × 18.5)
  masterSouthZ: 18.5, // front balcony under z: 18.5..24, x: 6..26 (5.5 × 20)
  rightSplitZ: 12, // 40..54 split: 0..12 guest (14 × 12) | 12..24 office (14 × 12)
  eastWallX: 40, // 40..54 ft washroom (ground) / guest + office (1st) (14 × 24)
  showerZ: 6.5, // washroom shower zone 0..6.5 ft
};

export const FLOOR_Y = {
  ground: 0,
  first: HOUSE.ceilingHeight + HOUSE.slabThickness, // 10.75 ft
};

// Spiral staircase centered in the 14 × 12 ft landing (3+ ft clearance on left/right/top)
export const STAIR = {
  cx: 33,
  cz: 18.5,
  outerRadius: 3.5, // 7 ft diameter
  poleRadius: 0.35,
  steps: 16, // ~8 in rise per step
  startAngle: 0, // +X (East), advancing clockwise (+Z in plan)
  sweep: Math.PI * 2,
};

export const GROUND_WALLS = [
  // Exterior North (solid)
  { id: 'g-north', axis: 'x', pos: 0, from: 0, to: HOUSE.width, thickness: HOUSE.extWallThickness },

  // Exterior South (Main entrance at x: 18..22, 4 ft wide)
  {
    id: 'g-south',
    axis: 'x',
    pos: HOUSE.depth,
    from: 0,
    to: HOUSE.width,
    thickness: HOUSE.extWallThickness,
    openings: [
      { from: 18, to: 22, bottom: 0, top: HOUSE.doorHeight, kind: 'door', hinge: 'from', swing: -1 },
    ],
  },

  // Exterior West (full-height glass wall)
  {
    id: 'g-west',
    axis: 'z',
    pos: 0,
    from: 0,
    to: HOUSE.depth,
    thickness: HOUSE.extWallThickness,
    openings: [
      { from: 0.3, to: HOUSE.depth - 0.3, bottom: 0, top: HOUSE.ceilingHeight, kind: 'glass' },
    ],
  },

  // Exterior East (solid wall)
  { id: 'g-east', axis: 'z', pos: HOUSE.width, from: 0, to: HOUSE.depth, thickness: HOUSE.extWallThickness },

  // Interior wall: Living/Kitchen/Dining <-> Washroom (x = 40)
  {
    id: 'g-wash-wall',
    axis: 'z',
    pos: LAYOUT.eastWallX,
    from: 0,
    to: HOUSE.depth,
    thickness: HOUSE.intWallThickness,
    openings: [
      { from: 11, to: 14.5, bottom: 0, top: HOUSE.doorHeight, kind: 'door', hinge: 'from', swing: 1 },
    ],
  },

  // Compact corner WC room walls (SE corner of washroom: x 50..54, z 18.25..24)
  {
    id: 'g-wc-north',
    axis: 'x',
    pos: 18.25,
    from: 50,
    to: HOUSE.width,
    thickness: HOUSE.intWallThickness,
  },
  {
    id: 'g-wc-west',
    axis: 'z',
    pos: 50,
    from: 18.25,
    to: HOUSE.depth,
    thickness: HOUSE.intWallThickness,
    openings: [
      { from: 18.7, to: 21.1, bottom: 0, top: HOUSE.doorHeight, kind: 'door', hinge: 'from', swing: -1 },
    ],
  },
];

export const GROUND_GLASS_PARTITIONS = [];

export const FIRST_WALLS = [
  // Exterior North (x = 6..54 enclosed; x = 0..6 is open balcony) — Hall window (x: 29.5..36.5)
  {
    id: 'f-north',
    axis: 'x',
    pos: 0,
    from: LAYOUT.balconyX,
    to: HOUSE.width,
    thickness: HOUSE.extWallThickness,
    openings: [
      { from: 29.5, to: 36.5, bottom: 2.8, top: 8.2, kind: 'glass' },
    ],
  },

  // Exterior South (x = 26..54 only — x: 0..26 is open front balcony) — Office south window (x: 44..50)
  {
    id: 'f-south',
    axis: 'x',
    pos: HOUSE.depth,
    from: LAYOUT.masterWallX,
    to: HOUSE.width,
    thickness: HOUSE.extWallThickness,
    openings: [
      { from: 44, to: 50, bottom: 2.8, top: 8.2, kind: 'glass' },
    ],
  },

  // Master bedroom South exterior wall separating bedroom from front balcony (z = 18.5, x: 6..26)
  {
    id: 'f-master-south',
    axis: 'x',
    pos: LAYOUT.masterSouthZ,
    from: LAYOUT.balconyX,
    to: LAYOUT.masterWallX,
    thickness: HOUSE.extWallThickness,
  },

  // Exterior East (x = 54) — Office east window (z: 15..21)
  {
    id: 'f-east',
    axis: 'z',
    pos: HOUSE.width,
    from: 0,
    to: HOUSE.depth,
    thickness: HOUSE.extWallThickness,
    openings: [
      { from: 15, to: 21, bottom: 2.8, top: 8.2, kind: 'glass' },
    ],
  },

  // Balcony <-> Master wall (x = 6, z: 0..18.5): open aperture for sliding glass wall (up to giant closet front)
  {
    id: 'f-balcony-wall',
    axis: 'z',
    pos: LAYOUT.balconyX,
    from: 0,
    to: LAYOUT.masterSouthZ,
    thickness: HOUSE.extWallThickness,
    openings: [
      { from: 0.4, to: 16.05, bottom: 0, top: HOUSE.ceilingHeight - 0.6, kind: 'opening' },
    ],
  },

  // Master <-> Landing wall (x = 26): bedroom spans 0..18.5; door moved up to z: 11.5..15
  {
    id: 'f-master-wall',
    axis: 'z',
    pos: LAYOUT.masterWallX,
    from: 0,
    to: LAYOUT.masterSouthZ,
    thickness: HOUSE.intWallThickness,
    openings: [
      { from: 11.5, to: 15, bottom: 0, top: HOUSE.doorHeight, kind: 'door', hinge: 'from', swing: -1 },
    ],
  },

  // Exterior wall closing off the indoor landing from the front balcony (x = 26, z: 18.5..24)
  {
    id: 'f-landing-west',
    axis: 'z',
    pos: LAYOUT.masterWallX,
    from: LAYOUT.masterSouthZ,
    to: HOUSE.depth,
    thickness: HOUSE.extWallThickness,
  },

  // Center landing <-> Right side (Guest top / Office bottom) wall (x = 40)
  {
    id: 'f-right-wall',
    axis: 'z',
    pos: LAYOUT.eastWallX,
    from: 0,
    to: HOUSE.depth,
    thickness: HOUSE.intWallThickness,
    openings: [
      { from: 7.5, to: 11, bottom: 0, top: HOUSE.doorHeight, kind: 'door', hinge: 'from', swing: 1 },
      { from: 13, to: 16.5, bottom: 0, top: HOUSE.doorHeight, kind: 'door', hinge: 'from', swing: 1 },
    ],
  },

  // Guest <-> Office horizontal divider wall (z = 12, x = 40..54)
  {
    id: 'f-guest-office-split',
    axis: 'x',
    pos: LAYOUT.rightSplitZ,
    from: LAYOUT.eastWallX,
    to: HOUSE.width,
    thickness: HOUSE.intWallThickness,
  },
];

// Simple untextured layout footprint blocks (ft)
export const GROUND_BLOCKS = [
  // Kitchen (L-shape)
  { label: 'Kitchen counter', x: 24, z: 0.2, w: 15.7, d: 2.2, h: 3.0 },
  { label: 'Kitchen counter', x: 37.5, z: 2.4, w: 2.2, d: 7.1, h: 3.0 },

  // Dining
  { label: 'Dining table', x: 25.5, z: 8, w: 7.5, d: 4, h: 2.5 },
  { label: 'Chair', x: 26.2, z: 6.7, w: 1.2, d: 1, h: 1.5 },
  { label: 'Chair', x: 28.65, z: 6.7, w: 1.2, d: 1, h: 1.5 },
  { label: 'Chair', x: 31.1, z: 6.7, w: 1.2, d: 1, h: 1.5 },
  { label: 'Chair', x: 26.2, z: 12.3, w: 1.2, d: 1, h: 1.5 },
  { label: 'Chair', x: 28.65, z: 12.3, w: 1.2, d: 1, h: 1.5 },
  { label: 'Chair', x: 31.1, z: 12.3, w: 1.2, d: 1, h: 1.5 },

  // Washroom / Laundry (vanity + toilet are built in src/rooms/washroom.js)
  { label: 'Washer', x: 40.3, z: 21.05, w: 2.7, d: 2.7, h: 2.8 },
  { label: 'Dryer', x: 43.0, z: 21.05, w: 2.7, d: 2.7, h: 2.8 },
];

export const FIRST_BLOCKS = [];

export function getRoomLabel(xFt, zFt, floor) {
  if (xFt < 0 || xFt > HOUSE.width || zFt < 0 || zFt > HOUSE.depth) {
    return 'Outside';
  }
  if (floor === 'ground') {
    if (xFt >= LAYOUT.eastWallX) {
      return zFt < LAYOUT.showerZ ? 'Washroom (Shower)' : 'Washroom / Laundry';
    }
    if (xFt < 18) return 'Living';
    if (zFt < 6 && xFt >= 23) return 'Kitchen';
    const dx = xFt - STAIR.cx;
    const dz = zFt - STAIR.cz;
    if (Math.hypot(dx, dz) <= STAIR.outerRadius) return 'Spiral stairs';
    return 'Dining / Hall';
  }
  if (xFt < LAYOUT.balconyX) return 'Balcony';
  if (xFt < LAYOUT.masterWallX) {
    return zFt >= LAYOUT.masterSouthZ ? 'Front balcony' : 'Master bedroom';
  }
  if (xFt >= LAYOUT.eastWallX) {
    return zFt < LAYOUT.rightSplitZ ? 'Guest room' : 'Office';
  }
  const dx = xFt - STAIR.cx;
  const dz = zFt - STAIR.cz;
  if (Math.hypot(dx, dz) <= STAIR.outerRadius) return 'Spiral stairs';
  return 'Landing';
}
