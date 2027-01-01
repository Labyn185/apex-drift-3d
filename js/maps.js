window.MAPS = [
  {
    id: 'city_highway',
    name: 'Місто та Заміська Траса',
    icon: '🚦',
    desc: 'Місто та траса: обмеження 100 км/год, світлофори та поліція',
    gripLabel: 'Зчеплення: Асфальт ПДР',
    gripFactor: 1.0,
    roadWidth: 20,
    skyColor: 0xcce8fa,
    fogColor: 0xd4eaf7,
    groundColor: 0x264d2b,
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
    skyColor: 0x93c5fd,
    fogColor: 0xdbeafe,
    groundColor: 0xe2e8f0,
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

  // Subtle tire-wear tracks & asphalt micro-cracks
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.fillRect(82, 0, 82, 512);
  ctx.fillRect(348, 0, 82, 512);

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.26)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 14; i++) {
    const cx = Math.random() * 512;
    const cy = Math.random() * 512;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (Math.random() - 0.5) * 44, cy + 20 + Math.random() * 45);
    ctx.stroke();
  }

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

function createAsphaltRoughnessTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e5e5e5';
  ctx.fillRect(0, 0, 256, 256);
  // Polished, smoother tire grooves catch subtle sky & headlight reflections
  ctx.fillStyle = '#999999';
  ctx.fillRect(40, 0, 42, 256);
  ctx.fillRect(174, 0, 42, 256);
  for (let i = 0; i < 4000; i++) {
    const g = 140 + Math.floor(Math.random() * 100);
    ctx.fillStyle = `rgb(${g},${g},${g})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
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

const BUILDING_TEX_CACHE = {};
function createBuildingTexture(styleIdx) {
  if (BUILDING_TEX_CACHE[styleIdx]) return BUILDING_TEX_CACHE[styleIdx];
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (styleIdx === 0) {
    // Glass Office Tower
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 256, 512);
    for (let y = 8; y < 504; y += 26) {
      for (let x = 8; x < 248; x += 24) {
        const g = ctx.createLinearGradient(x, y, x + 18, y + 20);
        g.addColorStop(0, Math.random() > 0.25 ? '#60a5fa' : '#334155');
        g.addColorStop(1, '#1e3a5f');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, 18, 20);
      }
    }
  } else if (styleIdx === 1) {
    // Residential Concrete/Brick Apartment Block
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 0, 256, 512);
    for (let y = 14; y < 498; y += 34) {
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, y + 24, 256, 4); // balcony ledge
      for (let x = 14; x < 242; x += 36) {
        ctx.fillStyle = Math.random() > 0.45 ? '#fde68a' : (Math.random() > 0.5 ? '#94a3b8' : '#0f172a');
        ctx.fillRect(x, y, 22, 22);
      }
    }
  } else {
    // Warm Sandstone Modern Facade
    ctx.fillStyle = '#57534e';
    ctx.fillRect(0, 0, 256, 512);
    for (let y = 16; y < 496; y += 32) {
      for (let x = 12; x < 244; x += 32) {
        ctx.fillStyle = Math.random() > 0.35 ? '#fef3c7' : '#1c1917';
        ctx.fillRect(x, y, 20, 20);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  BUILDING_TEX_CACHE[styleIdx] = tex;
  return tex;
}

function createSkyDome(topHex, horizonHex, isDay, mapId) {
  const grp = new THREE.Group();
  const topCol = new THREE.Color(topHex);
  const horCol = new THREE.Color(horizonHex);
  const isSunset = mapId === 'canyon';
  const isIce = mapId === 'ice';
  const sunDir = isDay || isIce
    ? new THREE.Vector3(0.45, 0.25, -0.86).normalize()
    : (isSunset
      ? new THREE.Vector3(-0.55, 0.16, -0.82).normalize()
      : new THREE.Vector3(0.52, 0.30, -0.80).normalize());

  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTop: { value: topCol },
      uHor: { value: horCol },
      uSunDir: { value: sunDir },
      uIsDay: { value: isDay ? 1.0 : 0.0 },
      uIsSunset: { value: isSunset ? 1.0 : 0.0 },
      uIsIce: { value: isIce ? 1.0 : 0.0 }
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTop;
      uniform vec3 uHor;
      uniform vec3 uSunDir;
      uniform float uIsDay;
      uniform float uIsSunset;
      uniform float uIsIce;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * noise2(p);
          p = rot * p * 2.04 + vec2(13.1, 7.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);

        // Smooth atmospheric gradient completely continuous around 360 degrees (zero UV wrap seams!)
        vec3 col = mix(uHor, uTop, pow(h, 0.56));
        float horGlow = pow(1.0 - h, 5.5);
        vec3 glowTint = uIsSunset > 0.5 ? vec3(0.96, 0.55, 0.16) : (uIsDay > 0.5 ? vec3(0.75, 0.90, 0.98) : (uIsIce > 0.5 ? vec3(0.68, 0.84, 0.98) : vec3(0.09, 0.18, 0.24)));
        col = mix(col, glowTint, horGlow * (uIsDay > 0.5 || uIsSunset > 0.5 ? 0.52 : 0.35));

        // Seamless 3D cloud bands projected onto sky dome above horizon
        if (d.y > 0.015) {
          vec2 cloudUV = d.xz / (d.y + 0.16) * 0.85 + vec2(2.4, 1.1);
          float cl = fbm(cloudUV * 1.45);
          float cloudMask = smoothstep(0.50, 0.78, cl) * smoothstep(0.02, 0.22, d.y) * smoothstep(0.92, 0.28, d.y);
          vec3 cloudCol = uIsSunset > 0.5 ? vec3(0.98, 0.72, 0.44) : (uIsDay > 0.5 || uIsIce > 0.5 ? vec3(0.97, 0.98, 1.0) : vec3(0.14, 0.20, 0.29));
          col = mix(col, cloudCol, cloudMask * (uIsDay > 0.5 || uIsSunset > 0.5 ? 0.55 : 0.36));
        }

        // Crisp Moon / Sun disc + radial atmospheric scattering (zero rectangle crop!)
        float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
        if (uIsDay > 0.5 || uIsSunset > 0.5 || uIsIce > 0.5) {
          vec3 sunTint = uIsIce > 0.5 ? vec3(0.88, 0.96, 1.0) : vec3(1.0, 0.92, 0.72);
          col += sunTint * pow(sunAmt, 14.0) * (uIsIce > 0.5 ? 0.26 : 0.34);
          col += vec3(1.0, 0.99, 0.92) * smoothstep(0.9984, 0.9994, sunAmt) * 0.92;
        } else {
          col += vec3(0.65, 0.76, 0.90) * pow(sunAmt, 24.0) * 0.22;
          col += vec3(0.96, 0.98, 1.0) * smoothstep(0.9989, 0.9996, sunAmt) * 0.88;
        }

        // Subtle high-frequency dithering to prevent dark gradient banding
        float dith = (hash21(gl_FragCoord.xy) - 0.5) * (1.2 / 255.0);
        gl_FragColor = vec4(max(col + dith, vec3(0.0)), 1.0);
      }
    `
  });

  const geo = new THREE.SphereGeometry(1250, 48, 32);
  const skyMesh = new THREE.Mesh(geo, skyMat);
  grp.add(skyMesh);

  // Crisp 3D starfield on night maps (organic distribution, sharp pinpoint sprites, zero grid lines!)
  if (!isDay && !isSunset && !isIce) {
    const starCount = 950;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    let seed = 4219;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    for (let i = 0; i < starCount; i++) {
      const u = rand();
      const v = rand();
      const phi = u * Math.PI * 2;
      const cosTheta = 0.08 + v * 0.92;
      const sinTheta = Math.sqrt(Math.max(0, 1 - cosTheta * cosTheta));
      const r = 1190;
      positions[i * 3] = r * sinTheta * Math.cos(phi);
      positions[i * 3 + 1] = r * cosTheta;
      positions[i * 3 + 2] = r * sinTheta * Math.sin(phi);
      const bright = 0.45 + rand() * 0.55;
      const warm = rand();
      colors[i * 3] = bright * (warm > 0.7 ? 1.0 : 0.88);
      colors[i * 3 + 1] = bright * 0.94;
      colors[i * 3 + 2] = bright * (warm < 0.35 ? 1.0 : 0.88);
    }
    const sc = document.createElement('canvas');
    sc.width = 32;
    sc.height = 32;
    const sctx = sc.getContext('2d');
    const sgrad = sctx.createRadialGradient(16, 16, 0, 16, 16, 14);
    sgrad.addColorStop(0, 'rgba(255,255,255,1)');
    sgrad.addColorStop(0.35, 'rgba(226,232,240,0.65)');
    sgrad.addColorStop(1, 'rgba(255,255,255,0)');
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 32, 32);

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 5.5,
      sizeAttenuation: true,
      map: new THREE.CanvasTexture(sc),
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      fog: false
    });
    grp.add(new THREE.Points(starGeo, starMat));
  }

  return grp;
}

const TREE_TEX_CACHE = {};
function getPaintedTreeTexture(kind) {
  if (TREE_TEX_CACHE[kind]) return TREE_TEX_CACHE[kind];
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 384);

  if (kind === 'cactus') {
    ctx.fillStyle = '#15803d';
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(114, 90, 28, 290, 14);
    ctx.roundRect(68, 160, 48, 22, 11);
    ctx.roundRect(68, 115, 22, 65, 11);
    ctx.roundRect(140, 140, 48, 22, 11);
    ctx.roundRect(166, 95, 22, 65, 11);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'oak' || kind === 'sakura') {
    // Organic trunk & branches
    ctx.strokeStyle = '#4a2e16';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(128, 384);
    ctx.lineTo(128, 210);
    ctx.lineTo(86, 155);
    ctx.moveTo(128, 220);
    ctx.lineTo(172, 162);
    ctx.stroke();

    const palette =
      kind === 'sakura'
        ? ['#be185d', '#ec4899', '#f9a8d4', '#fbcfe8']
        : ['#14532d', '#166534', '#22c55e', '#4ade80'];

    for (let i = 0; i < 160; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = Math.random() * 88;
      const px = 128 + Math.cos(a) * rad;
      const py = 148 + Math.sin(a) * rad * 0.78;
      const r = 12 + Math.random() * 18;
      ctx.fillStyle = palette[Math.floor((1 - py / 260) * 3.2) % 4] || palette[1];
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Realistic Pine / Snow-dusted Spruce (organic jagged needle boughs, NOT a smooth cone!)
    ctx.fillStyle = '#3f2410';
    ctx.fillRect(119, 250, 18, 134);

    const isSnow = kind === 'snow_pine';
    const baseDark = isSnow ? '#0f2e22' : '#0f3d23';
    const midGreen = isSnow ? '#1a4a37' : '#14532d';
    const hiGreen = isSnow ? '#cbd5e1' : '#1e7b41';

    for (let row = 0; row < 18; row++) {
      const t = row / 17;
      const y = 32 + t * 290;
      const halfSpan = 14 + t * 92;
      const branches = 5 + Math.floor(t * 7);
      for (let b = 0; b < branches; b++) {
        const bx = 128 + (b / (branches - 1 || 1) - 0.5) * 2 * halfSpan + (Math.random() - 0.5) * 14;
        const by = y + (Math.random() - 0.5) * 14;
        const br = 12 + t * 14;
        ctx.fillStyle = Math.random() > 0.45 ? baseDark : midGreen;
        ctx.beginPath();
        ctx.ellipse(bx, by, br, br * 0.55, (bx - 128) * 0.008, 0, Math.PI * 2);
        ctx.fill();

        if (isSnow ? Math.random() > 0.42 : Math.random() > 0.68) {
          ctx.fillStyle = isSnow ? '#f1f5f9' : hiGreen;
          ctx.beginPath();
          ctx.ellipse(bx, by - 4, br * 0.68, br * 0.3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  TREE_TEX_CACHE[kind] = tex;
  return tex;
}

const TREE_MAT_CACHE = {};
window.BLENDER_ENV_TEMPLATES = {};
let _blenderEnvRequested = false;
let _blenderEnvLoadedCount = 0;

window.preloadBlenderEnv = function () {
  const THREE = window.THREE;
  if (!THREE || !THREE.GLTFLoader || _blenderEnvRequested) return;
  _blenderEnvRequested = true;
  const loader = new THREE.GLTFLoader();
  const keys = ['pine', 'snow_pine', 'oak', 'sakura', 'cactus', 'rock'];
  for (const key of keys) {
    loader.load(
      `assets/models/env_${key}.glb?v=47`,
      (gltf) => {
        gltf.scene.traverse((n) => {
          if (n.isMesh) {
            n.castShadow = true;
            n.receiveShadow = true;
          }
        });
        window.BLENDER_ENV_TEMPLATES[key] = gltf.scene;
        _blenderEnvLoadedCount++;
        if (typeof window.onBlenderModelReady === 'function') {
          window.onBlenderModelReady('env', key, _blenderEnvLoadedCount >= keys.length);
        }
      },
      undefined,
      () => {}
    );
  }
};

let SHARED_TREE_GEO = null;
let SHARED_CACTUS_GEO = null;
function applySoftFoliageNormals(geo) {
  const norm = geo.attributes.normal;
  for (let i = 0; i < norm.count; i++) {
    norm.setXYZ(i, 0, 0.94, 0.34);
  }
  norm.needsUpdate = true;
}
function createRealisticTree(x, z, scale, kind) {
  const tpl = window.BLENDER_ENV_TEMPLATES[kind];
  if (tpl) {
    const obj = tpl.clone(true);
    const mult = kind === 'cactus' ? 1.15 : 1.12;
    obj.scale.setScalar(scale * mult);
    obj.position.set(x, 0, z);
    obj.rotation.y = (x * 0.17 + z * 0.23);
    return obj;
  }
  if (!TREE_MAT_CACHE[kind]) {
    const tMat = new THREE.MeshStandardMaterial({
      map: getPaintedTreeTexture(kind),
      alphaTest: 0.48,
      side: THREE.DoubleSide,
      roughness: 0.94,
      metalness: 0.0
    });
    // Prevent DoubleSide backface normal inversion (-Y) so tree crowns never split half-black at seams!
    tMat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <normal_fragment_begin>',
        'vec3 normal = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );\nvec3 geometryNormal = normal;'
      );
    };
    TREE_MAT_CACHE[kind] = tMat;
  }
  if (!SHARED_TREE_GEO) {
    SHARED_TREE_GEO = new THREE.PlaneGeometry(7.2, 10.5);
    applySoftFoliageNormals(SHARED_TREE_GEO);
  }
  if (!SHARED_CACTUS_GEO) {
    SHARED_CACTUS_GEO = new THREE.PlaneGeometry(3.5, 5.5);
    applySoftFoliageNormals(SHARED_CACTUS_GEO);
  }

  const geo = kind === 'cactus' ? SHARED_CACTUS_GEO : SHARED_TREE_GEO;
  const h = (kind === 'cactus' ? 5.5 : 10.5) * scale;
  const mat = TREE_MAT_CACHE[kind];

  const grp = new THREE.Group();
  const p1 = new THREE.Mesh(geo, mat);
  p1.position.y = h / 2;
  p1.scale.set(scale, scale, 1);
  const p2 = new THREE.Mesh(geo, mat);
  p2.position.y = h / 2;
  p2.rotation.y = Math.PI / 2;
  p2.scale.set(scale, scale, 1);
  grp.add(p1, p2);
  grp.position.set(x, 0, z);
  grp.rotation.y = (x + z) * 0.13;
  return grp;
}

function createRealisticRock(x, z, scale, mat) {
  const tpl = window.BLENDER_ENV_TEMPLATES.rock;
  if (tpl) {
    const obj = tpl.clone(true);
    obj.traverse((n) => {
      if (n.isMesh) {
        n.material = mat;
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    obj.scale.set(scale * 1.1, scale * 0.85, scale);
    obj.position.set(x, 0.2, z);
    obj.rotation.y = (x + z) * 0.37;
    return obj;
  }
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(scale, 0), mat);
  rock.scale.set(1.3, 0.7, 1.2);
  rock.position.set(x, 0.5, z);
  return rock;
}

const MTN_TEX_CACHE = {};
function createMountainRockTexture(mapId) {
  if (MTN_TEX_CACHE[mapId]) return MTN_TEX_CACHE[mapId];
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c8cfd8';
  ctx.fillRect(0, 0, 512, 512);

  // Diagonal cliff strata, crags & scree crevices so mountains look rocky instead of smooth clay
  for (let i = 0; i < 220; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    const len = 35 + (i % 6) * 28;
    const dark = i % 3 === 0;
    ctx.strokeStyle = dark ? 'rgba(30, 41, 59, 0.34)' : 'rgba(255, 255, 255, 0.24)';
    ctx.lineWidth = 2 + (i % 4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len * 0.8, y + (dark ? 16 : -10));
    ctx.stroke();
  }
  for (let i = 0; i < 4200; i++) {
    const rx = (i * 197 + (i % 13) * 19) % 512;
    const ry = (i * 293 + (i % 7) * 23) % 512;
    const sz = 2 + (i % 4);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(15, 23, 42, 0.16)' : 'rgba(248, 250, 252, 0.14)';
    ctx.fillRect(rx, ry, sz, sz);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 6);
  MTN_TEX_CACHE[mapId] = tex;
  return tex;
}

function createMountainRing(map) {
  // Multi-layered craggy rocky mountain ranges outside all tracks (305m to 1040m)
  const radialSegs = 28;
  const thetaSegs = 280;
  const innerR = 305;
  const outerR = 1040;
  const geo = new THREE.RingGeometry(innerR, outerR, thetaSegs, radialSegs);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const isCanyon = map.id === 'canyon';
  const isIce = map.id === 'ice';
  const isTouge = map.id === 'touge';
  const isCity = map.id === 'city_highway';
  const maxH = isCanyon ? 175 : (isIce || isTouge ? 215 : (isCity ? 105 : 155));

  // World-space multi-octave ridged noise (sharp peaks, ridges, spurs & glacial valleys)
  function vNoise(x, z) {
    return (
      Math.sin(x * 0.011 + z * 0.008) * 0.42 +
      Math.cos(x * 0.019 - z * 0.017) * 0.31 +
      Math.sin(x * 0.037 + z * 0.043) * 0.17 +
      Math.cos(x * 0.071 - z * 0.064) * 0.10
    );
  }
  function ridgedHeight(x, z, t) {
    const wx = x + 38 * Math.sin(z * 0.009);
    const wz = z + 38 * Math.cos(x * 0.009);
    const n1 = 1.0 - Math.abs(Math.sin(wx * 0.0068 + wz * 0.0052) + Math.cos(wx * 0.0044 - wz * 0.0061) * 0.65) * 0.6;
    const n2 = 1.0 - Math.abs(Math.sin(wx * 0.017 - wz * 0.014));
    const n3 = 1.0 - Math.abs(vNoise(wx, wz));
    const crag = Math.max(0, n1) * 0.56 + Math.pow(Math.max(0, n2), 1.7) * 0.30 + Math.pow(Math.max(0, n3), 1.5) * 0.14;
    // Two distinct height envelopes: closer rocky foothills (t ~ 0.25) + taller towering alpine peaks behind (t ~ 0.65)
    const foothill = Math.exp(-Math.pow((t - 0.24) / 0.18, 2)) * 0.48;
    const alpine = Math.exp(-Math.pow((t - 0.64) / 0.27, 2)) * 1.05;
    const edgeFade = Math.min(1, t / 0.10) * Math.min(1, (1 - t) / 0.12);
    return Math.pow(Math.max(0, crag), 1.35) * (foothill + alpine) * edgeFade * maxH;
  }

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const t = Math.max(0, Math.min(1, (r - innerR) / (outerR - innerR)));
    const y = ridgedHeight(x, z, t);
    pos.setY(i, y - 1.2);
  }
  geo.computeVertexNormals();

  // Slope- & elevation-aware coloring: forested lower slopes, dark steep rock cliffs, snow/sandstone caps
  const norm = geo.attributes.normal;
  const colors = [];
  const forestCol = new THREE.Color(isIce ? 0xbdd4e7 : (isCanyon ? 0x6b2f18 : (isTouge ? 0x102819 : (isCity ? 0x1b3f22 : 0x0f172a))));
  const midSlopeCol = new THREE.Color(isIce ? 0x64748b : (isCanyon ? 0x9a3412 : (isTouge ? 0x26382b : 0x2d3c34)));
  const cliffRockCol = new THREE.Color(isIce ? 0x334155 : (isCanyon ? 0xc2410c : 0x383e48));
  const peakSnowCol = new THREE.Color(isCanyon ? 0xf59e0b : (isIce ? 0xf8fafc : (isTouge ? 0xe2e8f0 : (isCity ? 0x94a3b8 : 0x64748b))));

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = Math.max(0, pos.getY(i) + 1.2);
    const z = pos.getZ(i);
    const ny = Math.max(0, Math.min(1, norm.getY(i)));
    const steepness = Math.max(0, Math.min(1, (0.86 - ny) / 0.45));
    const hNorm = Math.min(1, y / (maxH * 0.68));
    const patchJitter = Math.sin(x * 0.031 + z * 0.029) * 0.08;

    const c = new THREE.Color();
    if (hNorm < 0.36) {
      c.copy(forestCol).lerp(midSlopeCol, hNorm / 0.36);
    } else {
      c.copy(midSlopeCol).lerp(cliffRockCol, Math.min(1, (hNorm - 0.36) / 0.35));
    }
    // Exposed steep cliff faces stay craggy rock; flatter high ridges hold snow / bright cap
    c.lerp(cliffRockCol, steepness * 0.78);
    if ((isIce || isTouge || isCity) && hNorm + patchJitter > 0.56 && steepness < 0.62) {
      const snowAmt = Math.min(1, (hNorm + patchJitter - 0.56) / 0.24) * (1 - steepness * 0.75);
      c.lerp(peakSnowCol, snowAmt);
    } else if (isCanyon && hNorm + patchJitter > 0.45) {
      c.lerp(peakSnowCol, Math.min(1, (hNorm - 0.45) * 1.4) * 0.55);
    }
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  const rockTex = createMountainRockTexture(map.id);
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: rockTex,
    bumpMap: rockTex,
    bumpScale: 2.8,
    roughness: 0.92,
    metalness: 0.04,
    flatShading: false
  });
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

const GATE_TEX_CACHE = {};
function createGateBannerTexture(accentHex) {
  const key = String(accentHex);
  if (GATE_TEX_CACHE[key]) return GATE_TEX_CACHE[key];
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  const accent = '#' + new THREE.Color(accentHex).getHexString();
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, 512, 128);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? '#f8fafc' : '#1e293b';
      ctx.fillRect(col * 28, row * 32, 28, 32);
      ctx.fillRect(512 - (col + 1) * 28, row * 32, 28, 32);
    }
  }
  ctx.fillStyle = accent;
  ctx.fillRect(84, 0, 344, 12);
  ctx.fillRect(84, 116, 344, 12);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('APEX DRIFT 3D', 256, 48);
  ctx.fillStyle = accent;
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('>>> START / FINISH <<<', 256, 88);
  const tex = new THREE.CanvasTexture(c);
  GATE_TEX_CACHE[key] = tex;
  return tex;
}

const POOL_TEX_CACHE = {};
function getLightPoolTexture(colorHex) {
  if (POOL_TEX_CACHE[colorHex]) return POOL_TEX_CACHE[colorHex];
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, colorHex);
  g.addColorStop(0.45, colorHex.replace('1)', '0.28)'));
  g.addColorStop(1, colorHex.replace('1)', '0)'));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  POOL_TEX_CACHE[colorHex] = tex;
  return tex;
}

const SIGN_TEX_CACHE = {};
function createBillboardTexture(title, sub, bgHex, accentHex) {
  const key = `${title}|${sub}|${bgHex}|${accentHex}`;
  if (SIGN_TEX_CACHE[key]) return SIGN_TEX_CACHE[key];
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 120);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 128, 48);
  ctx.fillStyle = accentHex;
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(sub, 128, 92);
  const tex = new THREE.CanvasTexture(c);
  SIGN_TEX_CACHE[key] = tex;
  return tex;
}

function createChevronTexture() {
  if (SIGN_TEX_CACHE._chevron) return SIGN_TEX_CACHE._chevron;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, 128, 64);
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.moveTo(28, 8);
  ctx.lineTo(68, 32);
  ctx.lineTo(28, 56);
  ctx.lineTo(52, 56);
  ctx.lineTo(94, 32);
  ctx.lineTo(52, 8);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  SIGN_TEX_CACHE._chevron = tex;
  return tex;
}

window.build3DTrack = function (map, samples) {
  const THREE = window.THREE;
  const trackGroup = new THREE.Group();

  // Atmospheric Seamless Sky Dome + Multi-Layer Rocky Mountains around all maps
  const isDay = map.id === 'city_highway';
  const skyTop = isDay ? '#1d6fb8' : (map.id === 'canyon' ? '#9a3412' : (map.id === 'ice' ? '#1e3a5f' : '#050814'));
  const skyHorizon = isDay ? '#7cc4fa' : (map.id === 'canyon' ? '#f59e0b' : (map.id === 'ice' ? '#93c5fd' : '#' + new THREE.Color(map.skyColor).getHexString()));
  trackGroup.add(createSkyDome(skyTop, skyHorizon, isDay, map.id));
  trackGroup.add(createMountainRing(map));

  // Textured circular Ground plane (no square horizon corners)
  const groundGeo = new THREE.CircleGeometry(1320, 64);
  const groundMat = new THREE.MeshStandardMaterial({
    map: createGroundTexture(map.groundColor),
    roughness: 0.94,
    metalness: 0.04
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.10;
  ground.receiveShadow = true;
  trackGroup.add(ground);

  // Build road ribbon + alternating curb ribbon with UVs
  const n = samples.length;
  const halfW = map.roadWidth / 2;
  const curbW = halfW + (map.id === 'city_highway' ? 3.2 : 1.5);

  const roadVerts = [];
  const roadUVs = [];
  const curbVerts = [];
  const curbUVs = [];
  const roadIndices = [];
  const curbIndices = [];

  let accumDist = 0;
  let prevRoadL = null;
  let prevRoadR = null;
  let prevCurbL = null;
  let prevCurbR = null;

  function clampInnerEdge(currPt, prevPt, fwdX, fwdZ) {
    if (!prevPt) return currPt;
    const vx = currPt.x - prevPt.x;
    const vz = currPt.z - prevPt.z;
    // Prevent bow-tie self-intersection on tight inside hairpins
    if (vx * fwdX + vz * fwdZ < 0.08) {
      return { x: prevPt.x + fwdX * 0.08, z: prevPt.z + fwdZ * 0.08 };
    }
    return currPt;
  }

  for (let i = 0; i <= n; i++) {
    const curr = samples[i % n];
    const next = samples[(i + 1) % n];
    const dx = next.x - curr.x;
    const dz = next.z - curr.z;
    const len = Math.hypot(dx, dz) || 1;
    const fwdX = dx / len;
    const fwdZ = dz / len;
    const nx = -dz / len;
    const nz = dx / len;

    const rL = clampInnerEdge({ x: curr.x - nx * halfW, z: curr.z - nz * halfW }, prevRoadL, fwdX, fwdZ);
    const rR = clampInnerEdge({ x: curr.x + nx * halfW, z: curr.z + nz * halfW }, prevRoadR, fwdX, fwdZ);
    const cL = clampInnerEdge({ x: curr.x - nx * curbW, z: curr.z - nz * curbW }, prevCurbL, fwdX, fwdZ);
    const cR = clampInnerEdge({ x: curr.x + nx * curbW, z: curr.z + nz * curbW }, prevCurbR, fwdX, fwdZ);

    roadVerts.push(rL.x, 0.02, rL.z);
    roadVerts.push(rR.x, 0.02, rR.z);
    roadUVs.push(0, accumDist * 0.05, 1, accumDist * 0.05);

    curbVerts.push(cL.x, 0.0, cL.z);
    curbVerts.push(cR.x, 0.0, cR.z);
    curbUVs.push(0, accumDist * 0.2, 1, accumDist * 0.2);

    prevRoadL = rL;
    prevRoadR = rR;
    prevCurbL = cL;
    prevCurbR = cR;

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
    bumpScale: 0.055,
    roughnessMap: createAsphaltRoughnessTexture(),
    roughness: map.id === 'ice' ? 0.30 : 0.80,
    metalness: map.id === 'ice' ? 0.35 : 0.08,
    envMapIntensity: 1.05,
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
  const gateTex = createGateBannerTexture(map.curbColor);
  const bannerMat = new THREE.MeshStandardMaterial({
    map: gateTex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: gateTex,
    emissiveIntensity: 0.55,
    roughness: 0.4
  });

  const pL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8, 1.2), pillarMat);
  pL.position.set(-halfW - 1, 4, 0);
  const pR = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8, 1.2), pillarMat);
  pR.position.set(halfW + 1, 4, 0);
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(map.roadWidth + 3.4, 2.1, 1.2), bannerMat);
  topBar.position.set(0, 7.6, 0);
  gate.add(pL, pR, topBar);
  trackGroup.add(gate);

  const warmPoolMat = new THREE.MeshBasicMaterial({
    map: getLightPoolTexture('rgba(254, 240, 138, 1)'),
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const cyanPoolMat = new THREE.MeshBasicMaterial({
    map: getLightPoolTexture('rgba(56, 189, 248, 1)'),
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const poolGeo = new THREE.PlaneGeometry(13, 13);

  // Dense, realistic Roadside Scenery & Small Details (140 segments around the track)
  const chevronMat = new THREE.MeshBasicMaterial({ map: createChevronTexture(), side: THREE.DoubleSide });
  const guardRailMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72, roughness: 0.32 });
  const guardPostMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.88 });
  const redTireMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.75 });
  const whiteTireMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });
  const iceCrystalMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    roughness: 0.18,
    metalness: 0.35,
    emissive: 0x0284c7,
    emissiveIntensity: 0.25
  });
  const warmWinMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

  function isClearOfTrack(x, z, minDist) {
    const minD2 = minDist * minDist;
    for (let si = 0; si < n; si++) {
      const dx = x - samples[si].x;
      const dz = z - samples[si].z;
      if (dx * dx + dz * dz < minD2) return false;
    }
    return true;
  }

  // Compute 3D Drive-In Car Wash Bay coordinates first so roadside/valley props keep its entry clear
  let washIdx = Math.floor(n * 0.11);
  let ws = samples[washIdx];
  let wn = samples[(washIdx + 1) % n];
  let wAng = Math.atan2(wn.x - ws.x, wn.z - ws.z);
  let wnx = Math.cos(wAng);
  let wnz = -Math.sin(wAng);
  let washCenterX = ws.x + wnx * (halfW + 3.8);
  let washCenterZ = ws.z + wnz * (halfW + 3.8);
  for (let shift = 0; shift < 25; shift++) {
    const tryIdx = (Math.floor(n * 0.11) + shift) % n;
    const sTry = samples[tryIdx];
    const nTry = samples[(tryIdx + 1) % n];
    const aTry = Math.atan2(nTry.x - sTry.x, nTry.z - sTry.z);
    const tx = sTry.x + Math.cos(aTry) * (halfW + 3.8);
    const tz = sTry.z - Math.sin(aTry) * (halfW + 3.8);
    if (isClearOfTrack(tx, tz, halfW + 2.0)) {
      washIdx = tryIdx;
      ws = sTry;
      wn = nTry;
      wAng = aTry;
      wnx = Math.cos(aTry);
      wnz = -Math.sin(aTry);
      washCenterX = tx;
      washCenterZ = tz;
      break;
    }
  }

  const propCount = 140;
  for (let i = 0; i < propCount; i++) {
    const sIdx = Math.floor((i / propCount) * n);
    const s = samples[sIdx];
    const side = i % 2 === 0 ? 1 : -1;
    const prev = samples[(sIdx - 2 + n) % n];
    const next = samples[(sIdx + 1) % n];
    const next2 = samples[(sIdx + 3) % n];
    const dx = next.x - s.x;
    const dz = next.z - s.z;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;
    const segAng = Math.atan2(dx, dz);
    const distOut = halfW + 8.5 + (i % 4) * 6.8;
    const px = s.x + nx * side * distOut;
    const pz = s.z + nz * side * distOut;
    const propClear = isClearOfTrack(px, pz, halfW + 7.8);

    if (Math.hypot(s.x - washCenterX, s.z - washCenterZ) < halfW + 13) continue;

    // Bend sharpness check for corner chevrons & guardrails
    const a1 = Math.atan2(s.x - prev.x, s.z - prev.z);
    const a2 = Math.atan2(next2.x - next.x, next2.z - next.z);
    let dAng = a2 - a1;
    while (dAng > Math.PI) dAng -= Math.PI * 2;
    while (dAng < -Math.PI) dAng += Math.PI * 2;
    const sharpBend = Math.abs(dAng) > 0.11;

    // Kilometer / shoulder marker bollards every 4th segment on all tracks
    if (i % 4 === 0) {
      const mx = s.x + nx * side * (halfW + 1.0);
      const mz = s.z + nz * side * (halfW + 1.0);
      if (isClearOfTrack(mx, mz, halfW + 0.7)) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 0.08), whiteTireMat);
        post.position.set(mx, 0.44, mz);
        const strip = new THREE.Mesh(
          new THREE.BoxGeometry(0.13, 0.14, 0.09),
          new THREE.MeshBasicMaterial({ color: side > 0 ? 0xef4444 : 0xfacc15 })
        );
        strip.position.set(mx, 0.74, mz);
        trackGroup.add(post, strip);
      }
    }

    // Chevron bend signs on outer sharp corners
    if (sharpBend && i % 3 === 0) {
      const outerSide = dAng > 0 ? -1 : 1;
      const cx = s.x + nx * outerSide * (halfW + 2.4);
      const cz = s.z + nz * outerSide * (halfW + 2.4);
      if (isClearOfTrack(cx, cz, halfW + 1.6)) {
        const cPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 6), guardPostMat);
        cPost.position.set(cx, 1.1, cz);
        const cPlate = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), chevronMat);
        cPlate.position.set(cx, 2.1, cz);
        cPlate.rotation.y = segAng;
        trackGroup.add(cPost, cPlate);
      }
    }

    if (map.propType === 'city_highway') {
      if (px < 10) {
        if (propClear && i % 2 === 0 && isClearOfTrack(px, pz, halfW + 10.5)) {
          const h = 16 + (i % 5) * 8;
          const w = 11 + (i % 3) * 3;
          const bTex = createBuildingTexture(i % 3);
          const bMat = new THREE.MeshStandardMaterial({ map: bTex, roughness: i % 3 === 0 ? 0.25 : 0.78, metalness: i % 3 === 0 ? 0.6 : 0.08 });
          const bldg = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), bMat);
          bldg.position.set(px, h / 2, pz);
          bldg.castShadow = true;
          bldg.receiveShadow = true;
          const roofTrim = new THREE.Mesh(
            new THREE.BoxGeometry(w + 0.4, 0.7, w + 0.4),
            new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
          );
          roofTrim.position.set(px, h + 0.35, pz);
          trackGroup.add(bldg, roofTrim);
        } else if (propClear) {
          // City park trees + detailed park bench with dark iron legs & backrest
          trackGroup.add(createRealisticTree(px, pz, 0.85, i % 4 === 0 ? 'sakura' : 'oak'));
          if (i % 6 === 2) {
            const bx = s.x + nx * side * (halfW + 3.4);
            const bz = s.z + nz * side * (halfW + 3.4);
            if (isClearOfTrack(bx, bz, halfW + 1.5)) {
              const benchGrp = new THREE.Group();
              const seat = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.10, 0.56), woodMat);
              seat.position.y = 0.44;
              const back = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.09), woodMat);
              back.position.set(0, 0.72, -0.24);
              back.rotation.x = -0.15;
              const legL = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.44, 0.50), pillarMat);
              legL.position.set(-0.76, 0.22, 0);
              const legR = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.44, 0.50), pillarMat);
              legR.position.set(0.76, 0.22, 0);
              benchGrp.add(seat, back, legL, legR);
              benchGrp.position.set(bx, 0, bz);
              benchGrp.rotation.y = Math.atan2(nx * -side, nz * -side);
              trackGroup.add(benchGrp);
            }
          }
        }

        if (i % 2 === 0) {
          const lx = s.x + nx * side * (halfW + 2.8);
          const lz = s.z + nz * side * (halfW + 2.8);
          if (isClearOfTrack(lx, lz, halfW + 1.5)) {
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 6.4, 8), pillarMat);
            pole.position.set(lx, 3.2, lz);
            const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.5), pillarMat);
            arm.position.set(lx - nx * side * 0.72, 6.35, lz - nz * side * 0.72);
            arm.rotation.y = Math.atan2(nx, nz);
            const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.45), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }));
            bulb.position.set(lx - nx * side * 1.35, 6.28, lz - nz * side * 1.35);
            bulb.rotation.y = Math.atan2(nx, nz);
            trackGroup.add(pole, arm, bulb);
          }
        }
      } else {
        // Highway outside city: dense woods, power poles, cottages & Gas Station!
        if (propClear && i % 15 === 3) {
          // Roadside Gas Station (АЗС) canopy + pumps + price pylon
          const gx = px + nx * side * 3;
          const gz = pz + nz * side * 3;
          if (isClearOfTrack(gx, gz, halfW + 10.5)) {
            const canopy = new THREE.Mesh(new THREE.BoxGeometry(11, 0.65, 7), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 }));
            canopy.position.set(gx, 4.6, gz);
            canopy.rotation.y = segAng;
            const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.25, 7.2), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
            canopyTrim.position.set(gx, 4.95, gz);
            canopyTrim.rotation.y = segAng;
            const pump1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.8, 0.6), redTireMat);
            pump1.position.set(gx, 0.9, gz);
            const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5.2, 0.45), new THREE.MeshBasicMaterial({ map: createBillboardTexture('АЗС 95/98', 'КАВА • WI-FI', '#0f172a', '#22c55e') }));
            pylon.position.set(gx + nx * side * -4.5, 2.6, gz + nz * side * -4.5);
            pylon.rotation.y = segAng;
            trackGroup.add(canopy, canopyTrim, pump1, pylon);
          }
        } else if (propClear && i % 11 === 5) {
          // Country cottage with pitched roof & glowing window
          const hx = px + nx * side * 3;
          const hz = pz + nz * side * 3;
          if (isClearOfTrack(hx, hz, halfW + 9.5)) {
            const house = new THREE.Mesh(new THREE.BoxGeometry(7.5, 4.2, 6.2), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 }));
            house.position.set(hx, 2.1, hz);
            const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.6, 4), new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.8 }));
            roof.position.set(hx, 5.4, hz);
            roof.rotation.y = Math.PI / 4;
            trackGroup.add(house, roof);
          }
        } else if (propClear) {
          const treeScale = 0.9 + (i % 3) * 0.24;
          trackGroup.add(createRealisticTree(px, pz, treeScale, i % 3 === 1 ? 'oak' : 'pine'));
        }

        const gx = s.x + nx * side * (halfW + 1.8);
        const gz = s.z + nz * side * (halfW + 1.8);
        if (isClearOfTrack(gx, gz, halfW + 1.2)) {
          const railSeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 7.0), guardRailMat);
          railSeg.position.set(gx, 0.65, gz);
          railSeg.rotation.y = segAng;
          const railPost = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 0.16), guardPostMat);
          railPost.position.set(gx, 0.42, gz);
          trackGroup.add(railSeg, railPost);
        }

        if (i % 6 === 0) {
          const ux = s.x + nx * side * (halfW + 4.8);
          const uz = s.z + nz * side * (halfW + 4.8);
          if (isClearOfTrack(ux, uz, halfW + 2.5)) {
            const uPole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 8.2, 6), woodMat);
            uPole.position.set(ux, 4.1, uz);
            const uArm = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.12), woodMat);
            uArm.position.set(ux, 7.6, uz);
            uArm.rotation.y = segAng;
            trackGroup.add(uPole, uArm);
          }
        }
      }
    } else if (map.propType === 'tokyo') {
      if (propClear && i % 2 === 0 && isClearOfTrack(px, pz, halfW + 10.5)) {
        const h = 24 + (i % 6) * 9;
        const w = 11 + (i % 3) * 3;
        const bldg = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, w),
          new THREE.MeshStandardMaterial({ map: createBuildingTexture(i % 2), roughness: 0.4, metalness: 0.5 })
        );
        bldg.position.set(px, h / 2, pz);
        const roofAc = new THREE.Mesh(new THREE.BoxGeometry(w * 0.45, 1.8, w * 0.45), guardPostMat);
        roofAc.position.set(px, h + 0.9, pz);
        const neonSign = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.65, 1.3, 0.3),
          new THREE.MeshBasicMaterial({ color: i % 4 === 0 ? 0x08d9d6 : (i % 4 === 2 ? 0xff2e63 : 0xfacc15) })
        );
        neonSign.position.set(px, 6.5, pz + (side > 0 ? -w / 2 - 0.2 : w / 2 + 0.2));
        trackGroup.add(bldg, roofAc, neonSign);
      } else {
        const lx = s.x + nx * side * (halfW + 2.4);
        const lz = s.z + nz * side * (halfW + 2.4);
        if (isClearOfTrack(lx, lz, halfW + 1.5)) {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 6.4, 6), pillarMat);
          pole.position.set(lx, 3.2, lz);
          const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.3), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
          lamp.position.set(lx, 6.3, lz);
          const lPool = new THREE.Mesh(poolGeo, cyanPoolMat);
          lPool.rotation.x = -Math.PI / 2;
          lPool.position.set(lx, 0.04, lz);
          trackGroup.add(pole, lamp, lPool);
        }
        if (propClear) {
          if (i % 3 === 1) {
            trackGroup.add(createRealisticTree(px, pz, 0.9, 'sakura'));
          } else {
            const kiosk = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.8, 1.8), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 }));
            kiosk.position.set(px, 1.4, pz);
            const kGlow = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.8, 0.2), new THREE.MeshBasicMaterial({ color: 0xff2e63 }));
            kGlow.position.set(px, 2.3, pz);
            trackGroup.add(kiosk, kGlow);
          }
        }
      }
      if (i % 24 === 12) {
        const pLx = s.x - nx * (halfW + 1.2);
        const pLz = s.z - nz * (halfW + 1.2);
        const pRx = s.x + nx * (halfW + 1.2);
        const pRz = s.z + nz * (halfW + 1.2);
        if (isClearOfTrack(pLx, pLz, halfW + 0.6) && isClearOfTrack(pRx, pRz, halfW + 0.6)) {
          const gantry = new THREE.Group();
          gantry.position.set(s.x, 0, s.z);
          gantry.rotation.y = segAng;
          const gL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7.6, 0.6), pillarMat);
          gL.position.set(-halfW - 1.2, 3.8, 0);
          const gR = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7.6, 0.6), pillarMat);
          gR.position.set(halfW + 1.2, 3.8, 0);
          const gTop = new THREE.Mesh(
            new THREE.BoxGeometry(map.roadWidth + 2.6, 1.2, 0.6),
            new THREE.MeshBasicMaterial({ map: createBillboardTexture('TOKYO WANGAN', 'DRIFT ZONE ➔', '#090d16', '#08d9d6') })
          );
          gTop.position.set(0, 7.1, 0);
          gantry.add(gL, gR, gTop);
          trackGroup.add(gantry);
        }
      }
    } else if (map.propType === 'touge') {
      if (propClear) {
        const kind = i % 5 === 0 ? 'sakura' : (i % 3 === 0 ? 'oak' : 'pine');
        trackGroup.add(createRealisticTree(px, pz, 0.95 + (i % 3) * 0.25, kind));
      }
      if (i % 2 === 0) {
        const gx = s.x + nx * side * (halfW + 1.5);
        const gz = s.z + nz * side * (halfW + 1.5);
        if (isClearOfTrack(gx, gz, halfW + 1.1)) {
          const railSeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 7.5), guardRailMat);
          railSeg.position.set(gx, 0.65, gz);
          railSeg.rotation.y = segAng;
          trackGroup.add(railSeg);
        }
      }
      if (sharpBend && i % 4 === 1) {
        const mx = s.x + nx * side * (halfW + 2.2);
        const mz = s.z + nz * side * (halfW + 2.2);
        if (isClearOfTrack(mx, mz, halfW + 1.4)) {
          const mp = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 6), guardPostMat);
          mp.position.set(mx, 1.4, mz);
          const mirrorFace = new THREE.Mesh(new THREE.CircleGeometry(0.42, 12), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
          mirrorFace.position.set(mx, 2.7, mz);
          mirrorFace.rotation.y = segAng + Math.PI * 0.25;
          trackGroup.add(mp, mirrorFace);
        }
      } else if (propClear && i % 28 === 7) {
        const gx = px + nx * side * 3;
        const gz = pz + nz * side * 3;
        if (isClearOfTrack(gx, gz, halfW + 9.0)) {
          const gazBase = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.5, 5.5), woodMat);
          gazBase.position.set(gx, 0.25, gz);
          const gazRoof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.0, 4), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 }));
          gazRoof.position.set(gx, 4.1, gz);
          gazRoof.rotation.y = Math.PI / 4;
          trackGroup.add(gazBase, gazRoof);
        }
      }
    } else if (map.propType === 'canyon') {
      if (propClear) {
        if (i % 3 !== 0) {
          trackGroup.add(createRealisticTree(px, pz, 0.9 + (i % 3) * 0.25, 'cactus'));
        } else {
          const mx = px + nx * side * 7;
          const mz = pz + nz * side * 7;
          if (isClearOfTrack(mx, mz, halfW + 11.5)) {
            const h = 8 + (i % 4) * 5;
            const mMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.95 });
            const mesa = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 6.8, h, 7), mMat);
            mesa.position.set(mx, h / 2 - 0.8, mz);
            const baseLedge = new THREE.Mesh(
              new THREE.CylinderGeometry(6.2, 8.6, 2.8, 7),
              new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.96 })
            );
            baseLedge.position.set(mx, 0.9, mz);
            trackGroup.add(mesa, baseLedge);
          }
        }
      }
      if (i % 5 === 0) {
        const fx = s.x + nx * side * (halfW + 3.2);
        const fz = s.z + nz * side * (halfW + 3.2);
        if (isClearOfTrack(fx, fz, halfW + 2.0)) {
          const fence = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, 5.2), woodMat);
          fence.position.set(fx, 0.45, fz);
          fence.rotation.y = segAng;
          trackGroup.add(fence);
        }
      }
      if (propClear && i % 25 === 10) {
        const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 4.2, 6), woodMat);
        bp.position.set(px, 2.1, pz);
        const board = new THREE.Mesh(
          new THREE.BoxGeometry(4.8, 2.3, 0.25),
          new THREE.MeshBasicMaterial({ map: createBillboardTexture('CANYON 66', 'DANGER: DRIFT!', '#451a03', '#f59e0b') })
        );
        board.position.set(px, 3.8, pz);
        board.rotation.y = segAng;
        trackGroup.add(bp, board);
      }
      const rx = s.x + nx * side * (halfW + 3.5);
      const rz = s.z + nz * side * (halfW + 3.5);
      if (isClearOfTrack(rx, rz, halfW + 2.2)) {
        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(1.1 + (i % 3) * 0.5, 0),
          new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.95 })
        );
        rock.position.set(rx, 0.5, rz);
        trackGroup.add(rock);
      }
    } else if (map.propType === 'ice') {
      if (propClear) {
        if (i % 9 === 0) {
          const lx = px + nx * side * 4;
          const lz = pz + nz * side * 4;
          if (isClearOfTrack(lx, lz, halfW + 10.5)) {
            const lodge = new THREE.Mesh(new THREE.BoxGeometry(10, 5.5, 8), woodMat);
            lodge.position.set(lx, 2.75, lz);
            const snowRoof = new THREE.Mesh(
              new THREE.BoxGeometry(10.8, 0.9, 8.8),
              new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 })
            );
            snowRoof.position.set(lx, 5.8, lz);
            const winGlow = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, 8.2), warmWinMat);
            winGlow.position.set(lx, 2.8, lz);
            trackGroup.add(lodge, snowRoof, winGlow);
          }
        } else if (i % 4 === 2) {
          const cry = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3.8 + (i % 3), 5), iceCrystalMat);
          cry.position.set(px, 1.6, pz);
          cry.rotation.z = side * 0.14;
          trackGroup.add(cry);
        } else {
          trackGroup.add(createRealisticTree(px, pz, 0.95 + (i % 3) * 0.25, 'snow_pine'));
        }
      }
      if (i % 3 === 0) {
        const sx = s.x + nx * side * (halfW + 1.9);
        const sz = s.z + nz * side * (halfW + 1.9);
        if (isClearOfTrack(sx, sz, halfW + 1.2)) {
          const slalom = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.0, 6), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
          slalom.position.set(sx, 1.0, sz);
          trackGroup.add(slalom);
        }
      }
      if (i % 6 === 0) {
        const lx = s.x + nx * side * (halfW + 3.0);
        const lz = s.z + nz * side * (halfW + 3.0);
        if (isClearOfTrack(lx, lz, halfW + 1.8)) {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 8.5, 8), pillarMat);
          pole.position.set(lx, 4.25, lz);
          const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 0.4), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
          lamp.position.set(lx, 8.5, lz);
          lamp.rotation.y = Math.atan2(nx, nz);
          const lPool = new THREE.Mesh(poolGeo, cyanPoolMat);
          lPool.rotation.x = -Math.PI / 2;
          lPool.position.set(lx, 0.04, lz);
          trackGroup.add(pole, lamp, lPool);
        }
      }
    } else {
      if (i % 2 === 0) {
        const tx = s.x + nx * side * (halfW + 1.8);
        const tz = s.z + nz * side * (halfW + 1.8);
        if (isClearOfTrack(tx, tz, halfW + 1.1)) {
          const tireStack = new THREE.Mesh(
            new THREE.CylinderGeometry(0.65, 0.65, 1.1, 10),
            i % 4 === 0 ? redTireMat : whiteTireMat
          );
          tireStack.position.set(tx, 0.55, tz);
          trackGroup.add(tireStack);
        }
      }
      if (propClear) {
        if (i % 7 === 0) {
          const sx = px + nx * side * 3;
          const sz = pz + nz * side * 3;
          if (isClearOfTrack(sx, sz, halfW + 11.5)) {
            const stand = new THREE.Mesh(
              new THREE.BoxGeometry(14, 5.5, 6),
              new THREE.MeshStandardMaterial({ map: createBuildingTexture(1), roughness: 0.8 })
            );
            stand.position.set(sx, 2.75, sz);
            stand.rotation.y = segAng;
            trackGroup.add(stand);
          }
        } else if (i % 9 === 4) {
          const tent = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.2, 5.5), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xef4444 : 0x0ea5e9, roughness: 0.7 }));
          tent.position.set(px, 1.6, pz);
          tent.rotation.y = segAng;
          trackGroup.add(tent);
        } else {
          trackGroup.add(createRealisticTree(px, pz, 1.0 + (i % 2) * 0.25, i % 3 === 0 ? 'oak' : 'pine'));
        }
      }
      if (i % 5 === 0) {
        const lx = s.x + nx * side * (halfW + 4.2);
        const lz = s.z + nz * side * (halfW + 4.2);
        if (isClearOfTrack(lx, lz, halfW + 2.2)) {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 11.5, 8), pillarMat);
          pole.position.set(lx, 5.75, lz);
          const lampHead = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 0.45), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }));
          lampHead.position.set(lx, 11.6, lz);
          lampHead.rotation.y = segAng + Math.PI / 2;
          const lPool = new THREE.Mesh(poolGeo, warmPoolMat);
          lPool.rotation.x = -Math.PI / 2;
          lPool.position.set(lx, 0.04, lz);
          trackGroup.add(pole, lampHead, lPool);
        }
      }
    }
  }

  // 3D Drive-In Car Wash Bay (🚿 АВТОМИЙКА 4 🪙) parked neatly off the road shoulder
  const washGroup = new THREE.Group();
  washGroup.position.set(washCenterX, 0, washCenterZ);
  washGroup.rotation.y = wAng;

  const washPad = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 11.5),
    new THREE.MeshBasicMaterial({ color: 0x08d9d6, transparent: true, opacity: 0.34 })
  );
  washPad.rotation.x = -Math.PI / 2;
  washPad.position.y = 0.045;
  const washBorder = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 0.12, 11.7),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
  );
  washBorder.position.y = 0.01;
  washGroup.add(washPad, washBorder);

  const archMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 });
  const washGlowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  for (const sx of [-2.55, 2.55]) {
    for (const sz of [-2.4, 2.4]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.8, 0.35), archMat);
      col.position.set(sx, 1.9, sz);
      washGroup.add(col);
    }
    const neonRail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 5.2), washGlowMat);
    neonRail.position.set(sx, 3.5, 0);
    washGroup.add(neonRail);
  }
  const washRoof = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.45, 5.4), archMat);
  washRoof.position.set(0, 3.9, 0);
  const washSign = new THREE.Mesh(
    new THREE.BoxGeometry(5.3, 1.15, 0.25),
    new THREE.MeshBasicMaterial({ map: createBillboardTexture('АВТОМИЙКА', '4 МОНЕТИ • ЧИСТО!', '#0c4a6e', '#38bdf8') })
  );
  washSign.position.set(0, 4.7, -2.55);
  washSign.rotation.y = Math.PI;
  const washSignFront = washSign.clone();
  washSignFront.position.set(0, 4.7, 2.55);
  washSignFront.rotation.y = 0;
  washGroup.add(washRoof, washSign, washSignFront);

  // Two spinning vertical blue brush rollers
  const brushMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.55 });
  const rollers = [];
  for (const rx of [-1.75, 1.75]) {
    const rollerGrp = new THREE.Group();
    rollerGrp.position.set(rx, 1.55, 0);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 2.6, 12), brushMat);
    rollerGrp.add(core);
    for (let bi = 0; bi < 4; bi++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.4, 0.1), washGlowMat);
      fin.rotation.y = (bi / 4) * Math.PI;
      rollerGrp.add(fin);
    }
    washGroup.add(rollerGrp);
    rollers.push(rollerGrp);
  }
  trackGroup.add(washGroup);

  // Valley Background Fill (~440 trees, rocks, cacti, ice crystals, city towers filling open terrain out to 282m!)
  const rockMat = new THREE.MeshStandardMaterial({
    color: map.id === 'canyon' ? 0x9a3412 : (map.id === 'ice' ? 0x94a3b8 : 0x475569),
    roughness: 0.92
  });
  const shrubMat = new THREE.MeshStandardMaterial({
    color: map.id === 'canyon' ? 0x65a30d : (map.id === 'ice' ? 0xcbd5e1 : 0x166534),
    roughness: 0.9
  });

  for (let vi = 0; vi < 440; vi++) {
    // Deterministic golden-angle spiral across the inner valley (<282m, strictly inside 300m mountains)
    const rad = 22 + Math.sqrt(vi / 440) * 260;
    const theta = vi * 2.39996;
    const vx = Math.cos(theta) * rad;
    const vz = Math.sin(theta) * rad;

    // Ensure it never touches the track or curbs
    let minD2 = Infinity;
    for (let si = 0; si < n; si += 2) {
      const d2 = (vx - samples[si].x) ** 2 + (vz - samples[si].z) ** 2;
      if (d2 < minD2) minD2 = d2;
    }
    if (minD2 < (halfW + 14) ** 2) continue;
    if (Math.hypot(vx - washCenterX, vz - washCenterZ) < 13) continue;

    if (map.propType === 'city_highway') {
      if (vx < 5) {
        if (vi % 2 === 0) {
          const bh = 16 + (vi % 5) * 9;
          const bw = 11 + (vi % 3) * 3;
          const b = new THREE.Mesh(
            new THREE.BoxGeometry(bw, bh, bw),
            new THREE.MeshStandardMaterial({ map: createBuildingTexture(vi % 3), roughness: 0.6 })
          );
          b.position.set(vx, bh / 2, vz);
          trackGroup.add(b);
        } else {
          trackGroup.add(createRealisticTree(vx, vz, 0.95, 'oak'));
        }
      } else {
        if (vi % 6 === 0) {
          const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8 + (vi % 3), 0), rockMat);
          boulder.scale.set(1.4, 0.7, 1.2);
          boulder.position.set(vx, 0.5, vz);
          trackGroup.add(boulder);
        } else {
          trackGroup.add(createRealisticTree(vx, vz, 0.9 + (vi % 4) * 0.2, vi % 3 === 0 ? 'oak' : 'pine'));
        }
      }
    } else if (map.propType === 'tokyo') {
      const bh = 22 + (vi % 7) * 10;
      const bw = 11 + (vi % 3) * 4;
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, bw),
        new THREE.MeshStandardMaterial({ map: createBuildingTexture(vi % 2), roughness: 0.4, metalness: 0.45 })
      );
      b.position.set(vx, bh / 2, vz);
      trackGroup.add(b);
    } else if (map.propType === 'canyon') {
      if (vi % 4 === 0) {
        const mh = 7 + (vi % 5) * 4;
        const mesa = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 6.2, mh, 7), rockMat);
        mesa.position.set(vx, mh / 2 - 0.8, vz);
        trackGroup.add(mesa);
      } else if (vi % 3 === 0) {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2 + (vi % 2) * 0.5, 0), shrubMat);
        bush.position.set(vx, 0.6, vz);
        trackGroup.add(bush);
      } else {
        trackGroup.add(createRealisticTree(vx, vz, 0.85 + (vi % 3) * 0.25, 'cactus'));
      }
    } else if (map.propType === 'ice') {
      if (vi % 9 === 0) {
        const cry = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.8 + (vi % 3), 5), iceCrystalMat);
        cry.position.set(vx, 1.5, vz);
        trackGroup.add(cry);
      } else if (vi % 5 === 0) {
        trackGroup.add(createRealisticRock(vx, vz, 1.4 + (vi % 3) * 0.5, rockMat));
      } else {
        trackGroup.add(createRealisticTree(vx, vz, 0.9 + (vi % 4) * 0.24, 'snow_pine'));
      }
    } else if (map.propType === 'touge') {
      if (vi % 6 === 0) {
        trackGroup.add(createRealisticRock(vx, vz, 1.6 + (vi % 3) * 0.5, rockMat));
      } else if (vi % 5 === 2) {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(1.3 + (vi % 2) * 0.4, 0), shrubMat);
        bush.position.set(vx, 0.6, vz);
        trackGroup.add(bush);
      } else {
        const k = vi % 6 === 0 ? 'sakura' : (vi % 3 === 0 ? 'oak' : 'pine');
        trackGroup.add(createRealisticTree(vx, vz, 0.95 + (vi % 4) * 0.22, k));
      }
    } else {
      if (vi % 8 === 0) {
        const stand = new THREE.Mesh(
          new THREE.BoxGeometry(12, 5, 6),
          new THREE.MeshStandardMaterial({ map: createBuildingTexture(1), roughness: 0.8 })
        );
        stand.position.set(vx, 2.5, vz);
        trackGroup.add(stand);
      } else {
        trackGroup.add(createRealisticTree(vx, vz, 0.95 + (vi % 3) * 0.2, vi % 2 === 0 ? 'pine' : 'oak'));
      }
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

  // Mode-Exclusive 3D Objects:
  // 1) 8 Neon Drift Clipping Zones (visible ONLY in 'drift' battle mode)
  const driftZonesGroup = new THREE.Group();
  const driftZones = [];
  const driftFracs = [0.09, 0.21, 0.34, 0.46, 0.59, 0.71, 0.83, 0.94];
  for (let di = 0; di < driftFracs.length; di++) {
    const idx = Math.floor(n * driftFracs[di]) % n;
    const s = samples[idx];
    const next = samples[(idx + 1) % n];
    const ang = Math.atan2(next.x - s.x, next.z - s.z);
    const zGrp = new THREE.Group();
    zGrp.position.set(s.x, 0, s.z);
    zGrp.rotation.y = ang;

    const padMat = new THREE.MeshBasicMaterial({ color: 0xff2e63, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
    const pylonMat = new THREE.MeshBasicMaterial({ color: 0xff2e63 });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(map.roadWidth * 0.82, 10.5), padMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.y = 0.045;
    const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 4.2, 8), pylonMat);
    pL.position.set(-halfW + 0.6, 2.1, 0);
    const pR = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 4.2, 8), pylonMat);
    pR.position.set(halfW - 0.6, 2.1, 0);
    zGrp.add(pad, pL, pR);
    driftZonesGroup.add(zGrp);
    driftZones.push({ x: s.x, z: s.z, cleared: false, padMat, pylonMat, cooldown: 0 });
  }
  driftZonesGroup.visible = false;
  trackGroup.add(driftZonesGroup);

  // 2) 6 Online Race Checkpoints (visible ONLY in 'online' multiplayer sprint mode)
  const checkpointsGroup = new THREE.Group();
  const checkpoints = [];
  const cpFracs = [0.16, 0.33, 0.50, 0.66, 0.83, 0.98];
  for (let ci = 0; ci < cpFracs.length; ci++) {
    const idx = Math.floor(n * cpFracs[ci]) % n;
    const s = samples[idx];
    const next = samples[(idx + 1) % n];
    const ang = Math.atan2(next.x - s.x, next.z - s.z);
    const cpGrp = new THREE.Group();
    cpGrp.position.set(s.x, 0, s.z);
    cpGrp.rotation.y = ang;

    const beamMat = new THREE.MeshBasicMaterial({ color: ci === 0 ? 0xfacc15 : 0x08d9d6, transparent: true, opacity: 0.72 });
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(map.roadWidth * 0.9, 2.2), beamMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.y = 0.05;
    const archTop = new THREE.Mesh(new THREE.BoxGeometry(map.roadWidth + 1.2, 0.75, 0.75), beamMat);
    archTop.position.y = 6.2;
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.2, 0.45), beamMat);
    postL.position.set(-halfW - 0.3, 3.1, 0);
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.2, 0.45), beamMat);
    postR.position.set(halfW + 0.3, 3.1, 0);
    cpGrp.add(strip, archTop, postL, postR);
    checkpointsGroup.add(cpGrp);
    checkpoints.push({ x: s.x, z: s.z, idx: ci, beamMat, strip });
  }
  checkpointsGroup.visible = false;
  trackGroup.add(checkpointsGroup);

  trackGroup.userData.trafficLights = trafficLights;
  trackGroup.userData.pedestrians = pedestrians;
  trackGroup.userData.driftZonesGroup = driftZonesGroup;
  trackGroup.userData.driftZones = driftZones;
  trackGroup.userData.checkpointsGroup = checkpointsGroup;
  trackGroup.userData.checkpoints = checkpoints;
  trackGroup.userData.carWash = {
    x: washCenterX,
    z: washCenterZ,
    radius: 5.5,
    rollers
  };
  return trackGroup;
};
