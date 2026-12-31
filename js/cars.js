window.CARS = [
  {
    id: 'bmw',
    brand: 'bmw',
    name: 'BMW M4 Competition',
    drivetrain: 'M-RWD',
    tagline: 'Ніздрі M4, агресивний кузов та ідеальний занос',
    defaultColor: '#1d4ed8',
    stats: { speed: 88, accel: 86, drift: 94, control: 88 },
    physics: {
      maxSpeed: 590,
      accel: 500,
      reverseAccel: 270,
      turnSpeed: 3.45,
      lateralGrip: 4.8,
      driftGrip: 1.45,
      handbrakeGrip: 0.7,
      nitroPower: 1.45,
      width: 2.1,
      length: 4.7
    }
  },
  {
    id: 'mercedes',
    brand: 'mercedes',
    name: 'Mercedes-AMG C63 S',
    drivetrain: 'V8 BITURBO',
    tagline: 'Решітка Panamericana та шалена тяга V8',
    defaultColor: '#94a3b8',
    stats: { speed: 92, accel: 90, drift: 90, control: 84 },
    physics: {
      maxSpeed: 615,
      accel: 525,
      reverseAccel: 280,
      turnSpeed: 3.3,
      lateralGrip: 4.7,
      driftGrip: 1.4,
      handbrakeGrip: 0.68,
      nitroPower: 1.5,
      width: 2.15,
      length: 4.8
    }
  },
  {
    id: 'audi',
    brand: 'audi',
    name: 'Audi RS7 Sportback',
    drivetrain: 'QUATTRO DRIFT',
    tagline: 'Singleframe решітка, матричні фари та стабільність',
    defaultColor: '#dc2626',
    stats: { speed: 94, accel: 93, drift: 86, control: 95 },
    physics: {
      maxSpeed: 630,
      accel: 550,
      reverseAccel: 295,
      turnSpeed: 3.35,
      lateralGrip: 5.3,
      driftGrip: 1.7,
      handbrakeGrip: 0.8,
      nitroPower: 1.48,
      width: 2.18,
      length: 4.95
    }
  },
  {
    id: 's15',
    brand: 'jdm',
    name: 'Silvia S15 Spec-R',
    drivetrain: 'RWD PRO',
    tagline: 'Японська класика для безкінечних кутів',
    defaultColor: '#ff2e63',
    stats: { speed: 78, accel: 80, drift: 96, control: 89 },
    physics: {
      maxSpeed: 560,
      accel: 470,
      reverseAccel: 260,
      turnSpeed: 3.65,
      lateralGrip: 4.6,
      driftGrip: 1.32,
      handbrakeGrip: 0.62,
      nitroPower: 1.42,
      width: 1.95,
      length: 4.45
    }
  },
  {
    id: 'supra',
    brand: 'jdm',
    name: 'Supra MK4 2JZ',
    drivetrain: 'TWIN-TURBO',
    tagline: 'Легендарний 2JZ для потужного силового дріфту',
    defaultColor: '#ff6b35',
    stats: { speed: 95, accel: 88, drift: 88, control: 78 },
    physics: {
      maxSpeed: 645,
      accel: 535,
      reverseAccel: 280,
      turnSpeed: 3.2,
      lateralGrip: 4.6,
      driftGrip: 1.42,
      handbrakeGrip: 0.68,
      nitroPower: 1.56,
      width: 2.05,
      length: 4.55
    }
  },
  {
    id: 'cyber',
    brand: 'hyper',
    name: 'Cyber GT-X',
    drivetrain: 'HYPER DRIFT',
    tagline: 'Футуристичний гіперкар з максимальним нітро',
    defaultColor: '#a855f7',
    stats: { speed: 98, accel: 96, drift: 97, control: 91 },
    physics: {
      maxSpeed: 675,
      accel: 595,
      reverseAccel: 320,
      turnSpeed: 3.7,
      lateralGrip: 5.0,
      driftGrip: 1.38,
      handbrakeGrip: 0.65,
      nitroPower: 1.62,
      width: 2.2,
      length: 4.85
    }
  },
  {
    id: 'porsche',
    brand: 'porsche',
    name: 'Porsche 911 GT3 RS',
    drivetrain: 'FLAT-6 TRACK',
    tagline: 'Ідеальна точність у поворотах і велике трекове крило',
    defaultColor: '#f97316',
    stats: { speed: 93, accel: 91, drift: 89, control: 98 },
    physics: {
      maxSpeed: 625,
      accel: 545,
      reverseAccel: 285,
      turnSpeed: 3.72,
      lateralGrip: 5.5,
      driftGrip: 1.62,
      handbrakeGrip: 0.74,
      nitroPower: 1.48,
      width: 2.1,
      length: 4.55
    }
  },
  {
    id: 'gtr',
    brand: 'nissan_gtr',
    name: 'Nissan GT-R R35 Nismo',
    drivetrain: 'ATTESA AWD',
    tagline: 'Годзілла повного приводу з 4 круглими ліхтарями',
    defaultColor: '#f8fafc',
    stats: { speed: 96, accel: 97, drift: 88, control: 94 },
    physics: {
      maxSpeed: 650,
      accel: 580,
      reverseAccel: 300,
      turnSpeed: 3.4,
      lateralGrip: 5.35,
      driftGrip: 1.58,
      handbrakeGrip: 0.72,
      nitroPower: 1.54,
      width: 2.16,
      length: 4.75
    }
  },
  {
    id: 'lambo',
    brand: 'lambo',
    name: 'Lamborghini Huracán EVO',
    drivetrain: 'V10 SUPER',
    tagline: 'Агресивний клиновидний суперкар і рев V10',
    defaultColor: '#eab308',
    stats: { speed: 99, accel: 97, drift: 91, control: 92 },
    physics: {
      maxSpeed: 680,
      accel: 600,
      reverseAccel: 315,
      turnSpeed: 3.6,
      lateralGrip: 5.2,
      driftGrip: 1.5,
      handbrakeGrip: 0.7,
      nitroPower: 1.58,
      width: 2.24,
      length: 4.65
    }
  },
  {
    id: 'dodge',
    brand: 'muscle',
    name: 'Dodge Challenger Hellcat',
    drivetrain: 'V8 HEMI',
    tagline: 'Нагнітач на капоті, дикий момент і димний занос',
    defaultColor: '#111827',
    stats: { speed: 91, accel: 94, drift: 95, control: 80 },
    physics: {
      maxSpeed: 618,
      accel: 565,
      reverseAccel: 280,
      turnSpeed: 3.18,
      lateralGrip: 4.35,
      driftGrip: 1.28,
      handbrakeGrip: 0.6,
      nitroPower: 1.52,
      width: 2.22,
      length: 5.0
    }
  },
  {
    id: 'rx7',
    brand: 'rx7',
    name: 'Mazda RX-7 FD3S',
    drivetrain: 'ROTARY TWIN',
    tagline: 'Легкий роторний шедевр для чистих кутів у Токіо',
    defaultColor: '#ffd32a',
    stats: { speed: 86, accel: 85, drift: 98, control: 92 },
    physics: {
      maxSpeed: 585,
      accel: 495,
      reverseAccel: 270,
      turnSpeed: 3.78,
      lateralGrip: 4.65,
      driftGrip: 1.3,
      handbrakeGrip: 0.6,
      nitroPower: 1.46,
      width: 1.98,
      length: 4.4
    }
  },
  {
    id: 'bmw_m5',
    brand: 'bmw',
    name: 'BMW M5 CS (F90)',
    drivetrain: 'M-xDrive V8',
    tagline: 'Жовті гоночні фари CS, бронзові ніздрі і тяга 4.4 V8',
    defaultColor: '#065f46',
    stats: { speed: 95, accel: 96, drift: 91, control: 93 },
    physics: {
      maxSpeed: 645,
      accel: 575,
      reverseAccel: 295,
      turnSpeed: 3.42,
      lateralGrip: 5.15,
      driftGrip: 1.5,
      handbrakeGrip: 0.72,
      nitroPower: 1.52,
      width: 2.18,
      length: 4.95
    }
  }
];

window.CAR_COLORS = [
  '#1d4ed8',
  '#065f46',
  '#94a3b8',
  '#dc2626',
  '#ff2e63',
  '#f97316',
  '#08d9d6',
  '#ffd32a',
  '#a855f7',
  '#111827',
  '#f8fafc'
];

window.SKINS = [
  { id: 'stock', name: 'Заводський Глянець', desc: 'Класичне лакофарбове покриття', price: 0 },
  { id: 'matte_carbon', name: 'Матовий Карбон', desc: 'Агресивний темний сатин + карбон', price: 150 },
  { id: 'chrome', name: 'Хром Металік', desc: 'Дзеркальний блиск преміум-класу', price: 300 },
  { id: 'neon_cyber', name: 'Неон Кібер', desc: 'Світлові акценти на кузові', price: 450 },
  { id: 'racing_livery', name: 'Гоночний Лівері', desc: 'Смуги M / AMG / RS Sport по кузову', price: 600 },
  { id: 'dubai_gold', name: 'Золото Дубай', desc: 'Розкішне золоте хромоване покриття', price: 800 }
];

window.TUNING_UPGRADES = [
  { id: 'engine', name: 'Двигун (Stage)', desc: '+Максимальна швидкість та розгін', maxLevel: 5, prices: [0, 100, 220, 400, 650] },
  { id: 'nitro', name: 'Турбо / Нітро', desc: '+Сила нітро та швидше заряджання', maxLevel: 5, prices: [0, 90, 200, 360, 580] },
  { id: 'suspension', name: 'Підвіска / Виворіт', desc: '+Швидкість повороту та кут дріфту', maxLevel: 5, prices: [0, 90, 190, 340, 550] },
  { id: 'tires', name: 'Дріфт-Шини', desc: '+Контроль заносу та +10% очок/рівень', maxLevel: 5, prices: [0, 110, 240, 420, 680] }
];

window.VISUAL_MODS = [
  { id: 'gt_wing', name: 'Карбоновий GT-Спойлер', desc: 'Велике гоночне антикрило ззаду', price: 200 },
  { id: 'underglow', name: 'Неон під днищем', desc: 'Яскраве неонове підсвічування під авто', price: 250 },
  { id: 'widebody', name: 'Widebody Розширення', desc: 'Широкі арки та агресивний виліт коліс', price: 350 }
];

function createContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64, 128, 12, 64, 128, 118);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.42)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 256);
  return new THREE.CanvasTexture(c);
}

const PLATE_TEX_CACHE = {};
function getLicensePlateTexture(text = 'APEX_UA') {
  const clean = (text || 'APEX_UA').trim().toUpperCase().slice(0, 10) || 'APEX_UA';
  if (PLATE_TEX_CACHE[clean]) return PLATE_TEX_CACHE[clean];
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(0, 0, 24, 32);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 32, 24, 32);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 252, 60);
  ctx.fillStyle = '#0f172a';
  ctx.font = clean.length > 7 ? 'bold 28px sans-serif' : 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(clean, 140, 34);
  const tex = new THREE.CanvasTexture(c);
  PLATE_TEX_CACHE[clean] = tex;
  return tex;
}

window.createNameTagSprite = function (nick) {
  const THREE = window.THREE;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(10, 14, 22, 0.82)';
  ctx.strokeStyle = '#08d9d6';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(8, 8, 240, 48, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText((nick || 'PLAYER').slice(0, 10), 128, 34);
  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.8, 0.7, 1);
  sprite.position.set(0, 1.95, 0);
  return sprite;
};

let sharedContactShadowTex = null;

// Build detailed 3D car mesh in Three.js (+Z is forward, +Y is up)
window.build3DCar = function (carDef, colorHex, skinId, visualMods = {}) {
  const THREE = window.THREE;
  const group = new THREE.Group();

  if (!sharedContactShadowTex) sharedContactShadowTex = createContactShadowTexture();
  const plateTex = getLicensePlateTexture(visualMods.plateText || 'APEX_UA');

  let bodyColor = new THREE.Color(colorHex);
  let metalness = 0.72;
  let roughness = 0.20;
  let clearcoat = 1.0;
  let clearcoatRoughness = 0.03;
  let emissive = new THREE.Color(0x000000);

  if (skinId === 'matte_carbon') {
    metalness = 0.22;
    roughness = 0.80;
    clearcoat = 0.08;
    bodyColor = new THREE.Color(colorHex).multiplyScalar(0.65);
  } else if (skinId === 'chrome') {
    metalness = 0.96;
    roughness = 0.06;
  } else if (skinId === 'dubai_gold') {
    bodyColor = new THREE.Color('#fbbf24');
    metalness = 0.96;
    roughness = 0.08;
  } else if (skinId === 'neon_cyber') {
    metalness = 0.68;
    roughness = 0.16;
    emissive = new THREE.Color(colorHex).multiplyScalar(0.22);
  }

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: bodyColor,
    metalness,
    roughness,
    clearcoat,
    clearcoatRoughness,
    emissive,
    envMapIntensity: 1.85
  });

  const darkMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.4, roughness: 0.55 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.15, roughness: 0.85 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1324,
    metalness: 0.25,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.1,
    transparent: true,
    opacity: 0.72
  });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.96, roughness: 0.08, envMapIntensity: 1.7 });

  const W = carDef.physics.width * (visualMods.widebody ? 1.12 : 1.0);
  const L = carDef.physics.length;

  // Soft Ground Contact Shadow under the car so it always looks firmly planted
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 1.44, L * 1.24),
    new THREE.MeshBasicMaterial({ map: sharedContactShadowTex, transparent: true, depthWrite: false })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.03;
  group.add(shadowPlane);

  // Suspended body group (rolls & pitches independently of wheels!)
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  // 1) Sculpted Multi-Section 3D Lofted Lower Car Body (Coke-bottle waist, tapered nose, crowned hood, rounded shoulders)
  const halfL = L / 2;
  const baseHW = W * 0.49;
  const isSuper = carDef.brand === 'lambo' || carDef.brand === 'hyper';
  const isPorsche = carDef.brand === 'porsche';
  const isMuscle = carDef.brand === 'muscle';

  const noseY = isSuper ? 0.42 : (isPorsche ? 0.46 : (isMuscle ? 0.62 : 0.54));
  const cowlY = isSuper ? 0.68 : (isPorsche ? 0.69 : 0.74);
  const trunkY = isSuper ? 0.76 : 0.73;

  const sections = [
    { z: -halfL - 0.06, w: 0.84, yb: 0.23, yt: trunkY - 0.04, crown: 0.02 },
    { z: -halfL + 0.14, w: 0.94, yb: 0.21, yt: trunkY, crown: 0.03 },
    { z: -L * 0.31,     w: isPorsche || isSuper ? 1.03 : 1.00, yb: 0.20, yt: trunkY + 0.02, crown: 0.035 },
    { z: -L * 0.08,     w: 0.95, yb: 0.20, yt: cowlY, crown: 0.02 },
    { z: L * 0.16,      w: 0.97, yb: 0.20, yt: cowlY, crown: 0.03 },
    { z: L * 0.31,      w: isPorsche ? 0.98 : 1.00, yb: 0.19, yt: (cowlY + noseY) * 0.52, crown: 0.035 },
    { z: halfL - 0.12,  w: isMuscle ? 0.94 : 0.89, yb: 0.19, yt: noseY, crown: 0.025 },
    { z: halfL + 0.04,  w: isSuper ? 0.78 : (isMuscle ? 0.88 : 0.82), yb: 0.22, yt: noseY - 0.07, crown: 0.015 }
  ];

  function buildLoftedMesh(secs) {
    const pos = [];
    const uvs = [];
    const idx = [];
    const ringCount = 12;

    for (let si = 0; si < secs.length; si++) {
      const s = secs[si];
      const hw = baseHW * s.w;
      const thw = hw * (s.topW || 1.0);
      const shY = s.yb + (s.yt - s.yb) * 0.58;
      // 12-point symmetric rounded cross-section in CCW order (looking from +Z)
      const ring = [
        [0, s.yb],
        [hw * 0.88, s.yb],
        [hw * 0.99, s.yb + 0.06],
        [(hw + thw) * 0.5, shY],
        [thw * 0.94, s.yt - 0.04],
        [thw * 0.68, s.yt + s.crown * 0.55],
        [0, s.yt + s.crown],
        [-thw * 0.68, s.yt + s.crown * 0.55],
        [-thw * 0.94, s.yt - 0.04],
        [-(hw + thw) * 0.5, shY],
        [-hw * 0.99, s.yb + 0.06],
        [-hw * 0.88, s.yb]
      ];
      const vCoord = si / (secs.length - 1);
      for (let j = 0; j < ringCount; j++) {
        pos.push(ring[j][0], ring[j][1], s.z);
        uvs.push(j / ringCount, vCoord);
      }
    }

    for (let si = 0; si < secs.length - 1; si++) {
      const r0 = si * ringCount;
      const r1 = (si + 1) * ringCount;
      for (let j = 0; j < ringCount; j++) {
        const jn = (j + 1) % ringCount;
        const a = r0 + j;
        const b = r0 + jn;
        const c = r1 + j;
        const d = r1 + jn;
        idx.push(a, b, c, b, d, c);
      }
    }

    // Close rear (-Z) and front (+Z) caps
    const rearCenterIdx = pos.length / 3;
    const sBack = secs[0];
    pos.push(0, (sBack.yb + sBack.yt) * 0.5, sBack.z);
    uvs.push(0.5, 0);
    for (let j = 0; j < ringCount; j++) {
      idx.push(rearCenterIdx, (j + 1) % ringCount, j);
    }

    const frontCenterIdx = pos.length / 3;
    const sFront = secs[secs.length - 1];
    const lastR = (secs.length - 1) * ringCount;
    pos.push(0, (sFront.yb + sFront.yt) * 0.5, sFront.z);
    uvs.push(0.5, 1);
    for (let j = 0; j < ringCount; j++) {
      idx.push(frontCenterIdx, lastR + j, lastR + ((j + 1) % ringCount));
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  const bodyGeo = buildLoftedMesh(sections);
  const mainBody = new THREE.Mesh(bodyGeo, bodyMat);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  bodyGroup.add(mainBody);
  const extrudeW = W * 0.85;

  // 2) Tapered & Curved Upper Greenhouse / Cabin (realistic tumblehome narrower roof than beltline!)
  const exteriorCabin = new THREE.Group();
  const fastbackZ = (carDef.brand === 'audi' || carDef.brand === 'porsche') ? -L * 0.41 : -L * 0.35;
  const cabinSecs = [
    { z: fastbackZ,  w: 0.78, topW: 0.82, yb: trunkY - 0.02, yt: trunkY + 0.02, crown: 0.02 },
    { z: -L * 0.23,  w: 0.78, topW: 0.79, yb: 0.74, yt: 1.13, crown: 0.035 },
    { z: -L * 0.02,  w: 0.78, topW: 0.79, yb: 0.74, yt: 1.15, crown: 0.035 },
    { z: L * 0.19,   w: 0.80, topW: 0.82, yb: cowlY - 0.02, yt: cowlY + 0.03, crown: 0.02 }
  ];
  const cabinGlassGeo = buildLoftedMesh(cabinSecs);
  const cabinMesh = new THREE.Mesh(cabinGlassGeo, glassMat);
  cabinMesh.castShadow = true;
  exteriorCabin.add(cabinMesh);

  // Sculpted body-colored Roof & A/B/C Pillars aligned to tapered greenhouse
  const cabinW = W * 0.72;
  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(W * 0.62, 0.042, L * 0.23), bodyMat);
  roofCap.position.set(0, 1.168, -L * 0.12);
  const sharkFin = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 4), bodyMat);
  sharkFin.position.set(0, 1.23, -L * 0.21);
  sharkFin.rotation.x = -0.3;
  exteriorCabin.add(roofCap, sharkFin);

  const aLen = Math.hypot(L * 0.21, 0.41) * 0.90;
  const aTilt = -Math.atan2(L * 0.21, 0.41);
  const cLen = Math.hypot(L * 0.13, 0.39) * 0.90;
  const cTilt = Math.atan2(L * 0.13, 0.39);
  for (const sx of [-1, 1]) {
    // A-pillar (sloped inward & backward matching tumblehome)
    const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.038, aLen, 0.045), bodyMat);
    aPillar.position.set(sx * (W * 0.345), 0.94, L * 0.09);
    aPillar.rotation.x = aTilt;
    aPillar.rotation.z = sx * 0.14;
    // B-pillar
    const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.37, 0.07), darkMat);
    bPillar.position.set(sx * (W * 0.335), 0.93, -L * 0.09);
    bPillar.rotation.z = sx * 0.14;
    // C-pillar
    const cPillar = new THREE.Mesh(new THREE.BoxGeometry(0.04, cLen, 0.06), bodyMat);
    cPillar.position.set(sx * (W * 0.345), 0.93, -L * 0.29);
    cPillar.rotation.x = cTilt;
    cPillar.rotation.z = sx * 0.14;
    exteriorCabin.add(aPillar, bPillar, cPillar);
  }

  let policeRedMat = null;
  let policeBlueMat = null;
  let policeLight = null;
  if (visualMods.isPolice) {
    policeRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    policeBlueMat = new THREE.MeshBasicMaterial({ color: 0x1e3a8a });
    const barBase = new THREE.Mesh(new THREE.BoxGeometry(cabinW * 0.78, 0.06, 0.22), darkMat);
    barBase.position.set(0, 1.20, -L * 0.10);
    const redBeacon = new THREE.Mesh(new THREE.BoxGeometry(cabinW * 0.36, 0.09, 0.22), policeRedMat);
    redBeacon.position.set(-cabinW * 0.19, 1.24, -L * 0.10);
    const blueBeacon = new THREE.Mesh(new THREE.BoxGeometry(cabinW * 0.36, 0.09, 0.22), policeBlueMat);
    blueBeacon.position.set(cabinW * 0.19, 1.24, -L * 0.10);
    policeLight = new THREE.PointLight(0xef4444, 2.5, 28);
    policeLight.position.set(0, 1.65, -L * 0.10);
    // White police doors
    const whiteDoor = new THREE.Mesh(new THREE.BoxGeometry(extrudeW + 0.18, 0.26, L * 0.36), new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.3, clearcoat: 0.8 }));
    whiteDoor.position.set(0, 0.48, -L * 0.04);
    exteriorCabin.add(barBase, redBeacon, blueBeacon, policeLight);
    bodyGroup.add(whiteDoor);
  }

  bodyGroup.add(exteriorCabin);

  // Visible 3D Sport Bucket Seats inside the cabin (seen through tinted glass in 3rd-person view!)
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78, metalness: 0.1 });
  const seatAccentMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.5 });
  for (const sx of [-W * 0.17, W * 0.17]) {
    const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.10, 0.42), seatMat);
    seatBase.position.set(sx, 0.64, -0.02);
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.09), seatMat);
    seatBack.position.set(sx, 0.86, -0.20);
    seatBack.rotation.x = -0.18;
    const headRest = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.14, 0.07), seatAccentMat);
    headRest.position.set(sx, 1.06, -0.24);
    headRest.rotation.x = -0.15;
    exteriorCabin.add(seatBase, seatBack, headRest);
  }

  // Sculpted Wheel Arch Flares (fender flares) & Dark Inner Wheel Wells around all 4 wheels
  const archFlareGeo = new THREE.TorusGeometry(0.36, 0.036, 8, 16, Math.PI);
  archFlareGeo.rotateY(Math.PI / 2);
  const wheelWellGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.26, 14, 1, false, 0, Math.PI);
  wheelWellGeo.rotateZ(Math.PI / 2);
  const wellMat = new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.95, side: THREE.DoubleSide });
  for (const wz of [L * 0.31, -L * 0.31]) {
    for (const sx of [-1, 1]) {
      const flare = new THREE.Mesh(archFlareGeo, bodyMat);
      flare.position.set(sx * (W * 0.475), 0.29, wz);
      const well = new THREE.Mesh(wheelWellGeo, wellMat);
      well.position.set(sx * (W * 0.42), 0.29, wz);
      bodyGroup.add(flare, well);
    }
  }

  // Sculpted Hood Power Bulges + Side Character Crease Lines
  const hoodMidY = (cowlY + noseY) * 0.54;
  for (const sx of [-0.26, 0.26]) {
    const hoodCrease = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.022, L * 0.30), bodyMat);
    hoodCrease.position.set(sx, hoodMidY + 0.02, L * 0.29);
    hoodCrease.rotation.x = Math.atan2(cowlY - noseY, L * 0.36);
    bodyGroup.add(hoodCrease);
  }
  for (const sx of [-1, 1]) {
    const charLine = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.025, L * 0.52), bodyMat);
    charLine.position.set(sx * (baseHW * 0.96), 0.56, -L * 0.02);
    bodyGroup.add(charLine);
  }

  // Windshield wipers resting flush at bottom of windshield
  const wipers = [];
  for (const wx of [-0.24, 0.22]) {
    const wiperPivot = new THREE.Group();
    wiperPivot.position.set(wx - 0.16, 0.77, L * 0.17);
    const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.018, 0.025), darkMat);
    wiper.position.set(0.16, 0, 0);
    wiper.rotation.y = 0.06;
    wiper.rotation.z = -0.05;
    wiperPivot.add(wiper);
    bodyGroup.add(wiperPivot);
    wipers.push(wiperPivot);
  }

  // Dynamic Procedural Wear Overlay (Dirt, Mud Splatter & Paint Scratches directly on chassis!)
  const wearCanvas = document.createElement('canvas');
  wearCanvas.width = 256;
  wearCanvas.height = 256;
  const wearCtx = wearCanvas.getContext('2d');
  const wearTex = new THREE.CanvasTexture(wearCanvas);
  const wearMat = new THREE.MeshStandardMaterial({
    map: wearTex,
    transparent: true,
    roughness: 0.92,
    metalness: 0.12,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3
  });

  // Hood, Roof, Lower Side Doors, and Bumpers receive visible dirt & scratches
  const hoodWear = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.72, L * 0.30), wearMat);
  hoodWear.rotation.x = -Math.PI / 2 + Math.atan2(cowlY - noseY, L * 0.36);
  hoodWear.position.set(0, hoodMidY + 0.036, L * 0.29);
  const roofWear = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.58, L * 0.22), wearMat);
  roofWear.rotation.x = -Math.PI / 2;
  roofWear.position.set(0, 1.192, -L * 0.12);
  const frontWear = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.68, 0.12), wearMat);
  frontWear.position.set(0, 0.27, L / 2 + 0.045);
  const rearWear = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.72, 0.22), wearMat);
  rearWear.rotation.y = Math.PI;
  rearWear.position.set(0, 0.44, -L / 2 - 0.065);
  bodyGroup.add(hoodWear, roofWear, frontWear, rearWear);

  for (const sx of [-1, 1]) {
    const sideWear = new THREE.Mesh(new THREE.PlaneGeometry(L * 0.68, 0.36), wearMat);
    sideWear.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    sideWear.position.set(sx * (baseHW * 0.96 + 0.008), 0.42, -L * 0.02);
    bodyGroup.add(sideWear);
  }

  // Small realistic exterior details aligned to sculpted body
  const hoodVent = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.025, 0.22), darkMat);
  hoodVent.position.set(0, hoodMidY + 0.028, L * 0.28);
  hoodVent.rotation.x = Math.atan2(cowlY - noseY, L * 0.36);
  bodyGroup.add(hoodVent);

  const lowerIntake = new THREE.Mesh(new THREE.BoxGeometry(W * 0.56, 0.09, 0.05), darkMat);
  lowerIntake.position.set(0, 0.26, L / 2 + 0.04);
  bodyGroup.add(lowerIntake);

  const fuelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 12), darkMat);
  fuelCap.rotation.z = Math.PI / 2;
  fuelCap.position.set(baseHW * 0.99, 0.60, -L * 0.28);
  bodyGroup.add(fuelCap);

  for (const sx of [-1, 1]) {
    const sideVent = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.12, 0.06), darkMat);
    sideVent.position.set(sx * (baseHW * 0.97), 0.48, L * 0.18);
    const doorSeam = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.36, 0.015), darkMat);
    doorSeam.position.set(sx * (baseHW * 0.96), 0.46, -L * 0.12);
    bodyGroup.add(sideVent, doorSeam);
  }

  for (const sx of [-1, 1]) {
    // Side skirts & door handles
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.08, L * 0.52), darkMat);
    skirt.position.set(sx * (baseHW * 0.93), 0.22, 0);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.032, 0.16), chromeMat);
    handle.position.set(sx * (baseHW * 0.96), 0.55, -0.05);
    bodyGroup.add(skirt, handle);

    // Rounded Side Mirrors with stalks
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.045), darkMat);
    stalk.position.set(sx * (baseHW * 0.93), 0.77, L * 0.12);
    const mirror = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), bodyMat);
    mirror.scale.set(1.2, 0.75, 0.9);
    mirror.position.set(sx * (baseHW * 1.07), 0.79, L * 0.11);
    bodyGroup.add(stalk, mirror);

    // Quad / Dual Chrome Exhaust Tips
    for (const exOff of [0.28, 0.41]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 12), chromeMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(sx * exOff, 0.23, -L / 2 - 0.05);
      bodyGroup.add(pipe);
    }
  }

  // Ukrainian License Plates with player's nickname on BOTH rear & front bumpers!
  const plateMat = new THREE.MeshBasicMaterial({ map: plateTex, side: THREE.DoubleSide });
  const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.13), plateMat);
  rearPlate.position.set(0, 0.44, -L / 2 - 0.068);
  rearPlate.rotation.y = Math.PI;
  const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.50, 0.12), plateMat);
  frontPlate.position.set(0, 0.25, L / 2 + 0.048);
  bodyGroup.add(rearPlate, frontPlate);

  // Real 3D Headlight SpotLight casting light on the asphalt ahead + brake taillight PointLight
  const headLightSpot = new THREE.SpotLight(0xfef9c3, 2.2, 72, Math.PI / 4.5, 0.5, 1.1);
  headLightSpot.position.set(0, 0.65, L / 2);
  const headTarget = new THREE.Object3D();
  headTarget.position.set(0, 0.0, L / 2 + 22);
  bodyGroup.add(headLightSpot, headTarget);
  headLightSpot.target = headTarget;

  const brakeGlowLight = new THREE.PointLight(0xff1e42, 0, 7.5);
  brakeGlowLight.position.set(0, 0.55, -L / 2 - 0.25);
  bodyGroup.add(brakeGlowLight);

  // Front splitter fitted cleanly to tapered front nose
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.05, 0.26), darkMat);
  splitter.position.set(0, 0.20, L / 2 + 0.01);
  bodyGroup.add(splitter);

  // Rear diffuser with aerodynamic vertical fins
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, 0.12, 0.24), darkMat);
  diffuser.position.set(0, 0.24, -L / 2 + 0.02);
  bodyGroup.add(diffuser);
  for (const fx of [-0.36, -0.14, 0.14, 0.36]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.12, 0.22), darkMat);
    fin.position.set(fx, 0.24, -L / 2 - 0.04);
    bodyGroup.add(fin);
  }

  // Detailed 1st-Person Cockpit Interior (A-pillars, dashboard, LIVE analog+digital cluster, console, mirror, sport wheel)
  const cockpitGroup = new THREE.Group();
  const dashMat = new THREE.MeshStandardMaterial({ color: 0x131822, roughness: 0.72, metalness: 0.22 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.82, metalness: 0.1 });

  // Live 2D CanvasTexture for 3D Instrument Cluster inside the car
  const dashCanvas = document.createElement('canvas');
  dashCanvas.width = 512;
  dashCanvas.height = 176;
  const dashCtx = dashCanvas.getContext('2d');
  const dashTexture = new THREE.CanvasTexture(dashCanvas);
  const screenMat = new THREE.MeshBasicMaterial({ map: dashTexture });

  const accentCol = carDef.brand === 'bmw' ? 0x3b82f6 : (carDef.brand === 'mercedes' ? 0xe2e8f0 : 0xff2e63);
  const badgeMat = new THREE.MeshBasicMaterial({ color: accentCol });

  // Dashboard (торпедо)
  const dash = new THREE.Mesh(new THREE.BoxGeometry(W * 0.84, 0.22, 0.54), dashMat);
  dash.position.set(0, 0.73, 0.66);
  cockpitGroup.add(dash);

  // Center Console + Gear Shifter Lever + Handbrake + Ambient Strip
  const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.78), leatherMat);
  consoleBox.position.set(0.26, 0.60, 0.34);
  const shifterStick = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.14, 8), chromeMat);
  shifterStick.position.set(0.26, 0.74, 0.34);
  const shifterKnob = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), darkMat);
  shifterKnob.position.set(0.26, 0.81, 0.34);
  const handbrakeLever = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.03, 0.16), darkMat);
  handbrakeLever.position.set(0.18, 0.71, 0.18);
  handbrakeLever.rotation.x = 0.28;
  const ambientStrip = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.012, 0.02), badgeMat);
  ambientStrip.position.set(0, 0.825, 0.40);
  const hazardBtn = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.022, 0.02), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  hazardBtn.position.set(0.28, 0.84, 0.40);
  cockpitGroup.add(consoleBox, shifterStick, shifterKnob, handbrakeLever, ambientStrip, hazardBtn);

  // Sun visors at very top corners of windshield (keep windshield view 100% crystal clear!)
  for (const sx of [-1, 1]) {
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.03), darkMat);
    visor.position.set(sx * 0.24, 1.38, 0.33);
    visor.rotation.x = 0.2;
    cockpitGroup.add(visor);
  }

  // Digital/Analog Gauge Cluster behind wheel (raised cleanly above steering wheel hub!)
  const gaugeHood = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.20, 0.14), dashMat);
  gaugeHood.position.set(0, 0.94, 0.58);
  const gaugeScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.17), screenMat);
  gaugeScreen.position.set(0, 0.94, 0.505);
  gaugeScreen.rotation.y = Math.PI;
  cockpitGroup.add(gaugeHood, gaugeScreen);

  // Center Infotainment Display (Navigation / Telemetry look)
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.03), darkMat);
  bezel.position.set(0.42, 0.90, 0.56);
  bezel.rotation.y = Math.PI + 0.18;
  const centerScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.29, 0.13),
    new THREE.MeshBasicMaterial({ color: 0x0f172a })
  );
  centerScreen.position.set(0.415, 0.90, 0.542);
  centerScreen.rotation.y = Math.PI + 0.18;
  const navStripe = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.02),
    new THREE.MeshBasicMaterial({ color: accentCol })
  );
  navStripe.position.set(0.413, 0.94, 0.541);
  navStripe.rotation.y = Math.PI + 0.18;
  cockpitGroup.add(bezel, centerScreen, navStripe);

  // Rearview Mirror tucked neatly at the very top of the windshield
  const mirrorMount = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.05, 0.03), darkMat);
  mirrorMount.position.set(0, 1.39, 0.34);
  const innerMirror = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.045, 0.025), darkMat);
  innerMirror.position.set(0, 1.35, 0.32);
  cockpitGroup.add(mirrorMount, innerMirror);

  // Left & Right A-Pillars & Interior Door Trims
  for (const sx of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.68, 0.08), dashMat);
    pillar.position.set(sx * (W * 0.38), 1.07, 0.44);
    pillar.rotation.x = 0.58;
    pillar.rotation.z = sx * 0.12;
    const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.9), leatherMat);
    doorTrim.position.set(sx * (W * 0.41), 0.66, 0.25);
    cockpitGroup.add(pillar, doorTrim);
  }

  // Sport Steering Wheel (lowered slightly so gauges above it are 100% unobstructed!)
  const cockpitWheel = new THREE.Group();
  cockpitWheel.position.set(0, 0.81, 0.34);
  cockpitWheel.rotation.x = -0.32;

  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.022, 10, 26), darkMat);
  const topMarker = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.045, 0.048), badgeMat);
  topMarker.position.set(0, 0.165, 0);
  const spokeL = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.03, 0.02), chromeMat);
  spokeL.position.set(-0.072, 0, 0);
  const spokeR = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.03, 0.02), chromeMat);
  spokeR.position.set(0.072, 0, 0);
  const spokeB = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.145, 0.02), chromeMat);
  spokeB.position.set(0, -0.072, 0);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.038, 16), darkMat);
  hub.rotation.x = Math.PI / 2;
  const hubBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.042, 14), badgeMat);
  hubBadge.rotation.x = Math.PI / 2;

  cockpitWheel.add(wheelRim, topMarker, spokeL, spokeR, spokeB, hub, hubBadge);
  cockpitGroup.add(cockpitWheel);

  cockpitGroup.visible = false;
  bodyGroup.add(cockpitGroup);

  // Racing Livery stripes if skinId === 'racing_livery' or 'neon_cyber' (mounted cleanly on hood & roof!)
  if (skinId === 'racing_livery' || skinId === 'neon_cyber') {
    const stripeCol = skinId === 'neon_cyber' ? 0x08d9d6 : (carDef.brand === 'bmw' ? 0x38bdf8 : 0xff2e63);
    const stripeMat = new THREE.MeshStandardMaterial({
      color: stripeCol,
      emissive: skinId === 'neon_cyber' ? new THREE.Color(stripeCol) : new THREE.Color(0x000000),
      emissiveIntensity: 0.85
    });
    for (const sx of [-0.14, 0.14]) {
      const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, L * 0.34), stripeMat);
      hoodStripe.position.set(sx, 0.72, L * 0.29);
      hoodStripe.rotation.x = 0.09;
      const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, L * 0.24), stripeMat);
      roofStripe.position.set(sx, 1.165, -L * 0.14);
      bodyGroup.add(hoodStripe, roofStripe);
    }
  }

  // Brand-specific front grilles & recessed multi-part LED headlights (+Z is front, attached to bodyGroup!)
  const frontZ = L / 2 + 0.04;
  const lightY = noseY - 0.12;
  const grilleY = noseY - 0.14;
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef9c3, emissiveIntensity: 1.9 });
  const housingMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.7, roughness: 0.25 });

  const drlColor = carDef.id === 'bmw_m5' ? 0xfacc15 : 0xe0f2fe;
  function addHeadlight(xPos, yPos, wSize, hSize) {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(wSize + 0.03, hSize + 0.03, 0.05), housingMat);
    housing.position.set(xPos, yPos, frontZ - 0.01);
    for (const lxOff of [-wSize * 0.22, wSize * 0.22]) {
      const proj = new THREE.Mesh(new THREE.CylinderGeometry(hSize * 0.30, hSize * 0.30, 0.04, 12), headMat);
      proj.rotation.x = Math.PI / 2;
      proj.position.set(xPos + lxOff, yPos + 0.004, frontZ + 0.008);
      bodyGroup.add(proj);
    }
    const drl = new THREE.Mesh(new THREE.BoxGeometry(wSize * 0.94, 0.022, 0.045), new THREE.MeshBasicMaterial({ color: drlColor }));
    drl.position.set(xPos, yPos - hSize * 0.35, frontZ + 0.012);
    const cover = new THREE.Mesh(new THREE.BoxGeometry(wSize + 0.015, hSize + 0.015, 0.012), glassMat);
    cover.position.set(xPos, yPos, frontZ + 0.024);
    bodyGroup.add(housing, drl, cover);
  }

  if (carDef.brand === 'bmw') {
    const trimMat = carDef.id === 'bmw_m5'
      ? new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.2 })
      : chromeMat;
    const kidneyL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.05), darkMat);
    kidneyL.position.set(-0.17, grilleY, frontZ);
    const kidneyR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.05), darkMat);
    kidneyR.position.set(0.17, grilleY, frontZ);
    const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.035), trimMat);
    rimL.position.set(-0.17, grilleY, frontZ - 0.008);
    const rimR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.035), trimMat);
    rimR.position.set(0.17, grilleY, frontZ - 0.008);
    bodyGroup.add(rimL, rimR, kidneyL, kidneyR);

    for (const sx of [-1, 1]) {
      addHeadlight(sx * (W * 0.27), lightY, 0.28, 0.10);
    }
  } else if (carDef.brand === 'porsche') {
    const intake = new THREE.Mesh(new THREE.BoxGeometry(W * 0.56, 0.12, 0.045), darkMat);
    intake.position.set(0, 0.28, frontZ);
    bodyGroup.add(intake);
    for (const sx of [-1, 1]) {
      const roundRing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.045, 16), housingMat);
      roundRing.rotation.x = Math.PI / 2;
      roundRing.position.set(sx * (W * 0.26), noseY - 0.06, frontZ - 0.008);
      const roundLens = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 16), headMat);
      roundLens.rotation.x = Math.PI / 2;
      roundLens.position.set(sx * (W * 0.26), noseY - 0.06, frontZ + 0.008);
      bodyGroup.add(roundRing, roundLens);
    }
  } else if (carDef.brand === 'nissan_gtr') {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.05), darkMat);
    grille.position.set(0, grilleY - 0.02, frontZ);
    const nismoTrim = new THREE.Mesh(new THREE.BoxGeometry(W * 0.89, 0.026, 0.04), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    nismoTrim.position.set(0, 0.21, frontZ + 0.09);
    bodyGroup.add(grille, nismoTrim);
    for (const sx of [-1, 1]) {
      addHeadlight(sx * (W * 0.27), lightY + 0.02, 0.28, 0.10);
    }
  } else if (carDef.brand === 'lambo') {
    for (const sx of [-1, 1]) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.045), darkMat);
      vent.position.set(sx * (W * 0.20), 0.26, frontZ);
      bodyGroup.add(vent);
      addHeadlight(sx * (W * 0.25), noseY - 0.07, 0.28, 0.075);
    }
  } else if (carDef.brand === 'muscle') {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.18, 0.05), darkMat);
    grille.position.set(0, grilleY, frontZ);
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.58), darkMat);
    scoop.position.set(0, hoodMidY + 0.06, L * 0.25);
    const scoopIntake = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.05, 0.04), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    scoopIntake.position.set(0, hoodMidY + 0.06, L * 0.25 + 0.30);
    bodyGroup.add(grille, scoop, scoopIntake);
    for (const sx of [-1, 1]) {
      for (const offset of [0.20, 0.31]) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 14), headMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(sx * (W * offset), grilleY, frontZ + 0.012);
        bodyGroup.add(ring);
      }
    }
  } else if (carDef.brand === 'rx7') {
    const smile = new THREE.Mesh(new THREE.BoxGeometry(W * 0.54, 0.13, 0.05), darkMat);
    smile.position.set(0, 0.29, frontZ);
    bodyGroup.add(smile);
    for (const sx of [-1, 1]) {
      addHeadlight(sx * (W * 0.26), lightY + 0.02, 0.24, 0.09);
    }
  } else if (carDef.brand === 'mercedes') {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.20, 0.05), darkMat);
    grille.position.set(0, grilleY, frontZ);
    bodyGroup.add(grille);
    for (let x = -0.30; x <= 0.30; x += 0.10) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.18, 0.06), chromeMat);
      slat.position.set(x, grilleY, frontZ);
      bodyGroup.add(slat);
    }
    const star = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 12), chromeMat);
    star.rotation.x = Math.PI / 2;
    star.position.set(0, grilleY + 0.01, frontZ + 0.01);
    bodyGroup.add(star);

    for (const sx of [-1, 1]) {
      addHeadlight(sx * (W * 0.27), lightY, 0.26, 0.11);
    }
  } else if (carDef.brand === 'audi') {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.20, 0.05), darkMat);
    grille.position.set(0, grilleY, frontZ);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.24, 0.035), chromeMat);
    frame.position.set(0, grilleY, frontZ - 0.008);
    bodyGroup.add(frame, grille);

    for (const sx of [-1, 1]) {
      addHeadlight(sx * (W * 0.27), lightY, 0.30, 0.09);
    }
  } else {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.15, 0.05), darkMat);
    grille.position.set(0, grilleY, frontZ);
    bodyGroup.add(grille);
    for (const sx of [-1, 1]) {
      addHeadlight(sx * (W * 0.27), lightY, 0.28, 0.095);
    }
  }

  // Taillights (glow brighter on brake/drift, fitted cleanly to tapered rear!)
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0xff1e42, emissiveIntensity: 0.7 });
  const tailZ = -L / 2 - 0.062;
  const taillights = [];
  if (carDef.brand === 'audi' || carDef.brand === 'muscle' || carDef.brand === 'rx7') {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.74, 0.08, 0.05), tailMat);
    bar.position.set(0, 0.56, tailZ);
    bodyGroup.add(bar);
    taillights.push(bar);
  } else if (carDef.brand === 'nissan_gtr') {
    for (const sx of [-1, 1]) {
      for (const txOff of [0.18, 0.30]) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.05, 16), tailMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(sx * (W * txOff), 0.56, tailZ);
        bodyGroup.add(ring);
        taillights.push(ring);
      }
    }
  } else {
    for (const sx of [-1, 1]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.095, 0.05), tailMat);
      tl.position.set(sx * (W * 0.25), 0.56, tailZ);
      bodyGroup.add(tl);
      taillights.push(tl);
    }
  }

  // Spoiler (standard lip, GT3 RS swan-neck wing, or big GT Wing, attached to bodyGroup!)
  if (visualMods.gt_wing || carDef.brand === 'porsche') {
    const pylonL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.18), darkMat);
    pylonL.position.set(-W * 0.25, 0.96, -L / 2 + 0.25);
    const pylonR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.18), darkMat);
    pylonR.position.set(W * 0.25, 0.96, -L / 2 + 0.25);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(W * 1.08, 0.06, 0.34), darkMat);
    wing.position.set(0, 1.15, -L / 2 + 0.2);
    bodyGroup.add(pylonL, pylonR, wing);
  } else {
    const lip = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.07, 0.18), darkMat);
    lip.position.set(0, 0.81, -L / 2 + 0.12);
    bodyGroup.add(lip);
  }

  // Underglow neon
  let underglowMesh = null;
  if (visualMods.underglow) {
    const ugMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide
    });
    underglowMesh = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.9, L + 0.8), ugMat);
    underglowMesh.rotation.x = -Math.PI / 2;
    underglowMesh.position.y = 0.06;
    group.add(underglowMesh);
  }

  // 4 Realistic Rounded-Shoulder Tires + Deep-Dish Y-Spoke Alloy Wheels + Brake Discs & Calipers
  const wheelGeo = new THREE.CylinderGeometry(0.355, 0.355, 0.24, 24);
  wheelGeo.rotateZ(Math.PI / 2);
  const shoulderGeo = new THREE.TorusGeometry(0.315, 0.048, 8, 24);
  shoulderGeo.rotateY(Math.PI / 2);
  const rimBarrelGeo = new THREE.CylinderGeometry(0.245, 0.245, 0.25, 22);
  rimBarrelGeo.rotateZ(Math.PI / 2);
  const chromeLipGeo = new THREE.TorusGeometry(0.24, 0.016, 8, 22);
  chromeLipGeo.rotateY(Math.PI / 2);
  const discGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.05, 18);
  discGeo.rotateZ(Math.PI / 2);

  const wheels = [];
  const brakeDiscMats = [];
  const wheelPositions = [
    { x: -W * 0.46, z: L * 0.31, front: true },
    { x: W * 0.46, z: L * 0.31, front: true },
    { x: -W * 0.46, z: -L * 0.31, front: false },
    { x: W * 0.46, z: -L * 0.31, front: false }
  ];

  for (const wp of wheelPositions) {
    const pivot = new THREE.Group();
    pivot.position.set(wp.x, 0.36, wp.z);

    const tireGroup = new THREE.Group();
    const tire = new THREE.Mesh(wheelGeo, tireMat);
    const sideSign = wp.x > 0 ? 1 : -1;
    const shoulder = new THREE.Mesh(shoulderGeo, tireMat);
    shoulder.position.x = sideSign * 0.095;
    const rimInner = new THREE.Mesh(rimBarrelGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 }));
    const rimLip = new THREE.Mesh(chromeLipGeo, chromeMat);
    rimLip.position.x = sideSign * 0.128;
    tire.castShadow = true;
    tireGroup.add(tire, shoulder, rimInner, rimLip);

    // 10-Spoke Y-pattern Sport Alloy Spokes + Center Lug Cap
    for (let sp = 0; sp < 5; sp++) {
      const baseAng = (sp / 5) * Math.PI * 2;
      for (const sOff of [-0.15, 0.15]) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.23, 0.028), chromeMat);
        const a = baseAng + sOff;
        spoke.position.set(sideSign * 0.122, Math.cos(a) * 0.12, Math.sin(a) * 0.12);
        spoke.rotation.x = -a;
        tireGroup.add(spoke);
      }
    }
    const centerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.032, 14), badgeMat);
    centerCap.rotation.z = Math.PI / 2;
    centerCap.position.x = sideSign * 0.132;
    tireGroup.add(centerCap);

    // Glowing Brake disc & red caliper (stationary inside pivot)
    const discMat = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      metalness: 0.9,
      roughness: 0.25,
      emissive: 0xff4500,
      emissiveIntensity: 0
    });
    brakeDiscMats.push(discMat);
    const disc = new THREE.Mesh(discGeo, discMat);
    const caliper = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.16, 0.11),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
    );
    caliper.position.set(sideSign * 0.06, 0.08, 0.12);

    pivot.add(tireGroup, disc, caliper);
    group.add(pivot);
    wheels.push({ pivot, tire: tireGroup, front: wp.front });
  }

  // Nitro / Backfire exhaust flames + red tow hook ring on rear bumper
  const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 });
  const flameGeo = new THREE.ConeGeometry(0.14, 0.9, 8);
  flameGeo.rotateX(-Math.PI / 2);
  const flameL = new THREE.Mesh(flameGeo, flameMat);
  flameL.position.set(-0.42, 0.32, -L / 2 - 0.42);
  flameL.visible = false;
  const flameR = new THREE.Mesh(flameGeo, flameMat);
  flameR.position.set(0.42, 0.32, -L / 2 - 0.42);
  flameR.visible = false;
  const towHook = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 14), new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.6 }));
  towHook.position.set(-W * 0.34, 0.23, -L / 2 - 0.12);
  bodyGroup.add(flameL, flameR, towHook);

  // Turn Signal Lamps (3D front & rear amber lights; +X is Left when facing +Z)
  const leftBlinkerMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0xf59e0b, emissiveIntensity: 0 });
  const rightBlinkerMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0xf59e0b, emissiveIntensity: 0 });

  for (const zPos of [frontZ, tailZ]) {
    const lb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), leftBlinkerMat);
    lb.position.set(W * 0.45, 0.56, zPos);
    const rb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), rightBlinkerMat);
    rb.position.set(-W * 0.45, 0.56, zPos);
    bodyGroup.add(lb, rb);
  }

  group.userData = {
    bodyGroup,
    bodyMat,
    baseClearcoat: clearcoat,
    baseRoughness: roughness,
    tireMat,
    wheels,
    brakeDiscMats,
    wipers,
    taillights,
    tailMat,
    brakeGlowLight,
    headMat,
    headLightSpot,
    flames: [flameL, flameR],
    flameMat,
    underglowMesh,
    cockpitWheel,
    exteriorCabin,
    cockpitGroup,
    wearCtx,
    wearTex,
    lastWearKey: '',
    dashCtx,
    dashTexture,
    leftBlinkerMat,
    rightBlinkerMat,
    policeRedMat,
    policeBlueMat,
    policeLight
  };

  return group;
};

window.update3DCarWear = function (carMesh, dirtRatio = 0, scratchRatio = 0, mapId = 'city_highway') {
  if (!carMesh || !carMesh.userData) return;
  const ud = carMesh.userData;
  const d = Math.max(0, Math.min(1, dirtRatio || 0));
  const s = Math.max(0, Math.min(1, scratchRatio || 0));

  // Dull car paint clearcoat & darken tires smoothly with mud/snow/dust
  if (ud.bodyMat) {
    ud.bodyMat.clearcoat = ud.baseClearcoat * (1 - d * 0.85 - s * 0.25);
    ud.bodyMat.roughness = Math.min(0.88, ud.baseRoughness + d * 0.48 + s * 0.16);
  }
  if (ud.tireMat) {
    const cleanTire = new window.THREE.Color(0x111827);
    const mudTire = new window.THREE.Color(mapId === 'ice' ? 0x64748b : (mapId === 'canyon' ? 0x5c3a21 : 0x3b2f24));
    ud.tireMat.color.copy(cleanTire).lerp(mudTire, d * 0.88);
  }

  // Deterministic redraw every ~4% change so splatters & scratches stay crisp with zero flicker
  const key = `${Math.round(d * 25)}_${Math.round(s * 25)}_${mapId}`;
  if (ud.lastWearKey === key || !ud.wearCtx) return;
  ud.lastWearKey = key;

  const ctx = ud.wearCtx;
  ctx.clearRect(0, 0, 256, 256);

  function seeded(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  // 1) Mud / Dust / Road-salt splatters concentrated along lower flanks, wheel arches & corners
  const splatCount = Math.floor(d * 180);
  const isIce = mapId === 'ice';
  const isCanyon = mapId === 'canyon';
  for (let i = 0; i < splatCount; i++) {
    const px = seeded(i * 3 + 1) * 256;
    // Bias splashes lower on the canvas for side panels and edges
    const py = 256 - Math.pow(seeded(i * 3 + 2), 1.35) * 240;
    const rad = 2.5 + seeded(i * 3 + 3) * (8 + d * 10);
    if (isIce) {
      ctx.fillStyle = `rgba(226, 232, 240, ${0.28 + d * 0.38})`;
    } else if (isCanyon) {
      ctx.fillStyle = `rgba(146, 64, 14, ${0.32 + d * 0.45})`;
    } else {
      ctx.fillStyle = i % 3 === 0 ? `rgba(68, 45, 25, ${0.38 + d * 0.45})` : `rgba(92, 68, 42, ${0.3 + d * 0.42})`;
    }
    ctx.beginPath();
    ctx.ellipse(px, py, rad * (0.8 + seeded(i) * 0.9), rad * 0.65, seeded(i * 7) * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2) Scratches & collision scrapes (bright metallic silver & dark primer gouges)
  const scratchCount = Math.floor(s * 55);
  for (let i = 0; i < scratchCount; i++) {
    const x1 = seeded(i * 11 + 500) * 220 + 18;
    const y1 = seeded(i * 11 + 501) * 210 + 22;
    const len = 14 + seeded(i * 11 + 502) * 34;
    const ang = (seeded(i * 11 + 503) - 0.5) * 0.55;
    const x2 = x1 + Math.cos(ang) * len;
    const y2 = y1 + Math.sin(ang) * len;

    // Dark primer groove + shiny metal highlight right next to it
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x1, y1 + 1.2);
    ctx.lineTo(x2, y2 + 1.2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(226, 232, 240, 0.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo((x1 + x2) / 2, (y1 + y2) / 2 + (seeded(i) - 0.5) * 4);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ud.wearTex.needsUpdate = true;
};

window.update3DCarDashboard = function (carMesh, st) {
  const ud = carMesh.userData;
  if (!ud || !ud.dashCtx) return;
  const ctx = ud.dashCtx;
  const w = 512;
  const h = 176;

  ctx.fillStyle = '#060911';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  function drawGaugeDial(cx, cy, r, pct, redFrom, label, valueText) {
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 2.25);
    ctx.stroke();

    // Redline arc
    if (redFrom < 1) {
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI * (0.75 + 1.5 * redFrom), Math.PI * 2.25);
      ctx.stroke();
    }

    // Active sweep
    const clampPct = Math.max(0, Math.min(1, pct));
    ctx.strokeStyle = clampPct > redFrom ? '#ef4444' : '#08d9d6';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * clampPct));
    ctx.stroke();

    // Needle
    const ang = Math.PI * (0.75 + 1.5 * clampPct);
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(ang) * (r - 6), cy + Math.sin(ang) * (r - 6));
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(valueText, cx, cy + 10);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(label, cx, cy + 32);
  }

  // Left: Analog+Digital Speedometer (0-280 km/h)
  drawGaugeDial(96, 98, 60, st.speedKmh / 280, 1.0, 'КМ/ГОД', `${st.speedKmh}`);

  // Right: Analog+Digital Tachometer (0-8000 RPM)
  drawGaugeDial(416, 98, 60, st.rpm / 8000, 0.82, 'ОБ/ХВ', `${Math.round(st.rpm / 100) / 10}`);

  // Center Blinkers
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = st.leftBlink ? '#22c55e' : '#1e293b';
  ctx.fillText('◀', 195, 42);
  ctx.fillStyle = st.rightBlink ? '#22c55e' : '#1e293b';
  ctx.fillText('▶', 317, 42);

  // Engine status
  ctx.font = 'bold 15px sans-serif';
  if (!st.engineOn) {
    ctx.fillStyle = '#ef4444';
    ctx.fillText(st.stalled ? 'ЗАГЛОХ!' : 'МОТОР ВИМК', 256, 38);
  } else {
    ctx.fillStyle = '#4ade80';
    ctx.fillText('МОТОР ОК', 256, 38);
  }

  // Center Gear
  ctx.fillStyle = '#08d9d6';
  ctx.font = 'bold 64px sans-serif';
  ctx.fillText(st.gearLabel, 256, 118);

  // Clutch pill or Odometer
  if (st.clutch) {
    ctx.fillStyle = '#a855f7';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('ЗЧЕПЛЕННЯ', 256, 152);
  } else if (st.kmText) {
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(st.kmText, 256, 154);
  }
  ctx.textAlign = 'left';

  ud.dashTexture.needsUpdate = true;
};
