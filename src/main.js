import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { FT, HOUSE, FLOOR_Y, STAIR, getRoomLabel } from './plan.js';
import { buildHome } from './buildHome.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe6edf2);
scene.fog = new THREE.Fog(0xe6edf2, 35, 95);

// Realistic human vertical FOV (~58 deg) so 10 ft feels like 10 ft, not stretched
const camera = new THREE.PerspectiveCamera(
  58,
  window.innerWidth / window.innerHeight,
  0.08,
  200
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
document.body.appendChild(renderer.domElement);

// Soft, natural daylight lighting
const hemi = new THREE.HemisphereLight(0xf7fbff, 0xcbc2b5, 1.05);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xfff6e8, 1.15);
sun.position.set(-14, 24, 18); // angled from the West glass wall side
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 2;
sun.shadow.camera.far = 70;
const s = 22;
sun.shadow.camera.left = -s;
sun.shadow.camera.right = s;
sun.shadow.camera.top = s;
sun.shadow.camera.bottom = -s;
sun.shadow.bias = -0.0005;
scene.add(sun);

const fill = new THREE.DirectionalLight(0xdce8f2, 0.35);
fill.position.set(26, 16, -10);
scene.add(fill);

// Build home
const home = buildHome(scene);

// Orbit controls (used in Orbit mode)
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true;
orbit.dampingFactor = 0.08;
orbit.target.set((HOUSE.width / 2) * FT, 4 * FT, (HOUSE.depth / 2) * FT);
orbit.maxPolarAngle = Math.PI * 0.49;
orbit.enabled = false;

// First-person walk state (stored in feet for clarity)
const state = {
  mode: 'walk', // 'walk' | 'orbit'
  layer: 'all', // 'all' | 'ground' | 'first'
  showBlocks: true,
  showDims: false,
  floor: 'ground', // active floor for collision & room readout
  posFt: new THREE.Vector3(20, FLOOR_Y.ground + HOUSE.eyeHeight, 20.8), // just inside main entrance
  yaw: 0.3, // looking slightly West-North into the hall
  pitch: -0.04,
  keys: new Set(),
  dragging: false,
  dragMoved: false,
  lastX: 0,
  lastY: 0,
};

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function applyCameraFromWalk() {
  camera.position.set(state.posFt.x * FT, state.posFt.y * FT, state.posFt.z * FT);
  const euler = new THREE.Euler(state.pitch, state.yaw, 0, 'YXZ');
  camera.quaternion.setFromEuler(euler);
}

function updateVisibility() {
  if (state.mode === 'walk') {
    home.groundGroup.visible = true;
    home.firstGroup.visible = true;
    home.roofGroup.visible = true;
  } else {
    home.groundGroup.visible = state.layer === 'all' || state.layer === 'ground';
    home.firstGroup.visible = state.layer === 'all' || state.layer === 'first';
    home.roofGroup.visible = false; // always open-top in orbit mode so you can see inside
  }
  home.groundBlocksGroup.visible = state.showBlocks;
  home.firstBlocksGroup.visible = state.showBlocks;
  home.roomDims.setVisible(state.showDims);
}

function setMode(nextMode) {
  state.mode = nextMode;
  if (nextMode === 'orbit') {
    if (document.pointerLockElement === renderer.domElement) {
      document.exitPointerLock();
    }
    orbit.enabled = true;
    const focusY = state.layer === 'first' ? FLOOR_Y.first : 2;
    orbit.target.set((HOUSE.width / 2) * FT, focusY * FT, (HOUSE.depth / 2) * FT);
    camera.position.set((HOUSE.width / 2) * FT, 26 * FT, 35 * FT);
    orbit.update();
  } else {
    orbit.enabled = false;
    applyCameraFromWalk();
  }
  updateVisibility();
  updateHudButtons();
}

function setLayer(layer) {
  state.layer = layer;
  if (state.mode === 'orbit') {
    const focusY = layer === 'first' ? FLOOR_Y.first : 2;
    orbit.target.set((HOUSE.width / 2) * FT, focusY * FT, (HOUSE.depth / 2) * FT);
    updateVisibility();
  } else {
    if (layer === 'ground') jumpToFloor('ground');
    if (layer === 'first') jumpToFloor('first');
  }
  updateHudButtons();
}

function jumpToFloor(floor) {
  state.floor = floor;
  if (floor === 'ground') {
    state.posFt.set(20, FLOOR_Y.ground + HOUSE.eyeHeight, 20.8);
    state.yaw = 0.3;
    state.pitch = -0.04;
  } else {
    // Landing just off the spiral stairs (3.5 ft walkway)
    state.posFt.set(27.8, FLOOR_Y.first + HOUSE.eyeHeight, 18.5);
    state.yaw = -0.3;
    state.pitch = -0.05;
  }
  if (state.mode !== 'walk') {
    setMode('walk');
  } else {
    applyCameraFromWalk();
  }
}

// Simple circle vs AABB collision resolution in feet
function resolveCollisions(x, z, floor) {
  const r = 0.75; // shoulder radius ~9 in
  let nx = x;
  let nz = z;

  const list = home.colliders[floor] || [];
  for (let pass = 0; pass < 2; pass++) {
    for (const box of list) {
      const closestX = Math.max(box.minX, Math.min(nx, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(nz, box.maxZ));
      const dx = nx - closestX;
      const dz = nz - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < r * r) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const push = r - dist;
          nx += (dx / dist) * push;
          nz += (dz / dist) * push;
        } else {
          // Inside box fallback: push out nearest face
          const dLeft = Math.abs(nx - box.minX);
          const dRight = Math.abs(box.maxX - nx);
          const dTop = Math.abs(nz - box.minZ);
          const dBottom = Math.abs(box.maxZ - nz);
          const m = Math.min(dLeft, dRight, dTop, dBottom);
          if (m === dLeft) nx = box.minX - r;
          else if (m === dRight) nx = box.maxX + r;
          else if (m === dTop) nz = box.minZ - r;
          else nz = box.maxZ + r;
        }
      }
    }
  }
  return { x: nx, z: nz };
}

// Mouse look (works with PointerLock on double-click OR normal click-drag)
renderer.domElement.addEventListener('dblclick', () => {
  if (state.mode === 'walk') {
    renderer.domElement.requestPointerLock?.();
  }
});

renderer.domElement.addEventListener('mousedown', (e) => {
  state.dragMoved = false;
  if (state.mode === 'walk' && document.pointerLockElement !== renderer.domElement) {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
  }
});

window.addEventListener('mouseup', () => {
  state.dragging = false;
});

renderer.domElement.addEventListener('click', (e) => {
  if (state.dragMoved) return;
  if (document.pointerLockElement === renderer.domElement) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(home.master.clickable, false);
  if (hits.length > 0) {
    home.master.toggleBalcony();
    updateHudButtons();
  }
});

window.addEventListener('mousemove', (e) => {
  if (state.mode !== 'walk') return;
  const sens = 0.0024;
  if (document.pointerLockElement === renderer.domElement) {
    state.yaw -= e.movementX * sens;
    state.pitch = Math.max(-1.35, Math.min(1.35, state.pitch - e.movementY * sens));
  } else if (state.dragging) {
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    if (Math.hypot(dx, dy) > 2) state.dragMoved = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.yaw += dx * sens * 1.4;
    state.pitch = Math.max(-1.35, Math.min(1.35, state.pitch + dy * sens * 1.4));
  }
});

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  state.keys.add(e.code);

  if (e.code === 'KeyV') setMode(state.mode === 'walk' ? 'orbit' : 'walk');
  if (e.code === 'KeyW' && state.mode === 'orbit') setMode('walk');
  if (e.code === 'Digit1') jumpToFloor('ground');
  if (e.code === 'Digit2') jumpToFloor('first');
  if (e.code === 'KeyB') {
    state.showBlocks = !state.showBlocks;
    updateVisibility();
    updateHudButtons();
  }
  if (e.code === 'KeyG') {
    home.master.toggleBalcony();
    updateHudButtons();
  }
  if (e.code === 'KeyM') {
    state.showDims = !state.showDims;
    updateVisibility();
    updateHudButtons();
  }
});

window.addEventListener('keyup', (e) => {
  state.keys.delete(e.code);
});

// HUD DOM
const hud = document.getElementById('hud');
const infoEl = document.getElementById('info');
const btnWalk = document.getElementById('btn-walk');
const btnOrbit = document.getElementById('btn-orbit');
const btnAll = document.getElementById('btn-all');
const btnGround = document.getElementById('btn-ground');
const btnFirst = document.getElementById('btn-first');
const btnBlocks = document.getElementById('btn-blocks');
const btnBalcony = document.getElementById('btn-balcony');
const btnDims = document.getElementById('btn-dims');

btnWalk.onclick = () => setMode('walk');
btnOrbit.onclick = () => setMode('orbit');
btnAll.onclick = () => setLayer('all');
btnGround.onclick = () => setLayer('ground');
btnFirst.onclick = () => setLayer('first');
btnBlocks.onclick = () => {
  state.showBlocks = !state.showBlocks;
  updateVisibility();
  updateHudButtons();
};
btnBalcony.onclick = () => {
  home.master.toggleBalcony();
  updateHudButtons();
};
btnDims.onclick = () => {
  state.showDims = !state.showDims;
  updateVisibility();
  updateHudButtons();
};

function updateHudButtons() {
  btnWalk.classList.toggle('active', state.mode === 'walk');
  btnOrbit.classList.toggle('active', state.mode === 'orbit');
  btnAll.classList.toggle('active', state.mode === 'orbit' && state.layer === 'all');
  btnGround.classList.toggle('active', state.layer === 'ground' || (state.mode === 'walk' && state.floor === 'ground'));
  btnFirst.classList.toggle('active', state.layer === 'first' || (state.mode === 'walk' && state.floor === 'first'));
  btnBlocks.classList.toggle('active', state.showBlocks);
  btnBalcony.classList.toggle('active', home.master.isOpen);
  btnBalcony.textContent = home.master.isOpen ? 'Close balcony (G)' : 'Open balcony (G)';
  btnDims.classList.toggle('active', state.showDims);
  btnAll.style.display = state.mode === 'orbit' ? '' : 'none';
  if (hud) hud.dataset.mode = state.mode;
}

// Initial state
applyCameraFromWalk();
updateVisibility();
updateHudButtons();

// Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  home.master.update(dt);

  if (state.mode === 'walk') {
    let moveForward = 0;
    let moveRight = 0;
    if (state.keys.has('KeyW') || state.keys.has('ArrowUp')) moveForward += 1;
    if (state.keys.has('KeyS') || state.keys.has('ArrowDown')) moveForward -= 1;
    if (state.keys.has('KeyD') || state.keys.has('ArrowRight')) moveRight += 1;
    if (state.keys.has('KeyA') || state.keys.has('ArrowLeft')) moveRight -= 1;

    if (moveForward !== 0 || moveRight !== 0) {
      const len = Math.hypot(moveForward, moveRight);
      moveForward /= len;
      moveRight /= len;

      const speed = state.keys.has('ShiftLeft') || state.keys.has('ShiftRight')
        ? HOUSE.runSpeed
        : HOUSE.walkSpeed;

      const fwdX = -Math.sin(state.yaw);
      const fwdZ = -Math.cos(state.yaw);
      const rightX = Math.cos(state.yaw);
      const rightZ = -Math.sin(state.yaw);

      const targetX = state.posFt.x + (fwdX * moveForward + rightX * moveRight) * speed * dt;
      const targetZ = state.posFt.z + (fwdZ * moveForward + rightZ * moveRight) * speed * dt;

      const resolved = resolveCollisions(targetX, targetZ, state.floor);
      state.posFt.x = resolved.x;
      state.posFt.z = resolved.z;

      // Also gently keep out of spiral central pole
      const pdx = state.posFt.x - STAIR.cx;
      const pdz = state.posFt.z - STAIR.cz;
      const pDist = Math.hypot(pdx, pdz);
      const minPole = STAIR.poleRadius + 0.55;
      if (pDist < minPole && pDist > 0.0001) {
        state.posFt.x = STAIR.cx + (pdx / pDist) * minPole;
        state.posFt.z = STAIR.cz + (pdz / pDist) * minPole;
      }
    }

    const targetFloorY = state.floor === 'first' ? FLOOR_Y.first : FLOOR_Y.ground;
    state.posFt.y = THREE.MathUtils.lerp(state.posFt.y, targetFloorY + HOUSE.eyeHeight, 0.25);

    applyCameraFromWalk();

    const room = getRoomLabel(state.posFt.x, state.posFt.z, state.floor);
    const floorText = state.floor === 'ground' ? 'Ground' : '1st floor';
    infoEl.textContent = `${floorText} · ${room} · (${state.posFt.x.toFixed(1)}, ${state.posFt.z.toFixed(1)}) ft`;
  } else {
    orbit.update();
    infoEl.textContent = `Orbit · ${HOUSE.width} × ${HOUSE.depth} ft · Ceiling ${HOUSE.ceilingHeight} ft`;
  }

  renderer.render(scene, camera);
}

animate();
