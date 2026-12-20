/*
 * Procedural 3D model of a desktop CNC soldering machine (moving bed, fixed
 * gantry, Z head with solder spool, feeder and an angled iron). It is an
 * illustration inspired by the graduation project, not a scan of the machine.
 *
 * createCnc({ canvas, onHover, reducedMotion }) -> { setExplode(p), dispose() }
 */
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Quaternion,
  Raycaster,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const PCB_W = 4.6;
const PCB_D = 3.2;
const BED_TOP = 1.45; // top of the aluminium bed
const PCB_TOP = BED_TOP + 0.08;
const TIP_Y = 2.6; // iron tip height with the Z axis up
const TIP_Z = 0.55; // tip depth, fixed by the gantry

/* pads to solder, in board coordinates (x, z) */
function padList() {
  const pads = [];
  for (let i = 0; i < 7; i++) pads.push([-1.9 + i * 0.3, -0.45]);
  for (let i = 6; i >= 0; i--) pads.push([-1.9 + i * 0.3, 0.45]);
  for (let i = 0; i < 6; i++) pads.push([1.25, -0.75 + i * 0.3]);
  pads.push([1.85, 0.6], [1.85, -0.6]);
  return pads;
}
const PADS = padList();

function pcbTexture() {
  const W = 1024;
  const H = Math.round((W * PCB_D) / PCB_W);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const sx = (x) => ((x + PCB_W / 2) / PCB_W) * W;
  const sy = (z) => ((z + PCB_D / 2) / PCB_D) * H;
  const k = W / PCB_W;
  g.fillStyle = '#0f5a37';
  g.fillRect(0, 0, W, H);
  // traces
  g.strokeStyle = '#1b7a4c';
  g.lineWidth = 7;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  PADS.forEach(([x, z], i) => {
    g.beginPath();
    g.moveTo(sx(x), sy(z));
    const ex = sx(x) + (i % 2 ? 40 : -30);
    g.lineTo(ex, sy(z) + (z < 0 ? -50 : 50));
    g.lineTo(ex + (i % 3) * 30, sy(z < 0 ? -1.45 : 1.45));
    g.stroke();
  });
  // silkscreen
  g.strokeStyle = '#e9efe9';
  g.lineWidth = 3;
  g.strokeRect(sx(-2.05), sy(-0.7), 2.1 * k, 1.4 * k);
  g.beginPath();
  g.arc(sx(-2.05), sy(0), 14, -Math.PI / 2, Math.PI / 2);
  g.stroke();
  g.strokeRect(sx(1.1), sy(-0.92), 0.3 * k, 1.84 * k);
  g.fillStyle = '#e9efe9';
  g.font = '600 26px Inter, Arial, sans-serif';
  g.fillText('U1', sx(-1.2), sy(-0.82));
  g.fillText('J1', sx(1.08), sy(-1.0));
  g.fillText('R1', sx(1.75), sy(-0.82));
  g.font = '700 30px "JetBrains Mono", monospace';
  g.fillText('SOLDER TEST BOARD', sx(-2.1), sy(1.35));
  // pads
  PADS.forEach(([x, z]) => {
    g.fillStyle = '#d9b45a';
    g.beginPath();
    g.arc(sx(x), sy(z), 15, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1b1b1b';
    g.beginPath();
    g.arc(sx(x), sy(z), 5, 0, Math.PI * 2);
    g.fill();
  });
  // mounting holes
  [
    [-2.05, -1.35],
    [2.05, -1.35],
    [-2.05, 1.35],
    [2.05, 1.35],
  ].forEach(([x, z]) => {
    g.fillStyle = '#d9b45a';
    g.beginPath();
    g.arc(sx(x), sy(z), 18, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#061a10';
    g.beginPath();
    g.arc(sx(x), sy(z), 10, 0, Math.PI * 2);
    g.fill();
  });
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function labelTexture(lines, bg, fg, w = 256, h = 128) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.fillStyle = fg;
  g.textAlign = 'center';
  lines.forEach(([txt, size, y]) => {
    g.font = `700 ${size}px "JetBrains Mono", monospace`;
    g.fillText(txt, w / 2, y);
  });
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 8, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0,0,0,0.5)');
  grad.addColorStop(0.5, 'rgba(0,0,0,0.22)');
  grad.addColorStop(0.85, 'rgba(0,0,0,0.04)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

const smooth = (k) => k * k * (3 - 2 * k);

export function createCnc({ canvas, onHover, reducedMotion }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envTex;
  room.traverse((o) => o.geometry && o.geometry.dispose());

  const camera = new PerspectiveCamera(30, 1, 0.1, 200);
  const camDir = new Vector3(0, 0.42, 0.91).normalize();
  scene.add(new HemisphereLight(0xd8f3ff, 0x0a1414, 0.6));
  const key = new DirectionalLight(0xffffff, 1.7);
  key.position.set(7, 12, 8);
  scene.add(key);
  const rim = new DirectionalLight(0x22d3ee, 1.2);
  rim.position.set(-9, 5, -8);
  scene.add(rim);

  const root = new Group();
  root.rotation.set(0.12, -0.55, 0);
  scene.add(root);

  const textures = [];
  const parts = new Map(); // id -> { mats: [] }
  const noHover = new Set();
  const mat = (part, opts) => {
    const m = new MeshStandardMaterial(opts);
    if (part) {
      if (!parts.has(part)) parts.set(part, { mats: [] });
      parts.get(part).mats.push(m);
    }
    return m;
  };
  const tag = (mesh, part) => {
    mesh.userData.part = part;
    return mesh;
  };
  const box = (parent, part, m, w, h, d, x, y, z) => {
    const mesh = tag(new Mesh(new BoxGeometry(w, h, d), m), part);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const cyl = (parent, part, m, r1, r2, len, axis, x, y, z, seg = 24) => {
    const mesh = tag(new Mesh(new CylinderGeometry(r1, r2, len, seg), m), part);
    if (axis === 'x') mesh.rotation.z = Math.PI / 2;
    if (axis === 'z') mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const stepper = (parent, part, axis, x, y, z) => {
    const body = mat(part, { color: 0x24272d, roughness: 0.55, metalness: 0.35 });
    const cap = mat(part, { color: 0xb8c0c8, roughness: 0.3, metalness: 0.9 });
    const g = new Group();
    g.position.set(x, y, z);
    if (axis === 'x') g.rotation.z = Math.PI / 2;
    if (axis === 'z') g.rotation.x = Math.PI / 2;
    box(g, part, cap, 1.05, 0.16, 1.05, 0, 0.44, 0);
    box(g, part, body, 1.0, 0.72, 1.0, 0, 0, 0);
    box(g, part, cap, 1.05, 0.16, 1.05, 0, -0.44, 0);
    cyl(g, part, cap, 0.07, 0.07, 0.5, 'y', 0, 0.75, 0, 12);
    parent.add(g);
    return g;
  };

  // shadow
  const shadowTex = shadowTexture();
  textures.push(shadowTex);
  const shadow = new Mesh(new PlaneGeometry(13, 10.5), new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.02;
  root.add(shadow);

  /* ---------- frame ---------- */
  const frame = new Group();
  root.add(frame);
  const ext = mat('frame', { color: 0x1c1f24, roughness: 0.45, metalness: 0.55 });
  box(frame, 'frame', ext, 0.6, 0.6, 8.4, -4.6, 0.4, 0);
  box(frame, 'frame', ext, 0.6, 0.6, 8.4, 4.6, 0.4, 0);
  box(frame, 'frame', ext, 9.8, 0.6, 0.6, 0, 0.4, 4.0);
  box(frame, 'frame', ext, 9.8, 0.6, 0.6, 0, 0.4, -4.0);
  const foot = mat('frame', { color: 0x111214, roughness: 0.9 });
  [
    [-4.6, 4.0],
    [4.6, 4.0],
    [-4.6, -4.0],
    [4.6, -4.0],
  ].forEach(([x, z]) => cyl(frame, 'frame', foot, 0.28, 0.32, 0.12, 'y', x, 0.06, z, 16));
  const chrome = mat('frame', { color: 0xe3e8ee, roughness: 0.16, metalness: 1 });
  cyl(frame, 'frame', chrome, 0.09, 0.09, 8.0, 'z', -2.6, 0.95, 0);
  cyl(frame, 'frame', chrome, 0.09, 0.09, 8.0, 'z', 2.6, 0.95, 0);
  const holder = mat('frame', { color: 0x2a2e35, roughness: 0.5, metalness: 0.4 });
  [-2.6, 2.6].forEach((x) => {
    box(frame, 'frame', holder, 0.5, 0.55, 0.4, x, 0.85, 3.85);
    box(frame, 'frame', holder, 0.5, 0.55, 0.4, x, 0.85, -3.85);
  });
  const brassY = mat('frame', { color: 0xc9a15a, roughness: 0.3, metalness: 1 });
  cyl(frame, 'frame', brassY, 0.07, 0.07, 7.6, 'z', 0, 0.8, 0, 12);
  const stepY = stepper(frame, 'stepperY', 'z', 0, 0.8, -4.75);

  /* ---------- bed (Y axis) ---------- */
  const bed = new Group();
  root.add(bed);
  const alu = mat('bed', { color: 0xbcc5cf, roughness: 0.32, metalness: 0.92 });
  box(bed, 'bed', alu, 7.2, 0.3, 5.6, 0, BED_TOP - 0.15, 0);
  const slot = mat('bed', { color: 0x2b3036, roughness: 0.6, metalness: 0.5 });
  for (let i = 0; i < 5; i++) box(bed, 'bed', slot, 7.2, 0.02, 0.16, 0, BED_TOP + 0.005, -2.2 + i * 1.1);
  [-2.6, 2.6].forEach((x) => box(bed, 'bed', holder, 0.7, 0.35, 1.0, x, BED_TOP - 0.45, 0));
  box(bed, 'bed', holder, 0.6, 0.3, 0.8, 0, BED_TOP - 0.45, 0);
  const clampM = mat('bed', { color: 0x15171a, roughness: 0.6 });
  [-2.55, 2.55].forEach((x) => box(bed, 'bed', clampM, 0.35, 0.18, 0.9, x, BED_TOP + 0.09, 0));

  const pcbG = new Group();
  bed.add(pcbG);
  const pcbTex = pcbTexture();
  textures.push(pcbTex);
  const fr4 = mat('pcb', { color: 0xa8955a, roughness: 0.8 });
  const pcbTop = mat('pcb', { map: pcbTex, roughness: 0.45, metalness: 0.1 });
  const pcbMesh = tag(new Mesh(new BoxGeometry(PCB_W, 0.08, PCB_D), [fr4, fr4, pcbTop, fr4, fr4, fr4]), 'pcb');
  pcbMesh.position.y = BED_TOP + 0.04;
  pcbG.add(pcbMesh);
  // a DIP package and a pin header to make the joints read as real ones
  const icM = mat('pcb', { color: 0x16181c, roughness: 0.4 });
  box(pcbG, 'pcb', icM, 1.95, 0.22, 0.62, -1.0, PCB_TOP + 0.13, 0);
  const hdrM = mat('pcb', { color: 0x111111, roughness: 0.7 });
  box(pcbG, 'pcb', hdrM, 0.26, 0.26, 1.78, 1.25, PCB_TOP + 0.13, 0);
  const pinM = mat('pcb', { color: 0xd8b04a, roughness: 0.3, metalness: 1 });
  for (let i = 0; i < 6; i++) box(pcbG, 'pcb', pinM, 0.06, 0.6, 0.06, 1.25, PCB_TOP + 0.45, -0.75 + i * 0.3);
  const resM = mat('pcb', { color: 0xc9b38a, roughness: 0.5 });
  cyl(pcbG, 'pcb', resM, 0.1, 0.1, 0.5, 'z', 1.85, PCB_TOP + 0.16, 0, 14);

  // solder joints, grown one by one
  const solderM = new MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.22, metalness: 1 });
  const joints = new InstancedMesh(new SphereGeometry(0.085, 12, 8), solderM, PADS.length);
  joints.userData.part = 'pcb';
  pcbG.add(joints);
  const jScale = new Float32Array(PADS.length);
  const m4 = new Matrix4();
  const q0 = new Quaternion();
  const writeJoints = () => {
    PADS.forEach(([x, z], i) => {
      const s = Math.max(0.0001, jScale[i]);
      m4.compose(new Vector3(x, PCB_TOP + 0.01, z), q0, new Vector3(s, s * 0.6, s));
      joints.setMatrixAt(i, m4);
    });
    joints.instanceMatrix.needsUpdate = true;
  };
  writeJoints();

  /* ---------- gantry (X axis) ---------- */
  const gantry = new Group();
  root.add(gantry);
  const gz = -1.6;
  box(gantry, 'gantry', ext, 0.6, 5.6, 0.6, -4.6, 3.3, gz);
  box(gantry, 'gantry', ext, 0.6, 5.6, 0.6, 4.6, 3.3, gz);
  box(gantry, 'gantry', ext, 9.8, 0.6, 0.6, 0, 6.1, gz);
  const plateM = mat('gantry', { color: 0x202329, roughness: 0.5, metalness: 0.5 });
  box(gantry, 'gantry', plateM, 0.25, 2.2, 1.1, -4.2, 4.5, gz + 0.5);
  box(gantry, 'gantry', plateM, 0.25, 2.2, 1.1, 4.2, 4.5, gz + 0.5);
  const rodM = mat('gantry', { color: 0xe3e8ee, roughness: 0.16, metalness: 1 });
  cyl(gantry, 'gantry', rodM, 0.09, 0.09, 8.4, 'x', 0, 3.95, -1.0);
  cyl(gantry, 'gantry', rodM, 0.09, 0.09, 8.4, 'x', 0, 5.05, -1.0);
  const brassX = mat('gantry', { color: 0xc9a15a, roughness: 0.3, metalness: 1 });
  cyl(gantry, 'gantry', brassX, 0.07, 0.07, 8.4, 'x', 0, 4.5, -1.15, 12);
  const stepX = stepper(gantry, 'stepperX', 'x', -4.95, 4.5, -1.15);
  const limM = mat('limit', { color: 0x15171a, roughness: 0.6 });
  const limRed = mat('limit', { color: 0xd83b3b, roughness: 0.5 });
  box(gantry, 'limit', limM, 0.25, 0.35, 0.2, -3.9, 5.45, -1.0);
  box(gantry, 'limit', limRed, 0.06, 0.06, 0.3, -3.78, 5.6, -1.0);
  box(frame, 'limit', limM, 0.35, 0.25, 0.2, -3.95, 0.85, 3.6);
  box(frame, 'limit', limRed, 0.3, 0.06, 0.06, -3.8, 1.0, 3.6);

  /* ---------- carriage + Z head ---------- */
  const carriage = new Group();
  gantry.add(carriage);
  const carM = mat('carriage', { color: 0x1a1c20, roughness: 0.55, metalness: 0.3 });
  box(carriage, 'carriage', carM, 2.0, 2.5, 0.9, 0, 4.5, -0.55);
  const brassZ = mat('carriage', { color: 0xc9a15a, roughness: 0.3, metalness: 1 });
  cyl(carriage, 'carriage', brassZ, 0.06, 0.06, 2.4, 'y', 0, 4.6, -0.05, 12);
  const zRodM = mat('carriage', { color: 0xe3e8ee, roughness: 0.16, metalness: 1 });
  cyl(carriage, 'carriage', zRodM, 0.06, 0.06, 2.4, 'y', -0.7, 4.6, -0.05, 12);
  cyl(carriage, 'carriage', zRodM, 0.06, 0.06, 2.4, 'y', 0.7, 4.6, -0.05, 12);
  const stepZ = stepper(carriage, 'stepperZ', 'y', 0, 6.25, -0.3);

  const head = new Group(); // moves in Y
  carriage.add(head);
  const printM = mat('carriage', { color: 0x3a3f47, roughness: 0.75 });
  box(head, 'carriage', printM, 1.6, 1.2, 0.5, 0, 3.95, 0.15);

  // feeder: orange block with a drive gear
  const feederG = new Group();
  head.add(feederG);
  const orange = mat('feeder', { color: 0xe8891c, roughness: 0.32, metalness: 0.75 });
  box(feederG, 'feeder', orange, 0.95, 0.95, 0.32, -0.15, 4.95, 0.22);
  const gearM = mat('feeder', { color: 0xc9cdd2, roughness: 0.3, metalness: 1 });
  const gear = tag(new Mesh(new TorusGeometry(0.22, 0.07, 8, 18), gearM), 'feeder');
  gear.position.set(-0.15, 4.95, 0.42);
  feederG.add(gear);
  box(feederG, 'feeder', printM, 0.5, 0.5, 0.25, -0.15, 4.25, 0.25);

  // spool on an arm
  const spoolG = new Group();
  head.add(spoolG);
  box(spoolG, 'spool', printM, 0.9, 0.16, 0.16, -1.15, 5.35, 0.0);
  const spoolM = mat('spool', { color: 0xf1f2f4, roughness: 0.55 });
  const wireM = mat('spool', { color: 0xbfc5cc, roughness: 0.25, metalness: 1 });
  const spool = new Group();
  spool.position.set(-1.95, 5.35, 0.0);
  spoolG.add(spool);
  cyl(spool, 'spool', spoolM, 0.78, 0.78, 0.08, 'x', -0.24, 0, 0, 32);
  cyl(spool, 'spool', spoolM, 0.78, 0.78, 0.08, 'x', 0.24, 0, 0, 32);
  cyl(spool, 'spool', wireM, 0.52, 0.52, 0.42, 'x', 0, 0, 0, 32);
  cyl(spool, 'spool', mat('spool', { color: 0x1a1a1a, roughness: 0.8 }), 0.2, 0.2, 0.6, 'x', 0, 0, 0, 16);
  const wirePath = new CatmullRomCurve3([
    new Vector3(-1.7, 4.88, 0.05),
    new Vector3(-0.9, 5.2, 0.16),
    new Vector3(-0.35, 4.98, 0.22),
    new Vector3(-0.15, 4.5, 0.26),
    new Vector3(-0.17, 3.5, 0.42),
    new Vector3(-0.1, TIP_Y + 0.12, TIP_Z - 0.02),
  ]);
  const wire = tag(new Mesh(new TubeGeometry(wirePath, 60, 0.024, 6, false), wireM), 'spool');
  head.add(wire);

  // soldering iron, built along +Y from the tip and tilted into place
  const ironG = new Group();
  ironG.position.set(0, TIP_Y, TIP_Z);
  ironG.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(0.62, 1, -0.22).normalize());
  head.add(ironG);
  const tipM = new MeshStandardMaterial({ color: 0x8a8f96, roughness: 0.35, metalness: 1, emissive: 0xff5a1a, emissiveIntensity: 0 });
  parts.has('iron') || parts.set('iron', { mats: [] });
  noHover.add(tipM);
  const tipMesh = tag(new Mesh(new CylinderGeometry(0.05, 0.012, 0.36, 16), tipM), 'iron');
  tipMesh.position.y = 0.18;
  ironG.add(tipMesh);
  const steel = mat('iron', { color: 0xd6dbe1, roughness: 0.22, metalness: 1 });
  cyl(ironG, 'iron', steel, 0.055, 0.055, 1.25, 'y', 0, 0.98, 0, 16);
  const black = mat('iron', { color: 0x141518, roughness: 0.6 });
  cyl(ironG, 'iron', black, 0.1, 0.1, 0.16, 'y', 0, 1.68, 0, 18);
  const yellow = mat('iron', { color: 0xf2c300, roughness: 0.42 });
  cyl(ironG, 'iron', yellow, 0.2, 0.17, 1.7, 'y', 0, 2.6, 0, 24);
  cyl(ironG, 'iron', black, 0.07, 0.07, 0.6, 'y', 0, 3.75, 0, 12);
  box(ironG, 'iron', printM, 0.38, 0.32, 0.38, 0, 1.38, 0);
  const tipLight = new PointLight(0xff6a1a, 0, 2.2, 2);
  tipLight.position.set(0, TIP_Y + 0.05, TIP_Z);
  head.add(tipLight);

  /* ---------- electronics ---------- */
  const elec = new Group();
  root.add(elec);
  elec.position.set(5.9, 0, 2.0);
  const baseM = mat('nano', { color: 0x1a1d22, roughness: 0.7 });
  box(elec, 'nano', baseM, 1.9, 0.12, 2.6, 0, 0.06, 0);
  const shieldTex = labelTexture([['CNC SHIELD', 30, 70]], '#1d63c9', '#e8f0ff', 256, 128);
  textures.push(shieldTex);
  const shieldM = mat('nano', { color: 0x1d63c9, roughness: 0.45 });
  const shieldTop = mat('nano', { map: shieldTex, roughness: 0.45 });
  const shield = tag(new Mesh(new BoxGeometry(1.6, 0.06, 2.2), [shieldM, shieldM, shieldTop, shieldM, shieldM, shieldM]), 'nano');
  shield.position.y = 0.32;
  elec.add(shield);
  box(elec, 'nano', mat('nano', { color: 0xc8a24a, roughness: 0.3, metalness: 1 }), 0.08, 0.2, 2.0, -0.6, 0.22, 0);
  const nanoTex = labelTexture([['NANO', 40, 78]], '#0f6fb6', '#ffffff', 256, 128);
  textures.push(nanoTex);
  const nanoM = mat('nano', { color: 0x0f6fb6, roughness: 0.45 });
  const nanoTop = mat('nano', { map: nanoTex, roughness: 0.45 });
  const nano = tag(new Mesh(new BoxGeometry(0.55, 0.06, 1.35), [nanoM, nanoM, nanoTop, nanoM, nanoM, nanoM]), 'nano');
  nano.position.set(-0.35, 0.52, -0.2);
  elec.add(nano);
  const drvM = mat('nano', { color: 0x7a2fd0, roughness: 0.45 });
  const sinkM = mat('nano', { color: 0xc6ccd3, roughness: 0.3, metalness: 1 });
  [-0.55, 0.15, 0.85].forEach((z) => {
    box(elec, 'nano', drvM, 0.5, 0.05, 0.6, 0.35, 0.5, z);
    box(elec, 'nano', sinkM, 0.3, 0.16, 0.3, 0.35, 0.62, z);
  });
  const psu = new Group();
  root.add(psu);
  psu.position.set(3.4, 0, -5.4);
  const psuM = mat('psu', { color: 0xc2c8cf, roughness: 0.35, metalness: 0.85 });
  box(psu, 'psu', psuM, 2.8, 1.0, 1.5, 0, 0.5, 0);
  const ventM = mat('psu', { color: 0x30353c, roughness: 0.6 });
  for (let i = 0; i < 7; i++) box(psu, 'psu', ventM, 0.18, 0.02, 1.2, -1.05 + i * 0.35, 1.005, 0);

  /* ---------- interaction ---------- */
  const ray = new Raycaster();
  const ndc = new Vector2();
  const pickables = [];
  root.traverse((o) => o.isMesh && o.userData.part && pickables.push(o));
  let hovered = null;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let yaw = -0.55;
  let pitch = 0.12;
  let velYaw = 0;
  let lastInteract = -10;
  let explodeTarget = 0;
  let explode = 0;

  const setHover = (id, cx, cy) => {
    if (hovered !== id) {
      if (hovered && parts.has(hovered)) parts.get(hovered).mats.forEach((m) => !noHover.has(m) && m.emissive.setHex(0x000000));
      hovered = id;
      if (hovered && parts.has(hovered)) parts.get(hovered).mats.forEach((m) => !noHover.has(m) && m.emissive.setHex(0x0b4a5a));
    }
    canvas.style.cursor = dragging ? 'grabbing' : id ? 'pointer' : 'grab';
    onHover(id, cx, cy);
  };
  const pick = (e) => {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    setHover(hit ? hit.object.userData.part : null, e.clientX - rect.left, e.clientY - rect.top);
  };
  const onDown = (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    velYaw = 0;
    lastInteract = performance.now() / 1000;
    canvas.setPointerCapture?.(e.pointerId);
    canvas.style.cursor = 'grabbing';
  };
  const onMove = (e) => {
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velYaw = dx * 0.008;
      yaw += velYaw;
      pitch = Math.max(-0.1, Math.min(0.8, pitch + dy * 0.005));
      lastInteract = performance.now() / 1000;
      onHover(null, 0, 0);
    } else if (e.pointerType === 'mouse') {
      pick(e);
    }
  };
  const onUp = (e) => {
    dragging = false;
    canvas.releasePointerCapture?.(e.pointerId);
    if (e.pointerType !== 'mouse') pick(e);
    else canvas.style.cursor = hovered ? 'pointer' : 'grab';
  };
  const onLeave = () => {
    if (!dragging) setHover(null, 0, 0);
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.style.cursor = 'grab';

  /* ---------- sizing ---------- */
  let baseDist = 30;
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const vfov = (camera.fov * Math.PI) / 180;
    const fitW = 15.5;
    const fitH = 11.5;
    baseDist = Math.max(fitW / camera.aspect / 2 / Math.tan(vfov / 2), fitH / 2 / Math.tan(vfov / 2));
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  /* ---------- soldering sequence ---------- */
  const STEPS = [
    ['move', 0.6],
    ['down', 0.22],
    ['heat', 0.3],
    ['feed', 0.45],
    ['up', 0.22],
  ];
  let joint = 0;
  let step = 0;
  let stepT = 0;
  let phase = 'run'; // run | hold | reset
  let phaseT = 0;
  let from = { x: 0, bz: 0.55 };
  const target = (i) => ({ x: PADS[i][0], bz: TIP_Z - PADS[i][1] });
  let cur = { x: 0, bz: 0.55, h: 0, heat: 0 };
  if (reducedMotion) {
    jScale.fill(1);
    writeJoints();
  }

  const advance = (dt) => {
    if (phase === 'hold') {
      phaseT += dt;
      cur.x += (0 - cur.x) * Math.min(1, dt * 2);
      cur.bz += (0.55 - cur.bz) * Math.min(1, dt * 2);
      if (phaseT > 1.6) {
        phase = 'reset';
        phaseT = 0;
      }
      return;
    }
    if (phase === 'reset') {
      phaseT += dt;
      const k = Math.min(1, phaseT / 0.8);
      for (let i = 0; i < PADS.length; i++) jScale[i] = 1 - k;
      writeJoints();
      if (k >= 1) {
        phase = 'run';
        joint = 0;
        step = 0;
        stepT = 0;
        from = { x: cur.x, bz: cur.bz };
      }
      return;
    }
    const [name, dur] = STEPS[step];
    stepT += dt;
    const k = Math.min(1, stepT / dur);
    const tg = target(joint);
    const downH = PCB_TOP + 0.05 - TIP_Y;
    if (name === 'move') {
      const e = smooth(k);
      cur.x = from.x + (tg.x - from.x) * e;
      cur.bz = from.bz + (tg.bz - from.bz) * e;
      cur.h = 0;
    } else if (name === 'down') {
      cur.h = downH * smooth(k);
    } else if (name === 'heat') {
      cur.heat = k;
    } else if (name === 'feed') {
      cur.heat = 1;
      jScale[joint] = smooth(k);
      writeJoints();
      gear.rotation.z -= dt * 9;
      spool.rotation.x -= dt * 2.4;
    } else if (name === 'up') {
      cur.h = downH * (1 - smooth(k));
      cur.heat = 1 - k;
    }
    if (k >= 1) {
      step++;
      stepT = 0;
      if (step >= STEPS.length) {
        step = 0;
        from = { x: cur.x, bz: cur.bz };
        joint++;
        if (joint >= PADS.length) {
          phase = 'hold';
          phaseT = 0;
        }
      }
    }
  };

  /* ---------- loop ---------- */
  let raf = 0;
  let visible = true;
  let prev = performance.now() / 1000;
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(frameFn);
  });
  io.observe(canvas);

  const lookAt = new Vector3(0, 2.9, 0);
  function frameFn() {
    raf = 0;
    if (!visible || document.hidden) return;
    const t = performance.now() / 1000;
    const dt = Math.min(0.05, t - prev);
    prev = t;

    const idle = !dragging && t - lastInteract > 2.5;
    if (!dragging) {
      yaw += velYaw;
      velYaw *= 0.92;
    }
    const sway = idle && !reducedMotion ? Math.sin(t * 0.3) * 0.25 : 0;
    root.rotation.y += (yaw + sway - root.rotation.y) * Math.min(1, dt * 4);
    root.rotation.x += (pitch - root.rotation.x) * Math.min(1, dt * 4);

    if (!reducedMotion) advance(dt);

    explode += (explodeTarget - explode) * Math.min(1, dt * 6);
    const e = explode;
    carriage.position.x = cur.x;
    carriage.position.z = e * 1.6;
    head.position.y = cur.h + e * 1.1;
    bed.position.z = cur.bz;
    bed.position.y = e * 0.9;
    pcbG.position.y = e * 1.0;
    gantry.position.y = e * 3.4;
    stepY.position.z = -4.75 - e * 1.6;
    stepX.position.x = -4.95 - e * 1.5;
    stepZ.position.y = 6.25 + e * 1.1;
    spoolG.position.x = -e * 1.4;
    feederG.position.z = e * 0.9;
    elec.position.x = 5.9 + e * 1.8;
    elec.position.y = e * 0.6;
    psu.position.z = -5.4 - e * 1.6;

    tipM.emissiveIntensity = cur.heat * 2.2;
    tipLight.intensity = cur.heat * 3;

    // Pull back and aim higher as it comes apart: the parts stay in frame and the
    // model drifts down the canvas while the page scrolls up.
    camera.position.copy(camDir).multiplyScalar(baseDist * (1 + e * 0.38));
    lookAt.y = 2.9 + e * 2.6;
    camera.position.y += lookAt.y - 2.9;
    camera.lookAt(lookAt);
    camera.updateProjectionMatrix();

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frameFn);
  }
  const onVis = () => {
    if (!document.hidden && visible && !raf) {
      prev = performance.now() / 1000;
      raf = requestAnimationFrame(frameFn);
    }
  };
  document.addEventListener('visibilitychange', onVis);
  raf = requestAnimationFrame(frameFn);

  return {
    setExplode(p) {
      explodeTarget = Math.max(0, Math.min(1, p));
      if (!raf && visible) raf = requestAnimationFrame(frameFn);
    },
    dispose() {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      scene.traverse((obj) => {
        if (obj.isMesh || obj.isInstancedMesh) {
          obj.geometry.dispose();
          (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((mm) => mm.dispose());
        }
      });
      textures.forEach((x) => x.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
