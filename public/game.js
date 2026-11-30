const hasIo = typeof io === 'function';
const socket = hasIo ? io() : {
  connected: false,
  on() {},
  off() {},
  emit() {}
};

const STORAGE_KEY = 'dawn_cynel_crazy_kart_profile_v4';
const BASE_KART_SPEED = 56;
const MODE_STORAGE_KEY = 'dawn_cynel_crazy_kart_play_mode_v1';

let playMode = 'bots'; // 'bots' (Play with Bots) | 'online' (Online Multiplayer)
let isBotRoomActive = false;

const KART_SKINS = {
  red: { name: 'Crimson Turbo', body: 0xef4444, accent: 0xfacc15 },
  blue: { name: 'Cobalt Drift', body: 0x3b82f6, accent: 0x38bdf8 },
  green: { name: 'Emerald Nitro', body: 0x22c55e, accent: 0xa3e635 },
  purple: { name: 'Viper Violet', body: 0xa855f7, accent: 0xf472b6 },
  gold: { name: 'Royal Gold', body: 0xf59e0b, accent: 0xfef08a },
  neon: { name: 'Cyber Cyan', body: 0x06b6d4, accent: 0x4ade80 },
  crimson_rose: { name: 'Rose Blaze', body: 0xf43f5e, accent: 0xfda4af },
  amber_sun: { name: 'Solar Flare', body: 0xeab308, accent: 0xfef9c3 },
  lime_volt: { name: 'Volt Lime', body: 0x84cc16, accent: 0xd9f99d },
  indigo_wave: { name: 'Indigo Pulse', body: 0x6366f1, accent: 0xc7d2fe },
  orange_magma: { name: 'Magma Core', body: 0xf97316, accent: 0xfde047 },
  teal_tide: { name: 'Oceanic Teal', body: 0x14b8a6, accent: 0x99f6e4 }
};

const LIVERY_DESIGNS = {
  classic: { name: 'Factory Stripe', stripe: 0xfacc15, pod: 0x0f172a, hood: 0xf8fafc },
  cyber: { name: 'Neon Grid', stripe: 0x22d3ee, pod: 0x1e1b4b, hood: 0x38bdf8 },
  flame: { name: 'Apex Flame', stripe: 0xf97316, pod: 0x7f1d1d, hood: 0xfef08a },
  stealth_camo: { name: 'Stealth Carbon', stripe: 0x94a3b8, pod: 0x020617, hood: 0x475569 },
  royal_crest: { name: 'Royal Crest', stripe: 0xfde047, pod: 0x4c1d95, hood: 0xf5d0fe },
  arctic_race: { name: 'Arctic Rally', stripe: 0x38bdf8, pod: 0x0c4a6e, hood: 0xffffff },
  venom_strike: { name: 'Venom Fang', stripe: 0xa3e635, pod: 0x14532d, hood: 0xecfccb },
  sunset_gt: { name: 'Sunset GT', stripe: 0xfb7185, pod: 0x881337, hood: 0xfdba74 }
};

const CAR_CUSTOM_PARTS = {
  gt_wing_pro: { name: 'Twin GT Wing', slot: 'wing', cost: 80 },
  aero_fin_twin: { name: 'Shark Fin', slot: 'wing', cost: 110 },
  vortex_spoiler: { name: 'Vortex Blade', slot: 'wing', cost: 140 },
  halo_ring_top: { name: 'Halo Canopy', slot: 'roof', cost: 95 },
  beacon_strobe: { name: 'Strobe Lightbar', slot: 'roof', cost: 120 },
  plasma_core_pod: { name: 'Plasma Reactor', slot: 'roof', cost: 165 },
  bullbar_ram: { name: 'Front Ram Bar', slot: 'bumper', cost: 85 },
  fang_splitter: { name: 'Fang Splitter', slot: 'bumper', cost: 115 },
  laser_grille: { name: 'Pulse Grille', slot: 'bumper', cost: 150 },
  quad_thruster: { name: 'Quad Exhaust', slot: 'exhaust', cost: 90 },
  afterburner_ring: { name: 'Sonic Nozzles', slot: 'exhaust', cost: 135 },
  arc_coil_exhaust: { name: 'Arc Coils', slot: 'exhaust', cost: 170 },
  wide_arch_fender: { name: 'Wide Fenders', slot: 'bodykit', cost: 100 },
  side_blades_aero: { name: 'Side Aero Skirts', slot: 'bodykit', cost: 125 },
  armor_plates_side: { name: 'Side Armor Plates', slot: 'bodykit', cost: 155 },
  chrome_rim_spin: { name: 'Chrome Spinner Rims', slot: 'wheels', cost: 90 },
  gold_spoke_rims: { name: 'Gold Spoke Rims', slot: 'wheels', cost: 130 },
  neon_tire_ring: { name: 'Neon Rim Rings', slot: 'wheels', cost: 160 },
  pilot_visor_gold: { name: 'Gold Visor', slot: 'helmet', cost: 75 },
  pilot_horns_helm: { name: 'Horned Helmet', slot: 'helmet', cost: 120 }
};

const SKILL_SHOP_ITEMS = {
  missile: { icon: '🎯', name: 'Homing Rocket', desc: 'Tracks rival karts along the road.' },
  freeze: { icon: '❄️', name: 'Freeze Nova', desc: 'Slows nearby rivals with frost shock.' },
  meteor: { icon: '☄️', name: 'Meteor Strike', desc: 'Calls down a heavy impact meteor.' },
  plasma: { icon: '🔮', name: 'Plasma Orb', desc: 'Fires a high-energy tracking orb.' },
  cluster: { icon: '💥', name: 'Cluster Mine', desc: 'Drops a high-impact road mine.' },
  question_reverse: { icon: '❓', name: 'Question Reverse Trap', desc: 'Drops a ? trap that forces rival karts into reverse driving.' },
  ufo_float: { icon: '🛸', name: 'UFO Float Beam', desc: 'Lifts karts slowly into the air with an alien beam.' },
  lightning_bolt: { icon: '⚡', name: 'Lightning Strike', desc: 'Shoots lightning from your kart straight into an opponent.' },
  bouncing_ball: { icon: '⚽', name: '7-Ball Multi-Bounce', desc: 'Launches 7 colored bouncing balls that explode on hit and vanish after bouncing.' },
  emp_shock: { icon: '🌀', name: 'EMP Vortex', desc: 'Disrupts nearby rivals with a spinning shockwave.' }
};

const BILLBOARD_MESSAGES = [
  'DAWN CYNEL KART GP',
  'TURBO DRIFT ZONE',
  'COASTAL BAY CIRCUIT',
  'NITRO BOOST AHEAD',
  'ZERO LIMIT RACING',
  'APEX CORNER 100%',
  'CRAZY KART SHOWDOWN',
  'FULL THROTTLE ONLY',
  'GRAND TOUR CHAMPION',
  'LIVE MULTIPLAYER GP'
];

const SKIN_COSTS = {
  blue: 120,
  green: 150,
  purple: 180,
  gold: 220,
  neon: 260,
  crimson_rose: 160,
  amber_sun: 170,
  lime_volt: 175,
  indigo_wave: 185,
  orange_magma: 195,
  teal_tide: 205
};

const LIVERY_COSTS = {
  classic: 0,
  cyber: 90,
  flame: 130,
  stealth_camo: 110,
  royal_crest: 150,
  arctic_race: 120,
  venom_strike: 140,
  sunset_gt: 145
};

const SKILL_COSTS = {
  missile: 100,
  freeze: 130,
  meteor: 180,
  plasma: 160,
  cluster: 140,
  question_reverse: 150,
  ufo_float: 165,
  lightning_bolt: 175,
  bouncing_ball: 185,
  emp_shock: 155
};

let windAnimatedTrees = [];
let ambientSceneryMotes = [];
let seaFishList = [];
let seaWhalesList = [];
let billboardMeshes = [];
let waterMeshRef = null;
let cameraMode = 0;

function safeSocketEmit(eventName, payload) {
  if (playMode !== 'online' || isBotRoomActive) return;
  if (typeof socket !== 'undefined' && socket && typeof socket.emit === 'function') {
    try {
      socket.emit(eventName, payload);
    } catch (_) {}
  }
}

function bindTouchSafeButton(el, handler) {
  if (!el || typeof handler !== 'function') return;
  el.style.touchAction = 'manipulation';
  el.style.webkitTapHighlightColor = 'transparent';
  el.style.userSelect = 'none';
  el.style.cursor = 'pointer';

  let lastTriggerTime = 0;
  const invoke = ev => {
    const now = performance.now();
    if (now - lastTriggerTime < 220) return;
    lastTriggerTime = now;
    if (ev && typeof ev.stopPropagation === 'function') {
      ev.stopPropagation();
    }
    handler(ev);
  };

  if (window.PointerEvent) {
    el.addEventListener('pointerup', ev => {
      if (ev.pointerType === 'touch' || ev.pointerType === 'pen') {
        invoke(ev);
      }
    });
  } else {
    el.addEventListener('touchend', ev => {
      invoke(ev);
    }, { passive: true });
  }

  el.addEventListener('click', ev => {
    invoke(ev);
  });
}

function isPointSafeFromRoad(x, z, clearance = ROAD_HALF_WIDTH + 24) {
  if (!Array.isArray(trackSamples) || !trackSamples.length) return true;
  for (let i = 0; i < trackSamples.length; i += 2) {
    const p = trackSamples[i].point;
    if (Math.hypot(x - p.x, z - p.z) < clearance) {
      return false;
    }
  }
  return true;
}

function getSafeSeaSpot(preferredRadius, angle, minRoadClearance = ROAD_HALF_WIDTH + 28) {
  for (let step = 0; step < 12; step++) {
    const r = preferredRadius + step * 26;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    if (isPointSafeFromRoad(x, z, minRoadClearance)) {
      return { x, z, r };
    }
  }
  return null;
}

function createProceduralRoadTexture(roadHex, curbHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const c = new THREE.Color(roadHex);
  ctx.fillStyle = `#${c.getHexString()}`;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.16)';
    ctx.fillRect(x, y, 2, 2);
  }

  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  ctx.fillRect(115, 0, 68, 512);
  ctx.fillRect(329, 0, 68, 512);

  const curbCol = new THREE.Color(curbHex);
  const curbCss = `#${curbCol.getHexString()}`;
  const blockH = 64;
  for (let y = 0; y < 512; y += blockH) {
    ctx.fillStyle = (y / blockH) % 2 === 0 ? curbCss : '#f8fafc';
    ctx.fillRect(0, y, 22, blockH);
    ctx.fillRect(490, y, 22, blockH);
  }

  ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
  ctx.fillRect(28, 0, 6, 512);
  ctx.fillRect(478, 0, 6, 512);

  ctx.fillStyle = '#facc15';
  ctx.fillRect(251, 36, 10, 180);
  ctx.fillRect(251, 292, 10, 180);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if ('colorSpace' in tex && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  return tex;
}

function createProceduralGroundTexture(baseHex, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const base = new THREE.Color(baseHex);
  const accent = new THREE.Color(accentHex);
  ctx.fillStyle = `#${base.getHexString()}`;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const sz = 1 + Math.random() * 3;
    ctx.fillStyle = Math.random() > 0.45
      ? `rgba(${Math.round(accent.r * 255)}, ${Math.round(accent.g * 255)}, ${Math.round(accent.b * 255)}, 0.18)`
      : 'rgba(0, 0, 0, 0.10)';
    ctx.fillRect(x, y, sz, sz);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  if ('colorSpace' in tex && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  return tex;
}

function createBillboardBoardTexture(text, bgHex = '#0f172a', accentHex = '#38bdf8') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = accentHex;
  ctx.fillRect(28, 28, 456, 18);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 30px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 140);

  const tex = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in tex && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  return tex;
}

function createTenTrackBillboards() {
  billboardMeshes = [];
  if (!scene || !trackSamples.length) return;

  const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.75 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.65 });
  const palettes = [
    ['#0f172a', '#38bdf8'],
    ['#1e1b4b', '#facc15'],
    ['#064e3b', '#34d399'],
    ['#450a0a', '#fb7185'],
    ['#172554', '#60a5fa']
  ];

  const totalSamples = trackSamples.length;

  for (let i = 0; i < 10; i++) {
    const sampleIdx = Math.min(
      totalSamples - 1,
      Math.floor(((i + 0.5) / 10) * (totalSamples - 1))
    );
    const s = trackSamples[sampleIdx];
    const sideSign = i % 2 === 0 ? 1 : -1;
    const lateralDist = ROAD_HALF_WIDTH + 13;

    let bx = s.point.x + s.right.x * sideSign * lateralDist;
    let bz = s.point.z + s.right.z * sideSign * lateralDist;

    if (!isPointSafeFromRoad(bx, bz, ROAD_HALF_WIDTH + 9)) {
      bx = s.point.x - s.right.x * sideSign * lateralDist;
      bz = s.point.z - s.right.z * sideSign * lateralDist;
    }

    const by = Math.max(0, s.point.y);
    const [bgHex, accentHex] = palettes[i % palettes.length];
    const tex = createBillboardBoardTexture(
      `#${i + 1} ${BILLBOARD_MESSAGES[i % BILLBOARD_MESSAGES.length]}`,
      bgHex,
      accentHex
    );

    const group = new THREE.Group();
    group.name = `track_billboard_${i + 1}`;
    group.position.set(bx, by, bz);

    const leftPost = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 10.5, 8), postMat);
    leftPost.position.set(-4.4, 5.25, 0);
    const rightPost = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 10.5, 8), postMat);
    rightPost.position.set(4.4, 5.25, 0);

    const backBoard = new THREE.Mesh(new THREE.BoxGeometry(12.2, 5.8, 0.5), frameMat);
    backBoard.position.set(0, 9.8, 0);

    const faceMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 5.2), faceMat);
    frontFace.position.set(0, 9.8, 0.28);

    const backFace = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 5.2), faceMat);
    backFace.rotation.y = Math.PI;
    backFace.position.set(0, 9.8, -0.28);

    group.add(leftPost, rightPost, backBoard, frontFace, backFace);
    group.lookAt(s.point.x, by + 6.5, s.point.z);
    scene.add(group);
    billboardMeshes.push(group);
  }
}

function createSeasBeachFishAndWhales(floorSize) {
  seaFishList = [];
  seaWhalesList = [];

  const oceanGeo = new THREE.PlaneGeometry(floorSize * 2.2, floorSize * 2.2, 1, 1);
  oceanGeo.rotateX(-Math.PI / 2);
  waterMeshRef = new THREE.Mesh(
    oceanGeo,
    new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.22,
      metalness: 0.45
    })
  );
  waterMeshRef.position.set(0, 0.02, 0);
  waterMeshRef.receiveShadow = true;
  scene.add(waterMeshRef);

  const sandMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.9, metalness: 0.05 });
  for (let b = 0; b < 18; b++) {
    const ang = (b / 18) * Math.PI * 2;
    const spot = getSafeSeaSpot(250 + (b % 3) * 45, ang, ROAD_HALF_WIDTH + 22);
    if (!spot) continue;
    const sandPatch = new THREE.Mesh(new THREE.CircleGeometry(36 + (b % 3) * 10, 20), sandMat);
    sandPatch.rotation.x = -Math.PI / 2;
    sandPatch.position.set(spot.x, 0.04, spot.z);
    sandPatch.receiveShadow = true;
    scene.add(sandPatch);
  }

  const fishColors = [0xf97316, 0xfacc15, 0x38bdf8, 0xf43f5e, 0x4ade80];
  for (let f = 0; f < 28; f++) {
    const fCol = fishColors[f % fishColors.length];
    const fishGroup = new THREE.Group();

    const body = new THREE.Mesh(
      new THREE.ConeGeometry(0.95, 3.2, 8),
      new THREE.MeshStandardMaterial({ color: fCol, roughness: 0.3 })
    );
    body.rotation.x = Math.PI / 2;

    const tail = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 1.25, 0.9),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    tail.position.z = -1.6;
    fishGroup.add(body, tail);

    const ang = (f / 28) * Math.PI * 2;
    const spot = getSafeSeaSpot(290 + (f % 4) * 52, ang, ROAD_HALF_WIDTH + 28);
    if (!spot) continue;

    fishGroup.position.set(spot.x, 0.5, spot.z);
    fishGroup.userData = {
      centerX: spot.x,
      centerZ: spot.z,
      orbitRadius: 10 + (f % 3) * 4,
      angle: ang,
      speed: (1.1 + (f % 3) * 0.35) * (f % 2 === 0 ? 1 : -1),
      jumpHeight: 4.2 + (f % 3) * 1.4,
      phase: f * 0.65
    };
    scene.add(fishGroup);
    seaFishList.push(fishGroup);
  }

  const whaleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.3 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });

  for (let w = 0; w < 6; w++) {
    const whaleGroup = new THREE.Group();

    const wBody = new THREE.Mesh(new THREE.SphereGeometry(3.2, 14, 12), whaleMat);
    wBody.scale.set(1.05, 0.9, 2.5);

    const wBelly = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 10), bellyMat);
    wBelly.scale.set(0.95, 0.55, 2.1);
    wBelly.position.y = -0.8;

    const wTail = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.35, 1.6), whaleMat);
    wTail.position.set(0, 0.4, -6.8);

    whaleGroup.add(wBody, wBelly, wTail);

    const ang = (w / 6) * Math.PI * 2 + 0.35;
    const spot = getSafeSeaSpot(330 + (w % 3) * 55, ang, ROAD_HALF_WIDTH + 34);
    if (!spot) continue;

    whaleGroup.position.set(spot.x, 1.0, spot.z);
    whaleGroup.userData = {
      centerX: spot.x,
      centerZ: spot.z,
      orbitRadius: 14 + (w % 2) * 6,
      angle: ang,
      speed: 0.65 + w * 0.08,
      jumpHeight: 9.5 + (w % 2) * 2.5,
      phase: w * 1.25
    };
    scene.add(whaleGroup);
    seaWhalesList.push(whaleGroup);
  }
}

function applyLiveryDesignToKart(kartBody, liveryKey, accentHex) {
  const design = LIVERY_DESIGNS[liveryKey] || LIVERY_DESIGNS.classic;
  const stripeMat = new THREE.MeshStandardMaterial({
    color: design.stripe || accentHex,
    roughness: 0.2,
    metalness: 0.65
  });
  const podMat = new THREE.MeshStandardMaterial({
    color: design.pod,
    roughness: 0.35,
    metalness: 0.55
  });
  const hoodMat = new THREE.MeshStandardMaterial({
    color: design.hood,
    roughness: 0.25,
    metalness: 0.5
  });

  const centerStripe = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 3.8), stripeMat);
  centerStripe.position.set(0, 0.96, 0.04);
  kartBody.add(centerStripe);

  const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 1.15), hoodMat);
  hoodStripe.position.set(0, 0.81, 1.86);
  kartBody.add(hoodStripe);

  [-1.202, 1.202].forEach(xSide => {
    const decalBand = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 2.35), stripeMat);
    decalBand.position.set(xSide, 0.78, -0.05);
    const lowerAccent = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 2.1), podMat);
    lowerAccent.position.set(xSide, 0.58, -0.05);
    kartBody.add(decalBand, lowerAccent);
  });
}

function applyCustomPartsToKart(kartBody, equippedParts = [], accentHex = 0xfacc15) {
  if (!Array.isArray(equippedParts) || !equippedParts.length) return;
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.22, metalness: 0.75 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.8 });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

  equippedParts.forEach(partKey => {
    if (!CAR_CUSTOM_PARTS[partKey]) return;

    if (partKey === 'gt_wing_pro') {
      const w2 = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.09, 0.52), accentMat);
      w2.position.set(0, 1.78, -1.78);
      kartBody.add(w2);
    } else if (partKey === 'aero_fin_twin') {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.75, 1.65), darkMat);
      fin.position.set(0, 1.28, -1.05);
      kartBody.add(fin);
    } else if (partKey === 'vortex_spoiler') {
      const vBlade = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.4, 4), accentMat);
      vBlade.rotation.x = Math.PI / 2;
      vBlade.position.set(0, 1.62, -1.85);
      kartBody.add(vBlade);
    } else if (partKey === 'halo_ring_top') {
      const haloArch = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.09, 8, 18), accentMat);
      haloArch.rotation.x = Math.PI / 2;
      haloArch.position.set(0, 1.48, -0.15);
      kartBody.add(haloArch);
    } else if (partKey === 'beacon_strobe') {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, 0.24), glowMat);
      bar.position.set(0, 1.56, 0.35);
      kartBody.add(bar);
    } else if (partKey === 'plasma_core_pod') {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), glowMat);
      core.position.set(0, 1.28, -0.95);
      kartBody.add(core);
    } else if (partKey === 'bullbar_ram') {
      const ram = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.28, 0.35), darkMat);
      ram.position.set(0, 0.52, 2.75);
      kartBody.add(ram);
    } else if (partKey === 'fang_splitter') {
      [-0.65, 0.65].forEach(fx => {
        const fang = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.85, 6), accentMat);
        fang.rotation.x = Math.PI / 2;
        fang.position.set(fx, 0.44, 2.85);
        kartBody.add(fang);
      });
    } else if (partKey === 'laser_grille') {
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.2), glowMat);
      grille.position.set(0, 0.65, 2.65);
      kartBody.add(grille);
    } else if (partKey === 'quad_thruster') {
      [-0.82, -0.28, 0.28, 0.82].forEach(ex => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.7, 8), darkMat);
        p.rotation.x = Math.PI / 2;
        p.position.set(ex, 0.64, -2.1);
        kartBody.add(p);
      });
    } else if (partKey === 'afterburner_ring') {
      [-0.52, 0.52].forEach(ex => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 8, 14), glowMat);
        ring.position.set(ex, 0.64, -2.48);
        kartBody.add(ring);
      });
    } else if (partKey === 'arc_coil_exhaust') {
      const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.9, 10), glowMat);
      coil.rotation.x = Math.PI / 2;
      coil.position.set(0, 0.72, -2.2);
      kartBody.add(coil);
    } else if (partKey === 'wide_arch_fender') {
      [-1.38, 1.38].forEach(fx => {
        const arch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 1.45), accentMat);
        arch.position.set(fx, 0.78, 1.35);
        kartBody.add(arch);
      });
    } else if (partKey === 'side_blades_aero') {
      [-1.26, 1.26].forEach(sx => {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 2.5), accentMat);
        blade.position.set(sx, 0.42, -0.05);
        kartBody.add(blade);
      });
    } else if (partKey === 'armor_plates_side') {
      [-1.24, 1.24].forEach(ax => {
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 1.8), darkMat);
        plate.position.set(ax, 0.76, -0.15);
        kartBody.add(plate);
      });
    } else if (partKey === 'chrome_rim_spin') {
      [[-1.32, 0.56, 1.36], [1.32, 0.56, 1.36], [-1.38, 0.56, -1.32], [1.38, 0.56, -1.32]].forEach(wp => {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.56), accentMat);
        cap.position.set(...wp);
        kartBody.add(cap);
      });
    } else if (partKey === 'gold_spoke_rims') {
      [[-1.32, 0.56, 1.36], [1.32, 0.56, 1.36], [-1.38, 0.56, -1.32], [1.38, 0.56, -1.32]].forEach(wp => {
        const spoke = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.06, 6, 12), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
        spoke.rotation.y = Math.PI / 2;
        spoke.position.set(...wp);
        kartBody.add(spoke);
      });
    } else if (partKey === 'neon_tire_ring') {
      [[-1.32, 0.56, 1.36], [1.32, 0.56, 1.36], [-1.38, 0.56, -1.32], [1.38, 0.56, -1.32]].forEach(wp => {
        const neonR = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.05, 6, 14), glowMat);
        neonR.rotation.y = Math.PI / 2;
        neonR.position.set(...wp);
        kartBody.add(neonR);
      });
    } else if (partKey === 'pilot_visor_gold') {
      const gVisor = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.24, 0.38), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      gVisor.position.set(0, 1.39, 0.23);
      kartBody.add(gVisor);
    } else if (partKey === 'pilot_horns_helm') {
      [-0.36, 0.36].forEach(hx => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.55, 8), accentMat);
        horn.position.set(hx, 1.82, -0.18);
        horn.rotation.z = hx > 0 ? -0.35 : 0.35;
        kartBody.add(horn);
      });
    }
  });
}

const MAP_THEMES = {
  space: {
    id: 'space',
    label: 'Space — Starburst Orbital Track',
    name: 'Space',
    skyTop: '#040714',
    skyMid: '#0f172a',
    skyLow: '#1e1b4b',
    fogColor: 0x0f172a,
    celestialColor: 0x38bdf8,
    hasPlanet: true,
    hasStars: true,
    hasClouds: false,
    hasWater: false,
    groundColor: 0x1e293b,
    moundColor: 0x334155,
    roadColor: 0x1e293b,
    bridgeDeckColor: 0x0284c7,
    wallColor: 0x475569,
    railColor: 0x38bdf8,
    grassColor: 0x0ea5e9,
    foliageType: 'asteroid',
    bridgeRange: [0.45, 0.65],
    bridgeHeight: 15,
    points: [
      new THREE.Vector3(0, 0, 260),
      new THREE.Vector3(175, 0, 145),
      new THREE.Vector3(385, 0, 125),
      new THREE.Vector3(245, 0, -45),
      new THREE.Vector3(320, 0, -285),
      new THREE.Vector3(95, 0, -210),
      new THREE.Vector3(-95, 0, -395),
      new THREE.Vector3(-195, 0, -185),
      new THREE.Vector3(-415, 0, -145),
      new THREE.Vector3(-255, 0, 45),
      new THREE.Vector3(-285, 0, 285),
      new THREE.Vector3(-95, 0, 185)
    ]
  },
  desert: {
    id: 'desert',
    label: 'Desert — Wide Canyon Grand Loop',
    name: 'Desert',
    skyTop: '#1d4ed8',
    skyMid: '#f59e0b',
    skyLow: '#fde68a',
    fogColor: 0xf59e0b,
    celestialColor: 0xfef08a,
    hasPlanet: false,
    hasStars: false,
    hasClouds: true,
    hasWater: false,
    groundColor: 0xd97706,
    moundColor: 0xb45309,
    roadColor: 0x44403c,
    bridgeDeckColor: 0x92400e,
    wallColor: 0xd97706,
    railColor: 0xfacc15,
    grassColor: 0x84cc16,
    foliageType: 'cactus',
    bridgeRange: [0.28, 0.48],
    bridgeHeight: 14,
    points: [
      new THREE.Vector3(-340, 0, 190),
      new THREE.Vector3(-120, 0, 250),
      new THREE.Vector3(120, 0, 240),
      new THREE.Vector3(360, 0, 210),
      new THREE.Vector3(470, 0, 40),
      new THREE.Vector3(350, 0, -140),
      new THREE.Vector3(140, 0, -110),
      new THREE.Vector3(-60, 0, -250),
      new THREE.Vector3(-290, 0, -240),
      new THREE.Vector3(-460, 0, -60)
    ]
  },
  snow: {
    id: 'snow',
    label: 'Snow — Glacier Hairpin Switchback',
    name: 'Snow',
    skyTop: '#0f172a',
    skyMid: '#38bdf8',
    skyLow: '#e0f2fe',
    fogColor: 0xcbd5e1,
    celestialColor: 0xf8fafc,
    hasPlanet: false,
    hasStars: false,
    hasClouds: true,
    hasWater: false,
    groundColor: 0xf1f5f9,
    moundColor: 0x94a3b8,
    roadColor: 0x334155,
    bridgeDeckColor: 0x0284c7,
    wallColor: 0x64748b,
    railColor: 0x38bdf8,
    grassColor: 0xbae6fd,
    foliageType: 'pine',
    bridgeRange: [0.50, 0.72],
    bridgeHeight: 17,
    points: [
      new THREE.Vector3(160, 0, 360),
      new THREE.Vector3(250, 0, 160),
      new THREE.Vector3(90, 0, 50),
      new THREE.Vector3(240, 0, -110),
      new THREE.Vector3(150, 0, -340),
      new THREE.Vector3(-60, 0, -410),
      new THREE.Vector3(-230, 0, -250),
      new THREE.Vector3(-110, 0, -90),
      new THREE.Vector3(-260, 0, 70),
      new THREE.Vector3(-180, 0, 310)
    ]
  },
  clouds: {
    id: 'clouds',
    label: 'Clouds — Sky Twin-Ring Circuit',
    name: 'Clouds',
    skyTop: '#0284c7',
    skyMid: '#7dd3fc',
    skyLow: '#f0f9ff',
    fogColor: 0xbae6fd,
    celestialColor: 0xfef9c3,
    hasPlanet: false,
    hasStars: false,
    hasClouds: true,
    hasWater: false,
    groundColor: 0x4ade80,
    moundColor: 0x22c55e,
    roadColor: 0x374151,
    bridgeDeckColor: 0x0ea5e9,
    wallColor: 0x9ca3af,
    railColor: 0xfacc15,
    grassColor: 0x16a34a,
    foliageType: 'cloudTree',
    bridgeRange: [0.35, 0.58],
    bridgeHeight: 16,
    points: [
      new THREE.Vector3(0, 0, 220),
      new THREE.Vector3(210, 0, 310),
      new THREE.Vector3(410, 0, 170),
      new THREE.Vector3(390, 0, -60),
      new THREE.Vector3(190, 0, -120),
      new THREE.Vector3(360, 0, -280),
      new THREE.Vector3(170, 0, -410),
      new THREE.Vector3(-60, 0, -320),
      new THREE.Vector3(-180, 0, -410),
      new THREE.Vector3(-390, 0, -280),
      new THREE.Vector3(-240, 0, -120),
      new THREE.Vector3(-420, 0, -20),
      new THREE.Vector3(-370, 0, 210),
      new THREE.Vector3(-170, 0, 300)
    ]
  },
  seas: {
    id: 'seas',
    label: 'Seas — Coastal Bay Grand Tour',
    name: 'Seas',
    skyTop: '#0369a1',
    skyMid: '#0ea5e9',
    skyLow: '#bae6fd',
    fogColor: 0x38bdf8,
    celestialColor: 0xfde047,
    hasPlanet: false,
    hasStars: false,
    hasClouds: true,
    hasWater: true,
    groundColor: 0xfde68a,
    moundColor: 0x15803d,
    roadColor: 0x334155,
    bridgeDeckColor: 0x0369a1,
    wallColor: 0xf59e0b,
    railColor: 0x22d3ee,
    grassColor: 0x22c55e,
    foliageType: 'palm',
    bridgeRange: [0.45, 0.68],
    bridgeHeight: 15,
    points: [
      new THREE.Vector3(-80, 0, 340),
      new THREE.Vector3(160, 0, 370),
      new THREE.Vector3(390, 0, 240),
      new THREE.Vector3(470, 0, 10),
      new THREE.Vector3(360, 0, -220),
      new THREE.Vector3(150, 0, -350),
      new THREE.Vector3(-110, 0, -330),
      new THREE.Vector3(-230, 0, -150),
      new THREE.Vector3(-120, 0, 30),
      new THREE.Vector3(-330, 0, 110),
      new THREE.Vector3(-310, 0, 290)
    ]
  }
};

let soundVolume = 0.75;
let brightnessLevel = 1.0;

let audioCtx = null;
let noiseBuffer = null;
let engineOscA = null;
let engineOscB = null;
let engineFilter = null;
let engineGain = null;

function ensureAudioContext() {
  if (soundVolume <= 0.01) return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();

    const bufferSize = audioCtx.sampleRate * 2;
    noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    engineOscA = audioCtx.createOscillator();
    engineOscB = audioCtx.createOscillator();
    engineFilter = audioCtx.createBiquadFilter();
    engineGain = audioCtx.createGain();

    engineOscA.type = 'sawtooth';
    engineOscB.type = 'triangle';
    engineOscA.frequency.value = 52;
    engineOscB.frequency.value = 104;

    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 190;
    engineFilter.Q.value = 2.4;

    engineGain.gain.value = 0.0001;

    engineOscA.connect(engineFilter);
    engineOscB.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(audioCtx.destination);

    engineOscA.start();
    engineOscB.start();
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function updateEngineSound(speedAbs, isBoosting, isActiveRace) {
  if (!audioCtx || !engineOscA || !engineOscB || !engineFilter || !engineGain) return;
  if (!isActiveRace || soundVolume <= 0.01) {
    engineGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08);
    return;
  }

  const normSpeed = Math.min(1.6, speedAbs / 65);
  const baseHz = 44 + normSpeed * 78 + (isBoosting ? 26 : 0);
  engineOscA.frequency.setTargetAtTime(baseHz, audioCtx.currentTime, 0.06);
  engineOscB.frequency.setTargetAtTime(baseHz * 1.98, audioCtx.currentTime, 0.06);
  engineFilter.frequency.setTargetAtTime(160 + normSpeed * 520 + (isBoosting ? 420 : 0), audioCtx.currentTime, 0.08);

  const targetGain = Math.min(0.11, (0.02 + normSpeed * 0.045 + (isBoosting ? 0.025 : 0)) * soundVolume);
  engineGain.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.08);
}

function playSoundCue(type = 'boost') {
  const ctx = ensureAudioContext();
  if (!ctx || soundVolume <= 0.01) return;
  const now = ctx.currentTime;

  if (type === 'boom') {
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(125, now);
    subOsc.frequency.exponentialRampToValueAtTime(28, now + 0.55);
    subGain.gain.setValueAtTime(0.45 * soundVolume, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.6);

    if (noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1350, now);
      filter.frequency.exponentialRampToValueAtTime(140, now + 0.65);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.38 * soundVolume, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.7);
    }
  } else if (type === 'hit') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.22);
    gain.gain.setValueAtTime(0.28 * soundVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);

    if (noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 950;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.2 * soundVolume, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.18);
    }
  } else {
    if (noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(340, now);
      bp.frequency.exponentialRampToValueAtTime(1450, now + 0.28);
      bp.Q.value = 1.6;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.22 * soundVolume, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.36);
    }

    const turb = ctx.createOscillator();
    const tGain = ctx.createGain();
    turb.type = 'sawtooth';
    turb.frequency.setValueAtTime(150, now);
    turb.frequency.exponentialRampToValueAtTime(420, now + 0.25);
    tGain.gain.setValueAtTime(0.09 * soundVolume, now);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    turb.connect(tGain);
    tGain.connect(ctx.destination);
    turb.start(now);
    turb.stop(now + 0.3);
  }
}

function applyVisualAndAudioSettings() {
  const raceScreen = document.getElementById('race-screen');
  const homeScreen = document.getElementById('homepage-screen');
  const filterVal = `brightness(${brightnessLevel.toFixed(2)})`;
  if (raceScreen) raceScreen.style.filter = filterVal;
  if (homeScreen) homeScreen.style.filter = filterVal;
  if (soundVolume <= 0.01 && engineGain && audioCtx) {
    engineGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.05);
  }
}

function hideRemovedBarsAndControls() {
  const selectors = [
    '#hud-hp-bar',
    '#hud-hp-val',
    '.hp-bar',
    '.health-bar',
    '.health-container',
    '#builtin-weapon-selector',
    '#builtin-skill-buttons-bar'
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      const box = el.closest('.stat-bar, .hud-bar, .bar-row, .meter-box') || el;
      box.style.display = 'none';
    });
  });

  document.querySelectorAll('*').forEach(el => {
    if (el.children.length === 0) {
      const txt = (el.textContent || '').trim();
      if (
        txt.includes('Starting Item:') ||
        txt.includes('Top Speed') ||
        txt.includes('Drift & Turbo') ||
        txt.includes('Trap Armor') ||
        txt.includes('E or F') ||
        txt.includes('Refreshable Turbo')
      ) {
        const row = el.closest('.turbo-box, .hud-turbo, div, li, p, tr') || el;
        row.style.display = 'none';
      }
    }
  });
}

function getBotRoomSnapshot() {
  const pData = getPlayerPayload();
  const bots = [
    { id: 'bot_1', name: 'BOT Viper', skin: 'purple', livery: 'cyber', parts: ['gt_wing_pro', 'neon_tire_ring'], ready: true },
    { id: 'bot_2', name: 'BOT Blaze', skin: 'gold', livery: 'flame', parts: ['fang_splitter', 'quad_thruster'], ready: true },
    { id: 'bot_3', name: 'BOT Surge', skin: 'neon', livery: 'arctic_race', parts: ['beacon_strobe', 'halo_ring_top'], ready: true }
  ];
  const players = {
    [myPlayerId]: {
      id: myPlayerId,
      name: pData.name,
      skin: pData.skin,
      livery: pData.livery,
      parts: pData.parts,
      skill: pData.skill,
      ready: botRoomReady
    }
  };
  bots.forEach(b => {
    players[b.id] = b;
  });
  return {
    roomCode: 'BOT-ROOM-01',
    isBotRoom: true,
    players
  };
}

let botRoomReady = true;

function launchBotRaceDirectly() {
  playMode = 'bots';
  isBotRoomActive = true;
  currentRoomCode = 'BOT-ROOM-01';
  myPlayerId = 'local_racer';
  try { localStorage.setItem(MODE_STORAGE_KEY, 'bots'); } catch (_) {}
  updatePlayModeUI();

  const room = getBotRoomSnapshot();
  document.getElementById('lobby-join-controls')?.classList.add('hidden');
  document.getElementById('lobby-room-view')?.classList.remove('hidden');
  const codeDisp = document.getElementById('display-room-code');
  if (codeDisp) codeDisp.textContent = 'BOT-ROOM-01';
  renderRoomPlayers(room);

  document.getElementById('homepage-screen')?.classList.add('hidden');
  document.getElementById('race-screen')?.classList.remove('hidden');
  startRaceWorld(room);
}

function setPlayMode(newMode) {
  playMode = newMode === 'online' ? 'online' : 'bots';
  try { localStorage.setItem(MODE_STORAGE_KEY, playMode); } catch (_) {}

  const errEl = document.getElementById('lobby-error');
  if (errEl) errEl.textContent = '';

  if (playMode === 'bots') {
    isBotRoomActive = true;
    currentRoomCode = 'BOT-ROOM-01';
    myPlayerId = 'local_racer';
    document.getElementById('lobby-join-controls')?.classList.add('hidden');
    document.getElementById('lobby-room-view')?.classList.remove('hidden');
    const codeDisp = document.getElementById('display-room-code');
    if (codeDisp) codeDisp.textContent = 'BOT-ROOM-01';
    renderRoomPlayers(getBotRoomSnapshot());
  } else {
    isBotRoomActive = false;
    currentRoomCode = null;
    myPlayerId = null;
    document.getElementById('lobby-room-view')?.classList.add('hidden');
    document.getElementById('lobby-join-controls')?.classList.remove('hidden');
  }

  updatePlayModeUI();
}

function updatePlayModeUI() {
  const isBots = playMode === 'bots';

  const botsBtn = document.getElementById('btn-mode-bots');
  const onlineBtn = document.getElementById('btn-mode-online');
  const badgeEl = document.getElementById('play-mode-status-badge');
  const roomDescEl = document.getElementById('play-mode-room-desc');
  const raceBadgeEl = document.getElementById('race-mode-indicator');
  const menuBotsBtn = document.getElementById('btn-menu-mode-bots');
  const menuOnlineBtn = document.getElementById('btn-menu-mode-online');
  const quickBotRaceBtn = document.getElementById('btn-quick-bot-race');

  if (botsBtn) {
    botsBtn.setAttribute('aria-pressed', isBots ? 'true' : 'false');
    botsBtn.style.background = isBots ? '#16a34a' : '#1e293b';
    botsBtn.style.color = '#ffffff';
    botsBtn.style.borderColor = isBots ? '#4ade80' : '#475569';
    botsBtn.style.boxShadow = isBots ? '0 0 14px rgba(34, 197, 94, 0.45)' : 'none';
  }

  if (onlineBtn) {
    onlineBtn.setAttribute('aria-pressed', !isBots ? 'true' : 'false');
    onlineBtn.style.background = !isBots ? '#0284c7' : '#1e293b';
    onlineBtn.style.color = '#ffffff';
    onlineBtn.style.borderColor = !isBots ? '#38bdf8' : '#475569';
    onlineBtn.style.boxShadow = !isBots ? '0 0 14px rgba(56, 189, 248, 0.45)' : 'none';
  }

  if (menuBotsBtn) {
    menuBotsBtn.style.background = isBots ? '#16a34a' : '#1e293b';
    menuBotsBtn.style.borderColor = isBots ? '#4ade80' : '#475569';
  }

  if (menuOnlineBtn) {
    menuOnlineBtn.style.background = !isBots ? '#0284c7' : '#1e293b';
    menuOnlineBtn.style.borderColor = !isBots ? '#38bdf8' : '#475569';
  }

  if (badgeEl) {
    badgeEl.textContent = isBots
      ? '🤖 PLAY WITH BOTS (Bot Room Ready — No Internet/Server Needed)'
      : '🌐 ONLINE MULTIPLAYER (Online Room Lobby)';
    badgeEl.style.color = isBots ? '#4ade80' : '#38bdf8';
    badgeEl.style.borderColor = isBots ? '#22c55e' : '#38bdf8';
  }

  if (roomDescEl) {
    roomDescEl.textContent = isBots
      ? 'Separate Bot Room active: race directly against AI bots or hit "Start Bot Race".'
      : 'Separate Online Room active: create a room, join with a Room Code, and ready up with other players.';
  }

  if (raceBadgeEl) {
    raceBadgeEl.textContent = isBots ? '🤖 MODE: PLAY WITH BOTS' : '🌐 MODE: ONLINE';
    raceBadgeEl.style.color = isBots ? '#4ade80' : '#38bdf8';
    raceBadgeEl.style.borderColor = isBots ? '#22c55e' : '#38bdf8';
  }

  if (quickBotRaceBtn) {
    quickBotRaceBtn.style.display = isBots ? 'inline-flex' : 'none';
  }
}

function ensureTouchAndMobileControls() {
  const raceScreen = document.getElementById('race-screen');
  if (!raceScreen || document.getElementById('mobile-touch-controls-bar')) return;

  const bar = document.createElement('div');
  bar.id = 'mobile-touch-controls-bar';
  bar.style.cssText = `
    position: fixed;
    left: 0;
    right: 0;
    bottom: 12px;
    z-index: 55;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding: 0 14px;
    pointer-events: none;
  `;

  const leftPad = document.createElement('div');
  leftPad.style.cssText = 'display:flex; gap:10px; pointer-events:auto;';

  const rightPad = document.createElement('div');
  rightPad.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap; justify-content:flex-end; max-width:240px; pointer-events:auto;';

  const makeTouchBtn = (id, label, bg, onHoldStart, onHoldEnd, onTap) => {
    const btn = document.createElement('button');
    btn.id = id;
    btn.type = 'button';
    btn.textContent = label;
    btn.style.cssText = `
      min-width: 54px;
      height: 50px;
      padding: 0 11px;
      border-radius: 12px;
      border: 2px solid rgba(255,255,255,0.28);
      background: ${bg};
      color: #ffffff;
      font-weight: 900;
      font-size: 13px;
      box-shadow: 0 6px 16px rgba(0,0,0,0.45);
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
      cursor: pointer;
    `;

    const startFn = ev => {
      if (ev && ev.cancelable) ev.preventDefault();
      ensureAudioContext();
      if (typeof onHoldStart === 'function') onHoldStart();
      if (typeof onTap === 'function') onTap();
    };
    const endFn = ev => {
      if (ev && ev.cancelable) ev.preventDefault();
      if (typeof onHoldEnd === 'function') onHoldEnd();
    };

    btn.addEventListener('pointerdown', startFn);
    btn.addEventListener('pointerup', endFn);
    btn.addEventListener('pointercancel', endFn);
    btn.addEventListener('pointerleave', endFn);
    btn.addEventListener('touchstart', startFn, { passive: false });
    btn.addEventListener('touchend', endFn, { passive: false });
    btn.addEventListener('touchcancel', endFn, { passive: false });
    return btn;
  };

  leftPad.appendChild(
    makeTouchBtn('touch-btn-left', '◀', 'rgba(15,23,42,0.88)', () => { keys['ArrowLeft'] = true; }, () => { keys['ArrowLeft'] = false; })
  );
  leftPad.appendChild(
    makeTouchBtn('touch-btn-right', '▶', 'rgba(15,23,42,0.88)', () => { keys['ArrowRight'] = true; }, () => { keys['ArrowRight'] = false; })
  );

  rightPad.appendChild(
    makeTouchBtn('touch-btn-gas', 'GAS', 'rgba(22,163,74,0.92)', () => { keys['ArrowUp'] = true; }, () => { keys['ArrowUp'] = false; })
  );
  rightPad.appendChild(
    makeTouchBtn('touch-btn-brake', 'REV', 'rgba(220,38,38,0.88)', () => { keys['ArrowDown'] = true; }, () => { keys['ArrowDown'] = false; })
  );
  rightPad.appendChild(
    makeTouchBtn('touch-btn-drift', 'DRIFT', 'rgba(124,58,237,0.92)', () => { keys['ShiftLeft'] = true; }, () => { keys['ShiftLeft'] = false; })
  );
  rightPad.appendChild(
    makeTouchBtn('touch-btn-turbo', 'TURBO', 'rgba(2,132,199,0.95)', null, null, () => {
      if (raceActive && !kartDestroyed && kartState.turboFuel >= 20 && !kartState.turboLockedOut) {
        kartState.boostTimer = 1.15;
        kartState.turboFuel = 0;
        updateTurboHUD();
        playSoundCue('boost');
        spawnEffectRing(myKart.position.x, myKart.position.z, 0x38bdf8, 10, myKart.position.y + 0.25);
      }
    })
  );
  rightPad.appendChild(
    makeTouchBtn('touch-btn-skill', 'SKILL', 'rgba(217,119,6,0.95)', null, null, () => {
      if (raceActive && !kartDestroyed) {
        useCurrentSkill();
      }
    })
  );

  bar.appendChild(leftPad);
  bar.appendChild(rightPad);
  raceScreen.appendChild(bar);
}

function ensureDawnCynelAndMenuUI() {
  const homeScreen = document.getElementById('homepage-screen');
  if (homeScreen && !document.getElementById('dawn-cynel-info-card')) {
    const card = document.createElement('div');
    card.id = 'dawn-cynel-info-card';
    card.style.cssText = `
      margin: 14px auto;
      max-width: 580px;
      padding: 14px 16px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.92);
      border: 1.5px solid #38bdf8;
      color: #f8fafc;
      text-align: center;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      position: relative;
      z-index: 20;
    `;
    card.innerHTML = `
      <div style="font-weight: 800; font-size: 15px; color: #38bdf8; margin-bottom: 6px;">
        🏁 Choose Mode & Separate Room
      </div>
      <div id="play-mode-status-badge" style="
        display: inline-block;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1.5px solid #22c55e;
        background: rgba(2, 6, 23, 0.85);
        font-size: 12px;
        font-weight: 800;
        color: #4ade80;
        margin-bottom: 8px;
      ">🤖 PLAY WITH BOTS (Bot Room Ready)</div>
      <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-bottom: 8px;">
        <button id="btn-mode-bots" type="button" aria-pressed="true" style="
          padding: 10px 16px;
          border-radius: 10px;
          border: 2px solid #4ade80;
          background: #16a34a;
          color: #ffffff;
          font-weight: 900;
          font-size: 13px;
          cursor: pointer;
          touch-action: manipulation;
        ">🤖 Play with Bots</button>
        <button id="btn-mode-online" type="button" aria-pressed="false" style="
          padding: 10px 16px;
          border-radius: 10px;
          border: 2px solid #475569;
          background: #1e293b;
          color: #ffffff;
          font-weight: 900;
          font-size: 13px;
          cursor: pointer;
          touch-action: manipulation;
        ">🌐 Online</button>
        <button id="btn-quick-bot-race" type="button" style="
          padding: 10px 16px;
          border-radius: 10px;
          border: 2px solid #facc15;
          background: #d97706;
          color: #ffffff;
          font-weight: 900;
          font-size: 13px;
          cursor: pointer;
          touch-action: manipulation;
        ">▶ Start Bot Race</button>
      </div>
      <div id="play-mode-room-desc" style="font-size: 12.5px; color: #e2e8f0; line-height: 1.45;">
        Separate Bot Room active: race directly against AI bots or hit "Start Bot Race".
      </div>
    `;
    homeScreen.appendChild(card);

    bindTouchSafeButton(document.getElementById('btn-mode-bots'), () => setPlayMode('bots'));
    bindTouchSafeButton(document.getElementById('btn-mode-online'), () => setPlayMode('online'));
    bindTouchSafeButton(document.getElementById('btn-quick-bot-race'), () => launchBotRaceDirectly());
  }

  const raceScreen = document.getElementById('race-screen');
  if (raceScreen && !document.getElementById('race-mode-indicator')) {
    const modePill = document.createElement('div');
    modePill.id = 'race-mode-indicator';
    modePill.style.cssText = `
      position: fixed;
      top: 14px;
      left: 14px;
      z-index: 65;
      padding: 6px 11px;
      border-radius: 999px;
      border: 1.5px solid #22c55e;
      background: rgba(15, 23, 42, 0.92);
      color: #4ade80;
      font-size: 11.5px;
      font-weight: 900;
      pointer-events: none;
    `;
    modePill.textContent = playMode === 'bots' ? '🤖 MODE: PLAY WITH BOTS' : '🌐 MODE: ONLINE';
    raceScreen.appendChild(modePill);
  }

  if (raceScreen && !document.getElementById('hamburger-menu-wrapper')) {
    const wrapper = document.createElement('div');
    wrapper.id = 'hamburger-menu-wrapper';
    wrapper.style.cssText = `
      position: fixed;
      top: 14px;
      right: 16px;
      z-index: 90;
      pointer-events: auto;
    `;

    wrapper.innerHTML = `
      <button id="btn-hamburger-toggle" type="button" style="
        background: rgba(15, 23, 42, 0.94);
        color: #f8fafc;
        border: 2px solid #38bdf8;
        border-radius: 10px;
        padding: 9px 14px;
        font-size: 15px;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(0,0,0,0.45);
        touch-action: manipulation;
      ">☰ Menu</button>
      <div id="hamburger-menu-drawer" style="
        display: none;
        margin-top: 8px;
        width: 256px;
        background: rgba(15, 23, 42, 0.98);
        border: 2px solid #38bdf8;
        border-radius: 12px;
        padding: 12px;
        color: #f8fafc;
        box-shadow: 0 12px 28px rgba(0,0,0,0.65);
        position: relative;
        z-index: 95;
      ">
        <div style="font-size: 12px; font-weight: 800; color: #38bdf8; margin-bottom: 6px;">
          🎮 Play Mode:
        </div>
        <div style="display: flex; gap: 6px; margin-bottom: 10px;">
          <button id="btn-menu-mode-bots" type="button" style="flex:1; padding:7px 6px; border-radius:7px; border:1.5px solid #4ade80; background:#16a34a; color:#fff; font-weight:800; font-size:11.5px; cursor:pointer; touch-action:manipulation;">🤖 Bots</button>
          <button id="btn-menu-mode-online" type="button" style="flex:1; padding:7px 6px; border-radius:7px; border:1.5px solid #475569; background:#1e293b; color:#fff; font-weight:800; font-size:11.5px; cursor:pointer; touch-action:manipulation;">🌐 Online</button>
        </div>

        <div style="font-size: 12px; font-weight: 800; color: #38bdf8; margin-bottom: 6px;">
          🔊 Sound Volume: <span id="menu-sound-val">75%</span>
        </div>
        <div style="display: flex; gap: 6px; margin-bottom: 10px;">
          <button id="btn-sound-down" type="button" style="flex:1; padding:7px; border-radius:6px; border:none; background:#334155; color:#fff; font-weight:700; cursor:pointer; touch-action:manipulation;">Lower (-)</button>
          <button id="btn-sound-up" type="button" style="flex:1; padding:7px; border-radius:6px; border:none; background:#0284c7; color:#fff; font-weight:700; cursor:pointer; touch-action:manipulation;">Higher (+)</button>
        </div>

        <div style="font-size: 12px; font-weight: 800; color: #facc15; margin-bottom: 4px;">
          ☀️ Brightness: <span id="menu-bright-val">100%</span>
        </div>
        <input id="menu-brightness-slider" type="range" min="0.55" max="1.45" step="0.05" value="1.0" style="width:100%; margin-bottom: 10px; cursor:pointer; touch-action:manipulation;" />

        <button id="btn-menu-cam-toggle" type="button" style="
          width: 100%;
          padding: 9px 10px;
          margin-bottom: 8px;
          border-radius: 8px;
          border: 1px solid #38bdf8;
          background: #1e293b;
          color: #e0f2fe;
          font-weight: 800;
          font-size: 12.5px;
          cursor: pointer;
          touch-action: manipulation;
        ">🎥 Camera View (Key: C)</button>

        <button id="btn-menu-leave-game" type="button" style="
          width: 100%;
          padding: 9px 10px;
          border-radius: 8px;
          border: none;
          background: #dc2626;
          color: #ffffff;
          font-weight: 800;
          font-size: 13px;
          cursor: pointer;
          touch-action: manipulation;
        ">🚪 Leave the Game</button>
      </div>
    `;

    raceScreen.appendChild(wrapper);

    const toggleBtn = document.getElementById('btn-hamburger-toggle');
    const drawer = document.getElementById('hamburger-menu-drawer');
    bindTouchSafeButton(toggleBtn, () => {
      if (!drawer) return;
      drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
    });

    bindTouchSafeButton(document.getElementById('btn-menu-mode-bots'), () => {
      setPlayMode('bots');
      if (drawer) drawer.style.display = 'none';
    });

    bindTouchSafeButton(document.getElementById('btn-menu-mode-online'), () => {
      setPlayMode('online');
      if (drawer) drawer.style.display = 'none';
    });

    bindTouchSafeButton(document.getElementById('btn-sound-down'), () => {
      soundVolume = Math.max(0, Number((soundVolume - 0.15).toFixed(2)));
      const lbl = document.getElementById('menu-sound-val');
      if (lbl) lbl.textContent = `${Math.round(soundVolume * 100)}%`;
      applyVisualAndAudioSettings();
      playSoundCue('boost');
    });

    bindTouchSafeButton(document.getElementById('btn-sound-up'), () => {
      soundVolume = Math.min(1, Number((soundVolume + 0.15).toFixed(2)));
      const lbl = document.getElementById('menu-sound-val');
      if (lbl) lbl.textContent = `${Math.round(soundVolume * 100)}%`;
      applyVisualAndAudioSettings();
      playSoundCue('boost');
    });

    const brightSlider = document.getElementById('menu-brightness-slider');
    if (brightSlider) {
      const onBright = e => {
        brightnessLevel = parseFloat(e.target.value) || 1.0;
        const lbl = document.getElementById('menu-bright-val');
        if (lbl) lbl.textContent = `${Math.round(brightnessLevel * 100)}%`;
        applyVisualAndAudioSettings();
      };
      brightSlider.addEventListener('input', onBright);
      brightSlider.addEventListener('change', onBright);
    }

    bindTouchSafeButton(document.getElementById('btn-menu-cam-toggle'), () => {
      cameraMode = (cameraMode + 1) % 3;
    });

    bindTouchSafeButton(document.getElementById('btn-menu-leave-game'), () => {
      if (drawer) drawer.style.display = 'none';
      leaveRaceToHomepageCleanly();
    });
  }

  ensureTouchAndMobileControls();
  updatePlayModeUI();
  hideRemovedBarsAndControls();
}

function leaveRaceToHomepageCleanly() {
  raceActive = false;
  kartDestroyed = false;
  impactCamObj = null;
  impactCamWaitingForHit = false;
  impactCamMaxTimer = 0;
  updateEngineSound(0, false, false);

  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }

  if (currentRoomCode && playMode === 'online' && !isBotRoomActive) {
    safeSocketEmit('leaveRoom', { roomCode: currentRoomCode });
  }
  currentRoomCode = playMode === 'bots' ? 'BOT-ROOM-01' : null;

  document.getElementById('skill-impact-cam')?.classList.add('hidden');
  document.getElementById('destroyed-revive-banner')?.classList.add('hidden');
  document.getElementById('results-modal')?.classList.add('hidden');
  document.getElementById('quit-confirm-modal')?.classList.add('hidden');
  document.getElementById('race-screen')?.classList.add('hidden');
  document.getElementById('homepage-screen')?.classList.remove('hidden');

  if (playMode === 'bots') {
    isBotRoomActive = true;
    myPlayerId = 'local_racer';
    document.getElementById('lobby-join-controls')?.classList.add('hidden');
    document.getElementById('lobby-room-view')?.classList.remove('hidden');
    const codeDisp = document.getElementById('display-room-code');
    if (codeDisp) codeDisp.textContent = 'BOT-ROOM-01';
    renderRoomPlayers(getBotRoomSnapshot());
  } else {
    isBotRoomActive = false;
    document.getElementById('lobby-room-view')?.classList.add('hidden');
    document.getElementById('lobby-join-controls')?.classList.remove('hidden');
  }

  const errEl = document.getElementById('lobby-error');
  if (errEl) errEl.textContent = '';

  const readyBtn = document.getElementById('btn-ready');
  if (readyBtn) {
    readyBtn.textContent = botRoomReady && playMode === 'bots' ? 'START BOT RACE!' : 'READY TO RACE!';
    readyBtn.classList.toggle('is-ready', playMode === 'bots' && botRoomReady);
  }

  updatePlayModeUI();
  updateShopUI();
  updatePreviewKartColor();
}

function syncMapSelectOptions() {
  const select = document.getElementById('map-choice-select');
  if (!select) return;
  const previous = select.value;
  select.innerHTML = '';
  Object.values(MAP_THEMES).forEach(theme => {
    const opt = document.createElement('option');
    opt.value = theme.id;
    opt.textContent = theme.label;
    select.appendChild(opt);
  });
  select.value = MAP_THEMES[previous] ? previous : 'space';
}

let playerProfile = {
  name: 'Racer',
  coins: 1200,
  equippedSkin: 'red',
  unlockedSkins: ['red'],
  equippedLivery: 'classic',
  unlockedLiveries: ['classic'],
  equippedParts: ['gt_wing_pro'],
  unlockedParts: ['gt_wing_pro'],
  equippedSkill: 'missile',
  unlockedSkills: ['missile']
};

function loadProfile() {
  try {
    const savedMode = localStorage.getItem(MODE_STORAGE_KEY);
    if (savedMode === 'online' || savedMode === 'bots') {
      playMode = savedMode;
    }
  } catch (_) {}

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    playerProfile = {
      ...playerProfile,
      ...parsed,
      unlockedSkins: Array.isArray(parsed.unlockedSkins) && parsed.unlockedSkins.length
        ? parsed.unlockedSkins
        : ['red'],
      unlockedLiveries: Array.isArray(parsed.unlockedLiveries) && parsed.unlockedLiveries.length
        ? parsed.unlockedLiveries
        : ['classic'],
      equippedParts: Array.isArray(parsed.equippedParts) ? parsed.equippedParts : ['gt_wing_pro'],
      unlockedParts: Array.isArray(parsed.unlockedParts) && parsed.unlockedParts.length
        ? parsed.unlockedParts
        : ['gt_wing_pro'],
      unlockedSkills: Array.isArray(parsed.unlockedSkills) && parsed.unlockedSkills.length
        ? parsed.unlockedSkills
        : ['missile']
    };
  } catch (err) {
    console.warn('Could not load saved profile:', err);
  }
}

function saveProfile() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(playerProfile));
  } catch (err) {
    console.warn('Could not save profile:', err);
  }
}

function ensureSkillAndPaintShopUI() {
  const homeScreen = document.getElementById('homepage-screen');
  if (!homeScreen) return;

  const shopRoot =
    document.getElementById('shop-panel') ||
    document.querySelector('.shop-panel') ||
    document.getElementById('shop-screen') ||
    homeScreen;

  const tabButtons = Array.from(document.querySelectorAll('.shop-tab-btn, [data-tab]'));
  tabButtons.forEach((btn, idx) => {
    if (idx === 0) {
      btn.textContent = '⚔️ Skill Shop';
      btn.setAttribute('data-shop-mode', 'skills');
    } else if (idx === 1) {
      btn.textContent = '🔧 Part Shop (20)';
      btn.setAttribute('data-shop-mode', 'parts');
    } else if (idx === 2) {
      btn.textContent = '🎨 Paint Shop';
      btn.setAttribute('data-shop-mode', 'paint');
    } else {
      btn.style.display = 'none';
    }
  });

  document.querySelectorAll('[data-upgrade], [data-item], .upgrade-item, .start-item').forEach(el => {
    const row = el.closest('.shop-item, .upgrade-row, li, button') || el;
    row.style.display = 'none';
  });

  let skillBox = document.getElementById('custom-skill-shop-list');
  if (!skillBox) {
    skillBox = document.createElement('div');
    skillBox.id = 'custom-skill-shop-list';
    skillBox.style.cssText = 'position:relative; z-index:6; margin-top: 10px; display: grid; gap: 8px;';
    shopRoot.appendChild(skillBox);
  }

  let partBox = document.getElementById('custom-part-shop-list');
  if (!partBox) {
    partBox = document.createElement('div');
    partBox.id = 'custom-part-shop-list';
    partBox.style.cssText = 'position:relative; z-index:6; margin-top: 10px; display: none; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 8px;';
    shopRoot.appendChild(partBox);
  }

  let paintBox = document.getElementById('custom-paint-shop-list');
  if (!paintBox) {
    paintBox = document.createElement('div');
    paintBox.id = 'custom-paint-shop-list';
    paintBox.style.cssText = 'position:relative; z-index:6; margin-top: 10px; display: none; flex-wrap: wrap; gap: 8px;';
    shopRoot.appendChild(paintBox);
  }

  const switchMode = mode => {
    skillBox.style.display = mode === 'skills' ? 'grid' : 'none';
    partBox.style.display = mode === 'parts' ? 'grid' : 'none';
    paintBox.style.display = mode === 'paint' ? 'flex' : 'none';
    document.querySelectorAll('[data-shop-mode]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-shop-mode') === mode);
    });
  };

  document.querySelectorAll('[data-shop-mode="skills"]').forEach(b => {
    bindTouchSafeButton(b, () => switchMode('skills'));
  });
  document.querySelectorAll('[data-shop-mode="parts"]').forEach(b => {
    bindTouchSafeButton(b, () => switchMode('parts'));
  });
  document.querySelectorAll('[data-shop-mode="paint"]').forEach(b => {
    bindTouchSafeButton(b, () => switchMode('paint'));
  });

  skillBox.innerHTML = '';
  Object.entries(SKILL_SHOP_ITEMS).forEach(([key, info]) => {
    const owned = playerProfile.unlockedSkills.includes(key);
    const equipped = playerProfile.equippedSkill === key;
    const cost = SKILL_COSTS[key] || 120;

    const card = document.createElement('div');
    card.style.cssText = `
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      padding: 9px 12px;
      border-radius: 10px;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid ${equipped ? '#facc15' : '#334155'};
    `;

    const textWrap = document.createElement('div');
    textWrap.innerHTML = `
      <div style="font-weight: 800; font-size: 13.5px; color: #f8fafc;">${info.icon} ${info.name}</div>
      <div style="font-size: 11.5px; color: #94a3b8;">${info.desc}</div>
    `;

    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.style.cssText = `
      padding: 7px 11px;
      border-radius: 8px;
      border: none;
      font-weight: 800;
      font-size: 12px;
      cursor: pointer;
      touch-action: manipulation;
      background: ${equipped ? '#16a34a' : owned ? '#0284c7' : '#f59e0b'};
      color: ${equipped || owned ? '#ffffff' : '#0f172a'};
    `;

    if (equipped) {
      actionBtn.textContent = 'EQUIPPED';
    } else if (owned) {
      actionBtn.textContent = 'EQUIP';
    } else {
      actionBtn.textContent = `Buy (${cost})`;
    }

    bindTouchSafeButton(actionBtn, () => {
      if (playerProfile.unlockedSkills.includes(key)) {
        playerProfile.equippedSkill = key;
        saveProfile();
        updateShopUI();
        return;
      }
      if (playerProfile.coins < cost) return;
      playerProfile.coins -= cost;
      playerProfile.unlockedSkills.push(key);
      playerProfile.equippedSkill = key;
      saveProfile();
      updateShopUI();
    });

    card.appendChild(textWrap);
    card.appendChild(actionBtn);
    skillBox.appendChild(card);
  });

  partBox.innerHTML = '';
  Object.entries(CAR_CUSTOM_PARTS).forEach(([key, part]) => {
    const owned = playerProfile.unlockedParts.includes(key);
    const active = playerProfile.equippedParts.includes(key);
    const cost = part.cost || 100;

    const pCard = document.createElement('div');
    pCard.style.cssText = `
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 9px;
      background: rgba(15, 23, 42, 0.88);
      border: 1px solid ${active ? '#38bdf8' : '#334155'};
    `;

    pCard.innerHTML = `
      <div>
        <div style="font-weight:800; font-size:12.5px; color:#f8fafc;">${part.name}</div>
        <div style="font-size:10.5px; color:#94a3b8;">Slot: ${part.slot.toUpperCase()}</div>
      </div>
    `;

    const pBtn = document.createElement('button');
    pBtn.type = 'button';
    pBtn.style.cssText = `
      padding: 6px 9px;
      border-radius: 7px;
      border: none;
      font-weight: 800;
      font-size: 11px;
      cursor: pointer;
      touch-action: manipulation;
      background: ${active ? '#16a34a' : owned ? '#0284c7' : '#f59e0b'};
      color: ${active || owned ? '#ffffff' : '#0f172a'};
    `;
    pBtn.textContent = active ? 'ON' : owned ? 'ADD' : `Buy (${cost})`;

    bindTouchSafeButton(pBtn, () => {
      if (playerProfile.unlockedParts.includes(key)) {
        if (playerProfile.equippedParts.includes(key)) {
          playerProfile.equippedParts = playerProfile.equippedParts.filter(item => item !== key);
        } else {
          playerProfile.equippedParts.push(key);
        }
        saveProfile();
        updateShopUI();
        updatePreviewKartColor();
        return;
      }
      if (playerProfile.coins < cost) return;
      playerProfile.coins -= cost;
      playerProfile.unlockedParts.push(key);
      if (!playerProfile.equippedParts.includes(key)) {
        playerProfile.equippedParts.push(key);
      }
      saveProfile();
      updateShopUI();
      updatePreviewKartColor();
    });

    pCard.appendChild(pBtn);
    partBox.appendChild(pCard);
  });

  paintBox.innerHTML = '';
  Object.entries(LIVERY_DESIGNS).forEach(([key, cfg]) => {
    const owned = playerProfile.unlockedLiveries.includes(key);
    const active = playerProfile.equippedLivery === key;
    const cost = LIVERY_COSTS[key] || 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'padding: 7px 11px; border-radius: 8px; border: 1px solid #38bdf8; background: #1e293b; color: #f8fafc; font-weight: 700; cursor: pointer; touch-action: manipulation;';
    btn.textContent = active ? `${cfg.name}: EQUIPPED` : owned ? `${cfg.name}: EQUIP` : `${cfg.name} (${cost})`;
    bindTouchSafeButton(btn, () => {
      if (playerProfile.unlockedLiveries.includes(key)) {
        playerProfile.equippedLivery = key;
        saveProfile();
        updateShopUI();
        updatePreviewKartColor();
        return;
      }
      if (playerProfile.coins < cost) return;
      playerProfile.coins -= cost;
      playerProfile.unlockedLiveries.push(key);
      playerProfile.equippedLivery = key;
      saveProfile();
      updateShopUI();
      updatePreviewKartColor();
    });
    paintBox.appendChild(btn);
  });
}

function updateShopUI() {
  ensureSkillAndPaintShopUI();
  hideRemovedBarsAndControls();

  const coinEl = document.getElementById('hud-coins');
  if (coinEl) coinEl.textContent = playerProfile.coins;

  const nameInput = document.getElementById('racer-name-input');
  if (nameInput && !nameInput.value) {
    nameInput.value = playerProfile.name;
  }

  document.querySelectorAll('[data-skin]').forEach(btn => {
    const skinKey = btn.getAttribute('data-skin');
    const owned = playerProfile.unlockedSkins.includes(skinKey);
    const active = playerProfile.equippedSkin === skinKey;
    if (active) {
      btn.textContent = 'EQUIPPED';
    } else if (owned) {
      btn.textContent = 'EQUIP';
    } else {
      btn.textContent = `Buy Color (${SKIN_COSTS[skinKey] || 120})`;
    }
  });
}

loadProfile();
syncMapSelectOptions();
ensureDawnCynelAndMenuUI();

const nameInputEl = document.getElementById('racer-name-input');
if (nameInputEl) {
  nameInputEl.addEventListener('change', e => {
    const trimmed = e.target.value.trim();
    playerProfile.name = trimmed || 'Racer';
    saveProfile();
  });
}

document.querySelectorAll('[data-skin]').forEach(btn => {
  bindTouchSafeButton(btn, () => {
    const skinKey = btn.getAttribute('data-skin');
    if (!KART_SKINS[skinKey]) return;

    if (playerProfile.unlockedSkins.includes(skinKey)) {
      playerProfile.equippedSkin = skinKey;
      saveProfile();
      updateShopUI();
      updatePreviewKartColor();
      return;
    }

    const cost = SKIN_COSTS[skinKey] || 120;
    if (playerProfile.coins < cost) return;
    playerProfile.coins -= cost;
    playerProfile.unlockedSkins.push(skinKey);
    playerProfile.equippedSkin = skinKey;
    saveProfile();
    updateShopUI();
    updatePreviewKartColor();
  });
});

function buildCartoonKart(skinKey, liveryKey = playerProfile.equippedLivery, customParts = playerProfile.equippedParts) {
  const skin = KART_SKINS[skinKey] || KART_SKINS.red;
  const root = new THREE.Group();
  const kartBody = new THREE.Group();
  root.add(kartBody);
  root.userData.kartBody = kartBody;

  const bodyMat = new THREE.MeshStandardMaterial({ color: skin.body, roughness: 0.2, metalness: 0.65 });
  const accentMat = new THREE.MeshStandardMaterial({ color: skin.accent, roughness: 0.25, metalness: 0.5 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.72, metalness: 0.18 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.12, metalness: 0.94 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.38, metalness: 0.72 });
  const headLightMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
  const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xff2a2a });

  const lowerTub = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.34, 3.95), carbonMat);
  lowerTub.position.set(0, 0.52, 0.04);
  kartBody.add(lowerTub);

  const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.32, 3.45), bodyMat);
  upperDeck.position.set(0, 0.78, -0.05);
  kartBody.add(upperDeck);

  [-0.96, 0.96].forEach(xSide => {
    const sidePod = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 2.25), bodyMat);
    sidePod.position.set(xSide, 0.74, -0.12);
    const sideIntake = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.45), carbonMat);
    sideIntake.position.set(xSide + (xSide > 0 ? 0.16 : -0.16), 0.75, 0.85);
    const sideTrim = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 2.15), accentMat);
    sideTrim.position.set(xSide, 0.94, -0.12);
    kartBody.add(sidePod, sideIntake, sideTrim);
  });

  const noseCone = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.28, 1.45), bodyMat);
  noseCone.position.set(0, 0.66, 1.88);
  kartBody.add(noseCone);

  const noseTip = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.18, 0.55), accentMat);
  noseTip.position.set(0, 0.58, 2.48);
  kartBody.add(noseTip);

  const frontSplitter = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.09, 0.78), carbonMat);
  frontSplitter.position.set(0, 0.36, 2.42);
  kartBody.add(frontSplitter);

  [-1.34, 1.34].forEach(xMir => {
    const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.12), chromeMat);
    mirrorArm.position.set(xMir, 1.02, 0.78);
    const mirrorGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.2, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.08, metalness: 0.95 })
    );
    mirrorGlass.position.set(xMir + (xMir > 0 ? 0.14 : -0.14), 1.06, 0.76);
    kartBody.add(mirrorArm, mirrorGlass);
  });

  [-0.64, 0.64].forEach(xPos => {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.14), headLightMat);
    lamp.position.set(xPos, 0.72, 2.52);
    kartBody.add(lamp);
  });

  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.14, 0.12), tailLightMat);
  tailBar.position.set(0, 0.8, -1.96);
  kartBody.add(tailBar);

  const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.1, 0.64), carbonMat);
  wingBlade.position.set(0, 1.52, -1.72);
  wingBlade.rotation.x = 0.14;
  const wingAccent = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.04, 0.18), accentMat);
  wingAccent.position.set(0, 1.58, -1.52);
  kartBody.add(wingBlade, wingAccent);

  [-1.29, 1.29].forEach(xPos => {
    const endPlate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.48, 0.76), bodyMat);
    endPlate.position.set(xPos, 1.46, -1.72);
    kartBody.add(endPlate);
  });

  [-0.72, 0.72].forEach(xPos => {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.72, 0.24), chromeMat);
    pylon.position.set(xPos, 1.14, -1.72);
    kartBody.add(pylon);
  });

  const pipeGeo = new THREE.CylinderGeometry(0.16, 0.22, 0.85, 14);
  pipeGeo.rotateX(Math.PI / 2);
  [-0.52, 0.52].forEach(xPos => {
    const pipe = new THREE.Mesh(pipeGeo, chromeMat);
    pipe.position.set(xPos, 0.64, -2.08);
    kartBody.add(pipe);
  });

  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 18, 18),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.18, metalness: 0.55 })
  );
  helmet.position.set(0, 1.36, -0.18);
  kartBody.add(helmet);

  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.22, 0.36),
    new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.08, metalness: 0.92 })
  );
  visor.position.set(0, 1.39, 0.22);
  kartBody.add(visor);

  const wheelGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.5, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.52, 12);
  rimGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.54, 10);
  hubGeo.rotateZ(Math.PI / 2);

  const wheelPositions = [
    [-1.32, 0.56, 1.36],
    [1.32, 0.56, 1.36],
    [-1.38, 0.56, -1.32],
    [1.38, 0.56, -1.32]
  ];
  wheelPositions.forEach(pos => {
    const tire = new THREE.Mesh(wheelGeo, tireMat);
    tire.position.set(...pos);
    const rim = new THREE.Mesh(rimGeo, chromeMat);
    rim.position.set(...pos);
    const hub = new THREE.Mesh(hubGeo, accentMat);
    hub.position.set(...pos);
    kartBody.add(tire, rim, hub);
  });

  const sparkGeo = new THREE.OctahedronGeometry(0.42, 0);
  const sparkL = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  const sparkR = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
