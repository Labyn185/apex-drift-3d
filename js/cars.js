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
  }
];

window.CAR_COLORS = [
  '#1d4ed8',
  '#94a3b8',
  '#dc2626',
  '#ff2e63',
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

// Build detailed 3D car mesh in Three.js (+Z is forward, +Y is up)
window.build3DCar = function (carDef, colorHex, skinId, visualMods = {}) {
  const THREE = window.THREE;
  const group = new THREE.Group();

  let bodyColor = new THREE.Color(colorHex);
  let metalness = 0.45;
  let roughness = 0.28;
  let emissive = new THREE.Color(0x000000);

  if (skinId === 'matte_carbon') {
    metalness = 0.25;
    roughness = 0.78;
    bodyColor = new THREE.Color(colorHex).multiplyScalar(0.65);
  } else if (skinId === 'chrome') {
    metalness = 0.92;
    roughness = 0.1;
  } else if (skinId === 'dubai_gold') {
    bodyColor = new THREE.Color('#fbbf24');
    metalness = 0.95;
    roughness = 0.12;
  } else if (skinId === 'neon_cyber') {
    metalness = 0.6;
    roughness = 0.2;
    emissive = new THREE.Color(colorHex).multiplyScalar(0.22);
  }

  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyColor,
    metalness,
    roughness,
    emissive
  });

  const darkMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.4, roughness: 0.6 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0b1324, metalness: 0.85, roughness: 0.1, transparent: true, opacity: 0.82 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.1 });

  const W = carDef.physics.width * (visualMods.widebody ? 1.12 : 1.0);
  const L = carDef.physics.length;

  // Suspended body group (rolls & pitches independently of wheels!)
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  // Smooth Curved Automotive Side-Profile Silhouette (ExtrudeGeometry with Bevel!)
  const halfL = L / 2;
  const sideShape = new THREE.Shape();
  // X = Z-axis (front is +halfL, rear is -halfL), Y = height
  sideShape.moveTo(-halfL + 0.08, 0.22);
  sideShape.lineTo(halfL - 0.12, 0.20);
  // Front bumper & sloped nose
  sideShape.quadraticCurveTo(halfL + 0.06, 0.34, halfL - 0.05, 0.54);
  // Smooth aerodynamic hood
  sideShape.quadraticCurveTo(halfL * 0.55, 0.68, L * 0.18, 0.72);
  // Sloped windshield
  sideShape.lineTo(-L * 0.02, 1.12);
  // Curved roofline (fastback for Audi, coupe for BMW/Mercedes)
  if (carDef.brand === 'audi') {
    sideShape.quadraticCurveTo(-L * 0.24, 1.13, -halfL + 0.18, 0.76);
  } else {
    sideShape.quadraticCurveTo(-L * 0.18, 1.13, -L * 0.28, 0.80);
    sideShape.lineTo(-halfL + 0.1, 0.74);
  }
  // Rear trunk & bumper
  sideShape.lineTo(-halfL, 0.44);
  sideShape.lineTo(-halfL + 0.08, 0.22);

  const extrudeW = W * 0.84;
  const bodyGeo = new THREE.ExtrudeGeometry(sideShape, {
    depth: extrudeW,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.09,
    bevelSegments: 5,
    curveSegments: 14
  });
  // Rotate so X->Z (length) and Z->X (width), centered at X=0
  bodyGeo.translate(0, 0, -extrudeW / 2);
  bodyGeo.rotateY(-Math.PI / 2);

  const mainBody = new THREE.Mesh(bodyGeo, bodyMat);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  bodyGroup.add(mainBody);

  // Exterior tinted glass wrap + pillars (hidden in 1st-person so it NEVER blocks view!)
  const exteriorCabin = new THREE.Group();
  const glassShape = new THREE.Shape();
  glassShape.moveTo(L * 0.20, 0.73);
  glassShape.lineTo(L * 0.01, 1.13);
  glassShape.lineTo(-L * 0.26, 1.10);
  glassShape.lineTo(-L * 0.36, 0.75);
  glassShape.closePath();

  // Make glass wider than mainBody bevel (W*0.84 + 0.18 = ~W*0.92) so windows are clearly visible on sides, front & rear!
  const glassW = extrudeW + 0.22;
  const cabinGlassGeo = new THREE.ExtrudeGeometry(glassShape, {
    depth: glassW,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 2
  });
  cabinGlassGeo.translate(0, 0, -glassW / 2);
  cabinGlassGeo.rotateY(-Math.PI / 2);
  const cabinMesh = new THREE.Mesh(cabinGlassGeo, glassMat);
  exteriorCabin.add(cabinMesh);

  // Explicit sloped Front & Rear Windshield panels (guaranteed visible above 0.12m bevel!)
  const frontGlassPanel = new THREE.Mesh(
    new THREE.BoxGeometry(extrudeW * 0.86, 0.04, 0.96),
    glassMat
  );
  frontGlassPanel.position.set(0, 0.97, L * 0.12);
  frontGlassPanel.rotation.x = 0.43;

  const rearGlassPanel = new THREE.Mesh(
    new THREE.BoxGeometry(extrudeW * 0.84, 0.04, 0.98),
    glassMat
  );
  rearGlassPanel.position.set(0, 0.96, -L * 0.28);
  rearGlassPanel.rotation.x = -0.36;

  exteriorCabin.add(frontGlassPanel, rearGlassPanel);

  // Roof cap on top of glass + Shark-fin antenna (or Police Lightbar!)
  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(extrudeW * 0.88, 0.04, L * 0.25), bodyMat);
  roofCap.position.set(0, 1.14, -L * 0.14);
  const sharkFin = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 4), darkMat);
  sharkFin.position.set(0, 1.21, -L * 0.23);
  sharkFin.rotation.x = -0.3;
  exteriorCabin.add(roofCap, sharkFin);

  let policeRedMat = null;
  let policeBlueMat = null;
  let policeLight = null;
  if (visualMods.isPolice) {
    policeRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    policeBlueMat = new THREE.MeshBasicMaterial({ color: 0x1e3a8a });
    const barBase = new THREE.Mesh(new THREE.BoxGeometry(extrudeW * 0.72, 0.06, 0.22), darkMat);
    barBase.position.set(0, 1.18, -L * 0.10);
    const redBeacon = new THREE.Mesh(new THREE.BoxGeometry(extrudeW * 0.34, 0.09, 0.22), policeRedMat);
    redBeacon.position.set(-extrudeW * 0.18, 1.22, -L * 0.10);
    const blueBeacon = new THREE.Mesh(new THREE.BoxGeometry(extrudeW * 0.34, 0.09, 0.22), policeBlueMat);
    blueBeacon.position.set(extrudeW * 0.18, 1.22, -L * 0.10);
    policeLight = new THREE.PointLight(0xef4444, 2.5, 28);
    policeLight.position.set(0, 1.6, -L * 0.10);
    // White police doors
    const whiteDoor = new THREE.Mesh(new THREE.BoxGeometry(extrudeW + 0.22, 0.26, L * 0.36), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }));
    whiteDoor.position.set(0, 0.48, -L * 0.04);
    exteriorCabin.add(barBase, redBeacon, blueBeacon, policeLight);
    bodyGroup.add(whiteDoor);
  }

  // B-pillars & window trim separating front/rear side windows
  for (const sx of [-1, 1]) {
    const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.35, 0.07), darkMat);
    bPillar.position.set(sx * (glassW / 2 + 0.015), 0.91, -L * 0.10);
    exteriorCabin.add(bPillar);
  }
  bodyGroup.add(exteriorCabin);

  // Small realistic exterior details (positioned outside the 0.12m bevel)
  const hoodVent = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.03, 0.24), darkMat);
  hoodVent.position.set(0, 0.76, L * 0.28);
  hoodVent.rotation.x = 0.09;
  bodyGroup.add(hoodVent);

  const lowerIntake = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.11, 0.06), darkMat);
  lowerIntake.position.set(0, 0.29, L / 2 + 0.07);
  bodyGroup.add(lowerIntake);

  const fuelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 12), darkMat);
  fuelCap.rotation.z = Math.PI / 2;
  fuelCap.position.set(extrudeW / 2 + 0.13, 0.62, -L * 0.28);
  bodyGroup.add(fuelCap);

  for (const sx of [-1, 1]) {
    // Side fender vent
    const sideVent = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.07), darkMat);
    sideVent.position.set(sx * (extrudeW / 2 + 0.13), 0.50, L * 0.19);
    // Door vertical seam line
    const doorSeam = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.38, 0.02), darkMat);
    doorSeam.position.set(sx * (extrudeW / 2 + 0.13), 0.48, -L * 0.12);
    bodyGroup.add(sideVent, doorSeam);
  }

  for (const sx of [-1, 1]) {
    // Side skirts & door handles
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, L * 0.52), darkMat);
    skirt.position.set(sx * (W * 0.49), 0.23, 0);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, 0.16), chromeMat);
    handle.position.set(sx * (W * 0.51), 0.58, -0.05);
    bodyGroup.add(skirt, handle);

    // Rounded Side Mirrors with stalks
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.05), darkMat);
    stalk.position.set(sx * (W * 0.48), 0.78, L * 0.12);
    const mirror = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), bodyMat);
    mirror.scale.set(1.2, 0.75, 0.9);
    mirror.position.set(sx * (W * 0.55), 0.80, L * 0.11);
    bodyGroup.add(stalk, mirror);

    // Quad / Dual Chrome Exhaust Tips
    for (const exOff of [0.34, 0.48]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 12), chromeMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(sx * exOff, 0.23, -L / 2 - 0.05);
      bodyGroup.add(pipe);
    }
  }

  // Rear license plate
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.13, 0.03), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
  plate.position.set(0, 0.44, -L / 2 - 0.02);
  bodyGroup.add(plate);

  // Real 3D Headlight SpotLight casting light on the asphalt ahead
  const headLightSpot = new THREE.SpotLight(0xfef9c3, 1.8, 55, Math.PI / 5, 0.45, 1.2);
  headLightSpot.position.set(0, 0.65, L / 2);
  const headTarget = new THREE.Object3D();
  headTarget.position.set(0, 0.0, L / 2 + 18);
  bodyGroup.add(headLightSpot, headTarget);
  headLightSpot.target = headTarget;

  // Front splitter
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.06, 0.32), darkMat);
  splitter.position.set(0, 0.20, L / 2 + 0.04);
  bodyGroup.add(splitter);

  // Rear diffuser
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, 0.12, 0.24), darkMat);
  diffuser.position.set(0, 0.24, -L / 2 + 0.02);
  bodyGroup.add(diffuser);

  // Detailed 1st-Person Cockpit Interior (A-pillars, dashboard, LIVE digital gauges, sport steering wheel)
  const cockpitGroup = new THREE.Group();
  const dashMat = new THREE.MeshStandardMaterial({ color: 0x161b26, roughness: 0.75, metalness: 0.2 });

  // Live 2D CanvasTexture for 3D Digital Gauge Cluster inside the car
  const dashCanvas = document.createElement('canvas');
  dashCanvas.width = 512;
  dashCanvas.height = 160;
  const dashCtx = dashCanvas.getContext('2d');
  const dashTexture = new THREE.CanvasTexture(dashCanvas);
  const screenMat = new THREE.MeshBasicMaterial({ map: dashTexture });

  const accentCol = carDef.brand === 'bmw' ? 0x3b82f6 : (carDef.brand === 'mercedes' ? 0xe2e8f0 : 0xff2e63);
  const badgeMat = new THREE.MeshBasicMaterial({ color: accentCol });

  // Dashboard (торпедо)
  const dash = new THREE.Mesh(new THREE.BoxGeometry(W * 0.84, 0.24, 0.52), dashMat);
  dash.position.set(0, 0.76, 0.66);
  cockpitGroup.add(dash);

  // Digital Gauge Cluster behind wheel
  const gaugeHood = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.17, 0.12), dashMat);
  gaugeHood.position.set(0, 0.92, 0.58);
  const gaugeScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), screenMat);
  gaugeScreen.position.set(0, 0.92, 0.515);
  gaugeScreen.rotation.y = Math.PI;
  cockpitGroup.add(gaugeHood, gaugeScreen);

  // Center Infotainment Screen
  const centerScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.14), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  centerScreen.position.set(0.42, 0.9, 0.55);
  centerScreen.rotation.y = Math.PI + 0.18;
  cockpitGroup.add(centerScreen);

  // Left & Right A-Pillars framing the windshield (never blocking center view!)
  for (const sx of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.68, 0.08), dashMat);
    pillar.position.set(sx * (W * 0.39), 1.06, 0.45);
    pillar.rotation.x = 0.58;
    pillar.rotation.z = sx * 0.12;
    cockpitGroup.add(pillar);
  }

  // Sport Steering Wheel (3-spoke + center badge)
  const cockpitWheel = new THREE.Group();
  cockpitWheel.position.set(0, 0.89, 0.34);
  cockpitWheel.rotation.x = -0.28;

  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.024, 10, 24), darkMat);
  const topMarker = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 0.052), badgeMat);
  topMarker.position.set(0, 0.18, 0);
  const spokeL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.032, 0.02), chromeMat);
  spokeL.position.set(-0.08, 0, 0);
  const spokeR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.032, 0.02), chromeMat);
  spokeR.position.set(0.08, 0, 0);
  const spokeB = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.16, 0.02), chromeMat);
  spokeB.position.set(0, -0.08, 0);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 16), darkMat);
  hub.rotation.x = Math.PI / 2;
  const hubBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.045, 14), badgeMat);
  hubBadge.rotation.x = Math.PI / 2;

  cockpitWheel.add(wheelRim, topMarker, spokeL, spokeR, spokeB, hub, hubBadge);
  cockpitGroup.add(cockpitWheel);

  cockpitGroup.visible = false;
  bodyGroup.add(cockpitGroup);

  // Racing Livery stripes if skinId === 'racing_livery' or 'neon_cyber'
  if (skinId === 'racing_livery' || skinId === 'neon_cyber') {
    const stripeCol = skinId === 'neon_cyber' ? 0x08d9d6 : (carDef.brand === 'bmw' ? 0x38bdf8 : 0xff2e63);
    const stripeMat = new THREE.MeshStandardMaterial({
      color: stripeCol,
      emissive: skinId === 'neon_cyber' ? new THREE.Color(stripeCol) : new THREE.Color(0x000000),
      emissiveIntensity: 0.8
    });
    const stripe1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, L * 0.96), stripeMat);
    stripe1.position.set(-0.14, 0.81, 0);
    const stripe2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, L * 0.96), stripeMat);
    stripe2.position.set(0.14, 0.81, 0);
    group.add(stripe1, stripe2);
  }

  // Brand-specific front grilles & headlights (+Z is front)
  const frontZ = L / 2 + 0.01;
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 1.5 });

  if (carDef.brand === 'bmw') {
    // Iconic BMW Twin Kidney Grilles
    const kidneyL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.06), darkMat);
    kidneyL.position.set(-0.22, 0.5, frontZ);
    const kidneyR = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.06), darkMat);
    kidneyR.position.set(0.22, 0.5, frontZ);
    const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.32, 0.04), chromeMat);
    rimL.position.set(-0.22, 0.5, frontZ - 0.01);
    const rimR = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.32, 0.04), chromeMat);
    rimR.position.set(0.22, 0.5, frontZ - 0.01);
    group.add(rimL, rimR, kidneyL, kidneyR);

    // Angel Eyes Headlights
    for (const sx of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.06), headMat);
      hl.position.set(sx * (W * 0.33), 0.56, frontZ);
      group.add(hl);
    }
  } else if (carDef.brand === 'mercedes') {
    // Panamericana wide grille with vertical chrome slats
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.24, 0.06), darkMat);
    grille.position.set(0, 0.48, frontZ);
    group.add(grille);
    for (let x = -0.38; x <= 0.38; x += 0.12) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.07), chromeMat);
      slat.position.set(x, 0.48, frontZ);
      group.add(slat);
    }
    // Star badge
    const star = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12), chromeMat);
    star.rotation.x = Math.PI / 2;
    star.position.set(0, 0.5, frontZ + 0.01);
    group.add(star);

    for (const sx of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.13, 0.06), headMat);
      hl.position.set(sx * (W * 0.35), 0.58, frontZ);
      group.add(hl);
    }
  } else if (carDef.brand === 'audi') {
    // Singleframe wide hexagonal grille + 4 rings hint
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.28, 0.06), darkMat);
    grille.position.set(0, 0.46, frontZ);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.11, 0.32, 0.04), chromeMat);
    frame.position.set(0, 0.46, frontZ - 0.01);
    group.add(frame, grille);

    // Sleek Matrix LED strip headlights
    for (const sx of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.09, 0.06), headMat);
      hl.position.set(sx * (W * 0.34), 0.56, frontZ);
      group.add(hl);
    }
  } else {
    // JDM / Hyper front grille & headlights
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 0.06), darkMat);
    grille.position.set(0, 0.42, frontZ);
    group.add(grille);
    for (const sx of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.06), headMat);
      hl.position.set(sx * (W * 0.33), 0.55, frontZ);
      group.add(hl);
    }
  }

  // Taillights (glow brighter on brake/drift)
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0xff1e42, emissiveIntensity: 0.6 });
  const tailZ = -L / 2 - 0.01;
  const taillights = [];
  if (carDef.brand === 'audi') {
    // Full-width Audi LED lightbar
    const bar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.1, 0.06), tailMat);
    bar.position.set(0, 0.6, tailZ);
    group.add(bar);
    taillights.push(bar);
  } else {
    for (const sx of [-1, 1]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.06), tailMat);
      tl.position.set(sx * (W * 0.31), 0.6, tailZ);
      group.add(tl);
      taillights.push(tl);
    }
  }

  // Spoiler (standard lip or big GT Wing)
  if (visualMods.gt_wing) {
    const pylonL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.18), darkMat);
    pylonL.position.set(-W * 0.25, 0.96, -L / 2 + 0.25);
    const pylonR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.18), darkMat);
    pylonR.position.set(W * 0.25, 0.96, -L / 2 + 0.25);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(W * 1.08, 0.06, 0.34), darkMat);
    wing.position.set(0, 1.15, -L / 2 + 0.2);
    group.add(pylonL, pylonR, wing);
  } else {
    const lip = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.08, 0.18), darkMat);
    lip.position.set(0, 0.84, -L / 2 + 0.12);
    group.add(lip);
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

  // 4 Multi-Spoke Alloy Wheels + Visible Brake Discs & Red Calipers
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 22);
  wheelGeo.rotateZ(Math.PI / 2);
  const rimBarrelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.27, 18);
  rimBarrelGeo.rotateZ(Math.PI / 2);
  const discGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.06, 16);
  discGeo.rotateZ(Math.PI / 2);

  const wheels = [];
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
    const tire = new THREE.Mesh(wheelGeo, darkMat);
    const rimInner = new THREE.Mesh(rimBarrelGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 }));
    tire.castShadow = true;
    tireGroup.add(tire, rimInner);

    // 5-spoke chrome alloy spokes on outer wheel face
    const sideSign = wp.x > 0 ? 1 : -1;
    for (let sp = 0; sp < 5; sp++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.44, 0.045), chromeMat);
      spoke.position.x = sideSign * 0.135;
      spoke.rotation.x = (sp / 5) * Math.PI;
      tireGroup.add(spoke);
    }

    // Brake disc & red caliper (stationary inside pivot)
    const disc = new THREE.Mesh(discGeo, chromeMat);
    const caliper = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.16, 0.11),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
    );
    caliper.position.set(sideSign * 0.06, 0.08, 0.12);

    pivot.add(tireGroup, disc, caliper);
    group.add(pivot);
    wheels.push({ pivot, tire: tireGroup, front: wp.front });
  }

  // Nitro exhaust flames
  const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 });
  const flameGeo = new THREE.ConeGeometry(0.14, 0.9, 8);
  flameGeo.rotateX(-Math.PI / 2);
  const flameL = new THREE.Mesh(flameGeo, flameMat);
  flameL.position.set(-0.42, 0.32, -L / 2 - 0.42);
  flameL.visible = false;
  const flameR = new THREE.Mesh(flameGeo, flameMat);
  flameR.position.set(0.42, 0.32, -L / 2 - 0.42);
  flameR.visible = false;
  group.add(flameL, flameR);

  // Turn Signal Lamps (3D front & rear amber lights; +X is Left when facing +Z)
  const leftBlinkerMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0xf59e0b, emissiveIntensity: 0 });
  const rightBlinkerMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0xf59e0b, emissiveIntensity: 0 });

  for (const zPos of [frontZ, tailZ]) {
    const lb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), leftBlinkerMat);
    lb.position.set(W * 0.45, 0.56, zPos);
    const rb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), rightBlinkerMat);
    rb.position.set(-W * 0.45, 0.56, zPos);
    group.add(lb, rb);
  }

  group.userData = {
    bodyGroup,
    wheels,
    taillights,
    tailMat,
    flames: [flameL, flameR],
    underglowMesh,
    cockpitWheel,
    exteriorCabin,
    cockpitGroup,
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

window.update3DCarDashboard = function (carMesh, st) {
  const ud = carMesh.userData;
  if (!ud || !ud.dashCtx) return;
  const ctx = ud.dashCtx;
  const w = 512;
  const h = 160;

  ctx.fillStyle = '#070b14';
  ctx.fillRect(0, 0, w, h);

  // Border
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  // Blinkers on dashboard
  ctx.font = 'bold 34px sans-serif';
  ctx.fillStyle = st.leftBlink ? '#22c55e' : '#1e293b';
  ctx.fillText('◀', 20, 44);
  ctx.fillStyle = st.rightBlink ? '#22c55e' : '#1e293b';
  ctx.fillText('▶', w - 54, 44);

  // Engine / Stall status (Ukrainian)
  ctx.font = 'bold 18px sans-serif';
  if (!st.engineOn) {
    ctx.fillStyle = '#ef4444';
    ctx.fillText(st.stalled ? 'ЗАГЛОХ!' : 'МОТОР ВИМК', 70, 38);
  } else {
    ctx.fillStyle = '#4ade80';
    ctx.fillText('МОТОР ОК', 70, 38);
  }

  // Clutch indicator (Ukrainian)
  if (st.clutch) {
    ctx.fillStyle = '#a855f7';
    ctx.fillText('ЗЧЕПЛ.', 325, 38);
  }

  // Gear in center
  ctx.fillStyle = '#08d9d6';
  ctx.font = 'bold 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(st.gearLabel, w / 2, 95);

  // Speed on left
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 46px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${st.speedKmh}`, 28, 118);
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('КМ/ГОД', 28, 142);

  // RPM bar & number on right
  const rpmPct = Math.min(1, st.rpm / 8000);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(320, 88, 168, 22);
  ctx.fillStyle = rpmPct > 0.82 ? '#ef4444' : '#22c55e';
  ctx.fillRect(320, 88, 168 * rpmPct, 22);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${Math.round(st.rpm)} ОБ/ХВ`, 488, 138);
  ctx.textAlign = 'left';

  ud.dashTexture.needsUpdate = true;
};
