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
window.BLENDER_CAR_TEMPLATES = {};
const _blenderCarRequested = {};

window.preloadBlenderCars = function (priorityId = null) {
  const THREE = window.THREE;
  if (!THREE || !THREE.GLTFLoader) return;
  const loader = new THREE.GLTFLoader();
  const ordered = [];
  if (priorityId) {
    const p = window.CARS.find((c) => c.id === priorityId);
    if (p) ordered.push(p);
  }
  for (const c of window.CARS) {
    if (!priorityId || c.id !== priorityId) ordered.push(c);
  }
  for (const car of ordered) {
    if (window.BLENDER_CAR_TEMPLATES[car.id] || _blenderCarRequested[car.id]) continue;
    _blenderCarRequested[car.id] = true;
    loader.load(
      `assets/models/car_${car.id}.glb?v=47`,
      (gltf) => {
        window.BLENDER_CAR_TEMPLATES[car.id] = gltf.scene;
        if (typeof window.onBlenderModelReady === 'function') {
          window.onBlenderModelReady('car', car.id);
        }
      },
      undefined,
      () => {
        _blenderCarRequested[car.id] = false;
      }
    );
  }
};

// Build detailed 3D car mesh in Three.js (+Z is forward, +Y is up) — uses sculpted Blender 5.3.1 GLB when ready!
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

  const halfL = L / 2;
  const baseHW = W * 0.49;
  const isSuper = carDef.brand === 'lambo' || carDef.brand === 'hyper';
  const isPorsche = carDef.brand === 'porsche';
  const isMuscle = carDef.brand === 'muscle';
  const noseY = isSuper ? 0.48 : (isPorsche ? 0.50 : (isMuscle ? 0.62 : 0.55));
  const cowlY = isSuper ? 0.68 : (isPorsche ? 0.69 : 0.74);
  const trunkY = isSuper ? 0.75 : 0.73;
  const frontNoseScale = isSuper ? 0.78 : (isMuscle ? 0.88 : 0.82);
  const hoodZStart = L * 0.16;
  const hoodZEnd = halfL - 0.10;
  const hoodSpan = hoodZEnd - hoodZStart;
  const hoodMidZ = (hoodZStart + hoodZEnd) * 0.5;
  const hoodMidY = (cowlY + noseY) * 0.5;
  const hoodTilt = Math.atan2(cowlY - noseY, hoodSpan);
  const roofHalfW = baseHW * 0.78 * 0.79 * 0.94;
  const frontHalfW = baseHW * frontNoseScale;
  const rearHalfW = baseHW * 0.84;

  // Shared 1st-Person Cockpit Interior, Wear Canvas, Plates & Lighting
  const gapMat = new THREE.MeshBasicMaterial({ color: 0x05070a });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0xff1e42, emissiveIntensity: 0.7 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: carDef.id === 'bmw_m5' ? 0xfacc15 : 0xfef9c3, emissiveIntensity: 1.9 });
  const leftBlinkerMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0xf59e0b, emissiveIntensity: 0 });
  const rightBlinkerMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0xf59e0b, emissiveIntensity: 0 });
  const accentCol = carDef.brand === 'bmw' ? 0x3b82f6 : (carDef.brand === 'mercedes' ? 0xe2e8f0 : 0xff2e63);
  const badgeMat = new THREE.MeshBasicMaterial({ color: accentCol });

  // Windshield wipers resting flush at bottom of windshield
  const wipers = [];
  for (const wx of [-0.22, 0.20]) {
    const wiperPivot = new THREE.Group();
    wiperPivot.position.set(wx - 0.14, cowlY + 0.035, L * 0.165);
    const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.016, 0.022), darkMat);
    wiper.position.set(0.14, 0, 0);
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
    polygonOffsetFactor: -4
  });
  const wheelbaseMidLen = Math.max(1.4, L * 0.62 - 0.78);
  const hoodWear = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.44, hoodSpan * 0.80), wearMat);
  hoodWear.rotation.x = -Math.PI / 2 + hoodTilt;
  hoodWear.position.set(0, hoodMidY + 0.036, hoodMidZ);
  const roofWear = new THREE.Mesh(new THREE.PlaneGeometry(roofHalfW * 1.85, L * 0.20), wearMat);
  roofWear.rotation.x = -Math.PI / 2;
  roofWear.position.set(0, 1.178, -L * 0.12);
  const frontWear = new THREE.Mesh(new THREE.PlaneGeometry(baseHW * frontNoseScale * 1.5, 0.10), wearMat);
  frontWear.position.set(0, 0.26, L / 2 + 0.055);
  const rearWear = new THREE.Mesh(new THREE.PlaneGeometry(baseHW * 1.5, 0.20), wearMat);
  rearWear.rotation.y = Math.PI;
  rearWear.position.set(0, 0.44, -L / 2 - 0.068);
  bodyGroup.add(hoodWear, roofWear, frontWear, rearWear);
  for (const sx of [-1, 1]) {
    const sideWear = new THREE.Mesh(new THREE.PlaneGeometry(wheelbaseMidLen, 0.32), wearMat);
    sideWear.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    sideWear.position.set(sx * (baseHW * 0.96 + 0.012), 0.40, 0);
    bodyGroup.add(sideWear);
  }

  // Ukrainian License Plates with player's nickname on BOTH rear & front bumpers!
  const plateMat = new THREE.MeshBasicMaterial({ map: plateTex, side: THREE.DoubleSide });
  const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.13), plateMat);
  rearPlate.position.set(0, 0.44, -L / 2 - 0.072);
  rearPlate.rotation.y = Math.PI;
  const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.115), plateMat);
  frontPlate.position.set(0, 0.255, L / 2 + 0.064);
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

  // Racing Livery stripes if skinId === 'racing_livery' or 'neon_cyber'
  if (skinId === 'racing_livery' || skinId === 'neon_cyber') {
    const stripeCol = skinId === 'neon_cyber' ? 0x08d9d6 : (carDef.brand === 'bmw' ? 0x38bdf8 : 0xff2e63);
    const stripeMat = new THREE.MeshStandardMaterial({
      color: stripeCol,
      emissive: skinId === 'neon_cyber' ? new THREE.Color(stripeCol) : new THREE.Color(0x000000),
      emissiveIntensity: 0.85
    });
    for (const sx of [-0.10, 0.10]) {
      const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, hoodSpan * 0.78), stripeMat);
      hoodStripe.position.set(sx, hoodMidY + 0.032, hoodMidZ);
      hoodStripe.rotation.x = hoodTilt;
      const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, L * 0.18), stripeMat);
      roofStripe.position.set(sx, 1.174, -L * 0.12);
      bodyGroup.add(hoodStripe, roofStripe);
    }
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

  // Nitro / Backfire exhaust flames + red tow hook ring flush on rear bumper
  const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 });
  const flameGeo = new THREE.ConeGeometry(0.12, 0.85, 8);
  flameGeo.rotateX(-Math.PI / 2);
  const flameL = new THREE.Mesh(flameGeo, flameMat);
  flameL.position.set(-rearHalfW * 0.55, 0.23, -L / 2 - 0.42);
  flameL.visible = false;
  const flameR = new THREE.Mesh(flameGeo, flameMat);
  flameR.position.set(rearHalfW * 0.55, 0.23, -L / 2 - 0.42);
  flameR.visible = false;
  const towHook = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.011, 8, 14), new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.6 }));
  towHook.position.set(-rearHalfW * 0.72, 0.22, -L / 2 - 0.08);
  bodyGroup.add(flameL, flameR, towHook);

  // Detailed 1st-person Cockpit Interior (shared by both Blender GLB and procedural models!)
  const cockpitGroup = new THREE.Group();
  const dashMat = new THREE.MeshStandardMaterial({ color: 0x131822, roughness: 0.72, metalness: 0.22 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.82, metalness: 0.1 });
  const carbonTrimMat = new THREE.MeshStandardMaterial({ color: 0x262f3d, roughness: 0.32, metalness: 0.55 });
  const dashCanvas = document.createElement('canvas');
  dashCanvas.width = 512;
  dashCanvas.height = 176;
  const dashCtx = dashCanvas.getContext('2d');
  const dashTexture = new THREE.CanvasTexture(dashCanvas);
  const screenMat = new THREE.MeshBasicMaterial({ map: dashTexture });

  const dash = new THREE.Mesh(new THREE.BoxGeometry(W * 0.84, 0.22, 0.54), dashMat);
  dash.position.set(0, 0.73, 0.66);
  const dashTrim = new THREE.Mesh(new THREE.BoxGeometry(W * 0.80, 0.045, 0.025), carbonTrimMat);
  dashTrim.position.set(0, 0.76, 0.39);
  const gloveBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.02), leatherMat);
  gloveBox.position.set(0.44, 0.67, 0.39);
  const gloveLatch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.018, 0.028), chromeMat);
  gloveLatch.position.set(0.40, 0.71, 0.392);
  cockpitGroup.add(dash, dashTrim, gloveBox, gloveLatch);
  for (const vx of [-0.36, 0.23, 0.36, 0.62]) {
    const ventFrame = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.025), darkMat);
    ventFrame.position.set(vx, 0.79, 0.39);
    const ventSlat = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.008, 0.03), chromeMat);
    ventSlat.position.set(vx, 0.79, 0.392);
    cockpitGroup.add(ventFrame, ventSlat);
  }
  const climatePanel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.03), darkMat);
  climatePanel.position.set(0.32, 0.71, 0.44);
  for (const kx of [0.25, 0.39]) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.025, 14), chromeMat);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(kx, 0.71, 0.42);
    cockpitGroup.add(knob);
  }
  const startBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 12), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  startBtn.rotation.x = Math.PI / 2;
  startBtn.position.set(0.16, 0.75, 0.39);
  cockpitGroup.add(climatePanel, startBtn);
  for (const [px, pw, ph] of [[-0.14, 0.055, 0.06], [-0.04, 0.07, 0.065], [0.06, 0.045, 0.095]]) {
    const pedal = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, 0.015), chromeMat);
    pedal.position.set(px, 0.46, 0.52);
    pedal.rotation.x = -0.35;
    cockpitGroup.add(pedal);
  }
  const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.86), leatherMat);
  consoleBox.position.set(0.26, 0.60, 0.30);
  const shiftBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.065, 0.075, 10), darkMat);
  shiftBoot.position.set(0.26, 0.71, 0.34);
  const shifterStick = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.016, 0.12, 8), chromeMat);
  shifterStick.position.set(0.26, 0.76, 0.34);
  const shifterKnob = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), darkMat);
  shifterKnob.position.set(0.26, 0.82, 0.34);
  for (const cz of [0.16, 0.06]) {
    const cupRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.006, 8, 16), chromeMat);
    cupRing.rotation.x = Math.PI / 2;
    cupRing.position.set(0.26, 0.695, cz);
    const cupWell = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.03, 0.04, 12), gapMat);
    cupWell.position.set(0.26, 0.678, cz);
    cockpitGroup.add(cupRing, cupWell);
  }
  const armrest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.055, 0.30), dashMat);
  armrest.position.set(0.26, 0.72, -0.10);
  const handbrakeLever = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.03, 0.16), darkMat);
  handbrakeLever.position.set(0.18, 0.71, 0.18);
  handbrakeLever.rotation.x = 0.28;
  const ambientStrip = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.012, 0.02), badgeMat);
  ambientStrip.position.set(0, 0.825, 0.39);
  const hazardBtn = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.022, 0.02), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  hazardBtn.position.set(0.32, 0.80, 0.40);
  cockpitGroup.add(consoleBox, shiftBoot, shifterStick, shifterKnob, armrest, handbrakeLever, ambientStrip, hazardBtn);
  const roofConsole = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 0.22), dashMat);
  roofConsole.position.set(0, 1.41, 0.28);
  const domeLamp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.01, 0.04), new THREE.MeshBasicMaterial({ color: 0xfef3c7 }));
  domeLamp.position.set(0, 1.385, 0.26);
  cockpitGroup.add(roofConsole, domeLamp);
  for (const sx of [-1, 1]) {
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.03), darkMat);
    visor.position.set(sx * 0.24, 1.38, 0.33);
    visor.rotation.x = 0.2;
    cockpitGroup.add(visor);
  }
  const gaugeHood = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.20, 0.14), dashMat);
  gaugeHood.position.set(0, 0.94, 0.58);
  const gaugeScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.17), screenMat);
  gaugeScreen.position.set(0, 0.94, 0.505);
  gaugeScreen.rotation.y = Math.PI;
  cockpitGroup.add(gaugeHood, gaugeScreen);

  const infoCanvas = document.createElement('canvas');
  infoCanvas.width = 256;
  infoCanvas.height = 128;
  const ictx = infoCanvas.getContext('2d');
  ictx.fillStyle = '#090f1d';
  ictx.fillRect(0, 0, 256, 128);
  ictx.fillStyle = '#1e293b';
  ictx.fillRect(8, 8, 110, 112);
  ictx.strokeStyle = '#08d9d6';
  ictx.lineWidth = 4;
  ictx.beginPath();
  ictx.moveTo(24, 96);
  ictx.bezierCurveTo(30, 30, 90, 90, 100, 25);
  ictx.stroke();
  ictx.fillStyle = '#f8fafc';
  ictx.font = 'bold 20px sans-serif';
  ictx.fillText('APEX OS', 130, 38);
  ictx.fillStyle = '#94a3b8';
  ictx.font = '14px sans-serif';
  ictx.fillText('SPORT+ • 21°C', 130, 68);
  ictx.fillStyle = '#22c55e';
  ictx.fillRect(130, 86, 95, 16);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.03), darkMat);
  bezel.position.set(0.42, 0.90, 0.56);
  bezel.rotation.y = Math.PI + 0.18;
  const centerScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.29, 0.13),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(infoCanvas) })
  );
  centerScreen.position.set(0.415, 0.90, 0.542);
  centerScreen.rotation.y = Math.PI + 0.18;
  cockpitGroup.add(bezel, centerScreen);

  const mirrorMount = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.05, 0.03), darkMat);
  mirrorMount.position.set(0, 1.39, 0.34);
  const mirrorBezel = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.052, 0.02), chromeMat);
  mirrorBezel.position.set(0, 1.35, 0.325);
  const innerMirror = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.042, 0.025), darkMat);
  innerMirror.position.set(0, 1.35, 0.32);
  cockpitGroup.add(mirrorMount, mirrorBezel, innerMirror);
  for (const sx of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.68, 0.08), dashMat);
    pillar.position.set(sx * (W * 0.38), 1.07, 0.44);
    pillar.rotation.x = 0.58;
    pillar.rotation.z = sx * 0.12;
    const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.30, 0.95), leatherMat);
    doorTrim.position.set(sx * (W * 0.41), 0.64, 0.22);
    const doorArmrest = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.045, 0.48), dashMat);
    doorArmrest.position.set(sx * (W * 0.38), 0.64, 0.18);
    const doorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.11), chromeMat);
    doorHandle.position.set(sx * (W * 0.37), 0.72, 0.34);
    const speaker = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 14), darkMat);
    speaker.rotation.z = Math.PI / 2;
    speaker.position.set(sx * (W * 0.368), 0.52, 0.44);
    const speakerRing = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.008, 6, 16), chromeMat);
    speakerRing.rotation.y = Math.PI / 2;
    speakerRing.position.set(sx * (W * 0.367), 0.52, 0.44);
    cockpitGroup.add(pillar, doorTrim, doorArmrest, doorHandle, speaker, speakerRing);
  }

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
  for (const sx of [-1, 1]) {
    const btnPad = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.026, 0.026), darkMat);
    btnPad.position.set(sx * 0.095, 0, 0.004);
    const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.095, 0.01), sx > 0 ? chromeMat : badgeMat);
    paddle.position.set(sx * 0.115, 0.03, -0.035);
    cockpitWheel.add(btnPad, paddle);
  }
  cockpitWheel.add(wheelRim, topMarker, spokeL, spokeR, spokeB, hub, hubBadge);
  cockpitGroup.add(cockpitWheel);
  cockpitGroup.visible = false;
  bodyGroup.add(cockpitGroup);

  let policeRedMat = null;
  let policeBlueMat = null;
  let policeLight = null;
  if (visualMods.isPolice) {
    policeRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    policeBlueMat = new THREE.MeshBasicMaterial({ color: 0x1e3a8a });
    const barBase = new THREE.Mesh(new THREE.BoxGeometry(roofHalfW * 1.4, 0.055, 0.22), darkMat);
    barBase.position.set(0, 1.188, -L * 0.10);
    const redBeacon = new THREE.Mesh(new THREE.BoxGeometry(roofHalfW * 0.65, 0.085, 0.22), policeRedMat);
    redBeacon.position.set(-roofHalfW * 0.35, 1.228, -L * 0.10);
    const blueBeacon = new THREE.Mesh(new THREE.BoxGeometry(roofHalfW * 0.65, 0.085, 0.22), policeBlueMat);
    blueBeacon.position.set(roofHalfW * 0.35, 1.228, -L * 0.10);
    policeLight = new THREE.PointLight(0xef4444, 2.5, 28);
    policeLight.position.set(0, 1.65, -L * 0.10);
    const whiteDoorMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.3, clearcoat: 0.8 });
    for (const sx of [-1, 1]) {
      const whiteDoor = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.24, L * 0.31), whiteDoorMat);
      whiteDoor.position.set(sx * (baseHW * 0.96), 0.44, -L * 0.02);
      bodyGroup.add(whiteDoor);
    }
    bodyGroup.add(barBase, redBeacon, blueBeacon, policeLight);
  }

  // Fast Path: Sculpted Blender 5.3.1 GLB Car Model!
  const blenderTpl = window.BLENDER_CAR_TEMPLATES[carDef.id];
  if (blenderTpl) {
    const cloned = blenderTpl.clone(true);
    const wheels = [];
    const brakeDiscMats = [];
    const taillights = [];
    let exteriorCabin = null;

    if (visualMods.widebody) bodyGroup.scale.x = 1.09;

    const wheelNodes = [];
    const bodyChildren = [];
    cloned.children.forEach((child) => {
      if (child.name && child.name.startsWith('Wheel_')) wheelNodes.push(child);
      else bodyChildren.push(child);
    });

    for (const ch of bodyChildren) {
      if (ch.name === 'CabinGroup') exteriorCabin = ch;
      ch.traverse((node) => {
        if (!node.isMesh || !node.material) return;
        node.castShadow = true;
        node.receiveShadow = true;
        const mName = node.material.name || '';
        if (mName === 'CarPaintMat') node.material = bodyMat;
        else if (mName === 'CarTrimDarkMat') node.material = darkMat;
        else if (mName === 'CarChromeMat') node.material = chromeMat;
        else if (mName === 'CarGlassMat') node.material = glassMat;
        else if (mName === 'HeadlightMat') node.material = headMat;
        else if (mName === 'TaillightMat') {
          node.material = tailMat;
          taillights.push(node);
        } else if (mName === 'LeftBlinkerMat') node.material = leftBlinkerMat;
        else if (mName === 'RightBlinkerMat') node.material = rightBlinkerMat;
      });
      bodyGroup.add(ch);
    }

    for (const wPivot of wheelNodes) {
      if (visualMods.widebody) wPivot.position.x *= 1.10;
      const isFront = wPivot.name.includes('FL') || wPivot.name.includes('FR');
      let spinGroup = null;
      wPivot.traverse((node) => {
        if (node.name && node.name.endsWith('_Spin')) spinGroup = node;
        if (node.isMesh && node.material) {
          node.castShadow = true;
          const mName = node.material.name || '';
          if (node.name && node.name.includes('_Disc')) {
            const discMat = new THREE.MeshStandardMaterial({
              color: 0xd1d5db,
              metalness: 0.9,
              roughness: 0.25,
              emissive: 0xff4500,
              emissiveIntensity: 0
            });
            brakeDiscMats.push(discMat);
            node.material = discMat;
          } else if (mName === 'CarTireMat') node.material = tireMat;
          else if (mName === 'CarTrimDarkMat') node.material = darkMat;
          else if (mName === 'CarChromeMat') node.material = chromeMat;
        }
      });
      group.add(wPivot);
      wheels.push({ pivot: wPivot, tire: spinGroup || wPivot, front: isFront });
    }

    if (visualMods.gt_wing && carDef.id !== 'porsche' && carDef.id !== 'gtr' && carDef.id !== 'supra') {
      const pylonL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.30, 0.16), darkMat);
      pylonL.position.set(-rearHalfW * 0.50, trunkY + 0.16, -L / 2 + 0.20);
      const pylonR = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.30, 0.16), darkMat);
      pylonR.position.set(rearHalfW * 0.50, trunkY + 0.16, -L / 2 + 0.20);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(W * 0.98, 0.055, 0.32), darkMat);
      wing.position.set(0, trunkY + 0.32, -L / 2 + 0.16);
      bodyGroup.add(pylonL, pylonR, wing);
    }

    if (!exteriorCabin) exteriorCabin = new THREE.Group();

    group.userData = {
      isBlender: true,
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
  }

  // Procedural Fallback Geometry while Blender GLB models finish async load
  // 1) Sculpted Multi-Section 3D Lofted Lower Car Body (Coke-bottle waist, tapered nose, crowned hood, rounded shoulders)

  const zRear = -L * 0.31;
  const zFront = L * 0.31;
  const tireR = 0.305;
  const wheelX = W * 0.485 - 0.115;
  const hoodZEnd_fb = halfL - 0.10;
  function hoodYt(zPos) {
    const t = Math.max(0, Math.min(1, (zPos - hoodZStart) / (hoodZEnd_fb - hoodZStart)));
    return cowlY + (noseY - cowlY) * t;
  }

  const sections = [
    { z: -halfL - 0.06, w: 0.84, yb: 0.23, yt: trunkY - 0.03, crown: 0.02 },
    { z: -halfL + 0.10, w: 0.93, yb: 0.21, yt: trunkY, crown: 0.028 },
    { z: zRear - 0.36,  w: isPorsche || isSuper ? 1.01 : 0.99, yb: 0.20, yt: trunkY + 0.015, crown: 0.032 },
    { z: zRear - 0.22,  w: isPorsche || isSuper ? 1.02 : 1.00, yb: 0.20, sideYb: 0.54, yt: trunkY + 0.02, crown: 0.034 },
    { z: zRear,         w: isPorsche || isSuper ? 1.02 : 1.00, yb: 0.20, sideYb: 0.64, yt: Math.max(0.73, trunkY + 0.02), arch: 0.015, crown: 0.035 },
    { z: zRear + 0.22,  w: isPorsche || isSuper ? 1.00 : 0.99, yb: 0.20, sideYb: 0.54, yt: trunkY + 0.015, crown: 0.032 },
    { z: zRear + 0.36,  w: 0.97, yb: 0.20, yt: (trunkY + cowlY) * 0.5, crown: 0.026 },
    { z: 0,             w: 0.95, yb: 0.20, yt: cowlY, crown: 0.02 },
    { z: L * 0.16,      w: 0.97, yb: 0.20, yt: cowlY, crown: 0.026 },
    { z: zFront - 0.36, w: 0.99, yb: 0.19, yt: hoodYt(zFront - 0.36), arch: Math.max(0.015, 0.695 - hoodYt(zFront - 0.36)) * 0.45, crown: 0.026 },
    { z: zFront - 0.22, w: 1.00, yb: 0.19, sideYb: 0.54, yt: hoodYt(zFront - 0.22), arch: Math.max(0.025, 0.710 - hoodYt(zFront - 0.22)) * 0.85, crown: 0.026 },
    { z: zFront,        w: isPorsche ? 0.99 : 1.00, yb: 0.19, sideYb: 0.64, yt: hoodYt(zFront), arch: Math.max(0.030, 0.720 - hoodYt(zFront)), crown: 0.025 },
    { z: zFront + 0.22, w: 0.97, yb: 0.19, sideYb: 0.54, yt: hoodYt(zFront + 0.22), arch: Math.max(0.025, 0.705 - hoodYt(zFront + 0.22)) * 0.78, crown: 0.024 },
    { z: zFront + 0.36, w: 0.94, yb: 0.19, yt: hoodYt(zFront + 0.36), arch: Math.max(0.010, 0.675 - hoodYt(zFront + 0.36)) * 0.35, crown: 0.022 },
    { z: halfL - 0.10,  w: isMuscle ? 0.93 : 0.90, yb: 0.19, yt: noseY, crown: 0.020 },
    { z: halfL + 0.04,  w: frontNoseScale, yb: 0.20, yt: noseY - 0.035, crown: 0.015 }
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
      const archLift = s.arch || 0;
      const sideYt = s.yt + archLift;
      const lowSideY = s.sideYb !== undefined ? s.sideYb : s.yb + 0.06;
      const baseShY = s.yb + (sideYt - s.yb) * (archLift > 0 ? 0.68 : 0.58);
      const shY = s.sideYb !== undefined ? Math.max(baseShY, lowSideY + 0.022) : baseShY;
      const upperSideY = s.sideYb !== undefined ? Math.max(sideYt - 0.04, lowSideY + 0.045) : sideYt - 0.04;
      // 12-point symmetric rounded cross-section in CCW order (looking from +Z)
      const ring = [
        [0, s.yb],
        [hw * 0.58, s.yb],
        [hw * 0.99, lowSideY],
        [(hw + thw) * 0.5, shY],
        [thw * 0.94, upperSideY],
        [thw * 0.54, s.yt + s.crown * 0.65],
        [0, s.yt + s.crown],
        [-thw * 0.54, s.yt + s.crown * 0.65],
        [-thw * 0.94, upperSideY],
        [-(hw + thw) * 0.5, shY],
        [-hw * 0.99, lowSideY],
        [-hw * 0.58, s.yb]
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

  // Sculpted body-colored Roof, Panoramic Sunroof, Roof Rails & A/B/C Pillars aligned to tapered greenhouse
  const cabinW = W * 0.72;
  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(roofHalfW * 2, 0.036, L * 0.22), bodyMat);
  roofCap.position.set(0, 1.152, -L * 0.12);
  const roofSunroof = new THREE.Mesh(
    new THREE.BoxGeometry(roofHalfW * 1.48, 0.016, L * 0.15),
    new THREE.MeshPhysicalMaterial({ color: 0x04070d, metalness: 0.3, roughness: 0.05, clearcoat: 1.0 })
  );
  roofSunroof.position.set(0, 1.168, -L * 0.09);
  for (const sx of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.012, L * 0.21), darkMat);
    rail.position.set(sx * (roofHalfW * 0.88), 1.172, -L * 0.12);
    exteriorCabin.add(rail);
  }
  const sharkFin = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 4), bodyMat);
  sharkFin.position.set(0, 1.215, -L * 0.205);
  sharkFin.rotation.x = -0.3;
  exteriorCabin.add(roofCap, roofSunroof, sharkFin);

  function addJoinedBeam(p1, p2, wSize, dSize, mat, parent = bodyGroup) {
    const v1 = new THREE.Vector3(p1[0], p1[1], p1[2]);
    const v2 = new THREE.Vector3(p2[0], p2[1], p2[2]);
    const dir = new THREE.Vector3().subVectors(v2, v1);
    const len = dir.length();
    const beam = new THREE.Mesh(new THREE.BoxGeometry(wSize, len, dSize), mat);
    beam.position.copy(v1).add(v2).multiplyScalar(0.5);
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    parent.add(beam);
  }

  for (const sx of [-1, 1]) {
    const beltX = sx * (baseHW * 0.78 * 0.94);
    const roofEdgeX = sx * (roofHalfW * 0.90);
    // A-pillar (exact seam from cowl shoulder into roof front corner)
    addJoinedBeam([beltX, cowlY + 0.005, L * 0.175], [roofEdgeX, 1.132, -L * 0.025], 0.036, 0.040, bodyMat, exteriorCabin);
    // B-pillar
    addJoinedBeam([sx * (baseHW * 0.76 * 0.94), (cowlY + trunkY) * 0.5, -L * 0.10], [roofEdgeX, 1.132, -L * 0.10], 0.034, 0.058, darkMat, exteriorCabin);
    // C-pillar (seated cleanly inside roof rear corner)
    addJoinedBeam([beltX * 0.96, trunkY + 0.005, fastbackZ * 0.96], [roofEdgeX, 1.128, -L * 0.214], 0.038, 0.050, bodyMat, exteriorCabin);
  }

  bodyGroup.add(exteriorCabin);

  // Visible 3D Interior Structure inside cabin (Anatomical Bucket Seats, Rear Bench & Interior Dash silhouette)
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x161d29, roughness: 0.80, metalness: 0.08 });
  const seatAccentMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.45 });
  for (const sx of [-W * 0.17, W * 0.17]) {
    const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.42), seatMat);
    seatBase.position.set(sx, 0.64, -0.02);
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.40, 0.08), seatMat);
    seatBack.position.set(sx, 0.85, -0.20);
    seatBack.rotation.x = -0.18;
    // Lateral side bolsters on bucket seats
    for (const bsx of [-0.15, 0.15]) {
      const bolster = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.34, 0.12), seatMat);
      bolster.position.set(sx + bsx, 0.82, -0.17);
      bolster.rotation.x = -0.18;
      exteriorCabin.add(bolster);
    }
    const headRest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 0.07), seatAccentMat);
    headRest.position.set(sx, 1.03, -0.21);
    headRest.rotation.x = -0.15;
    exteriorCabin.add(seatBase, seatBack, headRest);
  }
  // Rear Bench & Headrests seated neatly inside rear glass slope (zero glass clipping!)
  const rearBench = new THREE.Mesh(new THREE.BoxGeometry(W * 0.52, 0.16, 0.32), seatMat);
  rearBench.position.set(0, 0.66, -L * 0.16);
  const rearBack = new THREE.Mesh(new THREE.BoxGeometry(W * 0.50, 0.26, 0.07), seatMat);
  rearBack.position.set(0, 0.80, -L * 0.205);
  rearBack.rotation.x = -0.22;
  exteriorCabin.add(rearBench, rearBack);
  for (const rx of [-W * 0.14, W * 0.14]) {
    const rHead = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.055), seatMat);
    rHead.position.set(rx, 0.94, -L * 0.215);
    exteriorCabin.add(rHead);
  }
  // Exterior-visible interior dashboard top & steering wheel rim
  const extDash = new THREE.Mesh(new THREE.BoxGeometry(W * 0.56, 0.11, 0.28), seatMat);
  extDash.position.set(0, cowlY + 0.05, L * 0.09);
  const extWheel = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 8, 18), darkMat);
  extWheel.position.set(-W * 0.16, cowlY + 0.14, L * 0.02);
  extWheel.rotation.x = -0.32;
  exteriorCabin.add(extDash, extWheel);

  // Dark inner material for undertray and wheel wells (defined BEFORE first use!)
  const wellMat = new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.95, side: THREE.DoubleSide });

  // Chassis Undertray Floor Pan (prevents hollow underside gaps!)
  const undertray = new THREE.Mesh(new THREE.BoxGeometry(W * 0.60, 0.04, L * 0.90), wellMat);
  undertray.position.set(0, 0.19, 0);
  bodyGroup.add(undertray);

  // Deep Inner Wheelhouse Bays seated cleanly inside fender arches (never poking through hood)
  const wheelWellGeo = new THREE.CylinderGeometry(0.325, 0.325, 0.22, 18, 1, false, 0, Math.PI);
  wheelWellGeo.rotateZ(Math.PI / 2);
  const innerBackGeo = new THREE.CylinderGeometry(0.315, 0.315, 0.02, 18);
  innerBackGeo.rotateZ(Math.PI / 2);
  for (const wz of [L * 0.31, -L * 0.31]) {
    for (const sx of [-1, 1]) {
      const well = new THREE.Mesh(wheelWellGeo, wellMat);
      well.position.set(sx * wheelX, tireR, wz);
      const backWall = new THREE.Mesh(innerBackGeo, wellMat);
      backWall.position.set(sx * (wheelX - 0.115), tireR, wz);
      bodyGroup.add(well, backWall);
    }
  }

  // Procedural Cockpit & Lights reuse shared instances created above
  for (const sx of [-W * 0.14, W * 0.14]) {
    const hoodCrease = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.014, hoodSpan * 0.80), bodyMat);
    hoodCrease.position.set(sx, hoodMidY + 0.024, hoodMidZ);
    hoodCrease.rotation.x = hoodTilt;
    bodyGroup.add(hoodCrease);
  }
  for (const sx of [-1, 1]) {
    const charLine = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.024, wheelbaseMidLen), bodyMat);
    charLine.position.set(sx * (baseHW * 0.945), 0.54, 0);
    bodyGroup.add(charLine);
  }

  for (const sx of [-1, 1]) {
    const hGap = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.008, hoodSpan * 0.84), gapMat);
    hGap.position.set(sx * (W * 0.17), hoodMidY + 0.023, hoodMidZ);
    hGap.rotation.x = hoodTilt;
    bodyGroup.add(hGap);
  }
  const hFrontGap = new THREE.Mesh(new THREE.BoxGeometry(W * 0.34, 0.008, 0.010), gapMat);
  hFrontGap.position.set(0, noseY + 0.022, halfL - 0.13);
  const trunkGap = new THREE.Mesh(new THREE.BoxGeometry(W * 0.48, 0.010, 0.010), gapMat);
  trunkGap.position.set(0, trunkY + 0.025, -L * 0.36);
  bodyGroup.add(hFrontGap, trunkGap);

  const hoodVent = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.018, 0.20), darkMat);
  hoodVent.position.set(0, hoodMidY + 0.026, hoodMidZ);
  hoodVent.rotation.x = hoodTilt;
  bodyGroup.add(hoodVent);

  const lowerIntake = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.18, 0.085, 0.045), darkMat);
  lowerIntake.position.set(0, 0.245, L / 2 + 0.036);
  bodyGroup.add(lowerIntake);
  for (let iy = 0.215; iy <= 0.275; iy += 0.024) {
    const finBar = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.10, 0.008, 0.05), chromeMat);
    finBar.position.set(0, iy, L / 2 + 0.04);
    bodyGroup.add(finBar);
  }

  const fuelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.050, 0.024, 12), darkMat);
  fuelCap.rotation.z = Math.PI / 2;
  fuelCap.position.set(baseHW * 0.97, trunkY - 0.055, -L * 0.39);
  bodyGroup.add(fuelCap);

  for (const sx of [-1, 1]) {
    const sideVent = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.11, 0.055), darkMat);
    sideVent.position.set(sx * (baseHW * 0.955), 0.46, L * 0.17);
    const doorFrontSeam = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.38, 0.012), gapMat);
    doorFrontSeam.position.set(sx * (baseHW * 0.95), 0.43, L * 0.12);
    const doorRearSeam = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.38, 0.012), gapMat);
    doorRearSeam.position.set(sx * (baseHW * 0.95), 0.44, -L * 0.18);
    bodyGroup.add(sideVent, doorFrontSeam, doorRearSeam);
  }

  for (const sx of [-1, 1]) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, wheelbaseMidLen), darkMat);
    skirt.position.set(sx * (baseHW * 0.935), 0.22, 0);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.032, 0.15), bodyMat);
    handle.position.set(sx * (baseHW * 0.945), 0.53, -0.05);
    const handleRecess = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.042, 0.17), gapMat);
    handleRecess.position.set(sx * (baseHW * 0.94), 0.53, -0.05);
    bodyGroup.add(skirt, handle, handleRecess);

    addJoinedBeam(
      [sx * (baseHW * 0.85), cowlY - 0.015, L * 0.125],
      [sx * (baseHW * 1.04), cowlY + 0.065, L * 0.11],
      0.034,
      0.040,
      darkMat,
      bodyGroup
    );
    const mirror = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), bodyMat);
    mirror.scale.set(1.2, 0.72, 0.88);
    mirror.position.set(sx * (baseHW * 1.06), cowlY + 0.075, L * 0.108);
    bodyGroup.add(mirror);

    const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.22, 10), darkMat);
    muffler.rotation.z = Math.PI / 2;
    muffler.position.set(sx * (rearHalfW * 0.56), 0.22, -L / 2 + 0.14);
    bodyGroup.add(muffler);
    for (const exOff of [0.46, 0.64]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.20, 12), chromeMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(sx * (rearHalfW * exOff), 0.23, -L / 2 - 0.05);
      const innerHole = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.02, 10), gapMat);
      innerHole.rotation.x = Math.PI / 2;
      innerHole.position.set(sx * (rearHalfW * exOff), 0.23, -L / 2 - 0.145);
      bodyGroup.add(pipe, innerHole);
    }
  }

  const thirdBrake = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.026, 0.028), tailMat);
  thirdBrake.position.set(0, 1.125, -L * 0.225);
  exteriorCabin.add(thirdBrake);

  const splitter = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.94, 0.04, 0.18), darkMat);
  splitter.position.set(0, 0.19, L / 2 - 0.01);
  bodyGroup.add(splitter);
  for (const sx of [-frontHalfW * 0.50, frontHalfW * 0.50]) {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.10, 6), chromeMat);
    strut.position.set(sx, 0.22, L / 2 + 0.025);
    strut.rotation.x = 0.25;
    bodyGroup.add(strut);
  }

  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(rearHalfW * 1.66, 0.10, 0.20), darkMat);
  diffuser.position.set(0, 0.235, -L / 2 + 0.01);
  bodyGroup.add(diffuser);
  for (const fx of [-0.58, -0.22, 0.22, 0.58]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.10, 0.18), darkMat);
    fin.position.set(fx * rearHalfW, 0.235, -L / 2 - 0.035);
    bodyGroup.add(fin);
  }

  // Brand-specific front grilles & recessed multi-part LED headlights fitted inside front nose
  const frontZ = L / 2 + 0.036;
  const lightY = isSuper ? 0.335 : Math.max(0.35, noseY - 0.105);
  const grilleY = isSuper ? 0.26 : Math.max(0.31, noseY - 0.13);
  const housingMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.7, roughness: 0.25 });

  const drlColor = carDef.id === 'bmw_m5' ? 0xfacc15 : 0xe0f2fe;
  function addHeadlight(xPos, yPos, wSize, hSize) {
    const safeW = Math.min(wSize, frontHalfW * 0.40);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(safeW + 0.024, hSize + 0.022, 0.045), housingMat);
    housing.position.set(xPos, yPos, frontZ - 0.018);
    for (const lxOff of [-safeW * 0.22, safeW * 0.22]) {
      const proj = new THREE.Mesh(new THREE.CylinderGeometry(hSize * 0.28, hSize * 0.28, 0.035, 12), headMat);
      proj.rotation.x = Math.PI / 2;
      proj.position.set(xPos + lxOff, yPos + 0.003, frontZ - 0.004);
      bodyGroup.add(proj);
    }
    const drl = new THREE.Mesh(new THREE.BoxGeometry(safeW * 0.90, 0.018, 0.040), new THREE.MeshBasicMaterial({ color: drlColor }));
    drl.position.set(xPos, yPos - hSize * 0.32, frontZ - 0.002);
    const cover = new THREE.Mesh(new THREE.BoxGeometry(safeW + 0.012, hSize + 0.012, 0.010), glassMat);
    cover.position.set(xPos, yPos, frontZ + 0.008);
    bodyGroup.add(housing, drl, cover);
  }

  const hlX = frontHalfW * 0.62;
  if (carDef.brand === 'bmw') {
    const trimMat = carDef.id === 'bmw_m5'
      ? new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.2 })
      : chromeMat;
    const kidneyL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.17, 0.045), darkMat);
    kidneyL.position.set(-0.15, grilleY, frontZ - 0.004);
    const kidneyR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.17, 0.045), darkMat);
    kidneyR.position.set(0.15, grilleY, frontZ - 0.004);
    const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.035), trimMat);
    rimL.position.set(-0.15, grilleY, frontZ - 0.010);
    const rimR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.035), trimMat);
    rimR.position.set(0.15, grilleY, frontZ - 0.010);
    bodyGroup.add(rimL, rimR, kidneyL, kidneyR);

    for (const sx of [-1, 1]) {
      addHeadlight(sx * hlX, lightY, 0.26, 0.088);
    }
  } else if (carDef.brand === 'porsche') {
    const intake = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.35, 0.10, 0.04), darkMat);
    intake.position.set(0, 0.265, frontZ - 0.004);
    bodyGroup.add(intake);
    for (const sx of [-1, 1]) {
      const roundRing = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.04, 16), housingMat);
      roundRing.rotation.x = Math.PI / 2;
      roundRing.position.set(sx * hlX, lightY + 0.01, frontZ - 0.014);
      const roundLens = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.044, 16), headMat);
      roundLens.rotation.x = Math.PI / 2;
      roundLens.position.set(sx * hlX, lightY + 0.01, frontZ - 0.004);
      bodyGroup.add(roundRing, roundLens);
    }
  } else if (carDef.brand === 'nissan_gtr') {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 0.90, 0.18, 0.045), darkMat);
    grille.position.set(0, grilleY - 0.01, frontZ - 0.004);
    const nismoTrim = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.90, 0.022, 0.036), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    nismoTrim.position.set(0, 0.195, frontZ + 0.032);
    bodyGroup.add(grille, nismoTrim);
    for (const sx of [-1, 1]) {
      addHeadlight(sx * hlX, lightY + 0.01, 0.26, 0.088);
    }
  } else if (carDef.brand === 'lambo') {
    for (const sx of [-1, 1]) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 0.50, 0.075, 0.04), darkMat);
      vent.position.set(sx * (frontHalfW * 0.52), 0.245, frontZ - 0.006);
      bodyGroup.add(vent);
      addHeadlight(sx * hlX, lightY, 0.25, 0.062);
    }
  } else if (carDef.brand === 'muscle') {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.50, 0.16, 0.045), darkMat);
    grille.position.set(0, grilleY, frontZ - 0.004);
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.07, 0.50), darkMat);
    scoop.position.set(0, hoodMidY + 0.035, hoodMidZ);
    scoop.rotation.x = hoodTilt;
    const scoopIntake = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.04), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    scoopIntake.position.set(0, hoodMidY + 0.02, hoodMidZ + 0.25);
    bodyGroup.add(grille, scoop, scoopIntake);
    for (const sx of [-1, 1]) {
      for (const offset of [0.42, 0.64]) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 14), headMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(sx * (frontHalfW * offset), grilleY, frontZ + 0.004);
        bodyGroup.add(ring);
      }
    }
  } else if (carDef.brand === 'rx7') {
    const smile = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.30, 0.10, 0.045), darkMat);
    smile.position.set(0, 0.265, frontZ - 0.004);
    bodyGroup.add(smile);
    for (const sx of [-1, 1]) {
      addHeadlight(sx * hlX, lightY + 0.01, 0.23, 0.08);
    }
  } else if (carDef.brand === 'mercedes') {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 0.96, 0.17, 0.045), darkMat);
    grille.position.set(0, grilleY, frontZ - 0.004);
    bodyGroup.add(grille);
    for (let x = -0.26; x <= 0.26; x += 0.09) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.15, 0.055), chromeMat);
      slat.position.set(x, grilleY, frontZ - 0.002);
      bodyGroup.add(slat);
    }
    const star = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.06, 12), chromeMat);
    star.rotation.x = Math.PI / 2;
    star.position.set(0, grilleY + 0.008, frontZ + 0.004);
    bodyGroup.add(star);

    for (const sx of [-1, 1]) {
      addHeadlight(sx * hlX, lightY, 0.25, 0.092);
    }
  } else if (carDef.brand === 'audi') {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.02, 0.17, 0.045), darkMat);
    grille.position.set(0, grilleY, frontZ - 0.004);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 1.08, 0.20, 0.035), chromeMat);
    frame.position.set(0, grilleY, frontZ - 0.010);
    bodyGroup.add(frame, grille);

    for (const sx of [-1, 1]) {
      addHeadlight(sx * hlX, lightY, 0.26, 0.082);
    }
  } else {
    const grille = new THREE.Mesh(new THREE.BoxGeometry(frontHalfW * 0.92, 0.14, 0.045), darkMat);
    grille.position.set(0, grilleY, frontZ - 0.004);
    bodyGroup.add(grille);
    for (const sx of [-1, 1]) {
      addHeadlight(sx * hlX, lightY, 0.25, 0.086);
    }
  }

  // Procedural fallback taillights/wing/wheels/blinkers (when GLB hasn't finished yet)
  const tailZ = -L / 2 - 0.060;
  const taillights = [];
  if (carDef.brand === 'audi' || carDef.brand === 'muscle' || carDef.brand === 'rx7') {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(rearHalfW * 1.62, 0.075, 0.045), tailMat);
    bar.position.set(0, 0.56, tailZ);
    bodyGroup.add(bar);
    taillights.push(bar);
  } else if (carDef.brand === 'nissan_gtr') {
    for (const sx of [-1, 1]) {
      for (const txOff of [0.40, 0.66]) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.045, 16), tailMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(sx * (rearHalfW * txOff), 0.56, tailZ);
        bodyGroup.add(ring);
        taillights.push(ring);
      }
    }
  } else {
    for (const sx of [-1, 1]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(Math.min(0.32, rearHalfW * 0.56), 0.085, 0.045), tailMat);
      tl.position.set(sx * (rearHalfW * 0.55), 0.56, tailZ);
      bodyGroup.add(tl);
      taillights.push(tl);
    }
  }

  // Spoiler (standard lip flush on decklid, or GT Wing on pylons)
  if (visualMods.gt_wing || carDef.brand === 'porsche') {
    const pylonL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.30, 0.16), darkMat);
    pylonL.position.set(-rearHalfW * 0.50, trunkY + 0.16, -L / 2 + 0.20);
    const pylonR = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.30, 0.16), darkMat);
    pylonR.position.set(rearHalfW * 0.50, trunkY + 0.16, -L / 2 + 0.20);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(W * 0.98, 0.055, 0.32), darkMat);
    wing.position.set(0, trunkY + 0.32, -L / 2 + 0.16);
    bodyGroup.add(pylonL, pylonR, wing);
  } else {
    const lip = new THREE.Mesh(new THREE.BoxGeometry(rearHalfW * 1.68, 0.055, 0.16), darkMat);
    lip.position.set(0, trunkY + 0.022, -L / 2 + 0.12);
    bodyGroup.add(lip);
  }

  // Underglow, flames & blinkers for procedural fallback (reusing shared flame/underglow/blinkerMats)
  const wheels = [];
  const brakeDiscMats = [];
  const wheelPositions = [
    { x: -wheelX, z: L * 0.31, front: true },
    { x: wheelX, z: L * 0.31, front: true },
    { x: -wheelX, z: -L * 0.31, front: false },
    { x: wheelX, z: -L * 0.31, front: false }
  ];

  // Re-declare procedural wheel geos right above loop without clobbering top-level shared ones
  const wheelGeo = new THREE.CylinderGeometry(tireR, tireR, 0.21, 24);
  wheelGeo.rotateZ(Math.PI / 2);
  const shoulderGeo = new THREE.TorusGeometry(tireR - 0.038, 0.042, 8, 24);
  shoulderGeo.rotateY(Math.PI / 2);
  const rimBarrelGeo = new THREE.CylinderGeometry(0.215, 0.215, 0.22, 22);
  rimBarrelGeo.rotateZ(Math.PI / 2);
  const chromeLipGeo = new THREE.TorusGeometry(0.212, 0.015, 8, 22);
  chromeLipGeo.rotateY(Math.PI / 2);
  const discGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.045, 18);
  discGeo.rotateZ(Math.PI / 2);

  for (const wp of wheelPositions) {
    const pivot = new THREE.Group();
    pivot.position.set(wp.x, tireR, wp.z);

    const tireGroup = new THREE.Group();
    const tire = new THREE.Mesh(wheelGeo, tireMat);
    const sideSign = wp.x > 0 ? 1 : -1;
    const shoulder = new THREE.Mesh(shoulderGeo, tireMat);
    shoulder.position.x = sideSign * 0.082;
    const rimInner = new THREE.Mesh(rimBarrelGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 }));
    const rimLip = new THREE.Mesh(chromeLipGeo, chromeMat);
    rimLip.position.x = sideSign * 0.112;
    tire.castShadow = true;
    tireGroup.add(tire, shoulder, rimInner, rimLip);

    // 10-Spoke Y-pattern Sport Alloy Spokes + Center Lug Cap
    for (let sp = 0; sp < 5; sp++) {
      const baseAng = (sp / 5) * Math.PI * 2;
      for (const sOff of [-0.15, 0.15]) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.20, 0.024), chromeMat);
        const a = baseAng + sOff;
        spoke.position.set(sideSign * 0.106, Math.cos(a) * 0.105, Math.sin(a) * 0.105);
        spoke.rotation.x = -a;
        tireGroup.add(spoke);
      }
    }
    const centerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.030, 14), badgeMat);
    centerCap.rotation.z = Math.PI / 2;
    centerCap.position.x = sideSign * 0.116;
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
      new THREE.BoxGeometry(0.07, 0.14, 0.095),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
    );
    caliper.position.set(sideSign * 0.055, 0.07, 0.105);

    pivot.add(tireGroup, disc, caliper);
    group.add(pivot);
    wheels.push({ pivot, tire: tireGroup, front: wp.front });
  }

  const lbFront = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.032, 0.042), leftBlinkerMat);
  lbFront.position.set(frontHalfW * 0.76, Math.max(0.27, lightY - 0.048), frontZ - 0.008);
  const rbFront = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.032, 0.042), rightBlinkerMat);
  rbFront.position.set(-frontHalfW * 0.76, Math.max(0.27, lightY - 0.048), frontZ - 0.008);

  const lbRear = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.042, 0.045), leftBlinkerMat);
  lbRear.position.set(rearHalfW * 0.78, 0.495, tailZ + 0.004);
  const rbRear = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.042, 0.045), rightBlinkerMat);
  rbRear.position.set(-rearHalfW * 0.78, 0.495, tailZ + 0.004);
  bodyGroup.add(lbFront, rbFront, lbRear, rbRear);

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
