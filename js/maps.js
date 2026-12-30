window.MAPS = [
  {
    id: 'city_highway',
    name: 'Місто та Заміська Траса',
    icon: '🚦',
    desc: 'Місто та траса: обмеження 100 км/год, світлофори та поліція',
    gripLabel: 'Зчеплення: Асфальт ПДР',
    gripFactor: 1.0,
    roadWidth: 20,
    skyColor: 0x38bdf8,
    fogColor: 0xbae6fd,
    groundColor: 0x1e3a24,
    roadColor: 0x262b36,
    curbColor: 0xe2e8f0,
    accentColor: 0xfacc15,
    smokeColor: 0xf1f5f9,
    propType: 'city_highway',
    waypoints: [
      { x: -160, z: -120 },
      { x: -40, z: -120 },
      { x: 90, z: -135 },
      { x: 220, z: -70 },
      { x: 235, z: 60 },
      { x: 110, z: 140 },
      { x: -30, z: 120 },
      { x: -160, z: 120 },
      { x: -200, z: 0 }
    ]
  },
  {
    id: 'tokyo',
    name: 'Токіо Неон',
    icon: '🌃',
    desc: 'Нічний мегаполіс, хмарочоси та неонові віражі',
    gripLabel: 'Зчеплення: Стандарт',
    gripFactor: 1.0,
    roadWidth: 20,
    skyColor: 0x070b14,
    fogColor: 0x070b14,
    groundColor: 0x0a0f1c,
    roadColor: 0x1b2234,
    curbColor: 0xff2e63,
    accentColor: 0x08d9d6,
    smokeColor: 0xdbeafe,
    propType: 'tokyo',
    waypoints: [
      { x: 0, z: -130 },
      { x: 130, z: -130 },
      { x: 195, z: -55 },
      { x: 170, z: 45 },
      { x: 80, z: 35 },
      { x: 65, z: 120 },
      { x: -45, z: 145 },
      { x: -165, z: 95 },
      { x: -195, z: -15 },
      { x: -115, z: -100 }
    ]
  },
  {
    id: 'touge',
    name: 'Гірський Серпантин',
    icon: '🗻',
    desc: 'Круті гірські шпильки у стилі Akina Touge',
    gripLabel: 'Зчеплення: Середнє',
    gripFactor: 0.92,
    roadWidth: 18,
    skyColor: 0x0f1d18,
    fogColor: 0x0f1d18,
    groundColor: 0x13261b,
    roadColor: 0x262a34,
    curbColor: 0xf43f5e,
    accentColor: 0xfbbf24,
    smokeColor: 0xf1f5f9,
    propType: 'touge',
    waypoints: [
      { x: -155, z: -120 },
      { x: -15, z: -140 },
      { x: 130, z: -110 },
      { x: 190, z: -25 },
      { x: 85, z: -5 },
      { x: 180, z: 80 },
      { x: 105, z: 150 },
      { x: -25, z: 90 },
      { x: -130, z: 145 },
      { x: -195, z: 40 }
    ]
  },
  {
    id: 'canyon',
    name: 'Пустельний Каньйон',
    icon: '🏜️',
    desc: 'Швидкісні піщані дуги та довгі силові заноси',
    gripLabel: 'Зчеплення: Пильно',
    gripFactor: 0.85,
    roadWidth: 22,
    skyColor: 0x3b1d12,
    fogColor: 0x3b1d12,
    groundColor: 0x5c2d19,
    roadColor: 0x382e2a,
    curbColor: 0xf59e0b,
    accentColor: 0xfef3c7,
    smokeColor: 0xebd0b0,
    propType: 'canyon',
    waypoints: [
      { x: 0, z: -145 },
      { x: 155, z: -130 },
      { x: 225, z: -25 },
      { x: 185, z: 105 },
      { x: 45, z: 135 },
      { x: -95, z: 110 },
      { x: -200, z: 20 },
      { x: -150, z: -110 }
    ]
  },
  {
    id: 'ice',
    name: 'Льодова Арена',
    icon: '❄️',
    desc: 'Мінімум зчеплення — нескінченний дріфт на 360°!',
    gripLabel: 'Зчеплення: Лід (Екстрим)',
    gripFactor: 0.62,
    roadWidth: 23,
    skyColor: 0x0b1f33,
    fogColor: 0x0b1f33,
    groundColor: 0xdbeafe,
    roadColor: 0x254969,
    curbColor: 0x38bdf8,
    accentColor: 0xe0f2fe,
    smokeColor: 0xe0f2fe,
    propType: 'ice',
    waypoints: [
      { x: -120, z: -115 },
      { x: 35, z: -135 },
      { x: 170, z: -75 },
      { x: 165, z: 75 },
      { x: 30, z: 135 },
      { x: -135, z: 90 },
      { x: -175, z: -15 }
    ]
  },
  {
    id: 'ebisu',
    name: 'Дріфт-Парк Ебісу',
    icon: '🏁',
    desc: 'Технічна траса з перекладками для профі-комбо',
    gripLabel: 'Зчеплення: Дріфт-Спец',
    gripFactor: 0.9,
    roadWidth: 21,
    skyColor: 0x10131a,
    fogColor: 0x10131a,
    groundColor: 0x181c24,
    roadColor: 0x252a36,
    curbColor: 0x22c55e,
    accentColor: 0xffffff,
    smokeColor: 0xf8fafc,
    propType: 'ebisu',
    waypoints: [
      { x: -145, z: -95 },
      { x: 0, z: -115 },
      { x: 145, z: -95 },
      { x: 180, z: 0 },
      { x: 90, z: 65 },
      { x: 0, z: 15 },
      { x: -90, z: 65 },
      { x: -180, z: 0 }
    ]
  }
];

window.buildTrackSamples = function (map, samplesPerSegment = 24) {
  const pts = map.waypoints;
  const n = pts.length;
  const samples = [];

  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];

    for (let s = 0; s < samplesPerSegment; s++) {
      const t = s / samplesPerSegment;
      const t2 = t * t;
      const t3 = t2 * t;

      const x = 0.5 * (
        (2 * p1.x) +
        (-p0.x + p2.x) * t +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3
      );
      const z = 0.5 * (
        (2 * p1.z) +
        (-p0.z + p2.z) * t +
        (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * t2 +
        (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * t3
      );
      samples.push({ x, z });
    }
  }
  return samples;
};

function createAsphaltTexture(roadHex, lineHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#' + new THREE.Color(roadHex).getHexString();
  ctx.fillRect(0, 0, 512, 512);

  // Realistic fine tarmac aggregate grain
  for (let i = 0; i < 16000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},0.025)`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Subtle tire-wear tracks in both lanes
  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  ctx.fillRect(88, 0, 74, 512);
  ctx.fillRect(350, 0, 74, 512);

  // Painted outer solid shoulder lines
  ctx.fillStyle = 'rgba(248, 250, 252, 0.65)';
  ctx.fillRect(10, 0, 6, 512);
  ctx.fillRect(496, 0, 6, 512);

  // Crisp dashed center line
  ctx.fillStyle = lineHex || 'rgba(255, 255, 255, 0.78)';
  ctx.fillRect(251, 28, 10, 196);
  ctx.fillRect(251, 284, 10, 196);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function createAsphaltBumpTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 10000; i++) {
    const g = 100 + Math.floor(Math.random() * 56);
    ctx.fillStyle = `rgb(${g},${g},${g})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createCurbTexture(curbHex, isConcrete) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (isConcrete) {
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, 0, 64, 128);
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 62, 64, 4);
    ctx.fillRect(0, 124, 64, 4);
  } else {
    ctx.fillStyle = '#' + new THREE.Color(curbHex).getHexString();
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 64, 64, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createGroundTexture(groundHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const base = new THREE.Color(groundHex);
  ctx.fillStyle = '#' + base.getHexString();
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6500; i++) {
    const shade = Math.random() > 0.5 ? 1.12 : 0.86;
    const col = base.clone().multiplyScalar(shade);
    ctx.fillStyle = `rgba(${Math.round(col.r * 255)},${Math.round(col.g * 255)},${Math.round(col.b * 255)},0.45)`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 4, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(95, 95);
  return tex;
}

function createBuildingTexture(baseHex, litHex) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 256);
  for (let y = 12; y < 244; y += 22) {
    for (let x = 10; x < 118; x += 22) {
      ctx.fillStyle = Math.random() > 0.35 ? litHex : '#1e293b';
      ctx.fillRect(x, y, 14, 14);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createSkyDome(topHex, horizonHex) {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, topHex);
  grad.addColorStop(0.55, horizonHex);
  grad.addColorStop(1, horizonHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c);
  const geo = new THREE.SphereGeometry(750, 24, 16);
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false });
  return new THREE.Mesh(geo, mat);
}

function createSpeedSignTexture(limitText) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#ef4444';
  ctx.stroke();
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 52px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(limitText, 64, 68);
  return new THREE.CanvasTexture(c);
}

window.build3DTrack = function (map, samples) {
  const THREE = window.THREE;
  const trackGroup = new THREE.Group();

  // Atmospheric Sky Dome
  const skyTop = map.id === 'city_highway' ? '#0284c7' : (map.id === 'canyon' ? '#7c2d12' : '#050814');
  const skyHorizon = '#' + new THREE.Color(map.skyColor).getHexString();
  trackGroup.add(createSkyDome(skyTop, skyHorizon));

  // Textured Ground plane
  const groundGeo = new THREE.PlaneGeometry(1800, 1800);
  const groundMat = new THREE.MeshStandardMaterial({
    map: createGroundTexture(map.groundColor),
    roughness: 0.94,
    metalness: 0.04
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  trackGroup.add(ground);

  // Build road ribbon + alternating curb ribbon with UVs
  const n = samples.length;
  const halfW = map.roadWidth / 2;
  const curbW = halfW + 1.5;

  const roadVerts = [];
  const roadUVs = [];
  const curbVerts = [];
  const curbUVs = [];
  const roadIndices = [];
  const curbIndices = [];

  let accumDist = 0;
  for (let i = 0; i <= n; i++) {
    const curr = samples[i % n];
    const next = samples[(i + 1) % n];
    const dx = next.x - curr.x;
    const dz = next.z - curr.z;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;

    roadVerts.push(curr.x - nx * halfW, 0.02, curr.z - nz * halfW);
    roadVerts.push(curr.x + nx * halfW, 0.02, curr.z + nz * halfW);
    roadUVs.push(0, accumDist * 0.05, 1, accumDist * 0.05);

    curbVerts.push(curr.x - nx * curbW, 0.0, curr.z - nz * curbW);
    curbVerts.push(curr.x + nx * curbW, 0.0, curr.z + nz * curbW);
    curbUVs.push(0, accumDist * 0.2, 1, accumDist * 0.2);

    accumDist += len;

    if (i < n) {
      const idx = i * 2;
      roadIndices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
      curbIndices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
    }
  }

  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadVerts, 3));
  roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(roadUVs, 2));
  roadGeo.setIndex(roadIndices);
  roadGeo.computeVertexNormals();
  const roadMat = new THREE.MeshStandardMaterial({
    map: createAsphaltTexture(map.roadColor, map.id === 'tokyo' ? 'rgba(8,217,214,0.65)' : 'rgba(255,255,255,0.75)'),
    bumpMap: createAsphaltBumpTexture(),
    bumpScale: 0.04,
    roughness: map.id === 'ice' ? 0.22 : 0.85,
    metalness: map.id === 'ice' ? 0.35 : 0.06,
    side: THREE.DoubleSide
  });
  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.receiveShadow = true;
  trackGroup.add(roadMesh);

  const curbGeo = new THREE.BufferGeometry();
  curbGeo.setAttribute('position', new THREE.Float32BufferAttribute(curbVerts, 3));
  curbGeo.setAttribute('uv', new THREE.Float32BufferAttribute(curbUVs, 2));
  curbGeo.setIndex(curbIndices);
  curbGeo.computeVertexNormals();
  const curbMat = new THREE.MeshStandardMaterial({
    map: createCurbTexture(map.curbColor, map.id === 'city_highway'),
    emissive: map.id === 'tokyo' ? new THREE.Color(map.curbColor) : new THREE.Color(0x000000),
    emissiveIntensity: 0.35,
    roughness: 0.78,
    side: THREE.DoubleSide
  });
  const curbMesh = new THREE.Mesh(curbGeo, curbMat);
  curbMesh.receiveShadow = true;
  trackGroup.add(curbMesh);

  // Start / Finish Gate
  const p0 = samples[0];
  const p1 = samples[1];
  const startAngle = Math.atan2(p1.x - p0.x, p1.z - p0.z);
  const gate = new THREE.Group();
  gate.position.set(p0.x, 0, p0.z);
  gate.rotation.y = startAngle;

  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3 });
  const bannerMat = new THREE.MeshStandardMaterial({
    color: map.curbColor,
    emissive: new THREE.Color(map.curbColor),
    emissiveIntensity: 0.6
  });

  const pL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8, 1.2), pillarMat);
  pL.position.set(-halfW - 1, 4, 0);
  const pR = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8, 1.2), pillarMat);
  pR.position.set(halfW + 1, 4, 0);
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(map.roadWidth + 3.4, 1.8, 1.2), bannerMat);
  topBar.position.set(0, 7.5, 0);
  gate.add(pL, pR, topBar);
  trackGroup.add(gate);

  // Clean, realistic Scenery Props (50% cleaner, natural spacing without clutter)
  const propCount = 28;
  for (let i = 0; i < propCount; i++) {
    const s = samples[Math.floor((i / propCount) * n)];
    const side = i % 2 === 0 ? 1 : -1;
    const next = samples[(Math.floor((i / propCount) * n) + 1) % n];
    const dx = next.x - s.x;
    const dz = next.z - s.z;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;
    const distOut = halfW + 12 + (i % 4) * 9;
    const px = s.x + nx * side * distOut;
    const pz = s.z + nz * side * distOut;

    if (map.propType === 'city_highway') {
      if (px < 10) {
        // Clean Cityscape: modern buildings + streetlamps
        const h = 15 + (i % 5) * 7;
        const w = 11 + (i % 3) * 2;
        const bTex = createBuildingTexture(i % 2 === 0 ? '#334155' : '#475569', '#fef08a');
        const bMat = new THREE.MeshStandardMaterial({ map: bTex, roughness: 0.72 });
        const bldg = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), bMat);
        bldg.position.set(px, h / 2, pz);
        bldg.castShadow = true;
        trackGroup.add(bldg);

        const lx = s.x + nx * side * (halfW + 3.0);
        const lz = s.z + nz * side * (halfW + 3.0);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 6.2, 6), pillarMat);
        pole.position.set(lx, 3.1, lz);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        bulb.position.set(lx, 6.2, lz);
        trackGroup.add(pole, bulb);
      } else {
        // Clean Countryside: natural varied pine & oak trees + highway guardrails
        const treeScale = 0.85 + (i % 3) * 0.2;
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22 * treeScale, 0.36 * treeScale, 3.2 * treeScale, 7),
          new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.92 })
        );
        trunk.position.set(px, 1.6 * treeScale, pz);
        trunk.castShadow = true;
        const pineColors = [0x14532d, 0x166534, 0x15803d];
        const pineMat = new THREE.MeshStandardMaterial({ color: pineColors[i % 3], roughness: 0.88 });
        const cone1 = new THREE.Mesh(new THREE.ConeGeometry(3.1 * treeScale, 5.0 * treeScale, 9), pineMat);
        cone1.position.set(px, 4.4 * treeScale, pz);
        cone1.castShadow = true;
        const cone2 = new THREE.Mesh(new THREE.ConeGeometry(2.2 * treeScale, 4.1 * treeScale, 9), pineMat);
        cone2.position.set(px, 6.8 * treeScale, pz);
        cone2.castShadow = true;
        trackGroup.add(trunk, cone1, cone2);

        // Highway guardrail post + reflector along outer shoulder
        const gx = s.x + nx * side * (halfW + 1.8);
        const gz = s.z + nz * side * (halfW + 1.8);
        const gAng = Math.atan2(dx, dz);
        const railSeg = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.32, 6.5),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.35 })
        );
        railSeg.position.set(gx, 0.65, gz);
        railSeg.rotation.y = gAng;
        const railPost = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.85, 0.16),
          new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 })
        );
        railPost.position.set(gx, 0.42, gz);
        trackGroup.add(railSeg, railPost);
      }
    } else if (map.propType === 'tokyo') {
      const h = 18 + (i % 6) * 8;
      const bMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.45, roughness: 0.45 });
      const bldg = new THREE.Mesh(new THREE.BoxGeometry(10, h, 10), bMat);
      bldg.position.set(px, h / 2, pz);
      trackGroup.add(bldg);
    } else if (map.propType === 'touge') {
      const tree = new THREE.Mesh(
        new THREE.ConeGeometry(3.0, 10, 7),
        new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.9 })
      );
      tree.position.set(px, 5, pz);
      trackGroup.add(tree);
    } else if (map.propType === 'canyon') {
      const h = 7 + (i % 4) * 4;
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(4.0, 0),
        new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.95 })
      );
      rock.scale.set(1.2, h / 6, 1.2);
      rock.position.set(px, h / 2 - 1, pz);
      trackGroup.add(rock);
    } else if (map.propType === 'ice') {
      const crystal = new THREE.Mesh(
        new THREE.ConeGeometry(3.0, 10, 5),
        new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.25, metalness: 0.25 })
      );
      crystal.position.set(px, 5, pz);
      trackGroup.add(crystal);
    } else {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 8.5, 8),
        new THREE.MeshStandardMaterial({ color: 0x475569 })
      );
      pole.position.set(px, 4.25, pz);
      trackGroup.add(pole);
    }
  }

  // 3D Traffic Lights, Crosswalks & Pedestrians for City & Highway map
  const trafficLights = [];
  const pedestrians = [];
  if (map.id === 'city_highway') {
    const lightIndices = [
      Math.floor(n * 0.06),
      Math.floor(n * 0.16),
      Math.floor(n * 0.68),
      Math.floor(n * 0.78),
      Math.floor(n * 0.90)
    ];
    for (let li = 0; li < lightIndices.length; li++) {
      const idx = lightIndices[li];
      const s = samples[idx];
      const next = samples[(idx + 1) % n];
      const ang = Math.atan2(next.x - s.x, next.z - s.z);
      const nx = Math.cos(ang);
      const nz = -Math.sin(ang);

      const tlGroup = new THREE.Group();
      tlGroup.position.set(s.x + nx * (halfW + 1.5), 0, s.z + nz * (halfW + 1.5));
      tlGroup.rotation.y = ang;

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 6.5, 8), pillarMat);
      pole.position.y = 3.25;
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.8, 0.72), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
      box.position.y = 5.6;

      const initState = li % 2 === 0 ? 'green' : 'red';
      const redMat = new THREE.MeshBasicMaterial({ color: initState === 'red' ? 0xef4444 : 0x450a0a });
      const yellowMat = new THREE.MeshBasicMaterial({ color: 0x422006 });
      const greenMat = new THREE.MeshBasicMaterial({ color: initState === 'green' ? 0x22c55e : 0x14532d });
      const redBulb = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 10), redMat);
      redBulb.position.set(0, 6.4, -0.37);
      const yellowBulb = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 10), yellowMat);
      yellowBulb.position.set(0, 5.6, -0.37);
      const greenBulb = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 10), greenMat);
      greenBulb.position.set(0, 4.8, -0.37);

      tlGroup.add(pole, box, redBulb, yellowBulb, greenBulb);
      trackGroup.add(tlGroup);

      // Crosswalk (пішохідний перехід) on the asphalt at each traffic light
      const cwGroup = new THREE.Group();
      cwGroup.position.set(s.x, 0.035, s.z);
      cwGroup.rotation.y = ang;
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      for (let x = -halfW + 1.5; x <= halfW - 1.5; x += 2.2) {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 3.6), stripeMat);
        stripe.rotation.x = -Math.PI / 2;
        stripe.position.x = x;
        cwGroup.add(stripe);
      }
      trackGroup.add(cwGroup);

      trafficLights.push({
        x: s.x,
        z: s.z,
        idx,
        state: initState,
        nextState: initState === 'green' ? 'red' : 'green',
        timer: (li * 3) % 8,
        redMat,
        yellowMat,
        greenMat,
        passedCooldown: 0
      });
    }

    // Spawn 28 3D Pedestrians (some crossing crosswalks, some walking along sidewalks)
    const shirtColors = [0xef4444, 0x3b82f6, 0x22c55e, 0xf59e0b, 0xa855f7, 0xf8fafc];
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.7 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });

    for (let pi = 0; pi < 28; pi++) {
      const pGroup = new THREE.Group();
      const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColors[pi % shirtColors.length], roughness: 0.8 });

      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.65, 0.25), shirtMat);
      torso.position.y = 1.05;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), skinMat);
      head.position.y = 1.58;
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.68, 0.16), pantsMat);
      legL.position.set(-0.11, 0.36, 0);
      const legR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.68, 0.16), pantsMat);
      legR.position.set(0.11, 0.36, 0);

      pGroup.add(torso, head, legL, legR);
      trackGroup.add(pGroup);

      const isCrosswalker = pi < 10;
      if (isCrosswalker) {
        const tl = trafficLights[pi % trafficLights.length];
        const s = samples[tl.idx];
        const next = samples[(tl.idx + 1) % n];
        const ang = Math.atan2(next.x - s.x, next.z - s.z);
        const nx = Math.cos(ang);
        const nz = -Math.sin(ang);
        const dir = pi % 2 === 0 ? 1 : -1;
        pedestrians.push({
          mesh: pGroup,
          legL,
          legR,
          type: 'crosswalk',
          cx: s.x,
          cz: s.z,
          nx,
          nz,
          ang,
          offset: dir * (halfW + 1.2),
          dir: -dir,
          halfW,
          tl,
          phase: Math.random() * 6,
          hitCooldown: 0
        });
      } else {
        // Sidewalk walker in city
        const sIdx = Math.floor(((pi - 10) / 18) * n);
        const s = samples[sIdx];
        const next = samples[(sIdx + 1) % n];
        const ang = Math.atan2(next.x - s.x, next.z - s.z);
        const nx = Math.cos(ang);
        const nz = -Math.sin(ang);
        const side = pi % 2 === 0 ? 1 : -1;
        pGroup.position.set(s.x + nx * side * (halfW + 2.5), 0, s.z + nz * side * (halfW + 2.5));
        pedestrians.push({
          mesh: pGroup,
          legL,
          legR,
          type: 'sidewalk',
          idx: sIdx,
          side,
          halfW,
          phase: Math.random() * 6,
          hitCooldown: 0
        });
      }
    }
  }

  // 3D Speed Limit Road Signs for City+Highway (100 km/h)
  if (map.id === 'city_highway') {
    const sign100Tex = createSpeedSignTexture('100');
    for (const sCfg of [
      { idx: Math.floor(n * 0.03), tex: sign100Tex },
      { idx: Math.floor(n * 0.28), tex: sign100Tex },
      { idx: Math.floor(n * 0.72), tex: sign100Tex }
    ]) {
      const s = samples[sCfg.idx];
      const next = samples[(sCfg.idx + 1) % n];
      const ang = Math.atan2(next.x - s.x, next.z - s.z);
      const nx = Math.cos(ang);
      const nz = -Math.sin(ang);
      const sg = new THREE.Group();
      sg.position.set(s.x + nx * (halfW + 2.2), 0, s.z + nz * (halfW + 2.2));
      sg.rotation.y = ang;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.6, 6), pillarMat);
      post.position.y = 1.8;
      const plate = new THREE.Mesh(new THREE.CircleGeometry(0.85, 16), new THREE.MeshBasicMaterial({ map: sCfg.tex, side: THREE.DoubleSide }));
      plate.position.y = 3.4;
      plate.rotation.y = Math.PI;
      sg.add(post, plate);
      trackGroup.add(sg);
    }
  }

  trackGroup.userData.trafficLights = trafficLights;
  trackGroup.userData.pedestrians = pedestrians;
  return trackGroup;
};
