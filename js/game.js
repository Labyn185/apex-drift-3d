(() => {
  const THREE = window.THREE;
  const container = document.getElementById('canvasContainer');

  // Three.js Scene, Camera, Renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 2600);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);

  // Realistic Studio Softbox + Sky-to-Ground HDR Reflections for Car Paint
  const pmremGen = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x475569);
  const envHorizon = new THREE.Mesh(
    new THREE.CylinderGeometry(36, 36, 12, 32, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe, side: THREE.BackSide })
  );
  envHorizon.position.y = 4;
  const envFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 80),
    new THREE.MeshBasicMaterial({ color: 0x0b0f19, side: THREE.DoubleSide })
  );
  envFloor.rotation.x = -Math.PI / 2;
  envFloor.position.y = -2;
  const envSun = new THREE.Mesh(
    new THREE.SphereGeometry(4.5, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  envSun.position.set(14, 18, 10);
  // Overhead automotive studio softbox light strips for crisp paint & glass reflections
  const stripMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  for (const [sx, sy, sz, rx, rz] of [
    [0, 18, 0, Math.PI / 2, 0],
    [-12, 12, 6, Math.PI / 2.6, 0.3],
    [12, 12, -6, Math.PI / 2.6, -0.3]
  ]) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(24, 3.2), stripMat);
    strip.position.set(sx, sy, sz);
    strip.rotation.set(rx, 0, rz);
    envScene.add(strip);
  }
  envScene.add(envHorizon, envFloor, envSun);
  scene.environment = pmremGen.fromScene(envScene, 0.03).texture;
  pmremGen.dispose();

  const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.82);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.15);
  dirLight.position.set(45, 75, 35);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 2048;
  dirLight.shadow.mapSize.height = 2048;
  dirLight.shadow.camera.near = 10;
  dirLight.shadow.camera.far = 220;
  dirLight.shadow.camera.left = -65;
  dirLight.shadow.camera.right = 65;
  dirLight.shadow.camera.top = 65;
  dirLight.shadow.camera.bottom = -65;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);
  scene.add(dirLight.target);

  // UI Elements
  const menuOverlay = document.getElementById('menuOverlay');
  const hud = document.getElementById('hud');
  const finishModal = document.getElementById('finishModal');

  const menuCoinsEl = document.getElementById('menuCoins');
  const hudCoinsEl = document.getElementById('hudCoins');
  const globalBestScoreEl = document.getElementById('globalBestScore');

  const carListEl = document.getElementById('carList');
  const colorSwatchesEl = document.getElementById('colorSwatches');
  const carStatsEl = document.getElementById('carStats');
  const carClassBadge = document.getElementById('carClassBadge');
  const skinListEl = document.getElementById('skinList');
  const tuningListEl = document.getElementById('tuningList');
  const mapListEl = document.getElementById('mapList');

  const hudTotalScore = document.getElementById('hudTotalScore');
  const hudBestMap = document.getElementById('hudBestMap');
  const driftBanner = document.getElementById('driftBanner');
  const driftStatusText = document.getElementById('driftStatusText');
  const hudCurrentDrift = document.getElementById('hudCurrentDrift');
  const hudMultiplier = document.getElementById('hudMultiplier');
  const driftAngleFill = document.getElementById('driftAngleFill');
  const hudDriftAngle = document.getElementById('hudDriftAngle');
  const hudTimer = document.getElementById('hudTimer');
  const hudModeLabel = document.getElementById('hudModeLabel');
  const hudSpeed = document.getElementById('hudSpeed');
  const hudNitroPct = document.getElementById('hudNitroPct');
  const hudNitroFill = document.getElementById('hudNitroFill');
  const cameraToggleHud = document.getElementById('cameraToggleHud');

  // Realistic Mechanics HUD elements
  const hudGear = document.getElementById('hudGear');
  const gearBoxEl = hudGear ? hudGear.closest('.gear-box') : null;
  const hudRpmFill = document.getElementById('hudRpmFill');
  const hudRpmText = document.getElementById('hudRpmText');
  const minimapCanvas = document.getElementById('minimapCanvas');
  const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;
  const minimapLapBadge = document.getElementById('minimapLapBadge');
  const onlineLeaderCard = document.getElementById('onlineLeaderCard');
  const modeGoalBanner = document.getElementById('modeGoalBanner');
  const hudSteerText = document.getElementById('hudSteerText');
  const hudCruiseText = document.getElementById('hudCruiseText');
  const pedalClutch = document.getElementById('pedalClutch');
  const pedalGas = document.getElementById('pedalGas');
  const pedalBrake = document.getElementById('pedalBrake');
  const indLeft = document.getElementById('indLeft');
  const indRight = document.getElementById('indRight');
  const indEngine = document.getElementById('indEngine');
  const hudAlertToast = document.getElementById('hudAlertToast');
  const controlsModal = document.getElementById('controlsModal');
  const rulesBanner = document.getElementById('rulesBanner');
  const rulesZoneBadge = document.getElementById('rulesZoneBadge');
  const rulesSpeedLimit = document.getElementById('rulesSpeedLimit');
  const rulesLightStatus = document.getElementById('rulesLightStatus');
  const policeBadge = document.getElementById('policeBadge');

  const careDirtText = document.getElementById('careDirtText');
  const careScratchText = document.getElementById('careScratchText');
  const careMileageText = document.getElementById('careMileageText');
  const careDirtFill = document.getElementById('careDirtFill');
  const careScratchFill = document.getElementById('careScratchFill');
  const washCarBtn = document.getElementById('washCarBtn');
  const polishCarBtn = document.getElementById('polishCarBtn');
  const hudDirtPct = document.getElementById('hudDirtPct');
  const hudScratchPct = document.getElementById('hudScratchPct');
  const hudMileage = document.getElementById('hudMileage');
  const indHeadlights = document.getElementById('indHeadlights');
  const finishWearRow = document.getElementById('finishWearRow');
  const finishWearSummary = document.getElementById('finishWearSummary');
  const finishWashBtn = document.getElementById('finishWashBtn');

  const finalScoreEl = document.getElementById('finalScore');
  const finalCoinsEarnedEl = document.getElementById('finalCoinsEarned');
  const finalMaxAngleEl = document.getElementById('finalMaxAngle');
  const newRecordBanner = document.getElementById('newRecordBanner');

  // Nickname & Online Multiplayer UI elements
  const nicknameInput = document.getElementById('nicknameInput');
  const friendNickInput = document.getElementById('friendNickInput');
  const hostOnlineBtn = document.getElementById('hostOnlineBtn');
  const joinOnlineBtn = document.getElementById('joinOnlineBtn');
  const startOnlineRaceBtn = document.getElementById('startOnlineRaceBtn');
  const disconnectOnlineBtn = document.getElementById('disconnectOnlineBtn');
  const onlineStatusBadge = document.getElementById('onlineStatusBadge');
  const onlinePlayersBox = document.getElementById('onlinePlayersBox');
  const hudOnlineCount = document.getElementById('hudOnlineCount');
  const hudOnlineNum = document.getElementById('hudOnlineNum');
  const onlineQuickBar = document.getElementById('onlineQuickBar');
  const quickFriendNick = document.getElementById('quickFriendNick');
  const quickJoinBtn = document.getElementById('quickJoinBtn');

  // Persistent Profile (Coins, Skins, Tuning, Visual Mods, Records)
  function loadProfile() {
    try {
      const raw = localStorage.getItem('apex_drift_3d_profile');
      if (raw) return JSON.parse(raw);
    } catch {}
    return {
      coins: 500,
      ownedSkins: ['stock'],
      equippedSkin: 'stock',
      carTuning: {},
      ownedMods: {},
      equippedMods: {},
      carColors: {},
      carWear: {},
      carMileage: {},
      selectedCarId: 'bmw',
      selectedMapId: 'city_highway',
      transmissionMode: 'auto',
      nickname: 'APEX_UA',
      records: {}
    };
  }

  let profile = loadProfile();
  if (!profile.carColors) profile.carColors = {};
  if (!profile.ownedSkins) profile.ownedSkins = ['stock'];
  if (!profile.equippedSkin) profile.equippedSkin = 'stock';
  if (!profile.carTuning) profile.carTuning = {};
  if (!profile.ownedMods) profile.ownedMods = {};
  if (!profile.equippedMods) profile.equippedMods = {};
  if (!profile.records) profile.records = {};
  if (!profile.carWear) profile.carWear = {};
  if (!profile.carMileage) profile.carMileage = {};
  if (!profile.nickname) profile.nickname = 'APEX_UA';

  const WASH_PRICE = 4;
  const POLISH_PRICE = 40;

  function getCarWear(carId) {
    if (!profile.carWear[carId]) profile.carWear[carId] = { dirt: 0, scratch: 0 };
    return profile.carWear[carId];
  }

  function getCarMileage(carId) {
    return profile.carMileage[carId] || 0;
  }

  function saveProfile() {
    localStorage.setItem('apex_drift_3d_profile', JSON.stringify(profile));
    menuCoinsEl.textContent = profile.coins.toLocaleString('uk-UA');
    hudCoinsEl.textContent = profile.coins.toLocaleString('uk-UA');
  }

  function getCarTuning(carId) {
    if (!profile.carTuning[carId]) {
      profile.carTuning[carId] = { engine: 1, nitro: 1, suspension: 1, tires: 1 };
    }
    return profile.carTuning[carId];
  }

  // Game State (restored from saved profile!)
  let selectedCar = window.CARS.find((c) => c.id === profile.selectedCarId) || window.CARS[0];
  let selectedColor = profile.carColors[selectedCar.id] || selectedCar.defaultColor;
  let selectedMap = window.MAPS.find((m) => m.id === profile.selectedMapId) || window.MAPS[0];
  let gameMode = selectedMap.id === 'city_highway' ? 'rules' : 'drift';
  let transmissionMode = profile.transmissionMode || 'auto';
  let gameState = 'menu'; // 'menu' | 'playing' | 'finished'

  const CAMERA_MODES = [
    { id: 'chase', label: '📷 3-тє лице' },
    { id: 'first', label: '🏎️ 1-ше лице' },
    { id: 'hood', label: '🚘 Капот' },
    { id: 'top', label: '🛰️ Зверху' }
  ];
  let cameraModeIdx = 0;
  let trackBounds = { minX: -220, maxX: 220, minZ: -220, maxZ: 220 };
  let lapCount = 1;
  let onlineNextCp = 0;
  let driftZonesCleared = 0;
  let turnPeakSteer = 0;
  let garageDragging = false;
  let garageLastX = 0;
  let garageManualTimer = 0;
  let garageDist = 7.8;

  let trackGroup = null;
  let trackSamples = [];
  let playerCarMesh = null;
  let aiRivals = [];
  let policeCar = null;
  let policeWanted = false;
  let policeChaseTimer = 0;
  let policeLightTimer = 0;
  let smokeParticles = [];
  let skidMeshes = [];

  const keys = {
    up: false,
    down: false,
    brakeG: false,
    softBrake: false,
    left: false,
    right: false,
    handbrake: false,
    nitro: false,
    clutch: false,
    reverse: false,
    cruiseHold: false
  };

  const GEARS = ['R', 'N', '1', '2', '3', '4', '5', '6'];
  const GEAR_RATIOS = {
    R: { maxSpd: 14, torque: 1.05 },
    N: { maxSpd: 0, torque: 0 },
    '1': { maxSpd: 17, torque: 1.5 },
    '2': { maxSpd: 29, torque: 1.2 },
    '3': { maxSpd: 42, torque: 0.98 },
    '4': { maxSpd: 55, torque: 0.82 },
    '5': { maxSpd: 68, torque: 0.7 },
    '6': { maxSpd: 82, torque: 0.6 }
  };

  // Player physics in 3D world (meters, +Z forward when angle = 0)
  const player = {
    x: 0,
    z: 0,
    vx: 0,
    vz: 0,
    angle: 0,
    steer: 0,
    nitro: 100,
    isDrifting: false,
    slipAngleDeg: 0,
    wheelSpin: 0,
    engineOn: false,
    stalled: false,
    gearIdx: 1, // 'N'
    rpm: 0,
    turnSignal: 'none', // 'none' | 'left' | 'right' | 'hazard'
    blinkTimer: 0,
    blinkLit: false,
    cruiseOn: false,
    cruiseVel: 0,
    headlightsOn: true,
    brakeHeat: 0,
    backfireTimer: 0,
    wiperTimer: 0,
    wasAccelerating: false
  };

  let toastTimer = 0;
  let fineCooldown = 0;
  let offRoadCooldown = 0;
  let scrapeCooldown = 0;
  let washCooldown = 0;
  let wearSaveTimer = 0;
  let stallGraceTimer = 0;
  let onlineSpawnGrace = 0;
  let onlineHitCooldown = 0;
  let lapMaxIdx = 0;
  function showToast(msg, duration = 2.4, speakText = null) {
    hudAlertToast.textContent = msg;
    hudAlertToast.classList.remove('hidden');
    toastTimer = duration;
    if (speakText) {
      window.soundEngine.speak(speakText);
    }
  }

  function triggerViolation(msg, speakText) {
    if (fineCooldown > 0) return;
    fineCooldown = 3.5;
    if (!policeWanted) {
      policeWanted = true;
      policeChaseTimer = 16;
      policeBadge.classList.remove('hidden');

      // If police patrol is far away (> 85m), dispatch intercept unit ~42m behind player so you see it immediately!
      if (policeCar && trackSamples.length) {
        const dPol = Math.hypot(player.x - policeCar.mesh.position.x, player.z - policeCar.mesh.position.z);
        if (dPol > 85) {
          let pIdx = 0;
          let bestD2 = Infinity;
          for (let i = 0; i < trackSamples.length; i += 2) {
            const d2 = (player.x - trackSamples[i].x) ** 2 + (player.z - trackSamples[i].z) ** 2;
            if (d2 < bestD2) { bestD2 = d2; pIdx = i; }
          }
          const len = trackSamples.length;
          policeCar.idx = (pIdx - 10 + len) % len;
          policeCar.curSpeed = 32;
        }
      }

      showToast(`${msg} 🚓 Поліція виїхала!`, 2.8, `${speakText}. За вами виїхала поліція`);
    } else {
      policeChaseTimer = 16;
      showToast(`${msg} 🚓 Погоня триває!`, 2.4, speakText);
    }
  }

  let totalScore = 0;
  let sessionCoins = 0;
  let currentDriftPoints = 0;
  let driftMultiplier = 1.0;
  let driftGraceTimer = 0;
  let maxDriftAngle = 0;
  let timeRemaining = 120;
  let freeTimeElapsed = 0;
  let garageAngle = 0;

  // Resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    document.getElementById('touchControls').classList.remove('hidden');
  }

  // Tabs switching
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
      if (btn.dataset.tab === 'skins') renderSkins();
      if (btn.dataset.tab === 'tuning') renderTuning();
      if (btn.dataset.tab === 'online' && window.multiplayer && window.multiplayer.role === 'offline') {
        window.multiplayer.publishNick(profile.nickname || 'APEX_UA');
      }
    });
  });

  // Rebuild 3D player car mesh whenever car, color, skin, visual mods, or nickname change
  function rebuildPlayerCarMesh() {
    if (playerCarMesh) scene.remove(playerCarMesh);
    const mods = { ...profile.equippedMods, plateText: profile.nickname || 'APEX_UA' };
    playerCarMesh = window.build3DCar(selectedCar, selectedColor, profile.equippedSkin, mods);
    playerCarMesh.position.set(player.x, 0, player.z);
    playerCarMesh.rotation.y = player.angle;
    scene.add(playerCarMesh);
    const wear = getCarWear(selectedCar.id);
    window.update3DCarWear(playerCarMesh, wear.dirt, wear.scratch, selectedMap.id);
    renderCarCare();
  }

  function renderCarCare() {
    if (!careDirtText) return;
    const wear = getCarWear(selectedCar.id);
    const km = getCarMileage(selectedCar.id);
    const dirtPct = Math.round(wear.dirt * 100);
    const scratchPct = Math.round(wear.scratch * 100);

    careDirtText.textContent = `${dirtPct}%`;
    careScratchText.textContent = `${scratchPct}%`;
    careMileageText.textContent = `${km.toFixed(1)} км`;
    careDirtFill.style.width = `${dirtPct}%`;
    careScratchFill.style.width = `${scratchPct}%`;

    const isDirty = dirtPct >= 2;
    const isScratched = scratchPct >= 2;
    washCarBtn.disabled = !isDirty || profile.coins < WASH_PRICE;
    polishCarBtn.disabled = !isScratched || profile.coins < POLISH_PRICE;
    washCarBtn.textContent = isDirty ? `🚿 Помити • ${WASH_PRICE} 💰` : '✓ Авто чисте';
    polishCarBtn.textContent = isScratched ? `🛠️ Полірувати • ${POLISH_PRICE} 💰` : '✓ Без подряпин';
  }

  function spawnWashFoamSpray() {
    const colors = [0xf8fafc, 0x7dd3fc, 0x38bdf8];
    for (let i = 0; i < 24; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.78
      });
      const mesh = new THREE.Mesh(smokeGeo, mat);
      const ang = Math.random() * Math.PI * 2;
      const r = 1.0 + Math.random() * 1.6;
      mesh.position.set(player.x + Math.cos(ang) * r, 0.4 + Math.random() * 1.1, player.z + Math.sin(ang) * r);
      mesh.scale.setScalar(0.55 + Math.random() * 0.6);
      scene.add(mesh);
      smokeParticles.push({ mesh, life: 0.75, maxLife: 0.75, vy: 2.1, grow: 1.5 });
    }
  }

  function washCurrentCar(fromTrack = false) {
    const wear = getCarWear(selectedCar.id);
    if (wear.dirt < 0.02 || profile.coins < WASH_PRICE) return false;
    profile.coins -= WASH_PRICE;
    wear.dirt = 0;
    player.wiperTimer = 1.6;
    saveProfile();
    window.soundEngine.playWashSound();
    spawnWashFoamSpray();
    if (playerCarMesh) window.update3DCarWear(playerCarMesh, wear.dirt, wear.scratch, selectedMap.id);
    renderCarCare();
    renderSkins();
    renderTuning();
    if (fromTrack) {
      showToast(`🚿 Авто вимито до блиску! -${WASH_PRICE} 💰`, 2.8, 'Автомобіль помито, гарної дороги');
    }
    return true;
  }

  function polishCurrentCar() {
    const wear = getCarWear(selectedCar.id);
    if (wear.scratch < 0.02 || profile.coins < POLISH_PRICE) return false;
    profile.coins -= POLISH_PRICE;
    wear.scratch = 0;
    saveProfile();
    window.soundEngine.playBankChime();
    if (playerCarMesh) window.update3DCarWear(playerCarMesh, wear.dirt, wear.scratch, selectedMap.id);
    renderCarCare();
    renderSkins();
    renderTuning();
    return true;
  }

  washCarBtn.addEventListener('click', () => washCurrentCar(false));
  polishCarBtn.addEventListener('click', polishCurrentCar);
  finishWashBtn.addEventListener('click', () => {
    if (washCurrentCar(false)) {
      const wear = getCarWear(selectedCar.id);
      finishWearSummary.textContent = `🧼 Бруд: ${Math.round(wear.dirt * 100)}% • 🩹 Подряпини: ${Math.round(wear.scratch * 100)}%`;
      finishWashBtn.classList.add('hidden');
    }
  });

  // Render Garage Cars
  function renderCars() {
    carListEl.innerHTML = '';
    for (const car of window.CARS) {
      const card = document.createElement('div');
      card.className = 'car-card' + (car.id === selectedCar.id ? ' selected' : '');
      card.innerHTML = `
        <div class="car-card-top">
          <span class="car-name">${car.name}</span>
          <span class="car-drivetrain">${car.drivetrain}</span>
        </div>
        <div class="car-tagline">${car.tagline}</div>
      `;
      card.addEventListener('click', () => {
        selectedCar = car;
        selectedColor = profile.carColors[car.id] || car.defaultColor;
        profile.selectedCarId = car.id;
        saveProfile();
        rebuildPlayerCarMesh();
        renderCars();
        renderCarDetails();
        renderTuning();
      });
      carListEl.appendChild(card);
    }
  }

  function renderCarDetails() {
    carClassBadge.textContent = selectedCar.drivetrain;
    colorSwatchesEl.innerHTML = '';
    for (const col of window.CAR_COLORS) {
      const sw = document.createElement('div');
      sw.className = 'swatch' + (col === selectedColor ? ' active' : '');
      sw.style.background = col;
      sw.addEventListener('click', () => {
        selectedColor = col;
        if (profile.equippedSkin === 'dubai_gold') {
          profile.equippedSkin = 'stock';
          renderSkins();
        }
        if (!profile.carColors) profile.carColors = {};
        profile.carColors[selectedCar.id] = col;
        saveProfile();
        rebuildPlayerCarMesh();
        renderCarDetails();
      });
      colorSwatchesEl.appendChild(sw);
    }

    const t = getCarTuning(selectedCar.id);
    const labels = [
      ['Швидкість', Math.min(100, selectedCar.stats.speed + (t.engine - 1) * 3)],
      ['Прискорення', Math.min(100, selectedCar.stats.accel + (t.engine - 1) * 3)],
      ['Дріфт-кут', Math.min(100, selectedCar.stats.drift + (t.suspension - 1) * 2)],
      ['Контроль', Math.min(100, selectedCar.stats.control + (t.tires - 1) * 2)]
    ];
    carStatsEl.innerHTML = labels
      .map(
        ([label, val]) => `
      <div class="stat-item">
        <div class="stat-label"><span>${label}</span><span>${val}</span></div>
        <div class="stat-bar"><div class="stat-fill" style="width:${val}%"></div></div>
      </div>`
      )
      .join('');
  }

  function renderSkins() {
    skinListEl.innerHTML = '';
    for (const skin of window.SKINS) {
      const owned = profile.ownedSkins.includes(skin.id);
      const equipped = profile.equippedSkin === skin.id;
      const item = document.createElement('div');
      item.className = 'shop-item' + (equipped ? ' equipped' : '');

      let btnHtml = '';
      if (equipped) {
        btnHtml = `<button class="shop-btn active-badge" disabled>✓ Обрано</button>`;
      } else if (owned) {
        btnHtml = `<button class="shop-btn equip">Одягти</button>`;
      } else {
        const canAfford = profile.coins >= skin.price;
        btnHtml = `<button class="shop-btn" ${canAfford ? '' : 'disabled'}>${skin.price} 💰</button>`;
      }

      item.innerHTML = `
        <div class="shop-info">
          <h4>${skin.name}</h4>
          <p>${skin.desc}</p>
        </div>
        ${btnHtml}
      `;

      const btn = item.querySelector('button');
      if (!equipped) {
        btn.addEventListener('click', () => {
          if (owned) {
            profile.equippedSkin = skin.id;
          } else if (profile.coins >= skin.price) {
            profile.coins -= skin.price;
            profile.ownedSkins.push(skin.id);
            profile.equippedSkin = skin.id;
            window.soundEngine.playBankChime();
          }
          saveProfile();
          rebuildPlayerCarMesh();
          renderSkins();
          renderTuning();
        });
      }
      skinListEl.appendChild(item);
    }
  }

  function renderTuning() {
    tuningListEl.innerHTML = '';
    const wear = getCarWear(selectedCar.id);
    const dPct = Math.round(wear.dirt * 100);
    const sPct = Math.round(wear.scratch * 100);

    // Quick Car Wash & Body Care inside Tuning tab too
    const washItem = document.createElement('div');
    washItem.className = 'shop-item';
    washItem.innerHTML = `
      <div class="shop-info">
        <h4>🚿 Автомийка (${dPct}% бруду)</h4>
        <p>Змиває бруд і пил та повертає заводський блиск кузова</p>
      </div>
      <button class="shop-btn ${dPct < 2 ? 'active-badge' : ''}" ${dPct < 2 || profile.coins < WASH_PRICE ? 'disabled' : ''}>
        ${dPct < 2 ? 'Чисте ✓' : `${WASH_PRICE} 💰`}
      </button>
    `;
    washItem.querySelector('button').addEventListener('click', () => washCurrentCar(false));
    tuningListEl.appendChild(washItem);

    const polishItem = document.createElement('div');
    polishItem.className = 'shop-item';
    polishItem.innerHTML = `
      <div class="shop-info">
        <h4>🛠️ Полірування кузова (${sPct}% подряпин)</h4>
        <p>Прибирає подряпини після зіткнень та притирань об відбійник</p>
      </div>
      <button class="shop-btn ${sPct < 2 ? 'active-badge' : ''}" ${sPct < 2 || profile.coins < POLISH_PRICE ? 'disabled' : ''}>
        ${sPct < 2 ? 'Ціле ✓' : `${POLISH_PRICE} 💰`}
      </button>
    `;
    polishItem.querySelector('button').addEventListener('click', polishCurrentCar);
    tuningListEl.appendChild(polishItem);

    const t = getCarTuning(selectedCar.id);

    // Performance upgrades
    for (const upg of window.TUNING_UPGRADES) {
      const lvl = t[upg.id] || 1;
      const isMax = lvl >= upg.maxLevel;
      const nextPrice = isMax ? 0 : upg.prices[lvl];
      const canAfford = profile.coins >= nextPrice;

      const item = document.createElement('div');
      item.className = 'shop-item';
      item.innerHTML = `
        <div class="shop-info">
          <h4>${upg.name} • <span style="color:#08d9d6">Lv.${lvl}/${upg.maxLevel}</span></h4>
          <p>${upg.desc}</p>
        </div>
        <button class="shop-btn ${isMax ? 'active-badge' : ''}" ${isMax || !canAfford ? 'disabled' : ''}>
          ${isMax ? 'МАКС' : `Прокачати ${nextPrice} 💰`}
        </button>
      `;

      const btn = item.querySelector('button');
      if (!isMax) {
        btn.addEventListener('click', () => {
          if (profile.coins >= nextPrice) {
            profile.coins -= nextPrice;
            t[upg.id] = lvl + 1;
            window.soundEngine.playBankChime();
            saveProfile();
            renderTuning();
            renderSkins();
            renderCarDetails();
          }
        });
      }
      tuningListEl.appendChild(item);
    }

    // Visual tuning mods
    for (const mod of window.VISUAL_MODS) {
      const owned = !!profile.ownedMods[mod.id];
      const equipped = !!profile.equippedMods[mod.id];

      const item = document.createElement('div');
      item.className = 'shop-item' + (equipped ? ' equipped' : '');

      let btnHtml = '';
      if (owned) {
        btnHtml = `<button class="shop-btn equip">${equipped ? 'Зняти' : 'Встановити'}</button>`;
      } else {
        const canAfford = profile.coins >= mod.price;
        btnHtml = `<button class="shop-btn" ${canAfford ? '' : 'disabled'}>${mod.price} 💰</button>`;
      }

      item.innerHTML = `
        <div class="shop-info">
          <h4>${mod.name}</h4>
          <p>${mod.desc}</p>
        </div>
        ${btnHtml}
      `;

      item.querySelector('button').addEventListener('click', () => {
        if (owned) {
          profile.equippedMods[mod.id] = !equipped;
        } else if (profile.coins >= mod.price) {
          profile.coins -= mod.price;
          profile.ownedMods[mod.id] = true;
          profile.equippedMods[mod.id] = true;
          window.soundEngine.playBankChime();
        }
        saveProfile();
        rebuildPlayerCarMesh();
        renderTuning();
      });

      tuningListEl.appendChild(item);
    }
  }

  function renderMaps() {
    const records = profile.records || {};
    const bestGlobal = Object.values(records).reduce((m, v) => Math.max(m, v), 0);
    globalBestScoreEl.textContent = bestGlobal.toLocaleString('uk-UA');

    mapListEl.innerHTML = '';
    for (const map of window.MAPS) {
      const best = records[map.id] || 0;
      const card = document.createElement('div');
      card.className = 'map-card' + (map.id === selectedMap.id ? ' selected' : '');
      card.innerHTML = `
        <div class="map-info">
          <div class="map-icon">${map.icon}</div>
          <div>
            <div class="map-name">${map.name}</div>
            <div class="map-desc">${map.desc}</div>
          </div>
        </div>
        <div class="map-meta">
          <div class="map-grip">${map.gripLabel}</div>
          <div class="map-best">Рекорд: ${best.toLocaleString('uk-UA')}</div>
        </div>
      `;
      card.addEventListener('click', () => {
        selectedMap = map;
        profile.selectedMapId = map.id;
        saveProfile();
        if (map.id !== 'city_highway' && gameMode === 'rules') {
          setGameMode('drift');
        } else {
          onlineQuickBar.classList.toggle('hidden', gameMode !== 'online');
        }
        loadTrack(map);
        renderMaps();
        if (gameMode === 'online' && window.multiplayer && window.multiplayer.role === 'host') {
          window.multiplayer.broadcastMapSync(map.id);
        }
      });
      mapListEl.appendChild(card);
    }
  }

  // Transmission mode buttons (Автомат / Механіка)
  document.querySelectorAll('.trans-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.trans === transmissionMode);
    btn.addEventListener('click', () => {
      document.querySelectorAll('.trans-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      transmissionMode = btn.dataset.trans;
      profile.transmissionMode = transmissionMode;
      saveProfile();
    });
  });

  function setGameMode(mode) {
    gameMode = mode;
    document.querySelectorAll('.mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === gameMode);
    });
    onlineQuickBar.classList.toggle('hidden', gameMode !== 'online');
  }

  // Mode buttons
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setGameMode(btn.dataset.mode);
      if (gameMode === 'rules') {
        const cityMap = window.MAPS.find((m) => m.id === 'city_highway');
        if (cityMap && selectedMap.id !== cityMap.id) {
          selectedMap = cityMap;
          loadTrack(cityMap);
          renderMaps();
        }
      } else if (gameMode === 'online') {
        // Also switch left tab to Online so status/participants are visible
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'online'));
        document.querySelectorAll('.tab-content').forEach((c) => c.classList.toggle('active', c.id === 'tab-online'));
        if (window.multiplayer && window.multiplayer.probePublicServers) {
          window.multiplayer.probePublicServers();
        }
      }
    });
  });

  // Sound toggle
  function updateSoundButtons() {
    const text = window.soundEngine.enabled ? '🔊 Звук: УВІМК' : '🔇 Звук: ВИМК';
    document.getElementById('soundToggleMenu').textContent = text;
    document.getElementById('soundToggleHud').textContent = window.soundEngine.enabled ? '🔊' : '🔇';
  }

  function toggleSound() {
    window.soundEngine.resume();
    window.soundEngine.setEnabled(!window.soundEngine.enabled);
    updateSoundButtons();
  }

  document.getElementById('soundToggleMenu').addEventListener('click', toggleSound);
  document.getElementById('soundToggleHud').addEventListener('click', toggleSound);

  // Camera toggle
  function cycleCamera() {
    cameraModeIdx = (cameraModeIdx + 1) % CAMERA_MODES.length;
    cameraToggleHud.textContent = CAMERA_MODES[cameraModeIdx].label;
  }
  cameraToggleHud.addEventListener('click', cycleCamera);

  // Load 3D track & AI rivals
  function clearEffects() {
    for (const p of smokeParticles) {
      scene.remove(p.mesh);
      if (p.mesh.material) p.mesh.material.dispose();
    }
    for (const s of skidMeshes) {
      scene.remove(s);
      if (s.material) s.material.dispose();
    }
    smokeParticles = [];
    skidMeshes = [];
  }

  function loadTrack(map) {
    if (trackGroup) scene.remove(trackGroup);
    for (const r of aiRivals) scene.remove(r.mesh);
    if (policeCar) {
      scene.remove(policeCar.mesh);
      policeCar = null;
    }
    clearEffects();

    scene.background = new THREE.Color(map.skyColor);
    scene.fog = new THREE.FogExp2(map.fogColor, map.id === 'city_highway' ? 0.00095 : (map.id === 'tokyo' ? 0.0024 : 0.0016));

    trackSamples = window.buildTrackSamples(map, 26);
    trackGroup = window.build3DTrack(map, trackSamples);
    scene.add(trackGroup);
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const s of trackSamples) {
      if (s.x < minX) minX = s.x;
      if (s.x > maxX) maxX = s.x;
      if (s.z < minZ) minZ = s.z;
      if (s.z > maxZ) maxZ = s.z;
    }
    trackBounds = { minX, maxX, minZ, maxZ };

    // Spawn AI cars tailored per mode (calm traffic on city, fast drift rivals on drift, none on solo chill)
    if (map.id === 'city_highway') {
      const colors = ['#94a3b8', '#dc2626', '#f8fafc', '#1d4ed8', '#f59e0b', '#22c55e'];
      const offsets = [-4.2, 4.2, -4.5, 4.5, -4.0, 4.0];
      aiRivals = offsets.map((off, i) => ({
        idx: Math.floor((i / 6) * trackSamples.length),
        offset: off,
        speed: i % 2 === 0 ? 12.5 : 14.0,
        curSpeed: 12.5,
        hitCooldown: 0,
        mesh: window.build3DCar(window.CARS[i % window.CARS.length], colors[i], 'stock', {})
      }));

      policeCar = {
        idx: Math.floor(trackSamples.length * 0.96),
        offset: -3.5,
        curSpeed: 13.0,
        catchCooldown: 0,
        mesh: window.build3DCar(window.CARS[0], '#111827', 'stock', { isPolice: true })
      };
      scene.add(policeCar.mesh);
    } else {
      aiRivals = [
        {
          idx: 18,
          offset: -4.2,
          speed: 38,
          curSpeed: 38,
          hitCooldown: 0,
          mesh: window.build3DCar(window.CARS[1], '#94a3b8', 'stock', {})
        },
        {
          idx: 44,
          offset: 4.2,
          speed: 36,
          curSpeed: 36,
          hitCooldown: 0,
          mesh: window.build3DCar(window.CARS[2], '#dc2626', 'racing_livery', {})
        }
      ];
    }
    for (const r of aiRivals) scene.add(r.mesh);

    if (window.multiplayer) window.multiplayer.setContext(map.id, gameMode);
    for (const rc of remoteCars.values()) scene.remove(rc.mesh);
    remoteCars.clear();
    applyModeVisibilityToTrack();
    resetPlayer();
  }

  function applyModeVisibilityToTrack() {
    if (!trackGroup || !trackGroup.userData) return;
    const udT = trackGroup.userData;
    if (udT.driftZonesGroup) udT.driftZonesGroup.visible = gameMode === 'drift';
    if (udT.checkpointsGroup) udT.checkpointsGroup.visible = gameMode === 'online';
    if (policeCar && policeCar.mesh) policeCar.mesh.visible = gameMode === 'rules';
    aiRivals.forEach((r) => {
      if (r.mesh) r.mesh.visible = gameMode !== 'drift';
    });
  }

  function resetPlayer() {
    const p0 = trackSamples[0];
    const p1 = trackSamples[1];
    player.angle = Math.atan2(p1.x - p0.x, p1.z - p0.z);
    const latOffset = (gameMode === 'online' && window.multiplayer && window.multiplayer.role === 'client') ? 3.8 : 0;
    player.x = p0.x + Math.cos(player.angle) * latOffset;
    player.z = p0.z - Math.sin(player.angle) * latOffset;
    player.vx = 0;
    player.vz = 0;
    player.steer = 0;
    player.nitro = 100;
    player.isDrifting = false;
    player.slipAngleDeg = 0;
    player.engineOn = false;
    player.stalled = false;
    player.gearIdx = 1; // 'N'
    player.rpm = 0;
    player.turnSignal = 'none';
    player.blinkTimer = 0;
    player.blinkLit = false;

    totalScore = 0;
    sessionCoins = 0;
    currentDriftPoints = 0;
    driftMultiplier = 1.0;
    driftGraceTimer = 0;
    maxDriftAngle = 0;
    timeRemaining = 120;
    freeTimeElapsed = 0;
    lapMaxIdx = 0;
    lapCount = 1;
    onlineNextCp = 0;
    driftZonesCleared = 0;
    turnPeakSteer = 0;
    if (trackGroup && trackGroup.userData && trackGroup.userData.driftZones) {
      for (const dz of trackGroup.userData.driftZones) {
        dz.cleared = false;
        dz.cooldown = 0;
        dz.padMat.color.setHex(0xff2e63);
        dz.pylonMat.color.setHex(0xff2e63);
      }
    }
    if (trackGroup && trackGroup.userData && trackGroup.userData.checkpoints) {
      for (let i = 0; i < trackGroup.userData.checkpoints.length; i++) {
        const cp = trackGroup.userData.checkpoints[i];
        cp.beamMat.color.setHex(i === 0 ? 0xfacc15 : 0x08d9d6);
        cp.beamMat.opacity = i === 0 ? 0.88 : 0.35;
      }
    }
    if (minimapLapBadge) minimapLapBadge.textContent = 'КОЛО 1';
    if (onlineLeaderCard) onlineLeaderCard.classList.add('hidden');
    fineCooldown = 0;
    offRoadCooldown = 0;
    scrapeCooldown = 0;
    washCooldown = 0;
    wearSaveTimer = 0;
    policeWanted = false;
    policeChaseTimer = 0;
    policeBadge.classList.add('hidden');
    player.cruiseOn = false;
    player.cruiseVel = 0;
    player.brakeHeat = 0;
    player.backfireTimer = 0;
    player.wiperTimer = 0;
    player.wasAccelerating = false;
    stallGraceTimer = 0.65;

    if (playerCarMesh) {
      playerCarMesh.position.set(player.x, 0, player.z);
      playerCarMesh.rotation.y = player.angle;
      const ud = playerCarMesh.userData;
      if (ud) {
        if (ud.bodyGroup) ud.bodyGroup.rotation.set(0, 0, 0);
        if (ud.wheels) ud.wheels.forEach((w) => { if (w.front) w.pivot.rotation.y = 0; });
        if (ud.cockpitWheel) ud.cockpitWheel.rotation.z = 0;
        if (ud.flames) ud.flames.forEach((f) => { f.visible = false; });
        if (ud.brakeDiscMats) ud.brakeDiscMats.forEach((m) => { m.emissiveIntensity = 0; });
      }
    }
  }

  function startRace(fromRemote = false) {
    window.soundEngine.resume();
    clearEffects();
    resetPlayer();

    if (gameMode === 'online' && !fromRemote && window.multiplayer && (window.multiplayer.role === 'offline' || window.multiplayer.role === 'passive')) {
      const fNick = quickFriendNick.value.trim() || friendNickInput.value.trim();
      if (fNick) window.multiplayer.joinRoom(profile.nickname || 'APEX_UA', fNick);
      else window.multiplayer.joinPublicServer('srv1', profile.nickname || 'APEX_UA');
    }

    gameState = 'playing';
    onlineSpawnGrace = 2.5;
    onlineHitCooldown = 0;
    menuOverlay.classList.add('hidden');
    finishModal.classList.add('hidden');
    controlsModal.classList.add('hidden');
    hud.classList.remove('hidden');

    if (gameMode !== 'online') {
      // Keep solo modes completely isolated from online cars/broadcasts
      for (const rc of remoteCars.values()) scene.remove(rc.mesh);
      remoteCars.clear();
      hudOnlineCount.classList.add('hidden');
    } else {
      if (!fromRemote && window.multiplayer && (window.multiplayer.role === 'host' || window.multiplayer.role === 'client')) {
        window.multiplayer.broadcastStart(selectedMap.id, 'online');
      }
      const onlineActive = window.multiplayer && (window.multiplayer.role === 'host' || window.multiplayer.role === 'client');
      hudOnlineCount.classList.toggle('hidden', !onlineActive);
    }

    hudBestMap.textContent = `Рекорд траси: ${(profile.records[selectedMap.id] || 0).toLocaleString('uk-UA')}`;
    hudModeLabel.textContent =
      gameMode === 'drift'
        ? '🔥 ДРІФТ-БАТЛ'
        : (gameMode === 'rules' ? '🚦 ПДР: МІСТО + ТРАСА' : (gameMode === 'online' ? '🌐 ОНЛАЙН-ГОНКА' : '♾️ ВІЛЬНА ЇЗДА'));
    rulesBanner.classList.toggle('hidden', gameMode !== 'rules');
    applyModeVisibilityToTrack();
    cameraToggleHud.textContent = CAMERA_MODES[cameraModeIdx].label;
    if (gameMode === 'rules') {
      showToast('Заведіть двигун [I], дотримуйтесь ПДР!', 3.0, 'Заведіть двигун і дотримуйтесь правил дорожнього руху');
    } else if (gameMode === 'drift') {
      showToast('🔥 Проходьте неон-зони у заносі для x2 бонусу!', 3.0);
    } else if (gameMode === 'free') {
      showToast('♾️ Вільна їзда: 3× Нітро, жодних штрафів!', 2.6);
    } else if (gameMode === 'online') {
      showToast(`🌐 Проходьте чекпойнти! Ваш нік: ${profile.nickname || 'APEX_UA'}`, 2.6);
    }
    const touchEl = document.getElementById('touchControls');
    if (touchEl) {
      const isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
      touchEl.classList.toggle('hidden', !isTouch);
    }
    if (window.CG) window.CG.gameplayStart();
  }

  function finishRace() {
    bankDriftPoints();
    gameState = 'finished';
    window.soundEngine.update(0, false, 0, false, false);

    const prev = profile.records[selectedMap.id] || 0;
    const isRecord = totalScore > prev;
    if (isRecord) {
      profile.records[selectedMap.id] = Math.floor(totalScore);
    }

    const modeBonus = gameMode === 'drift' ? 1.5 : 1.0;
    const bonusCoins = Math.round((Math.floor(totalScore / 150) + (isRecord ? 50 : 0)) * modeBonus);
    sessionCoins += bonusCoins;
    profile.coins += bonusCoins;
    saveProfile();

    finalScoreEl.textContent = Math.floor(totalScore).toLocaleString('uk-UA');
    finalCoinsEarnedEl.textContent = `+${sessionCoins} 💰`;
    finalMaxAngleEl.textContent = `${Math.round(maxDriftAngle)}°`;
    newRecordBanner.classList.toggle('hidden', !isRecord);

    hud.classList.add('hidden');
    finishModal.classList.remove('hidden');

    const wear = getCarWear(selectedCar.id);
    const dPct = Math.round(wear.dirt * 100);
    const sPct = Math.round(wear.scratch * 100);
    if (dPct >= 3 || sPct >= 3) {
      finishWearRow.classList.remove('hidden');
      finishWearSummary.textContent = `🧼 Бруд: ${dPct}% • 🩹 Подряпини: ${sPct}%`;
      finishWashBtn.classList.toggle('hidden', dPct < 3);
      finishWashBtn.disabled = profile.coins < WASH_PRICE;
    } else {
      finishWearRow.classList.add('hidden');
    }

    renderMaps();
    renderSkins();
    renderTuning();
    renderCarCare();
    if (window.CG) {
      window.CG.gameplayStop();
      if (isRecord || (gameMode === 'drift' && totalScore >= 35000)) window.CG.happytime();
    }
  }

  function exitToMenu() {
    bankDriftPoints();
    gameState = 'menu';
    window.soundEngine.update(0, false, 0, false, false);
    if (window.multiplayer) window.multiplayer.broadcastLeaveRace();
    for (const rc of remoteCars.values()) scene.remove(rc.mesh);
    remoteCars.clear();
    hud.classList.add('hidden');
    finishModal.classList.add('hidden');
    menuOverlay.classList.remove('hidden');
    resetPlayer();
    renderMaps();
    renderSkins();
    renderTuning();
    renderCarCare();
    if (window.CG) window.CG.gameplayStop();
  }

  function grantRewardedCoins() {
    if (!window.CG) return;
    window.CG.requestRewarded(
      () => {
        profile.coins += 100;
        saveProfile();
        window.soundEngine.playBankChime();
        renderSkins();
        renderTuning();
        renderCarCare();
        showToast('🎬 Дякуємо! Нараховано +100 💰', 3.0);
      },
      () => {
        showToast('🎬 Реклама доступна на CrazyGames (вимкніть AdBlock)', 2.8);
      }
    );
  }

  document.getElementById('startRaceBtn').addEventListener('click', () => startRace(false));
  document.getElementById('playAgainBtn').addEventListener('click', () => {
    if (window.CG) window.CG.requestMidgame(() => startRace(false));
    else startRace(false);
  });
  document.getElementById('backToGarageBtn').addEventListener('click', exitToMenu);
  document.getElementById('exitToMenuBtn').addEventListener('click', exitToMenu);
  document.getElementById('restartBtn').addEventListener('click', () => {
    if (window.CG) window.CG.requestMidgame(() => startRace(gameMode === 'online'));
    else startRace(gameMode === 'online');
  });
  const cgRewardMenuBtn = document.getElementById('cgRewardMenuBtn');
  if (cgRewardMenuBtn) cgRewardMenuBtn.addEventListener('click', grantRewardedCoins);
  const cgRewardFinishBtn = document.getElementById('cgRewardFinishBtn');
  if (cgRewardFinishBtn) cgRewardFinishBtn.addEventListener('click', grantRewardedCoins);

  function toggleControlsModal(force) {
    const isHidden = controlsModal.classList.contains('hidden');
    const show = typeof force === 'boolean' ? force : isHidden;
    controlsModal.classList.toggle('hidden', !show);
  }
  document.getElementById('controlsBtnMenu').addEventListener('click', () => toggleControlsModal(true));
  document.getElementById('controlsBtnHud').addEventListener('click', () => toggleControlsModal(true));
  document.getElementById('closeControlsBtn').addEventListener('click', () => toggleControlsModal(false));

  function shiftGear(dir) {
    if (!keys.clutch) {
      showToast('Витисніть зчеплення [V] щоб перемкнути передачу!', 2.2, 'Витисніть зчеплення');
      return;
    }
    const nextIdx = Math.max(0, Math.min(GEARS.length - 1, player.gearIdx + dir));
    if (nextIdx !== player.gearIdx) {
      player.gearIdx = nextIdx;
      window.soundEngine.playBlinkerClick(true);
    }
  }

  function toggleIgnition() {
    window.soundEngine.resume();
    if (player.engineOn) {
      player.engineOn = false;
      player.stalled = false;
      showToast('Двигун вимкнено', 1.4);
    } else {
      player.engineOn = true;
      player.stalled = false;
      player.rpm = 950;
      window.soundEngine.playBankChime();
      showToast('Двигун заведено! Затисніть [V] + [E] (1-ша передача)', 2.5);
    }
  }

  function toggleSignal(sig) {
    window.soundEngine.resume();
    player.turnSignal = player.turnSignal === sig ? 'none' : sig;
    player.blinkTimer = 0;
    player.blinkLit = player.turnSignal !== 'none';
    turnPeakSteer = 0;
    if (player.blinkLit) window.soundEngine.playBlinkerClick(true);
  }

  // Keyboard listeners
  function handleKey(e, down) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (down && (e.ctrlKey || e.metaKey || e.altKey)) return;
    const code = e.code;
    if (gameState === 'playing' && (code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight')) {
      e.preventDefault();
    }
    if (code === 'KeyW' || code === 'ArrowUp') keys.up = down;
    if (code === 'KeyS' || code === 'ArrowDown') keys.down = down;
    if (code === 'KeyG') keys.brakeG = down;
    if (code === 'KeyR') keys.softBrake = down;
    if (code === 'KeyA' || code === 'ArrowLeft') keys.left = down;
    if (code === 'KeyD' || code === 'ArrowRight') keys.right = down;
    if (down && (code === 'Digit5' || code === 'Numpad5') && gameState === 'playing') {
      player.steer = 0;
    }
    if (code === 'KeyV') keys.clutch = down;
    if (code === 'KeyX') keys.reverse = down;
    if (code === 'KeyF') {
      if (down && !e.repeat && gameState === 'playing' && player.engineOn) {
        const fx = Math.sin(player.angle);
        const fz = Math.cos(player.angle);
        const fVel = player.vx * fx + player.vz * fz;
        player.cruiseVel = Math.max(0, fVel);
        player.cruiseOn = true;
      }
      keys.cruiseHold = down;
      if (!down) player.cruiseOn = false;
    }
    if (code === 'Space') {
      keys.handbrake = down;
      if (gameState === 'playing') e.preventDefault();
    }
    if (code === 'ShiftLeft' || code === 'ShiftRight') keys.nitro = down;

    if (down && code === 'KeyH') {
      toggleControlsModal();
      return;
    }

    if (down && gameState === 'playing') {
      if (code === 'KeyI') toggleIgnition();
      if (code === 'KeyE') shiftGear(1);
      if (code === 'KeyQ') shiftGear(-1);
      if (code === 'KeyZ') toggleSignal('left');
      if (code === 'KeyM') toggleSignal('right');
      if (code === 'KeyB') toggleSignal('hazard');
      if (code === 'KeyK' && !e.repeat) {
        window.soundEngine.playHornBeep(0.26);
        showToast('📯 Біп-біп!', 1.0);
        // Nearby AI car honks back if close ahead
        for (const r of aiRivals) {
          if (Math.hypot(player.x - r.mesh.position.x, player.z - r.mesh.position.z) < 22) {
            setTimeout(() => window.soundEngine.playHornBeep(0.16), 220);
            break;
          }
        }
      }
      if (code === 'KeyL' && !e.repeat) {
        player.headlightsOn = !player.headlightsOn;
        window.soundEngine.playBlinkerClick(player.headlightsOn);
        showToast(player.headlightsOn ? '💡 Фари увімкнено' : '💡 Фари вимкнено', 1.3);
      }
      if (code === 'KeyC') cycleCamera();
      if (code === 'Escape') {
        if (!controlsModal.classList.contains('hidden')) toggleControlsModal(false);
        else exitToMenu();
      }
    }
  }
  function resetKeys() {
    for (const k of Object.keys(keys)) keys[k] = false;
    player.cruiseOn = false;
  }
  window.addEventListener('blur', resetKeys);
  window.addEventListener('keydown', (e) => handleKey(e, true));
  window.addEventListener('keyup', (e) => handleKey(e, false));

  document.querySelectorAll('.touch-btn').forEach((btn) => {
    const k = btn.dataset.key;
    btn.addEventListener('touchstart', (e) => { e.preventDefault(); keys[k] = true; });
    btn.addEventListener('touchend', (e) => { e.preventDefault(); keys[k] = false; });
  });

  function bankDriftPoints() {
    if (currentDriftPoints > 0) {
      const t = getCarTuning(selectedCar.id);
      const tireBonus = 1 + (t.tires - 1) * 0.1;
      const banked = currentDriftPoints * driftMultiplier * tireBonus;
      totalScore += banked;

      const earned = Math.floor(banked / 85);
      if (earned > 0) {
        profile.coins += earned;
        sessionCoins += earned;
        saveProfile();
      }
      if (banked > 150) window.soundEngine.playBankChime();
    }
    currentDriftPoints = 0;
    driftMultiplier = 1.0;
    driftGraceTimer = 0;
  }

  function getNearestTrackPoint(x, z) {
    let minD2 = Infinity;
    let nearest = trackSamples[0];
    for (let i = 0; i < trackSamples.length; i += 2) {
      const s = trackSamples[i];
      const d2 = (x - s.x) ** 2 + (z - s.z) ** 2;
      if (d2 < minD2) {
        minD2 = d2;
        nearest = s;
      }
    }
    return { dist: Math.sqrt(minD2), nearest };
  }

  const smokeGeo = new THREE.SphereGeometry(0.45, 7, 7);
  const skidGeo = new THREE.PlaneGeometry(0.35, 0.9);
  skidGeo.rotateX(-Math.PI / 2);

  function spawnSmoke(x, z, colorOverride = null, vy = 1.4, grow = 2.2) {
    const mat = new THREE.MeshBasicMaterial({
      color: colorOverride !== null ? colorOverride : selectedMap.smokeColor,
      transparent: true,
      opacity: 0.48
    });
    const mesh = new THREE.Mesh(smokeGeo, mat);
    mesh.position.set(x + (Math.random() - 0.5) * 0.7, 0.35, z + (Math.random() - 0.5) * 0.7);
    scene.add(mesh);
    smokeParticles.push({ mesh, life: 0.65, maxLife: 0.65, vy, grow });
  }

  function spawnSparks(x, z, count = 8) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xfbbf24 : 0xf97316,
        transparent: true,
        opacity: 0.95
      });
      const mesh = new THREE.Mesh(smokeGeo, mat);
      mesh.scale.setScalar(0.22 + Math.random() * 0.16);
      mesh.position.set(x + (Math.random() - 0.5) * 1.1, 0.35 + Math.random() * 0.5, z + (Math.random() - 0.5) * 1.1);
      scene.add(mesh);
      smokeParticles.push({ mesh, life: 0.28, maxLife: 0.28, vy: 3.2 + Math.random() * 2.5, grow: -0.4 });
    }
  }

  function spawnSkid(x, z, angle) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x0a0a0c, transparent: true, opacity: 0.55 });
    const mesh = new THREE.Mesh(skidGeo, mat);
    mesh.position.set(x, 0.04, z);
    mesh.rotation.y = angle;
    scene.add(mesh);
    skidMeshes.push(mesh);
    if (skidMeshes.length > 260) {
      const old = skidMeshes.shift();
      scene.remove(old);
    }
  }

  // Physics update (1 unit = 1 meter)
  function updatePlayer(dt) {
    const phys = selectedCar.physics;
    const t = getCarTuning(selectedCar.id);
    const gripScale = selectedMap.gripFactor;

    // Realistic sports car acceleration (~8.5 to 11.5 m/s², 0-100 km/h in ~3.5-4.5s)
    const maxSpd = (phys.maxSpeed / 8.0) * (1 + (t.engine - 1) * 0.05);
    const accel = (phys.accel / 55.0) * (1 + (t.engine - 1) * 0.07);
    const turnSpd = phys.turnSpeed * (1 + (t.suspension - 1) * 0.06);
    const nitroPow = phys.nitroPower * (1 + (t.nitro - 1) * 0.05);
    const nitroRegen = 1 + (t.nitro - 1) * 0.15;

    // Forward vector (+Z when angle = 0)
    const fx = Math.sin(player.angle);
    const fz = Math.cos(player.angle);
    const rx = fz;
    const rz = -fx;

    let forwardVel = player.vx * fx + player.vz * fz;
    let lateralVel = player.vx * rx + player.vz * rz;

    const isNitro = keys.nitro && player.nitro > 1 && keys.up && player.engineOn && !keys.clutch && GEARS[player.gearIdx] !== 'N';
    const freeModeNitroBoost = gameMode === 'free' ? 3.5 : 1.0;
    if (isNitro) {
      player.nitro = Math.max(0, player.nitro - (gameMode === 'free' ? 12 : 26) * dt);
    } else {
      player.nitro = Math.min(100, player.nitro + (player.isDrifting ? 15 : 5) * nitroRegen * freeModeNitroBoost * dt);
    }

    if (transmissionMode === 'auto') {
      // Automatic mode: auto-starts engine and auto-shifts 1..6 (never stalls)
      if ((keys.up || keys.reverse) && !player.engineOn) {
        player.engineOn = true;
        player.stalled = false;
        player.rpm = 1000;
        if (GEARS[player.gearIdx] === 'N') player.gearIdx = 2;
      }
    } else {
      // Manual mode: must start engine with [I] and shift with [V] + [E]/[Q]
      if ((keys.up || keys.reverse) && !player.engineOn && toastTimer <= 0) {
        showToast('Двигун вимкнено! Натисніть [I] щоб завести', 2.0, 'Спочатку заведіть двигун');
      }
    }

    const gear = GEARS[player.gearIdx];
    const gearInfo = GEAR_RATIOS[gear];
    const nitroMult = isNitro ? nitroPow : 1.0;

    // Direct Reverse on [X]
    if (keys.reverse && player.engineOn) {
      const revTop = GEAR_RATIOS.R.maxSpd;
      forwardVel = Math.max(-revTop, forwardVel - accel * 1.1 * dt);
      player.rpm += (3200 - player.rpm) * Math.min(1, 6 * dt);
      stallGraceTimer = 0.65;
    } else if (!player.engineOn) {
      player.rpm = Math.max(0, player.rpm - 2500 * dt);
      stallGraceTimer = 0.65;
    } else if (gear === 'N' || keys.clutch) {
      const targetRpm = keys.up ? 7600 : 900;
      player.rpm += (targetRpm - player.rpm) * Math.min(1, 6 * dt);
      stallGraceTimer = 0.65;
    } else {
      const speedRatioInGear = Math.min(1.15, Math.abs(forwardVel) / (gearInfo.maxSpd || 1));
      const wheelRpm = 900 + speedRatioInGear * 6700;
      player.rpm += (wheelRpm - player.rpm) * Math.min(1, 8 * dt);

      if (transmissionMode === 'auto') {
        const curKmh = Math.abs(forwardVel) * 3.6;
        if (keys.up && player.gearIdx >= 2 && player.gearIdx < 7 && curKmh > gearInfo.maxSpd * 3.4) {
          player.gearIdx++;
          window.soundEngine.playShiftBlowOff();
        } else if (player.gearIdx > 2 && curKmh < GEAR_RATIOS[GEARS[player.gearIdx - 1]].maxSpd * 2.6) {
          player.gearIdx--;
        }
      } else {
        if (stallGraceTimer > 0) stallGraceTimer -= dt;
        // Manual stall check (with 0.65s launch grace so shifting & pressing gas doesn't insta-stall)
        const highGearLaunch = (gear === '3' || gear === '4' || gear === '5' || gear === '6') && Math.abs(forwardVel) < 4;
        if (stallGraceTimer <= 0 && ((Math.abs(forwardVel) < 1.8 && !keys.up) || highGearLaunch)) {
          player.engineOn = false;
          player.stalled = true;
          player.rpm = 0;
          showToast('Двигун заглох! Натисніть [I], тримайте [V] і додайте газ [W]', 2.8);
        }
      }
    }

    const isBraking = keys.down || keys.brakeG;
    const isSoftBraking = keys.softBrake && !isBraking;

    // Cancel cruise hold if braking, reversing, handbraking, or engine off
    if (isBraking || isSoftBraking || keys.reverse || keys.handbrake || !player.engineOn || !keys.cruiseHold) {
      player.cruiseOn = false;
    }

    // Acceleration / Hold-F Cruise Control / Braking
    if (keys.cruiseHold && player.cruiseOn && player.engineOn && !isBraking && !isSoftBraking && !keys.reverse) {
      forwardVel = player.cruiseVel;
    } else if (player.engineOn && !keys.clutch && gear !== 'N') {
      const gearTop = Math.min(maxSpd, gearInfo.maxSpd * (1 + (t.engine - 1) * 0.06)) * nitroMult;
      if (gear === 'R') {
        if (keys.up) forwardVel -= accel * 0.9 * dt;
        if (forwardVel < -gearTop) forwardVel = -gearTop;
      } else {
        if (keys.up && forwardVel < gearTop && !isSoftBraking) {
          forwardVel = Math.min(gearTop, forwardVel + accel * gearInfo.torque * nitroMult * dt);
        }
        if (forwardVel > gearTop) {
          forwardVel -= accel * 1.4 * dt;
        }
      }
    } else {
      forwardVel *= Math.pow(0.68, dt);
    }

    if (isBraking) {
      if (forwardVel > 0.5) forwardVel = Math.max(0, forwardVel - accel * 2.4 * dt);
      else if (forwardVel < -0.5) forwardVel = Math.min(0, forwardVel + accel * 2.4 * dt);
    } else if (isSoftBraking) {
      if (forwardVel > 0.4) forwardVel = Math.max(0, forwardVel - accel * 0.78 * dt);
      else if (forwardVel < -0.4) forwardVel = Math.min(0, forwardVel + accel * 0.78 * dt);
    } else if (!keys.up && !keys.reverse && !player.cruiseOn) {
      forwardVel *= Math.pow(0.65, dt);
    }

    // Turn Signal Blinker Timer + realistic auto-cancel after completing a turn
    if (player.turnSignal !== 'none') {
      player.blinkTimer += dt;
      if (player.blinkTimer >= 0.42) {
        player.blinkTimer = 0;
        player.blinkLit = !player.blinkLit;
        window.soundEngine.playBlinkerClick(player.blinkLit);
      }
    } else {
      player.blinkLit = false;
    }

    if (toastTimer > 0) {
      toastTimer -= dt;
      if (toastTimer <= 0) hudAlertToast.classList.add('hidden');
    }

    // Track-calibrated cornering steering (matches ~25-45m track corner radii smoothly without spinouts!)
    const steerInput = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
    if (steerInput !== 0) {
      player.steer = THREE.MathUtils.clamp(player.steer + steerInput * 2.8 * dt, -1, 1);
    } else {
      player.steer *= Math.exp(-6.5 * dt);
      if (Math.abs(player.steer) < 0.01) player.steer = 0;
    }

    if (player.turnSignal === 'left') {
      if (player.steer > 0.42) turnPeakSteer = Math.max(turnPeakSteer, player.steer);
      else if (turnPeakSteer > 0.42 && Math.abs(player.steer) < 0.14) {
        player.turnSignal = 'none';
        player.blinkLit = false;
        turnPeakSteer = 0;
        window.soundEngine.playBlinkerClick(false);
      }
    } else if (player.turnSignal === 'right') {
      if (player.steer < -0.42) turnPeakSteer = Math.max(turnPeakSteer, -player.steer);
      else if (turnPeakSteer > 0.42 && Math.abs(player.steer) < 0.14) {
        player.turnSignal = 'none';
        player.blinkLit = false;
        turnPeakSteer = 0;
        window.soundEngine.playBlinkerClick(false);
      }
    }

    const curSpd = Math.hypot(player.vx, player.vz);
    const speedGate = Math.min(1, curSpd / 5.0);
    const cornerTurnRate = 1.45 / (1 + curSpd * 0.012); // ~1.1-1.35 rad/s: carves almost every track corner naturally!
    const reverseSign = forwardVel >= -0.5 ? 1 : -1;
    const driftTurnBoost = keys.handbrake ? 1.45 : 1.0;
    if (curSpd > 0.3) {
      player.angle += player.steer * cornerTurnRate * speedGate * reverseSign * driftTurnBoost * dt;
    }

    const speed = Math.hypot(forwardVel, lateralVel);
    const slipRad = speed > 2 ? Math.atan2(Math.abs(lateralVel), Math.abs(forwardVel) + 0.5) : 0;
    const slipDeg = (slipRad * 180) / Math.PI;
    player.slipAngleDeg = slipDeg;

    let currentGrip = phys.lateralGrip * gripScale * 1.25;
    if (keys.handbrake) {
      currentGrip = phys.handbrakeGrip * gripScale * 0.75;
      forwardVel *= Math.pow(0.84, dt);
    } else if (slipDeg > 18) {
      currentGrip = phys.driftGrip * gripScale * 0.9;
    }
    lateralVel *= Math.exp(-currentGrip * dt);

    const nfx = Math.sin(player.angle);
    const nfz = Math.cos(player.angle);
    const nrx = nfz;
    const nrz = -nfx;

    player.vx = nfx * forwardVel + nrx * lateralVel;
    player.vz = nfz * forwardVel + nrz * lateralVel;

    player.x += player.vx * dt;
    player.z += player.vz * dt;

    // Track boundary bounce (expand smoothly at the 3D Car Wash bay pocket!)
    const { dist, nearest } = getNearestTrackPoint(player.x, player.z);
    const wash = trackGroup && trackGroup.userData ? trackGroup.userData.carWash : null;
    const nearWashBay = wash && Math.hypot(player.x - wash.x, player.z - wash.z) < 13.0;
    const maxOffset = selectedMap.roadWidth * 0.5 + (nearWashBay ? 7.2 : 1.8);
    if (scrapeCooldown > 0) scrapeCooldown -= dt;
    if (dist > maxOffset) {
      const nx = (nearest.x - player.x) / (dist || 1);
      const nz = (nearest.z - player.z) / (dist || 1);
      player.x += nx * (dist - maxOffset);
      player.z += nz * (dist - maxOffset);
      const hitSpd = Math.hypot(player.vx, player.vz);
      if (hitSpd > 6 && scrapeCooldown <= 0) {
        scrapeCooldown = 0.5;
        const wear = getCarWear(selectedCar.id);
        wear.scratch = Math.min(1, wear.scratch + Math.min(0.14, hitSpd * 0.0032));
        spawnSparks(player.x, player.z, 7);
        window.soundEngine.playScrapeSound();
      }
      player.vx *= 0.78;
      player.vz *= 0.78;
    }

    // Traffic Rules & Voice Instructor Logic (when in 'rules' mode)
    const totalSpeed = Math.hypot(player.vx, player.vz);
    const speedKmhNow = Math.round(totalSpeed * 3.6);
    if (fineCooldown > 0) fineCooldown -= dt;
    if (washCooldown > 0) washCooldown -= dt;

    // Mileage + realistic Dirt accumulation & Exhaust Backfire Pop
    const wear = getCarWear(selectedCar.id);
    profile.carMileage[selectedCar.id] = getCarMileage(selectedCar.id) + (totalSpeed * dt) / 1000;
    wearSaveTimer += dt;
    if (wearSaveTimer >= 2.5) {
      wearSaveTimer = 0;
      saveProfile();
    }

    const isOffAsphalt = dist > selectedMap.roadWidth * 0.5 + 0.4;
    if (totalSpeed > 3) {
      const dirtMapRate = selectedMap.id === 'canyon' ? 1.8 : (selectedMap.id === 'touge' ? 1.3 : (selectedMap.id === 'ice' ? 1.1 : 0.75));
      if (isOffAsphalt && !nearWashBay) {
        wear.dirt = Math.min(1, wear.dirt + 0.055 * dt);
        if (Math.random() < 0.7) {
          const dustCol = selectedMap.id === 'ice' ? 0xf8fafc : (selectedMap.id === 'canyon' ? 0xd97706 : 0x6b4423);
          const rearX = player.x - nfx * (phys.length * 0.34);
          const rearZ = player.z - nfz * (phys.length * 0.34);
          spawnSmoke(rearX, rearZ, dustCol, 1.8, 2.4);
        }
      } else {
        wear.dirt = Math.min(1, wear.dirt + (0.0022 + (player.isDrifting ? 0.007 : 0)) * dirtMapRate * dt);
      }
    }

    if (player.wasAccelerating && !keys.up && player.engineOn && player.rpm > 4800) {
      player.backfireTimer = 0.14;
      window.soundEngine.playBackfirePop();
      window.soundEngine.playShiftBlowOff();
    }
    player.wasAccelerating = keys.up && player.engineOn && !keys.clutch;
    if (player.backfireTimer > 0) player.backfireTimer -= dt;
    if (player.wiperTimer > 0) player.wiperTimer -= dt;

    // 3D Drive-In Car Wash Bay Interaction (25 🪙 washes car with water foam!)
    if (wash && nearWashBay && Math.hypot(player.x - wash.x, player.z - wash.z) < wash.radius && speedKmhNow < 48 && washCooldown <= 0) {
      washCooldown = 5.5;
      if (wear.dirt < 0.04) {
        showToast('🚿 Ваше авто вже чисте!', 2.0);
      } else if (profile.coins < WASH_PRICE) {
        showToast(`🚿 Автомийка коштує ${WASH_PRICE} 💰 — замало монет!`, 2.4);
      } else {
        washCurrentCar(true);
      }
    }

    // Lap completion check (+20 coins per completed lap!)
    let nearestSampleIdx = 0;
    let bestD2 = Infinity;
    for (let i = 0; i < trackSamples.length; i += 2) {
      const d2 = (player.x - trackSamples[i].x) ** 2 + (player.z - trackSamples[i].z) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        nearestSampleIdx = i;
      }
    }
    if (nearestSampleIdx > lapMaxIdx && nearestSampleIdx < trackSamples.length * 0.92) {
      lapMaxIdx = nearestSampleIdx;
    }
    if (lapMaxIdx > trackSamples.length * 0.72 && nearestSampleIdx < trackSamples.length * 0.08) {
      lapMaxIdx = 0;
      lapCount++;
      if (minimapLapBadge) minimapLapBadge.textContent = `КОЛО ${lapCount}`;
      profile.coins += 5;
      sessionCoins += 5;
      saveProfile();
      window.soundEngine.playBankChime();
      showToast(`🏁 Коло ${lapCount - 1} пройдено! Нагорода +5 💰`, 3.0, 'Вітаю! Коло пройдено, нараховано п’ять монет');
    }

    if (gameMode === 'rules') {
      const inCity = player.x < 10;
      const limit = 100;
      rulesZoneBadge.textContent = inCity ? '🏙️ МІСТО' : '🛣️ ЗА МІСТОМ';
      rulesSpeedLimit.textContent = String(limit);

      if (offRoadCooldown > 0) offRoadCooldown -= dt;
      if (dist > selectedMap.roadWidth * 0.5 && speedKmhNow > 3 && offRoadCooldown <= 0) {
        offRoadCooldown = 3.0;
        fineCooldown = 0;
        triggerViolation("🚧 З'їзд з дороги!", 'Порушення! З’їзд з дороги');
      } else if (speedKmhNow > limit + 5) {
        triggerViolation(
          `⚠️ Перевищення! Обмеження ${limit} км/год`,
          `Порушення! Перевищення швидкості, обмеження ${limit} кілометрів на годину`
        );
      } else if (Math.abs(player.steer) > 0.72 && speedKmhNow > 18 && player.turnSignal === 'none') {
        triggerViolation('⚠️ Поворот без поворотника!', 'Порушення! Увімкніть поворотник перед поворотом');
      }

      // Check 3D Traffic Lights (triggers police pursuit!)
      const lights = trackGroup && trackGroup.userData.trafficLights ? trackGroup.userData.trafficLights : [];
      let nearestLight = null;
      let nearestDist = Infinity;
      for (const tl of lights) {
        const d = Math.hypot(player.x - tl.x, player.z - tl.z);
        if (d < nearestDist) {
          nearestDist = d;
          nearestLight = tl;
        }
        if (d < 14 && tl.state === 'red' && speedKmhNow > 5 && tl.passedCooldown <= 0) {
          tl.passedCooldown = 5;
          fineCooldown = 0;
          triggerViolation('🛑 Проїзд на червоне світло!', 'Порушення! Ви проїхали на червоне світло');
        }
      }
      if (nearestLight && nearestDist < 55) {
        if (nearestLight.state === 'red') {
          rulesLightStatus.textContent = '🔴 ЧЕРВОНИЙ';
          rulesLightStatus.className = 'light-pill red';
        } else if (nearestLight.state === 'yellow') {
          rulesLightStatus.textContent = '🟡 ЖОВТИЙ';
          rulesLightStatus.className = 'light-pill yellow';
        } else {
          rulesLightStatus.textContent = '🟢 ЗЕЛЕНИЙ';
          rulesLightStatus.className = 'light-pill';
        }
      } else {
        rulesLightStatus.textContent = '🟢 ВІЛЬНО';
        rulesLightStatus.className = 'light-pill';
      }

      // Check collision with pedestrians (triggers police pursuit!)
      const peds = trackGroup && trackGroup.userData.pedestrians ? trackGroup.userData.pedestrians : [];
      for (const p of peds) {
        if (p.hitCooldown > 0) p.hitCooldown -= dt;
        const dp = Math.hypot(player.x - p.mesh.position.x, player.z - p.mesh.position.z);
        if (dp < 2.2 && speedKmhNow > 5 && p.hitCooldown <= 0) {
          p.hitCooldown = 4;
          fineCooldown = 0;
          triggerViolation('🚨 Наїзд на пішохода!', 'Порушення! Наїзд на пішохода');
        }
      }

      // Police catch-up check: ONLY issue -5 coin fine when Police catch you!
      if (policeCar) {
        if (policeCar.catchCooldown > 0) policeCar.catchCooldown -= dt;
        if (policeWanted) {
          policeChaseTimer -= dt;
          const distToPolice = Math.hypot(player.x - policeCar.mesh.position.x, player.z - policeCar.mesh.position.z);
          if (distToPolice < 7.2 && policeCar.catchCooldown <= 0) {
            policeCar.catchCooldown = 4.0;
            policeWanted = false;
            policeBadge.classList.add('hidden');
            profile.coins = Math.max(0, profile.coins - 5);
            saveProfile();
            showToast('🚓 Поліція вас наздогнала! Штраф -5 💰', 3.2, 'Поліція вас зупинила. Штраф п’ять монет');
          } else if (policeChaseTimer <= 0) {
            policeWanted = false;
            policeBadge.classList.add('hidden');
            showToast('✅ Ви відірвались від поліції!', 2.2, 'Ви відірвались від поліції');
          }
        }
      }
    }

    // Collision with Online Remote Players (with 2.5s start-line grace)
    if (onlineSpawnGrace > 0) onlineSpawnGrace -= dt;
    if (onlineHitCooldown > 0) onlineHitCooldown -= dt;
    if (onlineSpawnGrace <= 0) {
      for (const rc of remoteCars.values()) {
        const dx = player.x - rc.mesh.position.x;
        const dz = player.z - rc.mesh.position.z;
        const d = Math.hypot(dx, dz);
        if (d < 3.3 && d > 0.01) {
          const push = (3.3 - d) * 0.6;
          player.x += (dx / d) * push;
          player.z += (dz / d) * push;
          if (onlineHitCooldown <= 0 && totalSpeed > 4) {
            onlineHitCooldown = 0.55;
            wear.scratch = Math.min(1, wear.scratch + 0.05);
            spawnSparks((player.x + rc.mesh.position.x) * 0.5, (player.z + rc.mesh.position.z) * 0.5, 8);
            window.soundEngine.playCrashThud();
          }
          player.vx *= 0.62;
          player.vz *= 0.62;
        }
      }
    }

    // Mode-Specific Interactive Track Elements (Drift Clipping Zones vs Online Checkpoints!)
    if (gameMode === 'drift' && trackGroup && trackGroup.userData && trackGroup.userData.driftZones) {
      for (const dz of trackGroup.userData.driftZones) {
        if (dz.cooldown > 0) dz.cooldown -= dt;
        const dd = Math.hypot(player.x - dz.x, player.z - dz.z);
        if (dd < 11.5 && dz.cooldown <= 0 && (player.isDrifting || slipDeg > 8) && speedKmhNow > 25) {
          dz.cooldown = 7.0;
          if (!dz.cleared) {
            dz.cleared = true;
            driftZonesCleared++;
            dz.padMat.color.setHex(0x22c55e);
            dz.pylonMat.color.setHex(0x22c55e);
          }
          const zBonus = 500 * Math.max(1, driftMultiplier);
          currentDriftPoints += zBonus;
          driftMultiplier = Math.min(10, driftMultiplier + 0.5);
          player.nitro = Math.min(100, player.nitro + 25);
          window.soundEngine.playBankChime();
          showToast(`⚡ ДРІФТ-ЗОНА +${Math.round(zBonus)}! (+25% НІТРО)`, 1.8);
        }
      }
    }

    if (gameMode === 'online' && trackGroup && trackGroup.userData && trackGroup.userData.checkpoints) {
      const cps = trackGroup.userData.checkpoints;
      const activeCp = cps[onlineNextCp % cps.length];
      if (activeCp && Math.hypot(player.x - activeCp.x, player.z - activeCp.z) < 13.5) {
        activeCp.beamMat.color.setHex(0x22c55e);
        activeCp.beamMat.opacity = 0.25;
        onlineNextCp = (onlineNextCp + 1) % cps.length;
        const nextCpObj = cps[onlineNextCp];
        nextCpObj.beamMat.color.setHex(0xfacc15);
        nextCpObj.beamMat.opacity = 0.90;
        totalScore += 450;
        window.soundEngine.playBankChime();
        showToast(`🚩 Чекпойнт ${activeCp.idx + 1}/${cps.length}! +450 очок`, 1.6);
      }
    }

    // Collision with AI Traffic Cars (only when visible, triggers police in rules mode!)
    for (const r of aiRivals) {
      if (r.mesh && !r.mesh.visible) continue;
      if (r.hitCooldown > 0) r.hitCooldown -= dt;
      const dx = player.x - r.mesh.position.x;
      const dz = player.z - r.mesh.position.z;
      const d = Math.hypot(dx, dz);
      if (d < 3.4 && d > 0.01) {
        const push = 3.4 - d;
        player.x += (dx / d) * push;
        player.z += (dz / d) * push;
        if (totalSpeed > 5) {
          wear.scratch = Math.min(1, wear.scratch + Math.min(0.22, 0.06 + totalSpeed * 0.004));
          spawnSparks((player.x + r.mesh.position.x) * 0.5, (player.z + r.mesh.position.z) * 0.5, 10);
        }
        player.vx *= 0.5;
        player.vz *= 0.5;
        window.soundEngine.playCrashThud();
        if (gameMode === 'rules' && r.hitCooldown <= 0) {
          r.hitCooldown = 3.5;
          fineCooldown = 0;
          triggerViolation('💥 ДТП з іншим авто!', 'Порушення! Зіткнення з автомобілем');
        }
      }
    }

    // Drift scoring
    const driftingNow = totalSpeed > 6 && slipDeg > 8;
    player.isDrifting = driftingNow;

    if (driftingNow) {
      driftGraceTimer = 1.15;
      const ptsPerSec = slipDeg * 3.4 + totalSpeed * 3.2;
      currentDriftPoints += ptsPerSec * dt;
      driftMultiplier = Math.min(10, driftMultiplier + 0.35 * dt);
      if (slipDeg > maxDriftAngle) maxDriftAngle = slipDeg;

      const rearX = player.x - nfx * (phys.length * 0.34);
      const rearZ = player.z - nfz * (phys.length * 0.34);
      if (Math.random() < 0.65) spawnSmoke(rearX, rearZ);
      if (Math.random() < 0.55) {
        spawnSkid(rearX + nrx * 0.75, rearZ + nrz * 0.75, player.angle);
        spawnSkid(rearX - nrx * 0.75, rearZ - nrz * 0.75, player.angle);
      }
    } else if (driftGraceTimer > 0) {
      driftGraceTimer -= dt;
      if (driftGraceTimer <= 0) bankDriftPoints();
    }

    // Update 3D car mesh visuals
    playerCarMesh.position.set(player.x, 0, player.z);
    playerCarMesh.rotation.y = player.angle;

    const ud = playerCarMesh.userData;
    player.wheelSpin += forwardVel * dt * 2.2;
    for (const w of ud.wheels) {
      w.tire.rotation.x = player.wheelSpin;
      if (w.front) w.pivot.rotation.y = player.steer * 0.45;
    }

    // Realistic suspension body-roll & pitch in exterior views; rock-solid steady in 1st-person cockpit!
    if (ud.bodyGroup) {
      if (CAMERA_MODES[cameraModeIdx].id === 'first') {
        ud.bodyGroup.rotation.z = 0;
        ud.bodyGroup.rotation.x = 0;
      } else {
        const targetRoll = THREE.MathUtils.clamp(-lateralVel * 0.008 - player.steer * 0.04, -0.09, 0.09);
        const accelInput = (keys.up && player.engineOn && !keys.clutch && !isSoftBraking ? -0.035 : 0) + (isBraking ? 0.05 : (isSoftBraking ? 0.018 : 0));
        ud.bodyGroup.rotation.z += (targetRoll - ud.bodyGroup.rotation.z) * Math.min(1, 10 * dt);
        ud.bodyGroup.rotation.x += (accelInput - ud.bodyGroup.rotation.x) * Math.min(1, 10 * dt);
      }
    }

    // Dynamic speed FOV
    const targetFov = 64 + Math.min(14, (totalSpeed / 60) * 14) + (isNitro ? 5 : 0);
    if (Math.abs(camera.fov - targetFov) > 0.1) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, 6 * dt);
      camera.updateProjectionMatrix();
    }
    ud.cockpitWheel.rotation.z = -player.steer * 1.2;
    ud.tailMat.emissiveIntensity = (isBraking || keys.handbrake || driftingNow) ? 2.2 : (isSoftBraking ? 1.65 : (player.headlightsOn ? 0.65 : 0.15));
    if (ud.brakeGlowLight) {
      ud.brakeGlowLight.intensity = isBraking ? 2.4 : (isSoftBraking ? 1.3 : 0);
    }
    const isNightTrack = selectedMap.id === 'tokyo' || selectedMap.id === 'touge' || selectedMap.id === 'ebisu';
    if (ud.headMat) ud.headMat.emissiveIntensity = player.headlightsOn ? 2.1 : 0.05;
    if (ud.headLightSpot) ud.headLightSpot.intensity = player.headlightsOn ? (isNightTrack ? 3.0 : 1.85) : 0;

    // Brake disc thermal glow when braking at high speed
    const targetHeat = (isBraking && totalSpeed > 14) ? 1.8 : 0;
    player.brakeHeat += (targetHeat - player.brakeHeat) * Math.min(1, (targetHeat > 0 ? 5.5 : 1.8) * dt);
    if (ud.brakeDiscMats) {
      for (const bm of ud.brakeDiscMats) bm.emissiveIntensity = player.brakeHeat;
    }

    // Windshield wipers animation when washing
    if (ud.wipers && ud.wipers.length) {
      const wipeAngle = player.wiperTimer > 0 ? Math.abs(Math.sin(player.wiperTimer * 9)) * 0.95 : 0;
      for (const wp of ud.wipers) wp.rotation.z = -0.05 + wipeAngle;
    }

    // Exhaust flames (cyan nitro OR orange high-RPM lift-off backfire pop!)
    const showBackfire = !isNitro && player.backfireTimer > 0;
    if (ud.flameMat) ud.flameMat.color.setHex(showBackfire ? 0xf97316 : 0x38bdf8);
    for (const fl of ud.flames) {
      fl.visible = isNitro || showBackfire;
      if (fl.visible) fl.scale.z = showBackfire ? 0.55 + Math.random() * 0.45 : 0.8 + Math.random() * 0.7;
    }

    // Sync live dirt, mud & paint scratches onto 3D car body, wheels & windshield!
    window.update3DCarWear(playerCarMesh, wear.dirt, wear.scratch, selectedMap.id);

    // 3D Turn Signal Lamps
    const leftBlink = player.blinkLit && (player.turnSignal === 'left' || player.turnSignal === 'hazard');
    const rightBlink = player.blinkLit && (player.turnSignal === 'right' || player.turnSignal === 'hazard');
    if (ud.leftBlinkerMat) ud.leftBlinkerMat.emissiveIntensity = leftBlink ? 2.5 : 0;
    if (ud.rightBlinkerMat) ud.rightBlinkerMat.emissiveIntensity = rightBlink ? 2.5 : 0;

    // Live 3D Cockpit Dashboard Texture update
    window.update3DCarDashboard(playerCarMesh, {
      speedKmh: Math.round(totalSpeed * 3.6),
      rpm: player.rpm,
      gearLabel: keys.reverse ? 'R' : GEARS[player.gearIdx],
      engineOn: player.engineOn,
      stalled: player.stalled,
      clutch: keys.clutch,
      leftBlink,
      rightBlink,
      kmText: `${getCarMileage(selectedCar.id).toFixed(1)} КМ`
    });

    let sirenProx = 0;
    if (policeCar && policeWanted) {
      const dp = Math.hypot(player.x - policeCar.mesh.position.x, player.z - policeCar.mesh.position.z);
      sirenProx = Math.max(0, Math.min(1, 1 - dp / 95));
    }
    window.soundEngine.update(
      player.engineOn ? Math.min(1, player.rpm / 7500) : 0,
      driftingNow,
      Math.min(1, slipDeg / 55),
      isNitro,
      player.engineOn,
      sirenProx
    );
  }

  function updateRivals(dt) {
    const len = trackSamples.length;
    if (!len) return;
    const lights = trackGroup && trackGroup.userData.trafficLights ? trackGroup.userData.trafficLights : [];

    for (const r of aiRivals) {
      if (!Number.isFinite(r.idx)) r.idx = 0;
      if (!Number.isFinite(r.curSpeed)) r.curSpeed = r.speed || 12;

      const curIdx = ((Math.floor(r.idx) % len) + len) % len;
      let targetSpd = r.speed || 12;
      if (selectedMap.id === 'city_highway') {
        const pos = trackSamples[curIdx];
        if (pos) {
          targetSpd = 26.4; // ~95 km/h obeying the 100 km/h speed limit!
          for (const tl of lights) {
            const d = Math.hypot(pos.x - tl.x, pos.z - tl.z);
            if (d < 14 && tl.state === 'red') {
              targetSpd = 0;
              break;
            }
          }
        }
      }
      r.curSpeed += (targetSpd - r.curSpeed) * Math.min(1, 4 * dt);
      r.idx = (((r.idx + (r.curSpeed * dt) / 4.2) % len) + len) % len;

      const i0 = Math.floor(r.idx) % len;
      const i1 = (i0 + 1) % len;
      const frac = r.idx - Math.floor(r.idx);
      const p0 = trackSamples[i0];
      const p1 = trackSamples[i1];
      if (!p0 || !p1) continue;

      const tx = p0.x + (p1.x - p0.x) * frac;
      const tz = p0.z + (p1.z - p0.z) * frac;
      const ang = Math.atan2(p1.x - p0.x, p1.z - p0.z);

      const nx = Math.cos(ang);
      const nz = -Math.sin(ang);
      r.mesh.position.set(tx + nx * r.offset, 0, tz + nz * r.offset);
      r.mesh.rotation.y = ang + (selectedMap.id === 'city_highway' ? 0 : Math.sin(r.idx * 0.25) * 0.16);
    }

    // Update 3D Police Car (max 200 km/h = 55.5 m/s, follows road rules while patrolling/pursuing!)
    if (policeCar) {
      const pIdx = ((Math.floor(policeCar.idx) % len) + len) % len;
      const pPos = trackSamples[pIdx];
      let targetSpd = 27.2; // Patrol speed ~98 km/h obeying the 100 km/h limit
      let dirSign = 1;

      if (policeWanted && gameState === 'playing') {
        // Find exact nearest track sample to player
        let playerIdx = 0;
        let bestD2 = Infinity;
        for (let i = 0; i < len; i++) {
          const d2 = (player.x - trackSamples[i].x) ** 2 + (player.z - trackSamples[i].z) ** 2;
          if (d2 < bestD2) {
            bestD2 = d2;
            playerIdx = i;
          }
        }
        const fwdDist = (playerIdx - pIdx + len) % len;
        const bwdDist = (pIdx - playerIdx + len) % len;
        const playerSpd = Math.hypot(player.vx, player.vz);

        // Always drive forward smoothly (never flip 180° back-and-forth!)
        dirSign = 1;
        if (bwdDist > 0 && bwdDist < 14) {
          // Slightly ahead of player: slow down smoothly so player/police meet cleanly
          targetSpd = Math.max(4, playerSpd - 14);
        } else if (fwdDist <= 3) {
          // Right behind player: match + slightly faster to pull alongside/catch
          targetSpd = Math.min(55.5, playerSpd + 10);
        } else {
          // Chasing from behind: up to 200 km/h (55.5 m/s)
          targetSpd = 55.5;
        }
      }

      // Obey red lights when patrolling (or even during pursuit, slow slightly for safety)
      if (pPos && !policeWanted) {
        for (const tl of lights) {
          if (Math.hypot(pPos.x - tl.x, pPos.z - tl.z) < 14 && tl.state === 'red') {
            targetSpd = 0;
            break;
          }
        }
      }

      policeCar.curSpeed += (targetSpd - policeCar.curSpeed) * Math.min(1, 3.5 * dt);
      policeCar.idx = (((policeCar.idx + dirSign * (policeCar.curSpeed * dt) / 4.2) % len) + len) % len;

      const i0 = Math.floor(policeCar.idx) % len;
      const i1 = (i0 + 1) % len;
      const frac = policeCar.idx - Math.floor(policeCar.idx);
      const s0 = trackSamples[i0];
      const s1 = trackSamples[i1];
      if (s0 && s1) {
        const tx = s0.x + (s1.x - s0.x) * frac;
        const tz = s0.z + (s1.z - s0.z) * frac;
        const ang = Math.atan2(s1.x - s0.x, s1.z - s0.z);
        const nx = Math.cos(ang);
        const nz = -Math.sin(ang);

        // During pursuit, steer police lane offset smoothly toward the player's lateral position on the road!
        let desiredOffset = -3.5;
        if (policeWanted && gameState === 'playing') {
          const playerLat = (player.x - tx) * nx + (player.z - tz) * nz;
          desiredOffset = THREE.MathUtils.clamp(playerLat, -9.5, 9.5);
        }
        policeCar.offset += (desiredOffset - policeCar.offset) * Math.min(1, 5.0 * dt);

        policeCar.mesh.position.set(tx + nx * policeCar.offset, 0, tz + nz * policeCar.offset);
        policeCar.mesh.rotation.y = dirSign >= 0 ? ang : ang + Math.PI;
      }

      // Animate flashing red/blue police lightbar + PointLight
      policeLightTimer += dt * (policeWanted ? 10 : 3.5);
      const redOn = Math.sin(policeLightTimer) > 0;
      const udP = policeCar.mesh.userData;
      if (udP.policeRedMat && udP.policeBlueMat) {
        udP.policeRedMat.color.setHex(redOn ? 0xef4444 : 0x450a0a);
        udP.policeBlueMat.color.setHex(!redOn ? 0x3b82f6 : 0x1e3a8a);
      }
      if (udP.policeLight) {
        udP.policeLight.color.setHex(redOn ? 0xef4444 : 0x3b82f6);
        udP.policeLight.intensity = policeWanted ? 3.5 : 1.5;
      }
    }

    // Animate 3D Pedestrians
    const peds = trackGroup && trackGroup.userData.pedestrians ? trackGroup.userData.pedestrians : [];
    for (const p of peds) {
      let moving = false;
      if (p.type === 'crosswalk') {
        if (p.tl && p.tl.state === 'red') {
          moving = true;
          p.offset += p.dir * 2.2 * dt;
          if (p.offset > p.halfW + 1.5) p.dir = -1;
          if (p.offset < -p.halfW - 1.5) p.dir = 1;
        }
        p.mesh.position.set(p.cx + p.nx * p.offset, 0, p.cz + p.nz * p.offset);
      } else {
        moving = true;
        if (!Number.isFinite(p.idx)) p.idx = 0;
        p.idx = (((p.idx + 0.35 * dt) % len) + len) % len;
        const sIdx = Math.floor(p.idx) % len;
        const s = trackSamples[sIdx];
        const next = trackSamples[(sIdx + 1) % len];
        if (s && next) {
          const ang = Math.atan2(next.x - s.x, next.z - s.z);
          const nx = Math.cos(ang);
          const nz = -Math.sin(ang);
          p.mesh.position.set(s.x + nx * p.side * (p.halfW + 2.5), 0, s.z + nz * p.side * (p.halfW + 2.5));
          p.mesh.rotation.y = ang;
        }
      }

      if (moving) {
        p.phase += dt * 7;
        p.legL.rotation.x = Math.sin(p.phase) * 0.5;
        p.legR.rotation.x = -Math.sin(p.phase) * 0.5;
      } else {
        p.legL.rotation.x = 0;
        p.legR.rotation.x = 0;
      }
    }
  }

  function updateSmoke(dt) {
    for (let i = smokeParticles.length - 1; i >= 0; i--) {
      const p = smokeParticles[i];
      p.life -= dt;
      p.mesh.position.y += (p.vy || 1.4) * dt;
      const g = typeof p.grow === 'number' ? p.grow : 2.2;
      const s = Math.max(0.08, 1 + (1 - p.life / p.maxLife) * g);
      p.mesh.scale.set(s, s, s);
      p.mesh.material.opacity = Math.max(0, (p.life / p.maxLife) * 0.58);
      if (p.life <= 0) {
        scene.remove(p.mesh);
        smokeParticles.splice(i, 1);
      }
    }
  }

  function updateCamera(dt) {
    if (gameState === 'menu') {
      if (playerCarMesh && playerCarMesh.userData.exteriorCabin) {
        playerCarMesh.userData.exteriorCabin.visible = true;
        playerCarMesh.userData.cockpitGroup.visible = false;
      }
      if (garageManualTimer > 0) garageManualTimer -= dt;
      else if (!garageDragging) garageAngle += 0.42 * dt;
      const cx = player.x + Math.sin(garageAngle) * garageDist;
      const cz = player.z + Math.cos(garageAngle) * garageDist;
      camera.position.set(cx, 2.2 + (garageDist - 7.8) * 0.25, cz);
      camera.lookAt(player.x, 0.88, player.z);
      return;
    }

    const mode = CAMERA_MODES[cameraModeIdx].id;
    const fx = Math.sin(player.angle);
    const fz = Math.cos(player.angle);

    if (playerCarMesh && playerCarMesh.userData.exteriorCabin) {
      playerCarMesh.userData.exteriorCabin.visible = mode !== 'first';
      playerCarMesh.userData.cockpitGroup.visible = mode === 'first';
    }

    if (mode === 'first') {
      // 1st-person cockpit view: completely smooth & steady with zero shaking
      const eyeX = player.x - fx * 0.08;
      const eyeZ = player.z - fz * 0.08;
      camera.position.set(eyeX, 1.15, eyeZ);
      camera.lookAt(player.x + fx * 25, 0.92, player.z + fz * 25);
    } else if (mode === 'hood') {
      // Low wide-FOV hood camera right over the windshield cowl
      camera.position.set(player.x + fx * 0.65, 1.04, player.z + fz * 0.65);
      camera.lookAt(player.x + fx * 30, 0.88, player.z + fz * 30);
    } else if (mode === 'top') {
      // Overhead top-down view
      const targetX = player.x + player.vx * 0.15;
      const targetZ = player.z + player.vz * 0.15;
      camera.position.lerp(new THREE.Vector3(targetX, 46, targetZ + 4), Math.min(1, 8 * dt));
      camera.lookAt(player.x, 0, player.z);
    } else {
      // Dynamic cinematic 3rd-person chase camera: slight speed lag & drift velocity look-ahead
      const spd = Math.hypot(player.vx, player.vz);
      const vxNorm = spd > 3 ? player.vx / spd : fx;
      const vzNorm = spd > 3 ? player.vz / spd : fz;
      const driftWeight = player.isDrifting ? 0.36 : 0.14;
      const chaseDirX = fx * (1 - driftWeight) + vxNorm * driftWeight;
      const chaseDirZ = fz * (1 - driftWeight) + vzNorm * driftWeight;
      const dLen = Math.hypot(chaseDirX, chaseDirZ) || 1;
      const cdx = chaseDirX / dLen;
      const cdz = chaseDirZ / dLen;
      const chaseDist = 9.0 + Math.min(1.6, spd * 0.025);

      const targetPos = new THREE.Vector3(
        player.x - cdx * chaseDist,
        3.55 + Math.min(0.45, spd * 0.008),
        player.z - cdz * chaseDist
      );
      camera.position.lerp(targetPos, Math.min(1, 8.0 * dt));
      camera.lookAt(player.x + cdx * 5.5, 1.05, player.z + cdz * 5.5);
    }
  }

  function updateHUD() {
    const speedKmh = Math.round(Math.hypot(player.vx, player.vz) * 3.6);
    hudSpeed.textContent = speedKmh;
    hudNitroPct.textContent = `${Math.round(player.nitro)}%`;
    hudNitroFill.style.width = `${player.nitro}%`;
    hudTotalScore.textContent = Math.floor(totalScore).toLocaleString('uk-UA');

    // Realistic Mechanics HUD + Redline Shift Alert
    hudGear.textContent = keys.reverse ? 'R' : GEARS[player.gearIdx];
    hudRpmFill.style.width = `${Math.min(100, (player.rpm / 8000) * 100)}%`;
    const isRedline = player.engineOn && player.rpm >= 6400;
    hudRpmFill.classList.toggle('redline', isRedline);
    if (gearBoxEl) gearBoxEl.classList.toggle('redline', isRedline);
    hudRpmText.textContent = isRedline ? `${Math.round(player.rpm)} • ПЕРЕМКНИ!` : `${Math.round(player.rpm)} ОБ/ХВ`;
    const steerDeg = Math.round(-player.steer * 35);
    hudSteerText.textContent = steerDeg === 0 ? 'КЕРМО: 0°' : (steerDeg < 0 ? `КЕРМО: ◀ ${Math.abs(steerDeg)}°` : `КЕРМО: ▶ ${steerDeg}°`);
    hudCruiseText.classList.toggle('hidden', !player.cruiseOn);
    if (player.cruiseOn) {
      hudCruiseText.textContent = `КРУЇЗ: ${Math.round(player.cruiseVel * 3.6)} КМ/ГОД [F]`;
    }
    pedalClutch.style.width = keys.clutch ? '100%' : '0%';
    pedalGas.style.width = keys.up ? '100%' : '0%';
    pedalBrake.style.width = (keys.down || keys.brakeG) ? '100%' : (keys.softBrake ? '45%' : '0%');

    const leftBlink = player.blinkLit && (player.turnSignal === 'left' || player.turnSignal === 'hazard');
    const rightBlink = player.blinkLit && (player.turnSignal === 'right' || player.turnSignal === 'hazard');
    indLeft.classList.toggle('lit', leftBlink);
    indRight.classList.toggle('lit', rightBlink);
    if (indHeadlights) indHeadlights.classList.toggle('on', player.headlightsOn);

    const wear = getCarWear(selectedCar.id);
    if (hudDirtPct) hudDirtPct.textContent = `${Math.round(wear.dirt * 100)}%`;
    if (hudScratchPct) hudScratchPct.textContent = `${Math.round(wear.scratch * 100)}%`;
    if (hudMileage) hudMileage.textContent = `${getCarMileage(selectedCar.id).toFixed(1)} км`;

    if (player.engineOn) {
      indEngine.textContent = 'МОТОР: УВІМК';
      indEngine.className = 'eng-badge on';
    } else if (player.stalled) {
      indEngine.textContent = 'ЗАГЛОХ [I]';
      indEngine.className = 'eng-badge stall';
    } else {
      indEngine.textContent = 'МОТОР: ВИМК [I]';
      indEngine.className = 'eng-badge off';
    }

    const tVal = gameMode === 'drift' ? timeRemaining : freeTimeElapsed;
    const mins = Math.floor(tVal / 60);
    const secs = Math.floor(tVal % 60);
    hudTimer.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    if (currentDriftPoints > 1 || player.isDrifting) {
      driftBanner.classList.remove('hidden');
      hudCurrentDrift.textContent = `+${Math.floor(currentDriftPoints).toLocaleString('uk-UA')}`;
      hudMultiplier.textContent = `x${driftMultiplier.toFixed(1)}`;
      hudDriftAngle.textContent = `${Math.round(player.slipAngleDeg)}°`;
      driftAngleFill.style.width = `${Math.min(100, (player.slipAngleDeg / 65) * 100)}%`;

      if (player.slipAngleDeg > 45) driftStatusText.textContent = '🔥 ШАЛЕНИЙ КУТ!';
      else if (driftMultiplier >= 4) driftStatusText.textContent = '⚡ ДРІФТ-КОМБО!';
      else driftStatusText.textContent = 'ДРІФТ!';
    } else {
      driftBanner.classList.add('hidden');
    }

    drawMinimap();
    if (modeGoalBanner) {
      if (gameMode === 'drift') {
        const sNow = Math.floor(totalScore + currentDriftPoints * driftMultiplier);
        const medal = sNow >= 35000 ? '🥇 ЗОЛОТО' : (sNow >= 15000 ? '🥈 СРІБЛО' : (sNow >= 5000 ? '🥉 БРОНЗА' : '🎯 Ціль: 5 000'));
        modeGoalBanner.innerHTML = `<span>⚡ Зони: <strong>${driftZonesCleared}/8</strong></span><span class="medal-prog">${medal}</span><span>💰 ×1.5</span>`;
        modeGoalBanner.classList.remove('hidden');
      } else if (gameMode === 'free') {
        modeGoalBanner.innerHTML = `<span>♾️ ВІЛЬНИЙ КРУЇЗ</span><span class="medal-prog">⚡ 3× НІТРО • БЕЗ ШТРАФІВ</span>`;
        modeGoalBanner.classList.remove('hidden');
      } else if (gameMode === 'online') {
        const cpTot = trackGroup && trackGroup.userData && trackGroup.userData.checkpoints ? trackGroup.userData.checkpoints.length : 6;
        modeGoalBanner.innerHTML = `<span>🚩 Чекпойнт: <strong>${onlineNextCp + 1}/${cpTot}</strong></span><span class="medal-prog">🏁 Коло ${lapCount}</span>`;
        modeGoalBanner.classList.remove('hidden');
      } else {
        modeGoalBanner.classList.add('hidden');
      }
    }
    if (onlineLeaderCard) {
      if (gameMode === 'online' && remoteCars.size > 0) {
        const board = [{ nick: profile.nickname || 'ВИ', score: Math.floor(totalScore), me: true }];
        for (const rc of remoteCars.values()) {
          board.push({ nick: rc.nick || 'ДРУГ', score: Math.floor(rc.score || 0), me: false });
        }
        board.sort((a, b) => b.score - a.score);
        onlineLeaderCard.innerHTML = board
          .slice(0, 4)
          .map((p, idx) => `<span>${idx + 1}. <strong>${p.me ? p.nick + ' (ви)' : p.nick}</strong>: ${p.score.toLocaleString('uk-UA')}</span>`)
          .join('');
        onlineLeaderCard.classList.remove('hidden');
      } else {
        onlineLeaderCard.classList.add('hidden');
      }
    }
  }

  function drawMinimap() {
    if (!minimapCtx || !trackSamples.length) return;
    const w = minimapCanvas.width;
    const h = minimapCanvas.height;
    minimapCtx.clearRect(0, 0, w, h);

    const spanX = Math.max(40, trackBounds.maxX - trackBounds.minX);
    const spanZ = Math.max(40, trackBounds.maxZ - trackBounds.minZ);
    const scale = (Math.min(w, h) - 22) / Math.max(spanX, spanZ);
    const cx = (trackBounds.minX + trackBounds.maxX) * 0.5;
    const cz = (trackBounds.minZ + trackBounds.maxZ) * 0.5;
    const toMX = (wx) => w * 0.5 + (wx - cx) * scale;
    const toMZ = (wz) => h * 0.5 + (wz - cz) * scale;

    // Road outline
    minimapCtx.beginPath();
    for (let i = 0; i < trackSamples.length; i++) {
      const mx = toMX(trackSamples[i].x);
      const mz = toMZ(trackSamples[i].z);
      if (i === 0) minimapCtx.moveTo(mx, mz);
      else minimapCtx.lineTo(mx, mz);
    }
    minimapCtx.closePath();
    minimapCtx.strokeStyle = 'rgba(148, 163, 184, 0.48)';
    minimapCtx.lineWidth = 6;
    minimapCtx.stroke();
    minimapCtx.strokeStyle = 'rgba(241, 245, 249, 0.85)';
    minimapCtx.lineWidth = 2;
    minimapCtx.stroke();

    // Start/Finish tick
    const p0 = trackSamples[0];
    minimapCtx.fillStyle = '#ffffff';
    minimapCtx.fillRect(toMX(p0.x) - 3, toMZ(p0.z) - 3, 6, 6);

    // Car Wash marker (cyan halo)
    if (trackGroup && trackGroup.userData && trackGroup.userData.carWash) {
      const cw = trackGroup.userData.carWash;
      minimapCtx.beginPath();
      minimapCtx.arc(toMX(cw.x), toMZ(cw.z), 4.5, 0, Math.PI * 2);
      minimapCtx.fillStyle = '#08d9d6';
      minimapCtx.fill();
    }

    // Live traffic light states on City+Highway
    if (trackGroup && trackGroup.userData && trackGroup.userData.trafficLights) {
      for (const tl of trackGroup.userData.trafficLights) {
        minimapCtx.beginPath();
        minimapCtx.arc(toMX(tl.x), toMZ(tl.z), 2.5, 0, Math.PI * 2);
        minimapCtx.fillStyle = tl.state === 'red' ? '#ef4444' : (tl.state === 'yellow' ? '#facc15' : '#22c55e');
        minimapCtx.fill();
      }
    }

    // AI traffic dots
    for (const r of aiRivals) {
      minimapCtx.beginPath();
      minimapCtx.arc(toMX(r.mesh.position.x), toMZ(r.mesh.position.z), 2.3, 0, Math.PI * 2);
      minimapCtx.fillStyle = '#94a3b8';
      minimapCtx.fill();
    }

    // Mode overlays on Minimap: Drift Zones or Active Online Checkpoint
    if (gameMode === 'drift' && trackGroup && trackGroup.userData && trackGroup.userData.driftZones) {
      for (const dz of trackGroup.userData.driftZones) {
        minimapCtx.beginPath();
        minimapCtx.arc(toMX(dz.x), toMZ(dz.z), 3.4, 0, Math.PI * 2);
        minimapCtx.fillStyle = dz.cleared ? '#22c55e' : '#ff2e63';
        minimapCtx.fill();
      }
    }
    if (gameMode === 'online' && trackGroup && trackGroup.userData && trackGroup.userData.checkpoints) {
      const cp = trackGroup.userData.checkpoints[onlineNextCp % trackGroup.userData.checkpoints.length];
      if (cp) {
        minimapCtx.beginPath();
        minimapCtx.arc(toMX(cp.x), toMZ(cp.z), 5.2, 0, Math.PI * 2);
        minimapCtx.strokeStyle = '#facc15';
        minimapCtx.lineWidth = 2.0;
        minimapCtx.stroke();
      }
    }

    // Police Car marker (flashes red/blue when pursuing!)
    if (policeCar && gameMode === 'rules') {
      const flashRed = Math.floor(performance.now() / 180) % 2 === 0;
      minimapCtx.beginPath();
      minimapCtx.arc(toMX(policeCar.mesh.position.x), toMZ(policeCar.mesh.position.z), policeWanted ? 4.2 : 3.0, 0, Math.PI * 2);
      minimapCtx.fillStyle = policeWanted ? (flashRed ? '#ef4444' : '#3b82f6') : '#38bdf8';
      minimapCtx.fill();
    }

    // Remote Online Players
    for (const rc of remoteCars.values()) {
      minimapCtx.beginPath();
      minimapCtx.arc(toMX(rc.mesh.position.x), toMZ(rc.mesh.position.z), 4.0, 0, Math.PI * 2);
      minimapCtx.fillStyle = '#08d9d6';
      minimapCtx.fill();
      minimapCtx.strokeStyle = '#ffffff';
      minimapCtx.lineWidth = 1;
      minimapCtx.stroke();
    }

    // Player directional triangle arrow
    const px = toMX(player.x);
    const pz = toMZ(player.z);
    minimapCtx.save();
    minimapCtx.translate(px, pz);
    minimapCtx.rotate(-player.angle + Math.PI);
    minimapCtx.beginPath();
    minimapCtx.moveTo(0, -6.5);
    minimapCtx.lineTo(4.5, 4.5);
    minimapCtx.lineTo(0, 2);
    minimapCtx.lineTo(-4.5, 4.5);
    minimapCtx.closePath();
    minimapCtx.fillStyle = '#ff2e63';
    minimapCtx.fill();
    minimapCtx.strokeStyle = '#ffffff';
    minimapCtx.lineWidth = 1.2;
    minimapCtx.stroke();
    minimapCtx.restore();
  }

  // Remote Online Players 3D Sync
  const remoteCars = new Map(); // id -> { mesh, targetX, targetZ, targetAngle, nick, carId, color, skinId, lastSeen }
  let netSendAccum = 0;

  function syncRemotePlayers(dt) {
    const now = Date.now();
    let topNick = profile.nickname || 'APEX_UA';
    let topScore = Math.floor(totalScore);

    for (const [id, rc] of remoteCars.entries()) {
      if (now - rc.lastSeen > 9500) {
        scene.remove(rc.mesh);
        remoteCars.delete(id);
        continue;
      }
      rc.mesh.position.x += (rc.targetX - rc.mesh.position.x) * Math.min(1, 12 * dt);
      rc.mesh.position.z += (rc.targetZ - rc.mesh.position.z) * Math.min(1, 12 * dt);
      let diff = rc.targetAngle - rc.mesh.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      rc.mesh.rotation.y += diff * Math.min(1, 12 * dt);

      // Animate remote car wheel spin & front steering
      const udR = rc.mesh.userData;
      if (udR && udR.wheels) {
        rc.wheelSpin = (rc.wheelSpin || 0) + (rc.spd || 0) * dt * 2.2;
        for (const w of udR.wheels) {
          w.tire.rotation.x = rc.wheelSpin;
          if (w.front) w.pivot.rotation.y = (rc.steer || 0) * 0.45;
        }
      }
      if ((rc.score || 0) > topScore) {
        topScore = Math.floor(rc.score);
        topNick = rc.nick || 'ДРУГ';
      }
    }

    if (gameState === 'playing' && gameMode === 'online' && remoteCars.size > 0) {
      hudBestMap.textContent = `🏆 Лідер: ${topNick} (${topScore.toLocaleString('uk-UA')})`;
    }
  }

  if (window.multiplayer) {
    window.multiplayer.onStatusChange = (text, isOnline) => {
      onlineStatusBadge.textContent = text;
      onlineStatusBadge.style.color = isOnline ? '#4ade80' : '#08d9d6';
      const inRoom = window.multiplayer.role === 'host' || window.multiplayer.role === 'client';
      disconnectOnlineBtn.classList.toggle('hidden', !inRoom);
      if (startOnlineRaceBtn) startOnlineRaceBtn.classList.toggle('hidden', !inRoom);
      hudOnlineCount.classList.toggle('hidden', !inRoom);
    };
    window.multiplayer.onPlayersChange = (list) => {
      onlinePlayersBox.innerHTML = `<span>👥 Учасники (${list.length}): <strong>${list.join(', ')}</strong></span>`;
      hudOnlineNum.textContent = String(list.length);
    };
    window.multiplayer.onRemoteLeave = (id) => {
      const rc = remoteCars.get(id);
      if (rc) {
        scene.remove(rc.mesh);
        remoteCars.delete(id);
      }
    };
    window.multiplayer.onRemoteLeaveRace = (id) => {
      const rc = remoteCars.get(id);
      if (rc) {
        scene.remove(rc.mesh);
        remoteCars.delete(id);
      }
    };
    window.multiplayer.onRemoteMapSync = (mapId) => {
      if (gameState !== 'menu') return;
      const targetMap = window.MAPS.find((m) => m.id === mapId);
      if (targetMap && targetMap.id !== selectedMap.id) {
        selectedMap = targetMap;
        loadTrack(targetMap);
        renderMaps();
      }
    };
    window.multiplayer.onRemoteStart = (mapId, rMode) => {
      if (gameState === 'playing' && gameMode !== 'online') return;
      const targetMap = window.MAPS.find((m) => m.id === mapId);
      if (targetMap && targetMap.id !== selectedMap.id) {
        selectedMap = targetMap;
        loadTrack(targetMap);
        renderMaps();
      }
      setGameMode('online');
      startRace(true);
    };
    window.multiplayer.onRemoteState = (id, pkt) => {
      if (gameState === 'playing' && gameMode !== 'online') return;
      if (pkt.mapId && pkt.mapId !== selectedMap.id) return;
      let rc = remoteCars.get(id);
      const modsSig = JSON.stringify(pkt.mods || {});
      const sigChanged = !rc || rc.carId !== pkt.carId || rc.color !== pkt.color || rc.skinId !== pkt.skinId || rc.nick !== pkt.nick || rc.modsSig !== modsSig;
      if (sigChanged) {
        if (rc) scene.remove(rc.mesh);
        const carDef = window.CARS.find((c) => c.id === pkt.carId) || window.CARS[0];
        const mesh = window.build3DCar(carDef, pkt.color || carDef.defaultColor, pkt.skinId || 'stock', {
          ...(pkt.mods || {}),
          plateText: pkt.nick || 'PLAYER'
        });
        mesh.add(window.createNameTagSprite(pkt.nick || 'PLAYER'));
        mesh.position.set(pkt.x || 0, 0, pkt.z || 0);
        mesh.rotation.y = pkt.angle || 0;
        scene.add(mesh);
        rc = {
          mesh,
          targetX: pkt.x || 0,
          targetZ: pkt.z || 0,
          targetAngle: pkt.angle || 0,
          nick: pkt.nick,
          carId: pkt.carId,
          color: pkt.color,
          skinId: pkt.skinId,
          modsSig,
          spd: 0,
          steer: 0,
          score: 0,
          wheelSpin: 0,
          lastSeen: Date.now()
        };
        remoteCars.set(id, rc);
      }
      rc.targetX = pkt.x;
      rc.targetZ = pkt.z;
      rc.targetAngle = pkt.angle;
      rc.spd = pkt.spd || 0;
      rc.steer = pkt.steer || 0;
      rc.score = pkt.score || 0;
      rc.lastSeen = Date.now();
      window.update3DCarWear(rc.mesh, pkt.dirt || 0, pkt.scratch || 0, selectedMap.id);
      const udR = rc.mesh.userData;
      if (udR && udR.tailMat) udR.tailMat.emissiveIntensity = pkt.braking ? 2.2 : 0.6;
      if (udR && udR.flames) udR.flames.forEach((fl) => { fl.visible = !!pkt.nitro; });
      if (udR && udR.leftBlinkerMat) udR.leftBlinkerMat.emissiveIntensity = pkt.leftBlink ? 2.5 : 0;
      if (udR && udR.rightBlinkerMat) udR.rightBlinkerMat.emissiveIntensity = pkt.rightBlink ? 2.5 : 0;
    };
  }

  // Main 3D Loop
  let adPaused = false;
  let wasSoundBeforeAd = true;
  window.onCrazyGamesAdState = (isAd) => {
    adPaused = isAd;
    resetKeys();
    if (isAd) {
      wasSoundBeforeAd = window.soundEngine.enabled;
      window.soundEngine.setEnabled(false);
    } else {
      window.soundEngine.setEnabled(wasSoundBeforeAd);
    }
  };

  let lastTime = performance.now();
  function animate(now) {
    if (adPaused) {
      lastTime = now;
      requestAnimationFrame(animate);
      return;
    }
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    updateRivals(dt);
    updateSmoke(dt);
    syncRemotePlayers(dt);

    // Spin 3D Car Wash rollers smoothly
    if (trackGroup && trackGroup.userData.carWash && trackGroup.userData.carWash.rollers) {
      for (const r of trackGroup.userData.carWash.rollers) {
        r.rotation.y += 4.2 * dt;
      }
    }

    // Animate 3D Traffic Lights (Green -> Yellow -> Red -> Yellow -> Green)
    if (trackGroup && trackGroup.userData.trafficLights) {
      for (const tl of trackGroup.userData.trafficLights) {
        if (tl.passedCooldown > 0) tl.passedCooldown -= dt;
        tl.timer += dt;
        const limit = tl.state === 'yellow' ? 1.5 : 7.5;
        if (tl.timer >= limit) {
          tl.timer = 0;
          if (tl.state === 'green') {
            tl.state = 'yellow';
            tl.nextState = 'red';
          } else if (tl.state === 'red') {
            tl.state = 'yellow';
            tl.nextState = 'green';
          } else {
            tl.state = tl.nextState || 'green';
          }
          tl.redMat.color.setHex(tl.state === 'red' ? 0xef4444 : 0x450a0a);
          if (tl.yellowMat) tl.yellowMat.color.setHex(tl.state === 'yellow' ? 0xfacc15 : 0x422006);
          tl.greenMat.color.setHex(tl.state === 'green' ? 0x22c55e : 0x14532d);
        }
      }
    }

    if (gameState !== 'playing' && player.wiperTimer > 0 && playerCarMesh && playerCarMesh.userData.wipers) {
      player.wiperTimer = Math.max(0, player.wiperTimer - dt);
      const wipeAngle = player.wiperTimer > 0 ? Math.abs(Math.sin(player.wiperTimer * 9)) * 0.95 : 0;
      for (const wp of playerCarMesh.userData.wipers) wp.rotation.z = -0.05 + wipeAngle;
    }

    // Keep DirectionalLight shadow frustum centered around the player car!
    dirLight.position.set(player.x + 45, 75, player.z + 35);
    dirLight.target.position.set(player.x, 0, player.z);
    dirLight.target.updateMatrixWorld();

    if (gameState === 'playing') {
      updatePlayer(dt);
      if (gameMode === 'drift') {
        timeRemaining -= dt;
        if (timeRemaining <= 0) {
          timeRemaining = 0;
          finishRace();
        }
      } else {
        freeTimeElapsed += dt;
      }
      updateHUD();

      // Broadcast online multiplayer state (~22 Hz) ONLY when playing in Online Race mode
      if (gameMode === 'online' && window.multiplayer && (window.multiplayer.role === 'host' || window.multiplayer.role === 'client')) {
        netSendAccum += dt;
        if (netSendAccum >= 0.045) {
          netSendAccum = 0;
          const leftBlink = player.blinkLit && (player.turnSignal === 'left' || player.turnSignal === 'hazard');
          const rightBlink = player.blinkLit && (player.turnSignal === 'right' || player.turnSignal === 'hazard');
          const wear = getCarWear(selectedCar.id);
          window.multiplayer.broadcastState({
            nick: profile.nickname || 'APEX_UA',
            mapId: selectedMap.id,
            carId: selectedCar.id,
            color: selectedColor,
            skinId: profile.equippedSkin,
            mods: profile.equippedMods,
            x: player.x,
            z: player.z,
            angle: player.angle,
            spd: Math.hypot(player.vx, player.vz),
            steer: player.steer,
            score: totalScore,
            dirt: wear.dirt,
            scratch: wear.scratch,
            braking: keys.down || keys.brakeG || keys.softBrake || keys.handbrake || player.isDrifting,
            nitro: keys.nitro && player.nitro > 1 && keys.up,
            leftBlink,
            rightBlink
          });
        }
      }
    }

    updateCamera(dt);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  // Nickname & Online Multiplayer listeners
  let nickPublishTimer = null;
  nicknameInput.value = profile.nickname || 'APEX_UA';
  nicknameInput.addEventListener('input', () => {
    const val = nicknameInput.value.trim().toUpperCase().slice(0, 10);
    profile.nickname = val || 'APEX_UA';
    saveProfile();
    rebuildPlayerCarMesh();
    if (window.multiplayer) {
      if (nickPublishTimer) clearTimeout(nickPublishTimer);
      nickPublishTimer = setTimeout(() => {
        if (window.multiplayer.role === 'host') window.multiplayer.hostRoom(profile.nickname);
        else if (window.multiplayer.role !== 'client') window.multiplayer.publishNick(profile.nickname);
      }, 350);
    }
  });

  hostOnlineBtn.addEventListener('click', () => {
    if (window.multiplayer) {
      setGameMode('online');
      window.multiplayer.hostRoom(profile.nickname || 'APEX_UA');
    }
  });

  function triggerJoinByNick() {
    const fNick = friendNickInput.value.trim();
    if (!fNick || !window.multiplayer) return;
    setGameMode('online');
    window.multiplayer.joinRoom(profile.nickname || 'APEX_UA', fNick);
  }
  joinOnlineBtn.addEventListener('click', triggerJoinByNick);
  friendNickInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') triggerJoinByNick();
  });

  function triggerQuickJoin() {
    const fNick = quickFriendNick.value.trim();
    if (!window.multiplayer) return;
    if (fNick) window.multiplayer.joinRoom(profile.nickname || 'APEX_UA', fNick);
    else window.multiplayer.hostRoom(profile.nickname || 'APEX_UA');
  }
  quickJoinBtn.addEventListener('click', triggerQuickJoin);
  quickFriendNick.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') triggerQuickJoin();
  });

  if (startOnlineRaceBtn) {
    startOnlineRaceBtn.addEventListener('click', () => {
      gameMode = 'online';
      document.querySelectorAll('.mode-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.mode === 'online');
      });
      onlineQuickBar.classList.remove('hidden');
      startRace(false);
    });
  }

  disconnectOnlineBtn.addEventListener('click', () => {
    if (window.multiplayer) {
      window.multiplayer.disconnect();
      window.multiplayer.publishNick(profile.nickname || 'APEX_UA');
    }
    for (const rc of remoteCars.values()) scene.remove(rc.mesh);
    remoteCars.clear();
  });

  // Interactive 360° Garage Drag & Zoom in Menu (works directly on center 3D viewport)
  window.addEventListener('pointerdown', (e) => {
    if (gameState !== 'menu') return;
    if (e.target.closest('.panel') || e.target.closest('.topbar') || e.target.closest('.modal')) return;
    garageDragging = true;
    garageLastX = e.clientX;
    menuOverlay.classList.add('dragging-garage');
  });
  window.addEventListener('pointermove', (e) => {
    if (!garageDragging) return;
    const dx = e.clientX - garageLastX;
    garageLastX = e.clientX;
    garageAngle -= dx * 0.008;
    garageManualTimer = 3.2;
  });
  window.addEventListener('pointerup', () => {
    if (!garageDragging) return;
    garageDragging = false;
    menuOverlay.classList.remove('dragging-garage');
  });
  window.addEventListener('wheel', (e) => {
    if (gameState !== 'menu') return;
    if (e.target.closest('.panel') || e.target.closest('.topbar') || e.target.closest('.modal')) return;
    garageDist = THREE.MathUtils.clamp(garageDist + e.deltaY * 0.004, 5.2, 11.2);
    garageManualTimer = 3.2;
  }, { passive: true });

  // Preload sculpted Blender 5.3.1 GLB Cars & Scenery Props and hot-swap seamlessly as soon as ready!
  let envSwapTimer = null;
  window.onBlenderModelReady = (kind, id, allEnvDone) => {
    if (kind === 'car') {
      if (id === selectedCar.id) {
        const keepMode = gameState;
        const px = player.x, pz = player.z, pang = player.angle;
        rebuildPlayerCarMesh();
        if (keepMode === 'playing' && playerCarMesh) {
          player.x = px;
          player.z = pz;
          player.angle = pang;
          playerCarMesh.position.set(px, 0, pz);
          playerCarMesh.rotation.y = pang;
        }
      }
      if (id === window.CARS[0].id && policeCar && policeCar.mesh && !policeCar.mesh.userData.isBlender) {
        scene.remove(policeCar.mesh);
        policeCar.mesh = window.build3DCar(window.CARS[0], '#111827', 'stock', { isPolice: true });
        scene.add(policeCar.mesh);
        applyModeVisibilityToTrack();
      }
    } else if (kind === 'env' && gameState === 'menu') {
      if (envSwapTimer) clearTimeout(envSwapTimer);
      envSwapTimer = setTimeout(() => {
        if (gameState === 'menu') loadTrack(selectedMap);
      }, allEnvDone ? 50 : 280);
    }
  };

  function renderPublicServers(countsObj) {
    const servers = window.PUBLIC_SERVERS || [];
    const mp = window.multiplayer;
    const counts = countsObj || (mp ? mp.publicCounts : {}) || {};
    const activeId = mp ? mp.activeServerId : null;

    const listEl = document.getElementById('publicServerList');
    if (listEl) {
      listEl.innerHTML = '';
      for (const srv of servers) {
        const c = counts[srv.id];
        const isActive = activeId === srv.id;
        const countTxt = c === null || c === undefined ? '⏳ перевірка...' : (c > 0 ? `🟢 ${c} онлайн` : '⚪ 0 онлайн');
        const card = document.createElement('div');
        card.className = 'server-card' + (isActive ? ' active' : '');
        card.innerHTML = `
          <div class="server-meta">
            <span class="server-name">${srv.name}</span>
            <span class="server-online-badge ${c > 0 ? 'live' : ''}">${countTxt}</span>
          </div>
          <button type="button" class="shop-btn ${isActive ? 'active-badge' : 'equip'}">${isActive ? '✓ Обрано' : 'Увійти'}</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          setGameMode('online');
          if (mp) mp.joinPublicServer(srv.id, profile.nickname || 'APEX_UA');
          renderPublicServers();
        });
        listEl.appendChild(card);
      }
    }

    const quickEl = document.getElementById('onlineQuickServers');
    if (quickEl) {
      quickEl.innerHTML = '';
      for (const srv of servers) {
        const c = counts[srv.id];
        const isActive = activeId === srv.id;
        const shortName = srv.name.split('•')[0].trim();
        const countShort = c === null || c === undefined ? '...' : `${c} онл.`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quick-srv-btn' + (isActive ? ' active' : '');
        btn.innerHTML = `<span>${shortName}</span><small>${countShort}</small>`;
        btn.addEventListener('click', () => {
          setGameMode('online');
          if (mp) mp.joinPublicServer(srv.id, profile.nickname || 'APEX_UA');
          renderPublicServers();
        });
        quickEl.appendChild(btn);
      }
    }
  }

  if (window.multiplayer) {
    window.multiplayer.onServerCountsChange = (c) => renderPublicServers(c);
  }
  const refreshServersBtn = document.getElementById('refreshServersBtn');
  if (refreshServersBtn) {
    refreshServersBtn.addEventListener('click', () => {
      if (window.multiplayer && window.multiplayer.probePublicServers) window.multiplayer.probePublicServers();
    });
  }
  document.querySelectorAll('.tab-btn[data-tab="online"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderPublicServers();
      if (window.multiplayer && window.multiplayer.probePublicServers) window.multiplayer.probePublicServers();
    });
  });

  // Init
  saveProfile();
  renderCars();
  renderCarDetails();
  renderSkins();
  renderTuning();
  renderMaps();
  renderPublicServers();
  loadTrack(selectedMap);
  rebuildPlayerCarMesh();
  updateSoundButtons();
  if (window.preloadBlenderCars) window.preloadBlenderCars(selectedCar.id);
  if (window.preloadBlenderEnv) window.preloadBlenderEnv();
  if (window.multiplayer) {
    window.multiplayer.publishNick(profile.nickname || 'APEX_UA');
    setTimeout(() => {
      if (window.multiplayer.probePublicServers) window.multiplayer.probePublicServers();
    }, 900);
    setInterval(() => {
      if (gameState === 'menu' && window.multiplayer.probePublicServers) {
        window.multiplayer.probePublicServers();
      }
    }, 12000);
  }
  requestAnimationFrame(animate);
})();
