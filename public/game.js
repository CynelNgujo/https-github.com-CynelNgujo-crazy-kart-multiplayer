






const socket = typeof io === 'function' ? io() : {
  on: () => {},
  emit: () => {}
};

const STORAGE_KEY = 'dawn_cynel_crazy_kart_profile_v5';
const BASE_KART_SPEED = 56;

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
  gt_wing_pro: { name: 'Twin GT Wing', slot: 'wing' },
  aero_fin_twin: { name: 'Shark Fin', slot: 'wing' },
  vortex_spoiler: { name: 'Vortex Blade', slot: 'wing' },
  halo_ring_top: { name: 'Halo Canopy', slot: 'roof' },
  beacon_strobe: { name: 'Strobe Lightbar', slot: 'roof' },
  plasma_core_pod: { name: 'Plasma Reactor', slot: 'roof' },
  bullbar_ram: { name: 'Front Ram Bar', slot: 'bumper' },
  fang_splitter: { name: 'Fang Splitter', slot: 'bumper' },
  laser_grille: { name: 'Pulse Grille', slot: 'bumper' },
  quad_thruster: { name: 'Quad Exhaust', slot: 'exhaust' },
  afterburner_ring: { name: 'Sonic Nozzles', slot: 'exhaust' },
  arc_coil_exhaust: { name: 'Arc Coils', slot: 'exhaust' },
  wide_arch_fender: { name: 'Wide Fenders', slot: 'bodykit' },
  side_blades_aero: { name: 'Side Aero Skirts', slot: 'bodykit' },
  armor_plates_side: { name: 'Side Armor Plates', slot: 'bodykit' },
  chrome_rim_spin: { name: 'Chrome Spinner Rims', slot: 'wheels' },
  gold_spoke_rims: { name: 'Gold Spoke Rims', slot: 'wheels' },
  neon_tire_ring: { name: 'Neon Rim Rings', slot: 'wheels' },
  pilot_visor_gold: { name: 'Gold Visor', slot: 'helmet' },
  pilot_horns_helm: { name: 'Horned Helmet', slot: 'helmet' }
};

const SKILL_POOL_ITEMS = {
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

let windAnimatedTrees = [];
let ambientSceneryMotes = [];
let seaFishList = [];
let seaWhalesList = [];
let billboardMeshes = [];
let waterMeshRef = null;
let cameraMode = 0;

// 'bots' = Play With Bots (separate room, AI bots, no online socket room needed)
// 'online' = Play Online (separate room, invited players only, no bots)
let playMode = 'bots';
let isBotSession = true;
let autoGasActive = false;
let onlinePlayersCount = 1;
let openMicEnabled = false;
let micStreamRef = null;
let worldChatMessages = [];

// Dawn Cynel Crazy Kart: responsive layout and device-aware rendering safeguards.
function applyGameResponsiveFixes() {
  if (document.getElementById('dawn-game-responsive-fixes')) return;
  const style = document.createElement('style');
  style.id = 'dawn-game-responsive-fixes';
  style.textContent = `
    #race-screen { position: relative; isolation: isolate; overflow: hidden; width: 100%; max-width: 100%; }
    #game-canvas-container { position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden; z-index: 0; }
    #game-canvas-container canvas { display:block; width:100% !important; height:100% !important; max-width:100%; touch-action:none; }
    #race-screen #game-canvas-container { z-index: 0; }
    #race-screen #touch-controls-layer, #race-screen #hamburger-menu-wrapper, #race-screen #left-rear-mirror, #race-screen #skill-impact-cam { z-index: 30; }
    #hud-hp-bar, #hud-hp-val, #hud-health, #hud-health-bar, .health-bar, .hp-bar, .health-meter, .hud-health, [data-hud="health"], [data-hud="hp"] { display:none !important; }
    #dawn-cynel-info-card { width:calc(100% - 24px); box-sizing:border-box; overflow:hidden; }
    #dawn-cynel-info-card > div:first-child { overflow-wrap:anywhere; word-break:normal; line-height:1.25; }
    #world-chat-drawer, #world-chat-drawer * { box-sizing:border-box; min-width:0; }
    #world-chat-drawer { width:min(340px, calc(100vw - 24px)) !important; max-width:calc(100vw - 24px) !important; }
    #world-chat-drawer > div:last-child { display:flex; width:100%; gap:6px; align-items:stretch; }
    #world-chat-input { flex:1 1 0; width:0; min-width:0; max-width:100%; }
    #btn-send-chat { flex:0 0 auto; min-width:54px; padding-left:9px !important; padding-right:9px !important; }
    #joy-btn-left, #joy-btn-right { min-width:58px !important; min-height:58px !important; width:58px !important; height:58px !important; font-size:24px !important; touch-action:none; }
    @media (max-width: 700px) {
      #race-screen { min-height:100svh; height:100svh; }
      #game-canvas-container { height:100svh; }
      #dawn-cynel-info-card { max-width:calc(100% - 16px); padding:10px 12px !important; }
      #dawn-cynel-info-card > div:first-child { font-size:clamp(12px, 3.5vw, 14px) !important; }
      #world-chat-drawer { left:12px !important; right:12px !important; bottom:12px !important; width:auto !important; max-width:none !important; }
      #world-chat-messages { max-height:30svh; }
      #skill-impact-cam { width:120px !important; height:70px !important; }
      #skill-impact-cam #skill-impact-cam-canvas { width:120px !important; height:70px !important; }
      #left-rear-mirror { width:120px !important; height:70px !important; }
      #left-rear-mirror #left-rear-mirror-canvas { width:120px !important; height:70px !important; }
      #hamburger-menu-wrapper { right:8px !important; top:8px !important; }
      #race-screen { overflow:hidden; }
      #race-screen #touch-controls-layer { position:absolute; left:0; right:0; bottom:max(10px, env(safe-area-inset-bottom)); width:100%; max-width:100%; box-sizing:border-box; }
      #race-screen #minimap-wrapper, #race-screen #minimap-container { max-width:34vw; }
      #race-screen #left-rear-mirror, #race-screen #skill-impact-cam { max-width:42vw; }
      #race-screen button { touch-action:manipulation; }
    }
  `;
  document.head.appendChild(style);
}

let worldChatUnreadCount = 0;
let lastWorldInviteAt = 0;
let mobileFrameCounter = 0;
function updateWorldChatNotification() {
  const buttons = [document.getElementById('btn-open-chat'), document.getElementById('btn-race-chat-toggle')].filter(Boolean);
  buttons.forEach(btn => {
    const base = btn.id === 'btn-open-chat' ? '💬 Chat & Invites' : '💬 Chat';
    btn.textContent = worldChatUnreadCount > 0 ? `${base} (${worldChatUnreadCount > 9 ? '9+' : worldChatUnreadCount})` : base;
    btn.style.boxShadow = worldChatUnreadCount > 0 ? '0 0 0 2px #facc15, 0 0 14px rgba(250,204,21,.75)' : '';
  });
}
function notifyIncomingWorldChat(sender, message) {
  const drawer = document.getElementById('world-chat-drawer');
  const isOpen = drawer && drawer.style.display !== 'none';
  if (isOpen) return;
  worldChatUnreadCount = Math.min(99, worldChatUnreadCount + 1);
  updateWorldChatNotification();
  try { playSoundCue('hit'); } catch (_) {}
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
    try { new Notification('Dawn Cynel Crazy Kart', { body: `${sender || 'A racer'}: ${String(message || '').slice(0, 100)}` }); } catch (_) {}
  }
}
function toggleWorldChatDrawer() {
  const drawer = document.getElementById('world-chat-drawer');
  if (!drawer) return;
  const willOpen = drawer.style.display === 'none' || !drawer.style.display;
  drawer.style.display = willOpen ? 'block' : 'none';
  if (willOpen) { worldChatUnreadCount = 0; updateWorldChatNotification(); }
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
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 20;
  ctx.strokeRect(20, 20, 984, 472);

  ctx.fillStyle = accentHex;
  ctx.fillRect(56, 56, 912, 36);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 60px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 280);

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

    const leftPost = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 16, 8), postMat);
    leftPost.position.set(-8.2, 8, 0);
    const rightPost = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 16, 8), postMat);
    rightPost.position.set(8.2, 8, 0);

    const backBoard = new THREE.Mesh(new THREE.BoxGeometry(23.2, 11.6, 0.8), frameMat);
    backBoard.position.set(0, 15.5, 0);

    const faceMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(22.2, 10.8), faceMat);
    frontFace.position.set(0, 15.5, 0.43);

    const backFace = new THREE.Mesh(new THREE.PlaneGeometry(22.2, 10.8), faceMat);
    backFace.rotation.y = Math.PI;
    backFace.position.set(0, 15.5, -0.43);

    group.add(leftPost, rightPost, backBoard, frontFace, backFace);
    group.lookAt(s.point.x, by + 15.5, s.point.z);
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
    '#hud-coins',
    '#hud-session-coins',
    '#coins-earned-summary',
    '#builtin-weapon-selector',
    '#builtin-skill-buttons-bar'
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      const box = el.closest('.stat-bar, .hud-bar, .bar-row, .meter-box, .coin-box, .hud-coins') || el;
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
        txt.includes('Refreshable Turbo') ||
        txt.includes('Coins') ||
        txt.includes('COINS')
      ) {
        const row = el.closest('.turbo-box, .hud-turbo, .coin-box, div, li, p, tr') || el;
        row.style.display = 'none';
      }
    }
  });
}

function bindDualPress(el, handler) {
  if (!el || el.dataset.dualBound === '1') return;
  el.dataset.dualBound = '1';
  el.style.touchAction = 'manipulation';
  el.style.cursor = 'pointer';

  let lastFiredAt = 0;
  const trigger = e => {
    if (e && e.cancelable) e.preventDefault();
    const now = Date.now();
    if (now - lastFiredAt < 140) return;
    lastFiredAt = now;
    handler(e);
  };

  el.addEventListener('pointerdown', trigger, { passive: false });
  el.addEventListener('click', trigger);
}

function updateOnlinePlayerCountDisplay() {
  const countEls = document.querySelectorAll('#online-player-count, .online-player-count');
  countEls.forEach(el => {
    el.textContent = `${onlinePlayersCount} Online`;
  });
}

function updateAutoGasButtonVisual() {
  const gasBtn = document.getElementById('touch-gas');
  if (!gasBtn) return;
  gasBtn.classList.toggle('is-pressed', autoGasActive);
  gasBtn.dataset.autoGas = autoGasActive ? '1' : '0';
  if (!gasBtn.dataset.origLabel) {
    gasBtn.dataset.origLabel = (gasBtn.textContent || 'GAS').trim();
  }
  if (autoGasActive) {
    gasBtn.setAttribute('aria-pressed', 'true');
    gasBtn.style.outline = '2px solid #4ade80';
  } else {
    gasBtn.setAttribute('aria-pressed', 'false');
    gasBtn.style.outline = '';
  }
}

async function toggleOpenMic() {
  if (!openMicEnabled) {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        micStreamRef = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      }
      openMicEnabled = true;
    } catch (_) {
      openMicEnabled = true;
    }
  } else {
    if (micStreamRef) {
      micStreamRef.getTracks().forEach(track => track.stop());
      micStreamRef = null;
    }
    openMicEnabled = false;
  }

  if (!isBotSession) {
    socket.emit('micStatus', { enabled: openMicEnabled, name: getActiveRacerName() });
  }
  updateMicButtonVisual();
}

function updateMicButtonVisual() {
  const btn = document.getElementById('btn-open-mic');
  if (!btn) return;
  btn.textContent = openMicEnabled ? '🎤 Open Mic: ON' : '🎤 Open Mic: OFF';
  btn.style.background = openMicEnabled ? '#16a34a' : '#334155';
  btn.style.color = '#ffffff';
}

function joinRoomByCodeDirect(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return;
  setPlayMode('online');
  const input = document.getElementById('room-code-input');
  if (input) input.value = code;
  ensureAudioContext();
  socket.emit('joinRoom', { roomCode: code, playerData: getPlayerPayload() });
}

function extractInviteCodeFromText(text) {
  const raw = String(text || '').trim();
  if (!raw) return null;
  const contextual = raw.match(/(?:room\s*code|join(?:\s+my)?\s+game|invite(?:\s+code)?)\s*[:#-]?\s*([A-Z0-9]{4,10})/i);
  const standalone = raw.match(/^(?=.*\d)([A-Z0-9]{4,10})$/i);
  const match = contextual || standalone;
  if (!match) return null;
  const candidate = match[1].toUpperCase();
  if (['ONLINE', 'ROOM', 'CODE', 'JOIN', 'INVITE', 'HELLO', 'THANKS'].includes(candidate)) return null;
  return candidate;
}

function renderWorldChatMessages() {
  const listEl = document.getElementById('world-chat-messages');
  if (!listEl) return;
  listEl.innerHTML = '';

  worldChatMessages.forEach(msg => {
    const row = document.createElement('div');
    row.style.cssText = `
      padding: 6px 8px;
      margin-bottom: 6px;
      border-radius: 7px;
      background: rgba(30, 41, 59, 0.9);
      border: 1px solid #334155;
      font-size: 11.5px;
      color: #f8fafc;
      word-break: break-word;
    `;

    const sender = document.createElement('span');
    sender.style.cssText = 'font-weight:800; color:#38bdf8; margin-right:6px;';
    sender.textContent = `${msg.sender}:`;

    const body = document.createElement('span');
    body.textContent = msg.text;

    row.appendChild(sender);
    row.appendChild(body);

    const inviteCode = msg.inviteCode || extractInviteCodeFromText(msg.text);
    if (inviteCode) {
      const joinBtn = document.createElement('button');
      joinBtn.type = 'button';
      joinBtn.textContent = `JOIN MY GAME (${inviteCode})`;
      joinBtn.style.cssText = `
        display: inline-block;
        margin-top: 5px;
        padding: 4px 8px;
        border-radius: 6px;
        border: none;
        background: #16a34a;
        color: #ffffff;
        font-weight: 800;
        font-size: 11px;
        cursor: pointer;
        touch-action: manipulation;
      `;
      joinBtn.addEventListener('click', () => {
        joinRoomByCodeDirect(inviteCode);
      });
      row.appendChild(document.createElement('br'));
      row.appendChild(joinBtn);
    }

    listEl.appendChild(row);
  });

  listEl.scrollTop = listEl.scrollHeight;
}

function pushWorldChatMessage(sender, text, inviteCode = null) {
  const cleanText = String(text || '').trim();
  if (!cleanText) return;
  worldChatMessages.push({
    sender: String(sender || 'Racer').trim() || 'Racer',
    text: cleanText,
    inviteCode: inviteCode || extractInviteCodeFromText(cleanText)
  });
  if (worldChatMessages.length > 50) {
    worldChatMessages.shift();
  }
  renderWorldChatMessages();
}

function sendWorldChatMessage() {
  const input = document.getElementById('world-chat-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  const senderName = getActiveRacerName();
  const detectedCode = extractInviteCodeFromText(text);
  const looksLikeInvite = Boolean(detectedCode) || /\b(invite|join my game|room code)\b/i.test(text);
  const now = Date.now();
  if (looksLikeInvite && now - lastWorldInviteAt < 5000) {
    const remaining = Math.ceil((5000 - (now - lastWorldInviteAt)) / 1000);
    const status = document.getElementById('world-chat-input');
    if (status) { status.placeholder = `Please wait ${remaining}s before another invite`; setTimeout(() => { if (status.isConnected) status.placeholder = 'Chat or paste room code...'; }, 1600); }
    return;
  }
  if (looksLikeInvite) lastWorldInviteAt = now;
  pushWorldChatMessage(senderName, text, detectedCode);

  socket.emit('worldChat', {
    sender: senderName,
    text,
    inviteCode: detectedCode
  });

  input.value = '';
}

function ensureChatAndMicUI() {
  applyGameResponsiveFixes();
  const homeScreen = document.getElementById('homepage-screen');
  if (homeScreen && !document.getElementById('lobby-social-bar')) {
    const bar = document.createElement('div');
    bar.id = 'lobby-social-bar';
    bar.style.cssText = `
      position: relative;
      z-index: 25;
      margin: 10px auto;
      max-width: 540px;
      padding: 10px 12px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.92);
      border: 1.5px solid #38bdf8;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      touch-action: manipulation;
    `;
    bar.innerHTML = `
      <span id="online-player-count" style="font-size:12.5px; font-weight:800; color:#4ade80;">1 Online</span>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button id="btn-open-mic" type="button" style="padding:7px 11px; border-radius:8px; border:none; background:#334155; color:#fff; font-weight:800; font-size:12px; cursor:pointer; touch-action:manipulation;">🎤 Open Mic: OFF</button>
        <button id="btn-open-chat" type="button" style="padding:7px 11px; border-radius:8px; border:none; background:#0284c7; color:#fff; font-weight:800; font-size:12px; cursor:pointer; touch-action:manipulation;">💬 Chat &amp; Invites</button>
      </div>
    `;
    homeScreen.insertBefore(bar, homeScreen.firstChild);

    bindDualPress(document.getElementById('btn-open-mic'), () => {
      toggleOpenMic();
    });

    document.getElementById('btn-open-chat')?.addEventListener('click', e => {
      e.preventDefault();
      toggleWorldChatDrawer();
    });
  }

  if (!document.getElementById('world-chat-drawer')) {
    const drawer = document.createElement('div');
    drawer.id = 'world-chat-drawer';
    drawer.style.cssText = `
      display: none;
      position: fixed;
      box-sizing: border-box;
      bottom: 16px;
      left: 16px;
      width: min(340px, calc(100vw - 24px));
      max-width: calc(100vw - 24px);
      z-index: 98;
      background: rgba(15, 23, 42, 0.97);
      border: 2px solid #38bdf8;
      border-radius: 12px;
      padding: 10px;
      color: #f8fafc;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65);
      touch-action: manipulation;
    `;
    drawer.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="font-size:12px; font-weight:800; color:#38bdf8;">💬 World Chat &amp; Room Codes</span>
        <button id="btn-close-chat" type="button" style="border:none; background:#334155; color:#fff; border-radius:6px; padding:2px 7px; font-weight:800; cursor:pointer; touch-action:manipulation;">✕</button>
      </div>
      <div id="world-chat-messages" style="height:145px; overflow-y:auto; margin-bottom:8px; padding-right:2px;"></div>
      <div style="display:flex; gap:6px; width:100%; min-width:0; box-sizing:border-box; align-items:stretch;">
        <input id="world-chat-input" type="text" placeholder="Chat or paste room code..." style="box-sizing:border-box; flex:1 1 0; width:0; min-width:0; max-width:100%; padding:7px 9px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff; font-size:12px;" />
        <button id="btn-send-chat" type="button" style="box-sizing:border-box; flex:0 0 auto; min-width:54px; padding:7px 9px; border-radius:8px; border:none; background:#16a34a; color:#fff; font-weight:800; font-size:12px; cursor:pointer; touch-action:manipulation;">Send</button>
      </div>
    `;
    document.body.appendChild(drawer);

    document.getElementById('btn-close-chat')?.addEventListener('click', e => {
      e.preventDefault();
      drawer.style.display = 'none';
    });

    document.getElementById('btn-send-chat')?.addEventListener('click', e => {
      e.preventDefault();
      sendWorldChatMessage();
    });

    document.getElementById('world-chat-input')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendWorldChatMessage();
      }
    });
  }

  updateOnlinePlayerCountDisplay();
  updateMicButtonVisual();
  updateWorldChatNotification();
  renderWorldChatMessages();
}

function updateModeRoomsUI() {
  const botsBtn = document.getElementById('btn-play-offline');
  const onlineBtn = document.getElementById('btn-play-online');
  const botsRoomView = document.getElementById('bots-room-view');
  const onlineSection = document.getElementById('online-mode-section');
  const statusTag = document.getElementById('mode-status-tag');

  const isBots = playMode === 'bots';
  isBotSession = isBots;

  if (botsBtn) {
    botsBtn.classList.toggle('active', isBots);
    botsBtn.setAttribute('aria-pressed', String(isBots));
  }
  if (onlineBtn) {
    onlineBtn.classList.toggle('active', !isBots);
    onlineBtn.setAttribute('aria-pressed', String(!isBots));
  }

  if (botsRoomView) {
    botsRoomView.classList.toggle('hidden', !isBots);
  }
  if (onlineSection) {
    onlineSection.classList.toggle('hidden', isBots);
  }

  if (statusTag) {
    statusTag.textContent = isBots ? 'PLAY WITH BOTS ROOM' : 'ONLINE ROOM (NO BOTS)';
  }

  const botsList = document.getElementById('bots-player-list');
  if (botsList) {
    const pName = getActiveRacerName();
    botsList.innerHTML = `
      <li><span>🏎️ ${pName} (Host)</span><span style="color:#4ade80">READY</span></li>
      <li><span>🤖 BOT Viper</span><span style="color:#38bdf8">AI BOT</span></li>
      <li><span>🤖 BOT Blaze</span><span style="color:#38bdf8">AI BOT</span></li>
      <li><span>🤖 BOT Surge</span><span style="color:#38bdf8">AI BOT</span></li>
    `;
  }
}

function setPlayMode(mode) {
  playMode = mode === 'online' ? 'online' : 'bots';
  isBotSession = playMode === 'bots';
  ensureAudioContext();
  const errEl = document.getElementById('lobby-error');
  if (errEl) errEl.textContent = '';
  updateModeRoomsUI();
}

function startBotRoomRace() {
  ensureAudioContext();
  playMode = 'bots';
  isBotSession = true;
  updateModeRoomsUI();

  const payload = getPlayerPayload();
  const botRoom = {
    roomCode: 'BOTS-ROOM',
    mode: 'bots',
    players: {
      [myPlayerId || 'bot_host_player']: {
        id: myPlayerId || 'bot_host_player',
        name: payload.name,
        skin: payload.skin,
        livery: payload.livery,
        parts: payload.parts,
        ready: true
      }
    }
  };

  document.getElementById('homepage-screen')?.classList.add('hidden');
  document.getElementById('race-screen')?.classList.remove('hidden');
  startRaceWorld(botRoom);
}

function ensureDawnCynelAndMenuUI() {
  const homeScreen = document.getElementById('homepage-screen');
  if (homeScreen && !document.getElementById('dawn-cynel-info-card')) {
    const card = document.createElement('div');
    card.id = 'dawn-cynel-info-card';
    card.style.cssText = `
      margin: 12px auto;
      max-width: 540px;
      padding: 11px 15px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.88);
      border: 1.5px solid #38bdf8;
      color: #f8fafc;
      text-align: center;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    `;
    card.innerHTML = `
      <div style="font-weight: 800; font-size: 14.5px; color: #38bdf8; margin-bottom: 3px;">
        Dawn Cynel Crazy Kart — Bots &amp; Online Rooms
      </div>
      <div style="font-size: 12px; color: #e2e8f0; line-height: 1.4;">
        Set your name, customize parts and paint for free, and choose <strong>Play with Bots</strong> or <strong>Play Online</strong>.
      </div>
    `;
    homeScreen.appendChild(card);
  }

  const raceScreen = document.getElementById('race-screen');
  if (raceScreen && !document.getElementById('hamburger-menu-wrapper')) {
    const wrapper = document.createElement('div');
    wrapper.id = 'hamburger-menu-wrapper';
    wrapper.style.cssText = `
      position: fixed;
      top: 12px;
      right: 14px;
      z-index: 95;
      touch-action: manipulation;
    `;

    wrapper.innerHTML = `
      <div style="display:flex; gap:6px; justify-content:flex-end;">
        <button id="btn-race-chat-toggle" type="button" style="
          background: rgba(2, 132, 199, 0.94);
          color: #ffffff;
          border: 2px solid #7dd3fc;
          border-radius: 10px;
          padding: 7px 11px;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          touch-action: manipulation;
        ">💬 Chat</button>
        <button id="btn-hamburger-toggle" type="button" style="
          background: rgba(15, 23, 42, 0.94);
          color: #f8fafc;
          border: 2px solid #38bdf8;
          border-radius: 10px;
          padding: 7px 12px;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          touch-action: manipulation;
        ">☰ Menu</button>
      </div>
      <div id="hamburger-menu-drawer" style="
        display: none;
        margin-top: 8px;
        width: 244px;
        background: rgba(15, 23, 42, 0.97);
        border: 2px solid #38bdf8;
        border-radius: 12px;
        padding: 12px;
        color: #f8fafc;
        box-shadow: 0 12px 28px rgba(0,0,0,0.6);
        touch-action: manipulation;
      ">
        <div style="font-size: 12px; font-weight: 800; color: #38bdf8; margin-bottom: 6px;">
          🔊 Sound Volume: <span id="menu-sound-val">75%</span>
        </div>
        <div style="display: flex; gap: 6px; margin-bottom: 10px;">
          <button id="btn-sound-down" type="button" style="flex:1; padding:6px; border-radius:6px; border:none; background:#334155; color:#fff; font-weight:700; cursor:pointer; touch-action:manipulation;">Lower (-)</button>
          <button id="btn-sound-up" type="button" style="flex:1; padding:6px; border-radius:6px; border:none; background:#0284c7; color:#fff; font-weight:700; cursor:pointer; touch-action:manipulation;">Higher (+)</button>
        </div>

        <div style="font-size: 12px; font-weight: 800; color: #facc15; margin-bottom: 4px;">
          ☀️ Brightness: <span id="menu-bright-val">100%</span>
        </div>
        <input id="menu-brightness-slider" type="range" min="0.55" max="1.45" step="0.05" value="1.0" style="width:100%; margin-bottom: 10px; cursor:pointer;" />

        <button id="btn-menu-mic-toggle" type="button" style="
          width: 100%;
          padding: 8px 10px;
          margin-bottom: 8px;
          border-radius: 8px;
          border: 1px solid #38bdf8;
          background: #1e293b;
          color: #e0f2fe;
          font-weight: 800;
          font-size: 12px;
          cursor: pointer;
          touch-action: manipulation;
        ">🎤 Open Mic: OFF</button>

        <button id="btn-menu-cam-toggle" type="button" style="
          width: 100%;
          padding: 8px 10px;
          margin-bottom: 8px;
          border-radius: 8px;
          border: 1px solid #38bdf8;
          background: #1e293b;
          color: #e0f2fe;
          font-weight: 800;
          font-size: 12px;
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

    document.getElementById('btn-race-chat-toggle')?.addEventListener('click', e => {
      e.preventDefault();
      toggleWorldChatDrawer();
    });

    const toggleBtn = document.getElementById('btn-hamburger-toggle');
    const drawer = document.getElementById('hamburger-menu-drawer');
    bindDualPress(toggleBtn, () => {
      if (!drawer) return;
      drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
    });

    bindDualPress(document.getElementById('btn-sound-down'), () => {
      soundVolume = Math.max(0, Number((soundVolume - 0.15).toFixed(2)));
      const lbl = document.getElementById('menu-sound-val');
      if (lbl) lbl.textContent = `${Math.round(soundVolume * 100)}%`;
      applyVisualAndAudioSettings();
      playSoundCue('boost');
    });

    bindDualPress(document.getElementById('btn-sound-up'), () => {
      soundVolume = Math.min(1, Number((soundVolume + 0.15).toFixed(2)));
      const lbl = document.getElementById('menu-sound-val');
      if (lbl) lbl.textContent = `${Math.round(soundVolume * 100)}%`;
      applyVisualAndAudioSettings();
      playSoundCue('boost');
    });

    document.getElementById('menu-brightness-slider')?.addEventListener('input', e => {
      brightnessLevel = parseFloat(e.target.value) || 1.0;
      const lbl = document.getElementById('menu-bright-val');
      if (lbl) lbl.textContent = `${Math.round(brightnessLevel * 100)}%`;
      applyVisualAndAudioSettings();
    });

    bindDualPress(document.getElementById('btn-menu-mic-toggle'), async () => {
      await toggleOpenMic();
      const mBtn = document.getElementById('btn-menu-mic-toggle');
      if (mBtn) mBtn.textContent = openMicEnabled ? '🎤 Open Mic: ON' : '🎤 Open Mic: OFF';
    });

    bindDualPress(document.getElementById('btn-menu-cam-toggle'), () => {
      cameraMode = (cameraMode + 1) % 3;
    });

    bindDualPress(document.getElementById('btn-menu-leave-game'), () => {
      if (drawer) drawer.style.display = 'none';
      leaveRaceToHomepageCleanly();
    });
  }

  hideRemovedBarsAndControls();
}

function leaveRaceToHomepageCleanly() {
  raceActive = false;
  kartDestroyed = false;
  autoGasActive = false;
  updateAutoGasButtonVisual();
  impactCamObj = null;
  impactCamWaitingForHit = false;
  impactCamMaxTimer = 0;
  updateEngineSound(0, false, false);

  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }

  if (currentRoomCode && !isBotSession) {
    socket.emit('leaveRoom', { roomCode: currentRoomCode });
  }
  currentRoomCode = null;

  document.getElementById('skill-impact-cam')?.classList.add('hidden');
  document.getElementById('destroyed-revive-banner')?.classList.add('hidden');
  document.getElementById('results-modal')?.classList.add('hidden');
  document.getElementById('quit-confirm-modal')?.classList.add('hidden');
  document.getElementById('race-screen')?.classList.add('hidden');
  document.getElementById('homepage-screen')?.classList.remove('hidden');

  document.getElementById('lobby-room-view')?.classList.add('hidden');
  document.getElementById('lobby-join-controls')?.classList.remove('hidden');
  const errEl = document.getElementById('lobby-error');
  if (errEl) errEl.textContent = '';

  const readyBtn = document.getElementById('btn-ready');
  if (readyBtn) {
    readyBtn.textContent = 'READY TO RACE!';
    readyBtn.classList.remove('is-ready');
  }

  updateModeRoomsUI();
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
  equippedSkin: 'red',
  equippedLivery: 'classic',
  equippedParts: ['gt_wing_pro']
};

function getActiveRacerName() {
  const inputVal = document.getElementById('racer-name-input')?.value?.trim();
  if (inputVal) {
    playerProfile.name = inputVal;
  }
  return (playerProfile.name || 'Racer').trim() || 'Racer';
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    playerProfile = {
      name: typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name.trim() : 'Racer',
      equippedSkin: KART_SKINS[parsed.equippedSkin] ? parsed.equippedSkin : 'red',
      equippedLivery: LIVERY_DESIGNS[parsed.equippedLivery] ? parsed.equippedLivery : 'classic',
      equippedParts: Array.isArray(parsed.equippedParts)
        ? parsed.equippedParts.filter(k => CAR_CUSTOM_PARTS[k])
        : ['gt_wing_pro']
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

  // Hide any legacy skill shop tab/panel
  document.querySelectorAll('.shop-tab-btn, [data-tab]').forEach((btn, idx) => {
    const labelTxt = (btn.textContent || '').toLowerCase();
    if (labelTxt.includes('skill') || idx >= 2) {
      btn.style.display = 'none';
    } else if (idx === 0) {
      btn.textContent = '🔧 Part Shop (Free)';
      btn.setAttribute('data-shop-mode', 'parts');
    } else if (idx === 1) {
      btn.textContent = '🎨 Paint Shop (Free)';
      btn.setAttribute('data-shop-mode', 'paint');
    }
  });

  document.querySelectorAll('#skill-shop, .skill-shop, [data-skill-shop], [data-upgrade], [data-item], .upgrade-item, .start-item').forEach(el => {
    const row = el.closest('.shop-item, .upgrade-row, li, button') || el;
    row.style.display = 'none';
  });

  let partBox = document.getElementById('custom-part-shop-list');
  if (!partBox) {
    partBox = document.createElement('div');
    partBox.id = 'custom-part-shop-list';
    partBox.style.cssText = 'position:relative; z-index:6; margin-top: 10px; display: grid; grid-template-columns: repeat(auto-fill, minmax(205px, 1fr)); gap: 8px;';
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
    partBox.style.display = mode === 'parts' ? 'grid' : 'none';
    paintBox.style.display = mode === 'paint' ? 'flex' : 'none';
    document.querySelectorAll('[data-shop-mode]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-shop-mode') === mode);
    });
  };

  document.querySelectorAll('[data-shop-mode="parts"]').forEach(b => {
    b.onclick = () => switchMode('parts');
  });
  document.querySelectorAll('[data-shop-mode="paint"]').forEach(b => {
    b.onclick = () => switchMode('paint');
  });

  partBox.innerHTML = '';
  Object.entries(CAR_CUSTOM_PARTS).forEach(([key, part]) => {
    const active = playerProfile.equippedParts.includes(key);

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
        <div style="font-size:10.5px; color:#94a3b8;">Slot: ${part.slot.toUpperCase()} • FREE</div>
      </div>
    `;

    const pBtn = document.createElement('button');
    pBtn.type = 'button';
    pBtn.style.cssText = `
      padding: 6px 10px;
      border-radius: 7px;
      border: none;
      font-weight: 800;
      font-size: 11px;
      cursor: pointer;
      background: ${active ? '#16a34a' : '#0284c7'};
      color: #ffffff;
    `;
    pBtn.textContent = active ? 'ON (FREE)' : 'EQUIP FREE';

    pBtn.addEventListener('click', () => {
      if (playerProfile.equippedParts.includes(key)) {
        playerProfile.equippedParts = playerProfile.equippedParts.filter(item => item !== key);
      } else {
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
  const colorHeading = document.createElement('div');
  colorHeading.style.cssText = 'flex:1 0 100%; color:#f8fafc; font-size:12px; font-weight:900; margin:4px 0 2px;';
  colorHeading.textContent = 'KART BODY COLORS';
  paintBox.appendChild(colorHeading);
  Object.entries(KART_SKINS).forEach(([key, cfg]) => {
    const active = playerProfile.equippedSkin === key;
    const colorBtn = document.createElement('button');
    colorBtn.type = 'button';
    colorBtn.style.cssText = `padding:8px 10px; border-radius:8px; border:2px solid ${active ? '#4ade80' : '#64748b'}; background:#1e293b; color:#fff; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:7px;`;
    const swatch = document.createElement('span');
    swatch.style.cssText = `display:inline-block; width:16px; height:16px; border-radius:50%; background:#${cfg.body.toString(16).padStart(6,'0')}; border:1px solid rgba(255,255,255,.7);`;
    colorBtn.appendChild(swatch);
    colorBtn.appendChild(document.createTextNode(active ? `${cfg.name} ✓` : cfg.name));
    colorBtn.addEventListener('click', () => {
      playerProfile.equippedSkin = key;
      saveProfile();
      updateShopUI();
      updatePreviewKartColor();
    });
    paintBox.appendChild(colorBtn);
  });
  const liveryHeading = document.createElement('div');
  liveryHeading.style.cssText = 'flex:1 0 100%; color:#f8fafc; font-size:12px; font-weight:900; margin:8px 0 2px;';
  liveryHeading.textContent = 'KART LIVERY DESIGNS';
  paintBox.appendChild(liveryHeading);
  Object.entries(LIVERY_DESIGNS).forEach(([key, cfg]) => {
    const active = playerProfile.equippedLivery === key;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = `padding: 7px 11px; border-radius: 8px; border: 1px solid ${active ? '#4ade80' : '#38bdf8'}; background: ${active ? '#14532d' : '#1e293b'}; color: #f8fafc; font-weight: 700; cursor: pointer;`;
    btn.textContent = active ? `${cfg.name} (ACTIVE)` : `${cfg.name} (FREE)`;
    btn.addEventListener('click', () => {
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

  const nameInput = document.getElementById('racer-name-input');
  if (nameInput && !nameInput.value) {
    nameInput.value = playerProfile.name;
  }

  document.querySelectorAll('[data-skin]').forEach(btn => {
    const skinKey = btn.getAttribute('data-skin');
    const active = playerProfile.equippedSkin === skinKey;
    btn.textContent = active ? 'EQUIPPED (FREE)' : 'EQUIP FREE';
  });
}

loadProfile();
syncMapSelectOptions();
ensureChatAndMicUI();
ensureDawnCynelAndMenuUI();

const nameInputEl = document.getElementById('racer-name-input');
if (nameInputEl) {
  nameInputEl.value = playerProfile.name;
  nameInputEl.addEventListener('input', e => {
    playerProfile.name = e.target.value;
    saveProfile();
    updateModeRoomsUI();
  });
  nameInputEl.addEventListener('change', e => {
    const trimmed = e.target.value.trim();
    playerProfile.name = trimmed || 'Racer';
    e.target.value = playerProfile.name;
    saveProfile();
    updateModeRoomsUI();
  });
}

document.querySelectorAll('[data-skin]').forEach(btn => {
  btn.addEventListener('click', () => {
    const skinKey = btn.getAttribute('data-skin');
    if (!KART_SKINS[skinKey]) return;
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
  sparkL.position.set(-1.38, 0.45, -1.58);
  sparkR.position.set(1.38, 0.45, -1.58);
  sparkL.visible = false;
  sparkR.visible = false;
  kartBody.add(sparkL, sparkR);
  root.userData.sparks = [sparkL, sparkR];

  const shieldMesh = new THREE.Mesh(
    new THREE.SphereGeometry(2.75, 14, 14),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.34, wireframe: true })
  );
  shieldMesh.position.y = 1.05;
  shieldMesh.visible = false;
  root.add(shieldMesh);
  root.userData.shieldMesh = shieldMesh;

  const ufoBeamMesh = new THREE.Mesh(
    new THREE.ConeGeometry(2.6, 9.5, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.32, side: THREE.DoubleSide })
  );
  ufoBeamMesh.position.set(0, 5.2, 0);
  ufoBeamMesh.visible = false;
  root.add(ufoBeamMesh);
  root.userData.ufoBeamMesh = ufoBeamMesh;

  const angelGroup = new THREE.Group();
  angelGroup.position.set(0, 4.6, 0);
  angelGroup.visible = false;

  const auraLight = new THREE.Mesh(
    new THREE.SphereGeometry(2.4, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.28 })
  );
  auraLight.position.y = 1.3;

  const robe = new THREE.Mesh(
    new THREE.ConeGeometry(0.95, 2.1, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef08a, emissiveIntensity: 0.65 })
  );
  robe.position.y = 0.8;

  const angelHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xffedd5, emissive: 0xfef08a, emissiveIntensity: 0.3 })
  );
  angelHead.position.y = 2.15;

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.09, 10, 18),
    new THREE.MeshBasicMaterial({ color: 0xfacc15 })
  );
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 2.8;

  const wingGeo = new THREE.BoxGeometry(2.4, 0.78, 0.14);
  const wingMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfacc15, emissiveIntensity: 0.45 });
  const aWingL = new THREE.Mesh(wingGeo, wingMat);
  aWingL.position.set(-1.35, 1.4, -0.2);
  aWingL.rotation.z = 0.25;
  const aWingR = new THREE.Mesh(wingGeo, wingMat);
  aWingR.position.set(1.35, 1.4, -0.2);
  aWingR.rotation.z = -0.25;

  angelGroup.add(auraLight, robe, angelHead, halo, aWingL, aWingR);
  root.add(angelGroup);
  root.userData.angel = angelGroup;

  applyLiveryDesignToKart(kartBody, liveryKey, skin.accent);
  applyCustomPartsToKart(kartBody, customParts, skin.accent);

  kartBody.traverse(obj => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return root;
}

function createThemeProp(type, scale = 1) {
  const g = new THREE.Group();

  if (type === 'asteroid') {
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(3.2, 1),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.82, metalness: 0.35 })
    );
    rock.position.y = 3.2;
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.3, 0),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5, roughness: 0.2 })
    );
    crystal.position.set(1.6, 5.4, 0.6);
    g.add(rock, crystal);
  } else if (type === 'cactus') {
    const mat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.72 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.05, 6.2, 10), mat);
    stem.position.y = 3.1;
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 2.6, 8), mat);
    armL.position.set(-1.2, 3.6, 0);
    armL.rotation.z = Math.PI / 3;
    const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 2.4, 8), mat);
    armR.position.set(1.2, 4.2, 0);
    armR.rotation.z = -Math.PI / 3;
    g.add(stem, armL, armR);
  } else if (type === 'pine') {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.85, 3.4, 8),
      new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 })
    );
    trunk.position.y = 1.7;
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.78 });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.68 });

    const b1 = new THREE.Mesh(new THREE.ConeGeometry(3.4, 4.2, 10), greenMat);
    b1.position.y = 4.6;
    const s1 = new THREE.Mesh(new THREE.ConeGeometry(2.5, 2.6, 10), snowMat);
    s1.position.y = 5.6;

    const b2 = new THREE.Mesh(new THREE.ConeGeometry(2.5, 3.6, 10), greenMat);
    b2.position.y = 7.4;
    const s2 = new THREE.Mesh(new THREE.ConeGeometry(1.75, 2.2, 10), snowMat);
    s2.position.y = 8.2;

    const topTip = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.8, 10), snowMat);
    topTip.position.y = 10.2;

    g.add(trunk, b1, s1, b2, s2, topTip);
  } else if (type === 'palm') {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.8, 7.0, 8),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 })
    );
    trunk.position.y = 3.5;
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.72 });
    g.add(trunk);
    for (let f = 0; f < 5; f++) {
      const ang = (f / 5) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.22, 1.05), frondMat);
      frond.position.set(Math.cos(ang) * 1.5, 7.0, Math.sin(ang) * 1.5);
      frond.rotation.y = -ang;
      frond.rotation.z = -0.35;
      g.add(frond);
    }
  } else {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.95, 6.0, 8),
      new THREE.MeshStandardMaterial({ color: 0x4a2e1b, roughness: 0.9 })
    );
    trunk.position.y = 3.0;
    const leafMatA = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.78 });
    const leafMatB = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.72 });
    const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(3.1, 1), leafMatA);
    c1.position.set(0, 7.2, 0);
    const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.2, 1), leafMatB);
    c2.position.set(1.9, 6.3, 0.8);
    g.add(trunk, c1, c2);
  }

  g.traverse(obj => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  g.scale.setScalar(scale);
  return g;
}

function createDirectionArrow() {
  const arrowGroup = new THREE.Group();
  arrowGroup.scale.setScalar(0.68);

  const shaft = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.18, 1.15),
    new THREE.MeshBasicMaterial({ color: 0x4ade80 })
  );
  shaft.position.z = -0.15;

  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.56, 0.92, 4),
    new THREE.MeshBasicMaterial({ color: 0x4ade80 })
  );
  tip.rotation.x = Math.PI / 2;
  tip.position.z = 0.82;

  arrowGroup.add(shaft, tip);
  return arrowGroup;
}

let previewScene, previewCamera, previewRenderer, previewKart;
function initGaragePreview() {
  const container = document.getElementById('kart-preview-canvas');
  if (!container || typeof THREE === 'undefined') return;
  previewScene = new THREE.Scene();
  previewCamera = new THREE.PerspectiveCamera(45, Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight), 0.1, 100);
  previewCamera.position.set(4.4, 2.9, 5.0);
  previewCamera.lookAt(0, 0.9, 0);

  previewRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  previewRenderer.setSize(container.clientWidth || 320, container.clientHeight || 200);
  previewRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  previewRenderer.toneMappingExposure = 1.08;
  container.innerHTML = '';
  container.appendChild(previewRenderer.domElement);

  const light = new THREE.DirectionalLight(0xffffff, 1.5);
  light.position.set(5, 10, 7);
  previewScene.add(light, new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.9));

  previewKart = buildCartoonKart(playerProfile.equippedSkin, playerProfile.equippedLivery, playerProfile.equippedParts);
  previewScene.add(previewKart);

  function animatePreview() {
    requestAnimationFrame(animatePreview);
    if (previewKart) previewKart.rotation.y += 0.012;
    previewRenderer.render(previewScene, previewCamera);
  }
  animatePreview();
}

function updatePreviewKartColor() {
  if (!previewScene) return;
  if (previewKart) previewScene.remove(previewKart);
  previewKart = buildCartoonKart(playerProfile.equippedSkin, playerProfile.equippedLivery, playerProfile.equippedParts);
  previewScene.add(previewKart);
}

initGaragePreview();
updateShopUI();
updateModeRoomsUI();

let currentRoomCode = null;
let myPlayerId = null;

function getPlayerPayload() {
  return {
    name: getActiveRacerName(),
    skin: playerProfile.equippedSkin,
    livery: playerProfile.equippedLivery,
    parts: playerProfile.equippedParts
  };
}

// Mode & separate room buttons (Play with Bots vs. Play Online)
bindDualPress(document.getElementById('btn-play-offline'), () => {
  setPlayMode('bots');
});

bindDualPress(document.getElementById('btn-play-online'), () => {
  setPlayMode('online');
});

bindDualPress(document.getElementById('btn-start-bots-race'), () => {
  startBotRoomRace();
});

bindDualPress(document.getElementById('btn-create-room'), () => {
  setPlayMode('online');
  ensureAudioContext();
  socket.emit('createRoom', getPlayerPayload());
});

bindDualPress(document.getElementById('btn-join-room'), () => {
  const code = document.getElementById('room-code-input')?.value?.trim().toUpperCase();
  if (!code) return;
  joinRoomByCodeDirect(code);
});

bindDualPress(document.getElementById('btn-copy-invite'), () => {
  const code = document.getElementById('display-room-code')?.textContent?.trim() || currentRoomCode || '';
  if (!code || code === '----') return;
  const inviteText = `Room Code: ${code} (Online Only • No Bots)`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(inviteText).catch(() => {});
  }
  pushWorldChatMessage(getActiveRacerName(), `Join my game! Room code: ${code}`, code);
  const statusEl = document.getElementById('invite-status-text');
  if (statusEl) {
    statusEl.textContent = `Copied & Shared Code ${code} • Online Only • No Bots`;
  }
});

bindDualPress(document.getElementById('btn-ready'), () => {
  ensureAudioContext();
  socket.emit('toggleReady');
});

bindDualPress(document.getElementById('btn-back-race'), () => {
  document.getElementById('quit-confirm-modal')?.classList.remove('hidden');
});

bindDualPress(document.getElementById('btn-quit-no'), () => {
  document.getElementById('quit-confirm-modal')?.classList.add('hidden');
});

bindDualPress(document.getElementById('btn-quit-yes'), () => {
  leaveRaceToHomepageCleanly();
});

socket.on('onlineCount', count => {
  const n = Number(count);
  if (!Number.isNaN(n) && n >= 0) {
    onlinePlayersCount = n;
    updateOnlinePlayerCountDisplay();
  }
});

socket.on('worldChat', payload => {
  if (!payload || !payload.text) return;
  pushWorldChatMessage(payload.sender || 'Racer', payload.text, payload.inviteCode || null);
  notifyIncomingWorldChat(payload.sender || 'Racer', payload.text);
});

socket.on('roomError', msg => {
  const errEl = document.getElementById('lobby-error');
  if (errEl) errEl.textContent = msg;
});

socket.on('roomJoined', ({ roomCode, playerId, room }) => {
  playMode = 'online';
  isBotSession = false;
  updateModeRoomsUI();
  currentRoomCode = roomCode;
  myPlayerId = playerId;
  const errEl = document.getElementById('lobby-error');
  if (errEl) errEl.textContent = '';
  document.getElementById('lobby-join-controls')?.classList.add('hidden');
  document.getElementById('lobby-room-view')?.classList.remove('hidden');
  const codeDisp = document.getElementById('display-room-code');
  if (codeDisp) codeDisp.textContent = roomCode;
  renderRoomPlayers(room);
});

socket.on('roomUpdated', room => {
  renderRoomPlayers(room);
});

function renderRoomPlayers(room) {
  const list = document.getElementById('room-player-list');
  if (!list || !room || !room.players) return;
  const playerArr = Object.values(room.players);
  if (playerArr.length > onlinePlayersCount) {
    onlinePlayersCount = playerArr.length;
    updateOnlinePlayerCountDisplay();
  }
  list.innerHTML = '';
  playerArr.forEach(p => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>🏎️ ${p.name}</span>
      <span style="color:${p.ready ? '#4ade80' : '#facc15'}">${p.ready ? 'READY ✓' : 'Waiting...'}</span>
    `;
    list.appendChild(li);

    if (p.id === myPlayerId) {
      const btn = document.getElementById('btn-ready');
      if (btn) {
        btn.textContent = p.ready ? 'CANCEL READY' : 'READY TO RACE!';
        btn.classList.toggle('is-ready', p.ready);
      }
    }
  });
}

let scene, camera, renderer;
let mirrorCamera, mirrorRenderer;
let impactCamera, impactRenderer;
let impactCamObj = null;
let impactCamWaitingForHit = false;
let impactCamMaxTimer = 0;

let trackCurve, trackSamples = [];
const TRACK_WIDTH = 34;
const ROAD_HALF_WIDTH = TRACK_WIDTH * 0.5;
const RACE_DURATION_SEC = 120;

let myKart, directionArrow, remoteKarts = {};
let aiRacers = [];
let clouds = [];
let birds = [];
let dragons = [];
let dragonFireballs = [];
let floatingSceneryProps = [];
let turboArrowPads = [];
let debrisPieces = [];
let meteorFireParticles = [];
let activeBouncingBalls = [];
let activeLightningBolts = [];
let starsMesh = null;
let celestialMesh = null;
let itemBoxes = [];
let jumpPads = [];
let activeTraps = {};
let activeMissiles = [];
let activeMeteors = [];
let effectRings = [];
let skidMarks = [];
let raceActive = false;
let raceTimeLeft = RACE_DURATION_SEC;
let raceFinishedSubmitted = false;
let activeTheme = MAP_THEMES.space;
let crashCooldown = 0;
let animFrameId = null;

let kartDestroyed = false;
let angelReviveAnimTimer = 0;

let kartState = {
  hp: 100,
  maxHp: 100,
  speed: 0,
  verticalVel: 0,
  vx: 0,
  vz: 0,
  rotation: 0,
  driftDir: 0,
  driftCharge: 0,
  turboFuel: 60,
  turboLockedOut: false,
  slowTimer: 0,
  reverseTimer: 0,
  ufoFloatTimer: 0,
  heldSkill: null,
  boostTimer: 0,
  shieldTimer: 0,
  lap: 1,
  passedHalfway: false,
  finished: false
};

const ALL_SKILLS = Object.keys(SKILL_POOL_ITEMS);
const CRITICAL_SKILLS = new Set(['meteor', 'cluster', 'missile', 'plasma', 'lightning_bolt', 'bouncing_ball']);
const SKILL_META = SKILL_POOL_ITEMS;

function ensureSideMirrorAndImpactCamUI() {
  const raceScreen = document.getElementById('race-screen');
  if (!raceScreen) return;

  // Same size (152px x 88px) and clean non-overlapping positions
  if (!document.getElementById('left-rear-mirror')) {
    const mirrorBox = document.createElement('div');
    mirrorBox.id = 'left-rear-mirror';
    mirrorBox.style.cssText = `
      position: fixed;
      top: 76px;
      left: 14px;
      width: 152px;
      height: 88px;
      border: 2px solid #38bdf8;
      border-radius: 11px;
      overflow: hidden;
      background: rgba(15, 23, 42, 0.88);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
      z-index: 33;
      pointer-events: none;
    `;
    const label = document.createElement('div');
    label.textContent = '◀ REAR MIRROR';
    label.style.cssText = `
      position: absolute;
      top: 4px;
      left: 6px;
      font-size: 9px;
      font-weight: 800;
      color: #e0f2fe;
      background: rgba(2, 6, 23, 0.78);
      padding: 1px 5px;
      border-radius: 4px;
      z-index: 2;
    `;
    const canvasHost = document.createElement('div');
    canvasHost.id = 'left-rear-mirror-canvas';
    canvasHost.style.cssText = 'width:152px;height:88px;';
    mirrorBox.appendChild(label);
    mirrorBox.appendChild(canvasHost);
    raceScreen.appendChild(mirrorBox);
  }

  if (!document.getElementById('skill-impact-cam')) {
    const impactBox = document.createElement('div');
    impactBox.id = 'skill-impact-cam';
    impactBox.className = 'hidden';
    impactBox.style.cssText = `
      position: fixed;
      top: 174px;
      left: 14px;
      width: 152px;
      height: 88px;
      border: 2px solid #facc15;
      border-radius: 11px;
      overflow: hidden;
      background: rgba(15, 23, 42, 0.92);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5);
      z-index: 34;
      pointer-events: none;
    `;
    const tag = document.createElement('div');
    tag.id = 'skill-impact-label';
    tag.textContent = '🎯 SKILL CAM';
    tag.style.cssText = `
      position: absolute;
      top: 4px;
      left: 6px;
      font-size: 9px;
      font-weight: 800;
      color: #fef08a;
      background: rgba(127, 29, 29, 0.88);
      padding: 1px 5px;
      border-radius: 4px;
      z-index: 2;
    `;
    const host = document.createElement('div');
    host.id = 'skill-impact-cam-canvas';
    host.style.cssText = 'width:152px;height:88px;';
    impactBox.appendChild(tag);
    impactBox.appendChild(host);
    raceScreen.appendChild(impactBox);
  }

  const mirrorHost = document.getElementById('left-rear-mirror-canvas');
  if (mirrorHost && typeof THREE !== 'undefined') {
    mirrorHost.innerHTML = '';
    mirrorCamera = new THREE.PerspectiveCamera(65, 152 / 88, 0.2, 700);
    mirrorRenderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'low-power' });
    const mirrorMobile = window.matchMedia('(max-width: 700px)').matches;
    mirrorRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mirrorMobile ? 1 : 1.25));
    mirrorRenderer.setSize(mirrorMobile ? 120 : 152, mirrorMobile ? 70 : 88);
    mirrorHost.appendChild(mirrorRenderer.domElement);
  }

  const impactHost = document.getElementById('skill-impact-cam-canvas');
  if (impactHost && typeof THREE !== 'undefined') {
    impactHost.innerHTML = '';
    impactCamera = new THREE.PerspectiveCamera(65, 152 / 88, 0.2, 700);
    impactRenderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'low-power' });
    const impactMobile = window.matchMedia('(max-width: 700px)').matches;
    impactRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, impactMobile ? 1 : 1.25));
    impactRenderer.setSize(impactMobile ? 120 : 152, impactMobile ? 70 : 88);
    impactHost.appendChild(impactRenderer.domElement);
  }
}

function openSkillImpactView(labelText, targetObj, waitForHit = true, maxDuration = 4.0) {
  impactCamObj = targetObj;
  impactCamWaitingForHit = waitForHit;
  // Never leave the picture-in-picture camera open indefinitely on maps/skills
  // where a hit confirmation does not arrive.
  impactCamMaxTimer = Math.min(Math.max(0.8, maxDuration), 4.0);
  const box = document.getElementById('skill-impact-cam');
  const label = document.getElementById('skill-impact-label');
  if (label && labelText) label.textContent = labelText;
  if (box) box.classList.remove('hidden');
}

function notifySkillImpactConfirmed(hitLabel, hitObj) {
  if (hitObj) impactCamObj = hitObj;
  impactCamWaitingForHit = false;
  impactCamMaxTimer = 0.75;
  const label = document.getElementById('skill-impact-label');
  if (label && hitLabel) label.textContent = hitLabel;
}

function getTargetableOpponent(maxRange = 360) {
  let best = null;
  let bestDist = maxRange;

  aiRacers.forEach(bot => {
    if (!bot.mesh || bot.finished || bot.destroyed) return;
    const d = myKart.position.distanceTo(bot.mesh.position);
    if (d < bestDist) {
      bestDist = d;
      best = {
        id: bot.id,
        name: bot.name,
        mesh: bot.mesh,
        isBot: true,
        botRef: bot
      };
    }
  });

  if (!isBotSession) {
    Object.entries(remoteKarts).forEach(([id, rk]) => {
      const d = myKart.position.distanceTo(rk.position);
      if (d < bestDist) {
        bestDist = d;
        best = {
          id,
          name: `Racer ${id.slice(0, 4)}`,
          mesh: rk,
          isBot: false
        };
      }
    });
  }

  return best;
}

function spawnCarDebrisPieces(originPos, colorHex = 0xef4444) {
  if (!scene) return;
  const partGeos = [
    new THREE.BoxGeometry(1.1, 0.35, 1.4),
    new THREE.BoxGeometry(0.95, 0.25, 0.65),
    new THREE.CylinderGeometry(0.45, 0.45, 0.42, 10),
    new THREE.BoxGeometry(0.65, 0.4, 0.85)
  ];

  for (let i = 0; i < 8; i++) {
    const geo = partGeos[i % partGeos.length];
    const mat = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? colorHex : 0xfacc15,
      roughness: 0.35,
      metalness: 0.65
    });
    const piece = new THREE.Mesh(geo, mat);
    piece.position.set(originPos.x, originPos.y + 1.0, originPos.z);

    const ang = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
    const spd = 10 + Math.random() * 14;
    piece.userData = {
      vx: Math.cos(ang) * spd,
      vy: 9 + Math.random() * 8,
      vz: Math.sin(ang) * spd,
      rx: (Math.random() - 0.5) * 14,
      ry: (Math.random() - 0.5) * 14,
      rz: (Math.random() - 0.5) * 14,
      life: 1.5
    };
    scene.add(piece);
    debrisPieces.push(piece);
  }
}

function triggerBotExplosionAndAngel(bot) {
  if (!bot || bot.destroyed || !bot.mesh) return;
  bot.destroyed = true;
  bot.respawnTimer = 4.2;
  bot.slowTimer = 3.0;
  playSoundCue('boom');

  spawnCarDebrisPieces(bot.mesh.position, 0xf97316);
  spawnEffectRing(bot.mesh.position.x, bot.mesh.position.z, 0xef4444, 22, bot.mesh.position.y + 0.4);
  spawnEffectRing(bot.mesh.position.x, bot.mesh.position.z, 0xfacc15, 16, bot.mesh.position.y + 0.7);
  spawnEffectRing(bot.mesh.position.x, bot.mesh.position.z, 0xfef08a, 12, bot.mesh.position.y + 1.0);

  if (bot.mesh.userData && bot.mesh.userData.kartBody) {
    bot.mesh.userData.kartBody.visible = false;
  }
  if (bot.mesh.userData && bot.mesh.userData.angel) {
    bot.mesh.userData.angel.visible = true;
    bot.mesh.userData.angel.position.y = 4.6;
  }
}

function damageBotWithSkill(bot, dmg, isCritical = false) {
  if (!bot || bot.destroyed || !bot.mesh) return false;
  if (bot.hp === undefined) bot.hp = 100;

  if (isCritical) {
    bot.hp = 0;
    triggerBotExplosionAndAngel(bot);
    return true;
  }

  bot.hp = Math.max(0, bot.hp - dmg);
  bot.slowTimer = 2.0;
  playSoundCue('hit');
  spawnEffectRing(bot.mesh.position.x, bot.mesh.position.z, 0x38bdf8, 10, bot.mesh.position.y + 0.35);

  if (bot.hp <= 0) {
    triggerBotExplosionAndAngel(bot);
    return true;
  }
  return false;
}

function updateHpHUD() {
  const hpFill = document.getElementById('hud-hp-bar');
  const hpText = document.getElementById('hud-hp-val');
  [hpFill, hpText, document.getElementById('hud-health'), document.getElementById('hud-health-bar')]
    .filter(Boolean).forEach(el => {
      const wrap = el.closest('.stat-bar, .hud-bar, .health-bar, .hp-bar, .health-meter, .hud-stat, .stat-item, .stat-card') || el;
      wrap.style.display = 'none';
    });
  // Also hide the small label/card used by the uploaded game HUD. This affects
  // presentation only: kartState.hp, damage, destruction and revive remain active.
  const raceRoot = document.getElementById('race-screen');
  if (raceRoot && !raceRoot.dataset.hpLabelHidden) {
    const label = Array.from(raceRoot.querySelectorAll('*')).find(el =>
      el.children.length <= 2 && /\bKART\s*HP\b/i.test((el.textContent || '').trim())
    );
    if (label) {
      const card = label.closest('.hud-stat, .stat-item, .stat-card, .hud-card, .status-card') || label.parentElement;
      if (card && card !== raceRoot) card.style.display = 'none';
    }
    raceRoot.dataset.hpLabelHidden = '1';
  }
  const pct = Math.max(0, Math.min(100, Math.round((kartState.hp / kartState.maxHp) * 100)));
  if (hpFill) hpFill.style.width = `${pct}%`;
  if (hpText) hpText.textContent = `${pct}%`;
  hideRemovedBarsAndControls();
}

function reviveKartWithAngel() {
  if (!kartDestroyed || !myKart) return;
  kartDestroyed = false;
  document.getElementById('destroyed-revive-banner')?.classList.add('hidden');

  const closest = getClosestTrackSample(myKart.position);
  const currentIdx = trackSamples.indexOf(closest.sample);
  const aheadSample = trackSamples[(currentIdx + 8) % trackSamples.length];

  myKart.position.set(aheadSample.point.x, aheadSample.point.y + 0.05, aheadSample.point.z);
  kartState.rotation = aheadSample.yaw;
  myKart.rotation.y = aheadSample.yaw;
  kartState.hp = kartState.maxHp;
  kartState.speed = 0;
  kartState.vx = 0;
  kartState.vz = 0;
  kartState.verticalVel = 0;
  kartState.slowTimer = 0;
  kartState.reverseTimer = 0;
  kartState.ufoFloatTimer = 0;
  kartState.boostTimer = 0;
  updateHpHUD();
  playSoundCue('boost');

  if (myKart.userData.kartBody) {
    myKart.userData.kartBody.visible = true;
    myKart.userData.kartBody.rotation.set(0, 0, 0);
    myKart.userData.kartBody.position.y = 0;
  }
  if (myKart.userData.angel) {
    myKart.userData.angel.visible = true;
    myKart.userData.angel.position.y = 5.2;
    angelReviveAnimTimer = 1.9;
  }
  spawnEffectRing(myKart.position.x, myKart.position.z, 0xfef08a, 14, myKart.position.y + 0.25);
}

function destroyKartBoom() {
  if (!raceActive || kartDestroyed || !myKart) return;
  kartDestroyed = true;
  autoGasActive = false;
  updateAutoGasButtonVisual();
  kartState.hp = 0;
  kartState.speed = 0;
  kartState.vx = 0;
  kartState.vz = 0;
  kartState.verticalVel = 10.5;
  kartState.driftDir = 0;
  kartState.driftCharge = 0;
  updateHpHUD();
  updateEngineSound(0, false, false);
  playSoundCue('boom');

  spawnCarDebrisPieces(myKart.position, KART_SKINS[playerProfile.equippedSkin]?.body || 0xef4444);
  spawnEffectRing(myKart.position.x, myKart.position.z, 0xef4444, 22, myKart.position.y + 0.35);
  spawnEffectRing(myKart.position.x, myKart.position.z, 0xfacc15, 14, myKart.position.y + 0.55);

  if (myKart.userData.kartBody) {
    myKart.userData.kartBody.visible = false;
  }
  if (myKart.userData.angel) {
    myKart.userData.angel.visible = true;
    myKart.userData.angel.position.y = 4.8;
  }

  document.getElementById('destroyed-revive-banner')?.classList.remove('hidden');

  setTimeout(() => {
    if (kartDestroyed && raceActive) {
      reviveKartWithAngel();
    }
  }, 1600);
}

function dealKartDamage(amount, attackerId = null, skillType = 'crash') {
  if (!raceActive || kartDestroyed) return;
  if (kartState.shieldTimer > 0) {
    kartState.shieldTimer = 0;
    return;
  }

  if (!isBotSession && attackerId && attackerId !== myPlayerId) {
    socket.emit('hitConfirmed', { attackerId, targetId: myPlayerId, skillType });
  }

  const isCritical = CRITICAL_SKILLS.has(skillType);
  if (isCritical) {
    kartState.hp = 0;
    updateHpHUD();
    destroyKartBoom();
    return;
  }

  playSoundCue('hit');
  const dmg = Math.max(12, Math.round(amount));
  kartState.hp = Math.max(0, kartState.hp - dmg);
  updateHpHUD();

  if (kartState.hp <= 0) {
    destroyKartBoom();
  }
}

const keys = {};

function triggerTurboBoost() {
  if (!raceActive || kartDestroyed || !myKart) return;
  if (kartState.turboFuel >= 20 && !kartState.turboLockedOut) {
    kartState.boostTimer = 1.15;
    kartState.turboFuel = 0;
    updateTurboHUD();
    playSoundCue('boost');
    spawnEffectRing(myKart.position.x, myKart.position.z, 0x38bdf8, 10, myKart.position.y + 0.25);
  }
}

function bindTouchControlHold(el, codeList) {
  if (!el || el.dataset.touchHoldBound === '1') return;
  el.dataset.touchHoldBound = '1';
  el.style.touchAction = 'none';

  const setDown = e => {
    if (e && e.cancelable) e.preventDefault();
    ensureAudioContext();
    codeList.forEach(code => {
      keys[code] = true;
    });
    el.classList.add('is-pressed');
  };

  const setUp = e => {
    if (e && e.cancelable) e.preventDefault();
    codeList.forEach(code => {
      keys[code] = false;
    });
    el.classList.remove('is-pressed');
  };

  el.addEventListener('pointerdown', setDown, { passive: false });
  el.addEventListener('pointerup', setUp, { passive: false });
  el.addEventListener('pointercancel', setUp, { passive: false });
  el.addEventListener('pointerleave', setUp, { passive: false });
  el.addEventListener('touchstart', setDown, { passive: false });
  el.addEventListener('touchend', setUp, { passive: false });
  el.addEventListener('touchcancel', setUp, { passive: false });
}

function initMobileTouchControls() {
  const layer = document.getElementById('touch-controls-layer');
  if (layer) {
    layer.style.touchAction = 'none';
    layer.style.pointerEvents = 'auto';
  }

  const upSteer = document.getElementById('joy-btn-up');
  const downSteer = document.getElementById('joy-btn-down');
  if (upSteer) upSteer.style.display = 'none';
  if (downSteer) downSteer.style.display = 'none';
  bindTouchControlHold(document.getElementById('joy-btn-left'), ['KeyA', 'ArrowLeft']);
  bindTouchControlHold(document.getElementById('joy-btn-right'), ['KeyD', 'ArrowRight']);

  // Gas button toggles auto-run ON/OFF on tap/click
  const gasBtn = document.getElementById('touch-gas');
  if (gasBtn && gasBtn.dataset.gasToggleBound !== '1') {
    gasBtn.dataset.gasToggleBound = '1';
    gasBtn.style.touchAction = 'manipulation';
    let lastGasTap = 0;
    const toggleGas = e => {
      if (e && e.cancelable) e.preventDefault();
      const now = Date.now();
      if (now - lastGasTap < 160) return;
      lastGasTap = now;
      ensureAudioContext();
      if (!raceActive || kartDestroyed) {
        autoGasActive = false;
      } else {
        autoGasActive = !autoGasActive;
      }
      updateAutoGasButtonVisual();
    };
    gasBtn.addEventListener('pointerdown', toggleGas, { passive: false });
    gasBtn.addEventListener('click', toggleGas);
  }

  bindTouchControlHold(document.getElementById('touch-brake'), ['KeyS', 'ArrowDown']);
  bindTouchControlHold(document.getElementById('touch-drift'), ['ShiftLeft', 'ShiftRight']);

  const turboBtn = document.getElementById('touch-turbo');
  if (turboBtn && turboBtn.dataset.touchActionBound !== '1') {
    turboBtn.dataset.touchActionBound = '1';
    turboBtn.style.touchAction = 'manipulation';
    const onTurbo = e => {
      if (e && e.cancelable) e.preventDefault();
      ensureAudioContext();
      triggerTurboBoost();
    };
    turboBtn.addEventListener('pointerdown', onTurbo, { passive: false });
    turboBtn.addEventListener('touchstart', onTurbo, { passive: false });
    turboBtn.addEventListener('click', onTurbo);
  }

  const skillBtn = document.getElementById('touch-skill');
  if (skillBtn && skillBtn.dataset.touchActionBound !== '1') {
    skillBtn.dataset.touchActionBound = '1';
    skillBtn.style.touchAction = 'manipulation';
    const onSkill = e => {
      if (e && e.cancelable) e.preventDefault();
      ensureAudioContext();
      if (raceActive && !kartDestroyed) {
        useCurrentSkill();
      }
    };
    skillBtn.addEventListener('pointerdown', onSkill, { passive: false });
    skillBtn.addEventListener('touchstart', onSkill, { passive: false });
    skillBtn.addEventListener('click', onSkill);
  }

  const reviveBtn = document.getElementById('touch-revive');
  if (reviveBtn && reviveBtn.dataset.touchActionBound !== '1') {
    reviveBtn.dataset.touchActionBound = '1';
    reviveBtn.style.touchAction = 'manipulation';
    const onRevive = e => {
      if (e && e.cancelable) e.preventDefault();
      ensureAudioContext();
      if (raceActive && kartDestroyed) {
        reviveKartWithAngel();
      }
    };
    reviveBtn.addEventListener('pointerdown', onRevive, { passive: false });
    reviveBtn.addEventListener('touchstart', onRevive, { passive: false });
    reviveBtn.addEventListener('click', onRevive);
  }
}

initMobileTouchControls();

window.addEventListener('keydown', e => {
  ensureAudioContext();
  keys[e.code] = true;
  if (!raceActive) return;

  if (e.code === 'KeyC') {
    cameraMode = (cameraMode + 1) % 3;
    return;
  }

  if (kartDestroyed && e.code === 'KeyR') {
    e.preventDefault();
    reviveKartWithAngel();
    return;
  }

  if (!kartDestroyed) {
    if (e.code === 'KeyE' || e.code === 'KeyF') {
      triggerTurboBoost();
    } else if (e.code === 'Space') {
      useCurrentSkill();
    }
  }
});
window.addEventListener('keyup', e => (keys[e.code] = false));

socket.on('raceStarting', room => {
  playMode = 'online';
  isBotSession = false;
  updateModeRoomsUI();
  document.getElementById('homepage-screen')?.classList.add('hidden');
  document.getElementById('race-screen')?.classList.remove('hidden');
  startRaceWorld(room);
});

function formatCountdownTime(sec) {
  const safeSec = Math.max(0, sec);
  const mins = Math.floor(safeSec / 60);
  const rem = safeSec % 60;
  const wholeSec = Math.floor(rem);
  const tenths = Math.floor((rem - wholeSec) * 10);
  return `${String(mins).padStart(2, '0')}:${String(wholeSec).padStart(2, '0')}.${tenths}`;
}

function spawnEffectRing(x, z, colorHex, maxScale = 10, yPos = 0.25) {
  if (!scene) return;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.6, 1.0, 18),
    new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, yPos, z);
  ring.userData = { scale: 1, maxScale, speed: maxScale * 2.8 };
  scene.add(ring);
  effectRings.push(ring);
}

function spawnSkidMark(x, z, yPos, yaw) {
  if (!scene) return;
  const mark = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.85),
    new THREE.MeshBasicMaterial({ color: 0x090d16, transparent: true, opacity: 0.72, depthWrite: false })
  );
  mark.rotation.x = -Math.PI / 2;
  mark.rotation.z = yaw;
  mark.position.set(x, yPos + 0.02, z);
  mark.userData = { life: 2.0 };
  scene.add(mark);
  skidMarks.push(mark);
}

function createDragon(bodyColor, wingColor, hornColor) {
  const dragon = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.4, metalness: 0.3 });
  const wingMat = new THREE.MeshStandardMaterial({ color: wingColor, roughness: 0.5, side: THREE.DoubleSide });
  const hornMat = new THREE.MeshStandardMaterial({ color: hornColor, roughness: 0.3 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.2, 11, 10), bodyMat);
  torso.rotation.x = Math.PI / 2;
  dragon.add(torso);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.5, 5.5, 8), bodyMat);
  neck.position.set(0, 1.8, 5.8);
  neck.rotation.x = Math.PI / 3.2;
  dragon.add(neck);

  const head = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.7, 3.6), bodyMat);
  head.position.set(0, 3.4, 8.2);
  dragon.add(head);

  const snout = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 2.2), bodyMat);
  snout.position.set(0, 3.1, 10.2);
  dragon.add(snout);

  [-0.7, 0.7].forEach(hx => {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.4, 8), hornMat);
    horn.position.set(hx, 4.5, 7.6);
    horn.rotation.x = -0.4;
    dragon.add(horn);
  });

  const tail1 = new THREE.Mesh(new THREE.ConeGeometry(1.4, 8.5, 8), bodyMat);
  tail1.rotation.x = -Math.PI / 2;
  tail1.position.set(0, -0.3, -9.2);
  dragon.add(tail1);

  const wingL = new THREE.Group();
  wingL.position.set(1.2, 1.1, 1.2);
  const wingMeshL = new THREE.Mesh(new THREE.BoxGeometry(11, 0.25, 5.5), wingMat);
  wingMeshL.position.set(5.5, 0, -0.5);
  wingL.add(wingMeshL);

  const wingR = new THREE.Group();
  wingR.position.set(-1.2, 1.1, 1.2);
  const wingMeshR = new THREE.Mesh(new THREE.BoxGeometry(11, 0.25, 5.5), wingMat);
  wingMeshR.position.set(-5.5, 0, -0.5);
  wingR.add(wingMeshR);

  dragon.add(wingL, wingR);
  dragon.userData = { wingL, wingR, breathTimer: 1.8 };
  return dragon;
}

function createSkyAndCelestial(theme) {
  clouds = [];
  birds = [];
  dragons = [];
  dragonFireballs = [];
  floatingSceneryProps = [];
  ambientSceneryMotes = [];
  starsMesh = null;
  celestialMesh = null;

  const skyGeo = new THREE.SphereGeometry(950, 20, 16);
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, theme.skyTop);
  grad.addColorStop(0.5, theme.skyMid);
  grad.addColorStop(1.0, theme.skyLow);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 256);

  const skyTex = new THREE.CanvasTexture(canvas);
  const skyDome = new THREE.Mesh(
    skyGeo,
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
  );
  scene.add(skyDome);

  const orbGeo = new THREE.SphereGeometry(26, 16, 16);
  const orbMat = new THREE.MeshBasicMaterial({ color: theme.celestialColor, fog: false });
  celestialMesh = new THREE.Mesh(orbGeo, orbMat);
  celestialMesh.position.set(160, 185, -260);
  scene.add(celestialMesh);

  if (theme.hasPlanet) {
    const ringedPlanet = new THREE.Group();
    const planetBody = new THREE.Mesh(
      new THREE.SphereGeometry(30, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.5 })
    );
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(38, 56, 24),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
    );
    ring.rotation.x = Math.PI / 2.6;
    ringedPlanet.add(planetBody, ring);
    ringedPlanet.position.set(-195, 165, -280);
    scene.add(ringedPlanet);
  }

  if (theme.hasStars) {
    const starVerts = [];
    for (let i = 0; i < 450; i++) {
      const r = 560;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.48;
      starVerts.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) + 15,
        r * Math.sin(phi) * Math.sin(theta)
      );
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVerts, 3));
    starsMesh = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.6, fog: false }));
    scene.add(starsMesh);
  }

  for (let f = 0; f < 10; f++) {
    const floatRing = new THREE.Mesh(
      new THREE.TorusGeometry(9 + (f % 3) * 3, 0.65, 8, 20),
      new THREE.MeshStandardMaterial({
        color: theme.railColor,
        emissive: theme.railColor,
        emissiveIntensity: 0.35,
        roughness: 0.3
      })
    );
    const ang = (f / 10) * Math.PI * 2;
    const rad = 220 + (f % 3) * 55;
    floatRing.position.set(Math.cos(ang) * rad, 34 + (f % 4) * 10, Math.sin(ang) * rad);
    floatRing.rotation.y = ang + Math.PI / 2;
    floatRing.userData = { baseY: floatRing.position.y, phase: f * 0.9 };
    scene.add(floatRing);
    floatingSceneryProps.push(floatRing);
  }

  if (theme.hasClouds) {
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
    const count = theme.name === 'Clouds' ? 22 : 14;
    for (let i = 0; i < count; i++) {
      const cloudGroup = new THREE.Group();
      const p1 = new THREE.Mesh(new THREE.SphereGeometry(8.5, 10, 10), cloudMat);
      const p2 = new THREE.Mesh(new THREE.SphereGeometry(6.2, 10, 10), cloudMat);
      p2.position.set(6.2, -1, 0);
      const p3 = new THREE.Mesh(new THREE.SphereGeometry(6.2, 10, 10), cloudMat);
      p3.position.set(-6.2, -0.8, 1);
      cloudGroup.add(p1, p2, p3);

      const angle = (i / count) * Math.PI * 2;
      const radius = 210 + (i % 4) * 55;
      cloudGroup.position.set(Math.cos(angle) * radius, 56 + (i % 3) * 14, Math.sin(angle) * radius);
      cloudGroup.userData.speed = 1.8 + (i % 3) * 0.8;
      scene.add(cloudGroup);
      clouds.push(cloudGroup);
    }
  }

  const birdMat = new THREE.MeshStandardMaterial({ color: theme.name === 'Space' ? 0xfacc15 : 0x0f172a, roughness: 0.7 });
  for (let b = 0; b < 12; b++) {
    const birdGroup = new THREE.Group();
    const wingA = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.55), birdMat);
    wingA.position.set(0.65, 0, 0);
    const wingB = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.55), birdMat);
    wingB.position.set(-0.65, 0, 0);
    birdGroup.add(wingA, wingB);

    const orbitAngle = (b / 12) * Math.PI * 2;
    const orbitRadius = 130 + (b % 5) * 35;
    birdGroup.position.set(
      Math.cos(orbitAngle) * orbitRadius,
      46 + (b % 4) * 9,
      Math.sin(orbitAngle) * orbitRadius
    );
    birdGroup.userData = {
      wingA,
      wingB,
      orbitAngle,
      orbitRadius,
      orbitSpeed: 0.24 + (b % 4) * 0.05,
      baseY: birdGroup.position.y,
      flapOffset: b * 0.8
    };
    scene.add(birdGroup);
    birds.push(birdGroup);
  }

  const crimsonDragon = createDragon(0xdc2626, 0xf97316, 0xfacc15);
  crimsonDragon.scale.setScalar(1.35);
  crimsonDragon.position.set(-55, 88, -60);
  crimsonDragon.userData.color = 0xf97316;

  const frostDragon = createDragon(0x1d4ed8, 0x38bdf8, 0xe0f2fe);
  frostDragon.scale.setScalar(1.35);
  frostDragon.position.set(55, 92, -60);
  frostDragon.userData.color = 0x38bdf8;

  scene.add(crimsonDragon, frostDragon);
  dragons.push(crimsonDragon, frostDragon);

  let moteColor = 0xfef08a;
  if (theme.name === 'Snow') moteColor = 0xffffff;
  else if (theme.name === 'Desert') moteColor = 0xfde68a;
  else if (theme.name === 'Space') moteColor = 0x38bdf8;
  else if (theme.name === 'Seas') moteColor = 0xe0f2fe;

  const moteGeo = new THREE.SphereGeometry(0.45, 6, 6);
  const moteMat = new THREE.MeshBasicMaterial({ color: moteColor, transparent: true, opacity: 0.72 });

  for (let m = 0; m < 64; m++) {
    const mote = new THREE.Mesh(moteGeo, moteMat);
    const ang = Math.random() * Math.PI * 2;
    const rad = 55 + Math.random() * 440;
    mote.position.set(
      Math.cos(ang) * rad,
      4 + Math.random() * 68,
      Math.sin(ang) * rad
    );
    mote.userData = {
      vx: (theme.name === 'Desert' ? 9 : 2.5) + Math.random() * 3.5,
      vy: theme.name === 'Snow' ? -(3.5 + Math.random() * 3.5) : (Math.random() - 0.5) * 2.5,
      vz: (Math.random() - 0.5) * 4.5,
      phase: Math.random() * Math.PI * 2
    };
    scene.add(mote);
    ambientSceneryMotes.push(mote);
  }
}

function getBridgeElevation(t) {
  const [startT, endT] = activeTheme.bridgeRange || [0.42, 0.62];
  const peakH = activeTheme.bridgeHeight || 15.0;
  if (t >= startT && t <= endT) {
    const norm = (t - startT) / (endT - startT);
    return Math.pow(Math.sin(norm * Math.PI), 0.85) * peakH;
  }
  return 0;
}

function buildContinuousSideRails(samples, sideSign, height, thickness, yOffset, material) {
  const positions = [];
  const indices = [];

  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    const inner = s.point.clone().addScaledVector(s.right, sideSign * ROAD_HALF_WIDTH);
    const outer = s.point.clone().addScaledVector(s.right, sideSign * (ROAD_HALF_WIDTH + thickness));
    const baseElev = s.point.y + yOffset;

    positions.push(
      inner.x, baseElev - height * 0.5, inner.z,
      inner.x, baseElev + height * 0.5, inner.z,
      outer.x, baseElev + height * 0.5, outer.z,
      outer.x, baseElev - height * 0.5, outer.z
    );

    if (i < samples.length - 1) {
      const a = i * 4;
      const b = (i + 1) * 4;
      indices.push(a, a + 1, b, a + 1, b + 1, b);
      indices.push(a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
      indices.push(a + 2, a + 3, b + 2, a + 3, b + 3, b + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  return mesh;
}

function createChristmasLightArrowPad(sample, lateralOffset = 0) {
  const padGroup = new THREE.Group();
  padGroup.position.set(
    sample.point.x + sample.right.x * lateralOffset,
    sample.point.y + 0.08,
    sample.point.z + sample.right.z * lateralOffset
  );
  padGroup.rotation.y = sample.yaw;

  const baseDeck = new THREE.Mesh(
    new THREE.PlaneGeometry(6.2, 11.0),
    new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  baseDeck.rotation.x = -Math.PI / 2;
  baseDeck.position.y = 0.01;
  padGroup.add(baseDeck);

  const chevrons = [];
  const palette = [0xef4444, 0x22c55e, 0xfacc15, 0x38bdf8];
  for (let c = 0; c < 4; c++) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.14, 1.05),
      new THREE.MeshBasicMaterial({ color: palette[c % palette.length] })
    );
    strip.position.set(0, 0.09, -3.6 + c * 2.4);
    padGroup.add(strip);
    chevrons.push(strip);
  }

  padGroup.userData = {
    chevrons,
    palette,
    cooldown: 0,
    phase: Math.random() * 6
  };
  return padGroup;
}

function buildExpandableTrack(expanded) {
  windAnimatedTrees = [];
  waterMeshRef = null;

  const basePts = activeTheme.points || MAP_THEMES.space.points;
  const controlPoints = expanded
    ? basePts.map((pt, index) => new THREE.Vector3(
        pt.x * 1.48 + Math.sin(index * 1.7) * 42,
        0,
        pt.z * 1.48 + Math.cos(index * 1.35) * 42
      ))
    : basePts;
  const segments = expanded ? 1400 : 900;

  trackCurve = new THREE.CatmullRomCurve3(controlPoints, true, 'catmullrom', 0.5);
  trackSamples = [];

  const rawPts = [];
  const rawRights = [];
  const rawTangents = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const basePt = trackCurve.getPoint(t);
    const elevY = getBridgeElevation(t);
    const pt = new THREE.Vector3(basePt.x, elevY, basePt.z);
    const tangent = trackCurve.getTangent(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, new THREE.Vector3(0, 1, 0)).normalize();

    rawPts.push(pt);
    rawTangents.push(tangent);
    rawRights.push(right);
  }

  const roadPositions = [];
  const roadUVs = [];
  const bridgePositions = [];
  const indices = [];
  const bridgeIndices = [];
  let hasBridgeQuad = false;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = rawPts[i];

    const smoothRight = new THREE.Vector3();
    const smoothRadius = 3;
    for (let k = -smoothRadius; k <= smoothRadius; k++) {
      const idx = (i + k + rawRights.length) % rawRights.length;
      smoothRight.add(rawRights[idx]);
    }
    smoothRight.normalize();
    const tangent = rawTangents[i];

    trackSamples.push({
      t,
      point: pt.clone(),
      tangent: tangent.clone(),
      right: smoothRight.clone(),
      yaw: Math.atan2(tangent.x, tangent.z),
      sharpness: 0
    });

    const leftEdge = pt.clone().addScaledVector(smoothRight, -ROAD_HALF_WIDTH);
    const rightEdge = pt.clone().addScaledVector(smoothRight, ROAD_HALF_WIDTH);
    roadPositions.push(leftEdge.x, pt.y + 0.04, leftEdge.z, rightEdge.x, pt.y + 0.04, rightEdge.z);

    const vRepeat = (i / segments) * (expanded ? 95 : 75);
    roadUVs.push(0, vRepeat, 1, vRepeat);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }

  const bridgeSamples = trackSamples.filter(s => s.point.y > 0.25);
  for (let b = 0; b < bridgeSamples.length; b++) {
    const s = bridgeSamples[b];
    const l = s.point.clone().addScaledVector(s.right, -ROAD_HALF_WIDTH + 0.35);
    const r = s.point.clone().addScaledVector(s.right, ROAD_HALF_WIDTH - 0.35);
    bridgePositions.push(l.x, s.point.y + 0.12, l.z, r.x, s.point.y + 0.12, r.z);
    if (b < bridgeSamples.length - 1) {
      const k = b * 2;
      bridgeIndices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      hasBridgeQuad = true;
    }
  }

  const floorSize = expanded ? 1250 : 1050;
  const groundTex = createProceduralGroundTexture(activeTheme.groundColor, activeTheme.moundColor);
  const arenaFloor = new THREE.Mesh(
    new THREE.CircleGeometry(floorSize, 40),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.88, metalness: 0.06 })
  );
  arenaFloor.rotation.x = -Math.PI / 2;
  arenaFloor.position.y = -0.05;
  arenaFloor.receiveShadow = true;
  scene.add(arenaFloor);

  if (activeTheme.hasWater) {
    createSeasBeachFishAndWhales(floorSize);
  }

  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.45 });
  const archBeamMat = new THREE.MeshStandardMaterial({ color: activeTheme.bridgeDeckColor, roughness: 0.35, metalness: 0.4 });

  for (let i = 0; i < trackSamples.length; i += 24) {
    const s = trackSamples[i];
    if (s.point.y > 2.5) {
      const archSpan = new THREE.Mesh(
        new THREE.BoxGeometry(TRACK_WIDTH + 2.6, 1.3, 1.6),
        archBeamMat
      );
      archSpan.position.set(s.point.x, s.point.y - 0.75, s.point.z);
      archSpan.rotation.y = s.yaw;
      archSpan.castShadow = true;
      archSpan.receiveShadow = true;
      scene.add(archSpan);

      [-ROAD_HALF_WIDTH - 0.6, ROAD_HALF_WIDTH + 0.6].forEach(lat => {
        const pPos = s.point.clone().addScaledVector(s.right, lat);
        if (isPointSafeFromRoad(pPos.x, pPos.z, ROAD_HALF_WIDTH + 4.0)) {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.15, s.point.y, 8), pillarMat);
          col.position.set(pPos.x, s.point.y * 0.5, pPos.z);
          col.castShadow = true;
          col.receiveShadow = true;
          scene.add(col);
        }
      });
    }
  }

  const hillMat = new THREE.MeshStandardMaterial({ color: activeTheme.moundColor, roughness: 0.9 });
  for (let h = 0; h < 24; h++) {
    const ang = (h / 24) * Math.PI * 2;
    const dist = (expanded ? 690 : 590) + (h % 3) * 35;
    const radius = 28 + (h % 3) * 8;
    const height = activeTheme.name === 'Desert' ? 11 + (h % 3) * 4 : 18 + (h % 3) * 8;
    const mx = Math.cos(ang) * dist;
    const mz = Math.sin(ang) * dist;

    if (!isPointSafeFromRoad(mx, mz, ROAD_HALF_WIDTH + radius + 24)) continue;

    const mound = new THREE.Mesh(
      activeTheme.name === 'Desert'
        ? new THREE.SphereGeometry(radius, 12, 10)
        : new THREE.ConeGeometry(radius, height, 12),
      hillMat
    );
    if (activeTheme.name === 'Desert') {
      mound.scale.y = 0.35;
      mound.position.set(mx, 1.5, mz);
    } else {
      mound.position.set(mx, height * 0.42, mz);
    }
    mound.receiveShadow = true;
    scene.add(mound);
  }

  const roadTex = createProceduralRoadTexture(activeTheme.roadColor, activeTheme.railColor);
  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadPositions, 3));
  roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(roadUVs, 2));
  roadGeo.setIndex(indices);
  roadGeo.computeVertexNormals();
  const roadMesh = new THREE.Mesh(
    roadGeo,
    new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.55, metalness: 0.22, side: THREE.DoubleSide })
  );
  roadMesh.receiveShadow = true;
  scene.add(roadMesh);

  if (hasBridgeQuad) {
    const bridgeGeo = new THREE.BufferGeometry();
    bridgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(bridgePositions, 3));
    bridgeGeo.setIndex(bridgeIndices);
    bridgeGeo.computeVertexNormals();
    const bridgeMesh = new THREE.Mesh(
      bridgeGeo,
      new THREE.MeshStandardMaterial({ color: activeTheme.bridgeDeckColor, roughness: 0.4, metalness: 0.35, side: THREE.DoubleSide })
    );
    bridgeMesh.receiveShadow = true;
    scene.add(bridgeMesh);
  }

  const wallMat = new THREE.MeshStandardMaterial({ color: activeTheme.wallColor, roughness: 0.5, metalness: 0.4, side: THREE.DoubleSide });
  const railMat = new THREE.MeshStandardMaterial({ color: activeTheme.railColor, roughness: 0.22, metalness: 0.6, side: THREE.DoubleSide });

  scene.add(
    buildContinuousSideRails(trackSamples, -1, 1.4, 1.0, 0.7, wallMat),
    buildContinuousSideRails(trackSamples, 1, 1.4, 1.0, 0.7, wallMat),
    buildContinuousSideRails(trackSamples, -1, 0.24, 1.1, 1.45, railMat),
    buildContinuousSideRails(trackSamples, 1, 0.24, 1.1, 1.45, railMat)
  );

  turboArrowPads = [];
  const arrowTs = expanded ? [0.11, 0.29, 0.49, 0.69, 0.87] : [0.18, 0.46, 0.76];
  arrowTs.forEach((tVal, i) => {
    const s = trackSamples[Math.floor(tVal * segments)];
    const lat = i % 2 === 0 ? -4.5 : 4.5;
    const arrowPad = createChristmasLightArrowPad(s, lat);
    scene.add(arrowPad);
    turboArrowPads.push(arrowPad);
  });

  const startSample = trackSamples[Math.floor(segments * 0.04)];
  const archGroup = new THREE.Group();
  archGroup.position.copy(startSample.point);
  archGroup.rotation.y = startSample.yaw;

  const archPillarGeo = new THREE.CylinderGeometry(0.9, 1.1, 14, 10);
  const archPillarMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.3 });
  const pLeft = new THREE.Mesh(archPillarGeo, archPillarMat);
  pLeft.position.set(-ROAD_HALF_WIDTH - 0.8, 7, 0);
  const pRight = pLeft.clone();
  pRight.position.x = ROAD_HALF_WIDTH + 0.8;

  const banner = new THREE.Mesh(
    new THREE.BoxGeometry(TRACK_WIDTH + 2.5, 2.6, 1.4),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4, metalness: 0.2 })
  );
  banner.position.set(0, 13, 0);

  const startStrip = new THREE.Mesh(
    new THREE.BoxGeometry(TRACK_WIDTH, 0.09, 2.4),
    new THREE.MeshBasicMaterial({ color: 0xf8fafc })
  );
  startStrip.position.set(0, 0.08, 0);

  archGroup.add(pLeft, pRight, banner, startStrip);
  scene.add(archGroup);

  itemBoxes = [];
  const boxCount = expanded ? 14 : 10;
  const boxGeo = new THREE.BoxGeometry(2.3, 2.3, 2.3);
  const boxMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.45 });

  for (let idx = 0; idx < boxCount; idx++) {
    const tVal = (0.09 + (idx / boxCount) * 0.86) % 1;
    const sampleIdx = Math.floor(tVal * segments);
    const s = trackSamples[sampleIdx];
    const laneOffset = ((idx % 3) - 1) * 5.4;

    const box = new THREE.Mesh(boxGeo, boxMat);
    box.position.set(
      s.point.x + s.right.x * laneOffset,
      s.point.y + 1.65,
      s.point.z + s.right.z * laneOffset
    );
    box.userData.active = true;
    scene.add(box);
    itemBoxes.push(box);
  }

  jumpPads = [];
  const padTs = expanded ? [0.15, 0.36, 0.56, 0.75, 0.92] : [0.24, 0.54, 0.82];
  padTs.forEach((tVal, i) => {
    const sampleIdx = Math.floor(tVal * segments);
    const s = trackSamples[sampleIdx];
    const offset = (i % 2 === 0 ? -3.6 : 3.6);

    const padGroup = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 2.9, 0.35, 12),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.3, metalness: 0.4 })
    );
    base.position.y = 0.2;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.22, 8, 16),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.45;
    padGroup.add(base, ring);

    padGroup.position.set(
      s.point.x + s.right.x * offset,
      s.point.y + 0.05,
      s.point.z + s.right.z * offset
    );
    padGroup.userData.cooldown = 0;
    scene.add(padGroup);
    jumpPads.push(padGroup);
  });

  buildThemePropsAndGrass(segments, activeTheme);
  createTenTrackBillboards();
  addBillboardToTrack('daughter.jpg', 0.14);
}

function buildThemePropsAndGrass(segments, theme) {
  const grassBladeMat = new THREE.MeshStandardMaterial({ color: theme.grassColor, roughness: 0.82 });

  for (let i = 0; i < segments; i += 18) {
    const s = trackSamples[i];
    [-1, 1].forEach(side => {
      const distOut = ROAD_HALF_WIDTH + 16 + ((i * 7) % 24);
      const pos = s.point.clone().addScaledVector(s.right, side * distOut);
      if (!isPointSafeFromRoad(pos.x, pos.z, ROAD_HALF_WIDTH + 14)) return;

      for (let tIdx = 0; tIdx < 3; tIdx++) {
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.65, 5), grassBladeMat);
        tuft.position.set(pos.x + (tIdx - 1) * 2.0, 0.75, pos.z + ((tIdx % 2) - 0.5) * 2.1);
        scene.add(tuft);
      }

      if (i % 36 === 0) {
        const prop = createThemeProp(
          theme.foliageType,
          0.95 + ((i + (side > 0 ? 3 : 0)) % 4) * 0.2
        );
        prop.position.set(pos.x, 0, pos.z);
        prop.rotation.y = i * 0.65;
        prop.userData = {
          baseY: prop.position.y,
          baseRotY: prop.rotation.y,
          swayPhase: i * 0.35 + (side > 0 ? 1.4 : 0),
          isAsteroid: theme.foliageType === 'asteroid'
        };
        scene.add(prop);
        windAnimatedTrees.push(prop);
      }
    });
  }
}

function getGridTransform(slotIndex) {
  const gridT = (0.04 - slotIndex * 0.011 + 1) % 1;
  const sampleIdx = Math.floor(gridT * (trackSamples.length - 1));
  const s = trackSamples[sampleIdx];
  const laneOffset = (slotIndex % 2 === 0 ? -4.5 : 4.5);

  return {
    position: new THREE.Vector3(
      s.point.x + s.right.x * laneOffset,
      s.point.y + 0.05,
      s.point.z + s.right.z * laneOffset
    ),
    yaw: s.yaw,
    t: gridT
  };
}

function spawnAIRacers(existingPlayerCount) {
  aiRacers = [];

  if (!isBotSession) {
    // Online mode: invited players only, no bots
    return;
  }

  const aiConfigs = [
    {
      name: 'BOT Viper',
      skin: 'purple',
      livery: 'cyber',
      parts: ['gt_wing_pro', 'neon_tire_ring'],
      lane: -4.5,
      skillCooldown: 5.5
    },
    {
      name: 'BOT Blaze',
      skin: 'gold',
      livery: 'flame',
      parts: ['fang_splitter', 'quad_thruster'],
      lane: 4.5,
      skillCooldown: 5.0
    },
    {
      name: 'BOT Surge',
      skin: 'neon',
      livery: 'arctic_race',
      parts: ['beacon_strobe', 'halo_ring_top'],
      lane: 0,
      skillCooldown: 4.6
    }
  ];

  aiConfigs.forEach((cfg, idx) => {
    const slot = existingPlayerCount + idx;
    const grid = getGridTransform(slot);
    const mesh = buildCartoonKart(cfg.skin, cfg.livery, cfg.parts);
    mesh.position.copy(grid.position);
    mesh.rotation.y = grid.yaw;
    scene.add(mesh);

    aiRacers.push({
      id: `ai_${idx}`,
      name: cfg.name,
      mesh,
      hp: 100,
      t: grid.t,
      laneOffset: cfg.lane,
      baseSpeed: BASE_KART_SPEED,
      slowTimer: 0,
      reverseTimer: 0,
      ufoFloatTimer: 0,
      boostTimer: 0,
      skillTimer: cfg.skillCooldown,
      destroyed: false,
      respawnTimer: 0,
      lap: 1,
      passedHalfway: false,
      finished: false
    });
  });
}

function startRaceWorld(room) {
  applyGameResponsiveFixes();
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }

  isBotSession = room?.mode === 'bots' || playMode === 'bots';
  playMode = isBotSession ? 'bots' : 'online';
  autoGasActive = false;
  updateAutoGasButtonVisual();
  updateModeRoomsUI();

  ensureAudioContext();
  syncMapSelectOptions();
  ensureChatAndMicUI();
  ensureDawnCynelAndMenuUI();
  initMobileTouchControls();
  applyVisualAndAudioSettings();

  const mapKey = document.getElementById('map-choice-select')?.value || 'space';
  const expanded = document.getElementById('map-length-select')?.value === 'expanded';
  activeTheme = MAP_THEMES[mapKey] || MAP_THEMES.space;

  const container = document.getElementById('game-canvas-container');
  container.innerHTML = '';

  scene = new THREE.Scene();
  scene.background = new THREE.Color(activeTheme.skyMid);
  scene.fog = new THREE.FogExp2(activeTheme.fogColor, expanded ? 0.00085 : 0.001);

  const isMobileDevice = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, isMobileDevice ? 0.75 : 1.35);
  camera = new THREE.PerspectiveCamera(62, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 1200);
  renderer = new THREE.WebGLRenderer({ antialias: !isMobileDevice, powerPreference: isMobileDevice ? 'low-power' : 'high-performance', alpha: false, stencil: false });
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = !isMobileDevice;
  if (!isMobileDevice) renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const sun = new THREE.DirectionalLight(0xffffff, 1.55);
  sun.position.set(70, 120, 55);
  sun.castShadow = !isMobileDevice;
  if (!isMobileDevice) sun.shadow.mapSize.set(768, 768);
  const hemi = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 0.8);
  scene.add(sun, hemi);

  ensureSideMirrorAndImpactCamUI();
  document.getElementById('quit-confirm-modal')?.classList.add('hidden');
  document.getElementById('skill-impact-cam')?.classList.add('hidden');
  impactCamObj = null;
  impactCamWaitingForHit = false;
  impactCamMaxTimer = 0;

  createSkyAndCelestial(activeTheme);
  buildExpandableTrack(expanded);

  remoteKarts = {};
  activeTraps = {};
  activeMissiles = [];
  activeMeteors = [];
  meteorFireParticles = [];
  activeBouncingBalls = [];
  activeLightningBolts = [];
  debrisPieces = [];
  effectRings = [];
  skidMarks = [];
  raceTimeLeft = RACE_DURATION_SEC;
  raceFinishedSubmitted = false;
  crashCooldown = 0;
  kartDestroyed = false;
  angelReviveAnimTimer = 0;

  document.getElementById('destroyed-revive-banner')?.classList.add('hidden');
  document.getElementById('hud-lap').textContent = '1';
  document.getElementById('hud-timer').textContent = formatCountdownTime(raceTimeLeft);
  const statusEl = document.getElementById('hud-race-status');
  if (statusEl) {
    statusEl.textContent = isBotSession ? 'PLAY WITH BOTS' : 'ONLINE RACE';
  }
  document.getElementById('results-modal')?.classList.add('hidden');
  hideRemovedBarsAndControls();

  const playerEntries = Object.values(room.players);
  const mySlotIndex = isBotSession
    ? 0
    : Math.max(0, playerEntries.findIndex(p => p.id === myPlayerId));
  const myStartGrid = getGridTransform(mySlotIndex);
  const maxHp = 100;

  kartState = {
    hp: maxHp,
    maxHp,
    speed: 0,
    verticalVel: 0,
    vx: 0,
    vz: 0,
    rotation: myStartGrid.yaw,
    driftDir: 0,
    driftCharge: 0,
    turboFuel: 60,
    turboLockedOut: false,
    slowTimer: 0,
    reverseTimer: 0,
    ufoFloatTimer: 0,
    heldSkill: null,
    boostTimer: 0,
    shieldTimer: 0,
    lap: 1,
    passedHalfway: false,
    finished: false
  };

  updateHpHUD();
  updateSkillHUD();
  updateTurboHUD();

  if (isBotSession) {
    const meData = playerEntries[0] || getPlayerPayload();
    const kart = buildCartoonKart(
      meData.skin,
      meData.livery || playerProfile.equippedLivery,
      meData.parts || playerProfile.equippedParts
    );
    kart.position.copy(myStartGrid.position);
    kart.rotation.y = myStartGrid.yaw;
    scene.add(kart);
    myKart = kart;
  } else {
    playerEntries.forEach((p, idx) => {
      const kart = buildCartoonKart(
        p.skin,
        p.livery || playerProfile.equippedLivery,
        p.parts || playerProfile.equippedParts
      );
      const grid = getGridTransform(idx);
      kart.position.copy(grid.position);
      kart.rotation.y = grid.yaw;
      scene.add(kart);

      if (p.id === myPlayerId) {
        myKart = kart;
      } else {
        remoteKarts[p.id] = kart;
      }
    });
  }

  directionArrow = createDirectionArrow();
  directionArrow.position.set(myKart.position.x, myKart.position.y + 3.7, myKart.position.z);
  scene.add(directionArrow);

  spawnAIRacers(playerEntries.length);

  raceActive = false;
  let count = 3;
  const cdEl = document.getElementById('countdown-overlay');
  cdEl?.classList.remove('hidden');
  if (cdEl) cdEl.textContent = count;

  const timer = setInterval(() => {
    count--;
    if (count > 0) {
      if (cdEl) cdEl.textContent = count;
    } else if (count === 0) {
      if (cdEl) cdEl.textContent = 'GO!';
      raceActive = true;
    } else {
      cdEl?.classList.add('hidden');
      clearInterval(timer);
    }
  }, 900);

  lastTime = performance.now();
  animFrameId = requestAnimationFrame(animateRace);
}

function updateSkillHUD() {
  const iconEl = document.getElementById('skill-icon');
  const nameEl = document.getElementById('skill-name');
  const boxEl = document.getElementById('skill-slot');

  if (!kartState.heldSkill) {
    if (iconEl) iconEl.textContent = '';
    if (nameEl) nameEl.textContent = '';
    if (boxEl) {
      boxEl.classList.remove('skill-shining');
      boxEl.style.display = 'none';
    }
    return;
  }

  const meta = SKILL_META[kartState.heldSkill] || { icon: '🎯', name: 'HOMING ROCKET' };
  if (iconEl) iconEl.textContent = meta.icon;
  if (nameEl) nameEl.textContent = meta.name.toUpperCase();
  if (boxEl) {
    boxEl.style.display = '';
    boxEl.classList.add('skill-shining');
  }
}

function updateTurboHUD() {
  const pct = Math.max(0, Math.min(100, Math.round(kartState.turboFuel)));
  const barEl = document.getElementById('hud-turbo-bar');
  const pctEl = document.getElementById('hud-turbo-pct');
  if (barEl) barEl.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;
}

function getRoadPointAhead(fromPos, stepsAhead = 8) {
  const closest = getClosestTrackSample(fromPos);
  const idx = trackSamples.indexOf(closest.sample);
  const nextSample = trackSamples[(idx + stepsAhead) % trackSamples.length];
  return nextSample.point.clone();
}

function executeSkillByType(skill, attackerId = myPlayerId, originPos = null, yawOverride = null) {
  const startPos = originPos || myKart.position;
  const lockedTarget = getTargetableOpponent(360);
  const roadAheadPt = getRoadPointAhead(startPos, 7);
  const roadYaw = yawOverride !== null
    ? yawOverride
    : Math.atan2(roadAheadPt.x - startPos.x, roadAheadPt.z - startPos.z);

  if (skill === 'cluster' || skill === 'question_reverse') {
    const dropX = startPos.x - Math.sin(roadYaw) * 4.2;
    const dropZ = startPos.z - Math.cos(roadYaw) * 4.2;
    const roadSample = getClosestTrackSample({ x: dropX, z: dropZ, y: startPos.y }).sample;
    const trapX = roadSample.point.x;
    const trapZ = roadSample.point.z;
    const trapY = roadSample.point.y;

    playSoundCue('hit');
    if (!isBotSession) {
      socket.emit('spawnTrap', { type: skill, x: trapX, z: trapZ });
    }
    spawnLocalTrap({ id: 'local_' + Date.now() + '_' + Math.random(), ownerId: attackerId, type: skill, x: trapX, z: trapZ, y: trapY });
    if (attackerId === myPlayerId && lockedTarget) {
      openSkillImpactView(`${SKILL_META[skill].icon} TRAP -> ${lockedTarget.name}`, lockedTarget.mesh, true, 4.0);
    }
  } else if (skill === 'missile' || skill === 'plasma') {
    const aimYaw = lockedTarget
      ? Math.atan2(lockedTarget.mesh.position.x - startPos.x, lockedTarget.mesh.position.z - startPos.z)
      : roadYaw;

    playSoundCue('boost');
    if (!isBotSession) {
      socket.emit('fireSkill', {
        type: skill,
        x: startPos.x,
        z: startPos.z,
        rotation: aimYaw,
        targetId: lockedTarget ? lockedTarget.id : null
      });
    }
    const rocket = spawnMissile({
      attackerId,
      skillKind: skill,
      x: startPos.x,
      y: startPos.y + 1.25,
      z: startPos.z,
      rotation: aimYaw,
      targetObj: lockedTarget ? lockedTarget.mesh : null,
      targetBotRef: lockedTarget && lockedTarget.isBot ? lockedTarget.botRef : null
    });
    if (attackerId === myPlayerId) {
      openSkillImpactView(
        lockedTarget ? `${SKILL_META[skill].icon} CRIT -> ${lockedTarget.name}` : `${SKILL_META[skill].icon} ROAD TRACK`,
        rocket,
        true,
        7.0
      );
    }
  } else if (skill === 'freeze' || skill === 'emp_shock') {
    const strikePos = lockedTarget ? lockedTarget.mesh.position : roadAheadPt;
    playSoundCue('hit');
    if (!isBotSession) {
      socket.emit('fireSkill', { type: skill, x: strikePos.x, z: strikePos.z });
    }
    triggerFreezeFrom(attackerId, strikePos.x, strikePos.z, strikePos.y + 0.25, lockedTarget);
    if (attackerId === myPlayerId) {
      openSkillImpactView(
        lockedTarget ? `${SKILL_META[skill].icon} HIT ${lockedTarget.name}!` : `${SKILL_META[skill].icon} SHOCKWAVE`,
        lockedTarget ? lockedTarget.mesh : myKart,
        false,
        1.8
      );
    }
  } else if (skill === 'meteor') {
    const targetX = lockedTarget ? lockedTarget.mesh.position.x : roadAheadPt.x;
    const targetZ = lockedTarget ? lockedTarget.mesh.position.z : roadAheadPt.z;

    playSoundCue('boost');
    if (!isBotSession) {
      socket.emit('fireSkill', { type: 'meteor', x: targetX, z: targetZ });
    }
    const met = spawnMeteor(
      attackerId,
      targetX,
      targetZ,
      lockedTarget ? lockedTarget.mesh : null,
      lockedTarget && lockedTarget.isBot ? lockedTarget.botRef : null
    );
    if (attackerId === myPlayerId) {
      openSkillImpactView(
        lockedTarget ? `☄️ CRIT METEOR -> ${lockedTarget.name}` : '☄️ METEOR STRIKE',
        met,
        true,
        7.0
      );
    }
  } else if (skill === 'ufo_float') {
    playSoundCue('boost');
    if (lockedTarget && lockedTarget.isBot && lockedTarget.botRef) {
      lockedTarget.botRef.ufoFloatTimer = 2.8;
      lockedTarget.botRef.slowTimer = 2.8;
      spawnEffectRing(lockedTarget.mesh.position.x, lockedTarget.mesh.position.z, 0x4ade80, 14, lockedTarget.mesh.position.y + 0.3);
      if (attackerId === myPlayerId) {
        openSkillImpactView(`🛸 UFO FLOAT -> ${lockedTarget.name}`, lockedTarget.mesh, false, 2.4);
      }
    } else if (attackerId === myPlayerId) {
      kartState.ufoFloatTimer = 2.4;
      kartState.verticalVel = 3.2;
      spawnEffectRing(myKart.position.x, myKart.position.z, 0x4ade80, 12, myKart.position.y + 0.3);
    }
  } else if (skill === 'lightning_bolt') {
    playSoundCue('hit');
    const endPt = lockedTarget
      ? lockedTarget.mesh.position.clone().add(new THREE.Vector3(0, 1.3, 0))
      : startPos.clone().add(new THREE.Vector3(Math.sin(roadYaw) * 26, 1.4, Math.cos(roadYaw) * 26));
    spawnLightningFromKart(startPos.clone().add(new THREE.Vector3(0, 1.6, 0)), endPt);
    if (lockedTarget && lockedTarget.isBot && lockedTarget.botRef) {
      damageBotWithSkill(lockedTarget.botRef, 999, true);
      if (attackerId === myPlayerId) {
        openSkillImpactView(`⚡ LIGHTNING -> ${lockedTarget.name}!`, lockedTarget.mesh, false, 1.6);
      }
    }
  } else if (skill === 'bouncing_ball') {
    playSoundCue('boost');
    const ball = spawnBouncingBall(attackerId, startPos, roadYaw, lockedTarget);
    if (attackerId === myPlayerId && ball) {
      openSkillImpactView('⚽ 7-BALL MULTI-BOUNCE', ball, true, 4.0);
    }
  }
}

function useCurrentSkill() {
  if (!kartState.heldSkill) return;
  const skill = kartState.heldSkill;
  kartState.heldSkill = null;
  updateSkillHUD();
  executeSkillByType(skill, myPlayerId, myKart.position, kartState.rotation);
}

function spawnLightningFromKart(startVec, endVec) {
  if (!scene) return;
  const pts = [];
  const segs = 8;
  for (let i = 0; i <= segs; i++) {
    const f = i / segs;
    const jitter = (i === 0 || i === segs) ? 0 : 1.15;
    pts.push(new THREE.Vector3(
      THREE.MathUtils.lerp(startVec.x, endVec.x, f) + (Math.random() - 0.5) * jitter,
      THREE.MathUtils.lerp(startVec.y, endVec.y, f) + (Math.random() - 0.5) * jitter,
      THREE.MathUtils.lerp(startVec.z, endVec.z, f) + (Math.random() - 0.5) * jitter
    ));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
  line.userData = { life: 0.35 };
  scene.add(line);
  activeLightningBolts.push(line);
  spawnEffectRing(endVec.x, endVec.z, 0x38bdf8, 14, endVec.y);
}

function spawnBouncingBall(attackerId, originPos, yaw, lockedTarget = null) {
  const ballColors = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0xa855f7, 0xf472b6];
  const baseYaw = lockedTarget
    ? Math.atan2(lockedTarget.mesh.position.x - originPos.x, lockedTarget.mesh.position.z - originPos.z)
    : yaw;
  const groundY = getClosestTrackSample(originPos).sample.point.y;
  let leadBall = null;

  for (let b = 0; b < 7; b++) {
    const colHex = ballColors[b % ballColors.length];
    const spreadYaw = baseYaw + ((b - 3) * 0.14);
    const spd = 62 + (b % 3) * 5;

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 14, 14),
      new THREE.MeshStandardMaterial({
        color: colHex,
        emissive: colHex,
        emissiveIntensity: 0.35,
        roughness: 0.25
      })
    );
    ball.position.set(originPos.x, groundY + 2.4, originPos.z);
    ball.userData = {
      attackerId,
      colorHex: colHex,
      vx: Math.sin(spreadYaw) * spd,
      vz: Math.cos(spreadYaw) * spd,
      vy: 9.5 + (b % 3) * 1.4,
      bouncesLeft: 5,
      life: 5.5
    };
    scene.add(ball);
    activeBouncingBalls.push(ball);
    if (!leadBall) leadBall = ball;
  }

  return leadBall;
}

function spawnLocalTrap(trap) {
  const groundY = trap.y !== undefined ? trap.y : getClosestTrackSample({ x: trap.x, z: trap.z }).sample.point.y;

  const bombGroup = new THREE.Group();
  const isQuestionTrap = trap.type === 'question_reverse';
  const sphereColor = isQuestionTrap ? 0xa855f7 : trap.type === 'cluster' ? 0xf97316 : 0x1e293b;
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.25, 14, 14),
    new THREE.MeshStandardMaterial({ color: sphereColor, roughness: 0.35, metalness: 0.85 })
  );
  sphere.position.y = 1.25;

  const fuseCap = new THREE.Mesh(
    isQuestionTrap ? new THREE.BoxGeometry(0.65, 0.95, 0.45) : new THREE.CylinderGeometry(0.26, 0.32, 0.45, 10),
    new THREE.MeshStandardMaterial({ color: isQuestionTrap ? 0xfef08a : 0x94a3b8, metalness: 0.8, roughness: 0.25 })
  );
  fuseCap.position.y = 2.45;

  const sparkTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 8, 8),
    new THREE.MeshBasicMaterial({ color: isQuestionTrap ? 0x38bdf8 : 0xef4444 })
  );
  sparkTip.position.y = 2.85;

  const warnRing = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 1.85, 20),
    new THREE.MeshBasicMaterial({ color: isQuestionTrap ? 0xc084fc : 0xef4444, side: THREE.DoubleSide })
  );
  warnRing.rotation.x = -Math.PI / 2;
  warnRing.position.y = 0.08;

  bombGroup.add(sphere, fuseCap, sparkTip, warnRing);
  bombGroup.position.set(trap.x, groundY + 0.05, trap.z);
  bombGroup.userData = { ...trap, pulseMesh: sparkTip };
  scene.add(bombGroup);
  activeTraps[trap.id] = bombGroup;
}

function spawnMissile(data) {
  const isPlasma = data.skillKind === 'plasma';
  const rocketGroup = new THREE.Group();
  const nose = new THREE.Mesh(
    isPlasma ? new THREE.SphereGeometry(0.95, 12, 12) : new THREE.ConeGeometry(0.68, 2.3, 10),
    new THREE.MeshBasicMaterial({ color: isPlasma ? 0xc084fc : 0xef4444 })
  );
  if (!isPlasma) nose.rotation.x = Math.PI / 2;

  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 1.7, 8),
    new THREE.MeshBasicMaterial({ color: isPlasma ? 0x38bdf8 : 0xfacc15 })
  );
  flame.rotation.x = -Math.PI / 2;
  flame.position.z = -1.65;

  rocketGroup.add(nose, flame);
  const startY = data.y || (getClosestTrackSample({ x: data.x, z: data.z }).sample.point.y + 1.25);
  rocketGroup.position.set(data.x, startY, data.z);
  rocketGroup.rotation.y = data.rotation;
  rocketGroup.userData = {
    attackerId: data.attackerId,
    skillKind: data.skillKind || 'missile',
    rotation: data.rotation,
    lockedTargetObj: data.targetObj || null,
    lockedBotRef: data.targetBotRef || null,
    life: 6.5
  };
  scene.add(rocketGroup);
  activeMissiles.push(rocketGroup);
  return rocketGroup;
}

function spawnMeteor(attackerId, targetX, targetZ, lockedEnemyMesh = null, lockedBotRef = null) {
  const groundY = getClosestTrackSample({ x: targetX, z: targetZ }).sample.point.y;
  spawnEffectRing(targetX, targetZ, 0xf97316, 16, groundY + 0.25);

  const meteorGroup = new THREE.Group();

  const coreMesh = new THREE.Mesh(
    new THREE.DodecahedronGeometry(2.6, 1),
    new THREE.MeshStandardMaterial({
      color: 0x57534e,
      emissive: 0xea580c,
      emissiveIntensity: 0.45,
      roughness: 0.78
    })
  );

  const innerFire = new THREE.Mesh(
    new THREE.SphereGeometry(3.2, 12, 12),
    new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      transparent: true,
      opacity: 0.48
    })
  );

  const outerFire = new THREE.Mesh(
    new THREE.SphereGeometry(4.0, 12, 12),
    new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.26
    })
  );

  const fireTail = new THREE.Mesh(
    new THREE.ConeGeometry(3.3, 11.5, 10),
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.55
    })
  );
  fireTail.position.y = 5.6;

  meteorGroup.add(coreMesh, innerFire, outerFire, fireTail);
  meteorGroup.position.set(targetX, groundY + 38, targetZ);
  meteorGroup.userData = {
    attackerId,
    targetX,
    targetZ,
    groundY,
    lockedEnemyMesh,
    lockedBotRef,
    coreMesh,
    innerFire,
    outerFire,
    fireTail,
    trailTimer: 0
  };
  scene.add(meteorGroup);
  activeMeteors.push(meteorGroup);
  return meteorGroup;
}

function triggerFreezeFrom(attackerId, x, z, yPos = 0.25, lockedTarget = null) {
  spawnEffectRing(x, z, 0x38bdf8, 30, yPos);
  aiRacers.forEach(bot => {
    const dist = Math.hypot(bot.mesh.position.x - x, bot.mesh.position.z - z);
    if (dist < 44 || (lockedTarget && lockedTarget.isBot && lockedTarget.botRef === bot)) {
      damageBotWithSkill(bot, 34, false);
    }
  });
}

socket.on('playerMoved', data => {
  if (isBotSession) return;
  const rk = remoteKarts[data.id];
  if (!rk) return;
  rk.position.set(data.x, data.y, data.z);
  rk.rotation.y = data.rotation;
  if (rk.userData.kartBody) {
    rk.userData.kartBody.rotation.z = (data.driftDir || 0) * -0.22;
    rk.userData.kartBody.rotation.y = (data.driftDir || 0) * 0.28;
  }
  if (rk.userData.sparks) {
    const showSparks = Math.abs(data.driftDir || 0) > 0;
    rk.userData.sparks[0].visible = showSparks;
    rk.userData.sparks[1].visible = showSparks;
  }
  if (rk.userData.shieldMesh) {
    rk.userData.shieldMesh.visible = !!data.shielded;
  }
});

socket.on('trapSpawned', trap => {
  if (!activeTraps[trap.id]) spawnLocalTrap(trap);
});

socket.on('trapRemoved', trapId => {
  if (activeTraps[trapId]) {
    scene.remove(activeTraps[trapId]);
    delete activeTraps[trapId];
  }
});

socket.on('skillFired', data => {
  if (data.type === 'missile' || data.type === 'plasma') {
    spawnMissile({ ...data, skillKind: data.type });
  } else if (data.type === 'freeze' || data.type === 'emp_shock') {
    triggerFreezeFrom(data.attackerId, data.x, data.z);
    if (data.attackerId !== myPlayerId) {
      const dist = Math.hypot(myKart.position.x - data.x, myKart.position.z - data.z);
      if (dist < 36) {
        kartState.slowTimer = 2.0;
        applySkillHitDamage(data.attackerId, data.type, 32);
      }
    }
  } else if (data.type === 'meteor') {
    spawnMeteor(data.attackerId, data.x, data.z);
  }
});

socket.on('playerHit', ({ attackerId, targetId }) => {
  // Pure skill mode
});

function applySkillHitDamage(attackerId, skillType, dmg) {
  if (kartState.shieldTimer > 0) {
    kartState.shieldTimer = 0;
    return;
  }
  spawnEffectRing(myKart.position.x, myKart.position.z, 0xef4444, 14, myKart.position.y + 0.25);
  dealKartDamage(dmg, attackerId, skillType);
}

function finishRaceLocally() {
  if (raceFinishedSubmitted) return;
  raceFinishedSubmitted = true;
  kartState.finished = true;
  raceActive = false;
  kartDestroyed = false;
  autoGasActive = false;
  updateAutoGasButtonVisual();
  impactCamObj = null;
  impactCamWaitingForHit = false;
  impactCamMaxTimer = 0;
  updateEngineSound(0, false, false);
  document.getElementById('skill-impact-cam')?.classList.add('hidden');
  document.getElementById('destroyed-revive-banner')?.classList.add('hidden');
  document.getElementById('hud-lap').textContent = String(Math.min(3, kartState.lap));

  if (!isBotSession && currentRoomCode) {
    socket.emit('playerFinished');
  }

  setTimeout(() => {
    const modal = document.getElementById('results-modal');
    if (!modal || !modal.classList.contains('hidden')) return;

    const myT = getClosestTrackSample(myKart.position).t;
    const rank = 1 + aiRacers.filter(b => b.lap > kartState.lap || (b.lap === kartState.lap && b.t > myT)).length;
    const standings = [
      { id: myPlayerId || 'me', name: getActiveRacerName(), rank },
      ...aiRacers.map((b, i) => ({ id: b.id, name: b.name, rank: i === 0 && rank === 1 ? 2 : i + 1 }))
    ].sort((a, b) => a.rank - b.rank).slice(0, 4).map((item, index) => ({ ...item, rank: index + 1 }));

    showResultsModal(standings);

    setTimeout(() => {
      document.getElementById('race-screen')?.classList.add('hidden');
      document.getElementById('homepage-screen')?.classList.remove('hidden');
    }, 5000);
  }, 250);
}

function showResultsModal(standings) {
  const modal = document.getElementById('results-modal');
  const list = document.getElementById('results-list');
  const winnerEl = document.getElementById('winner-banner');
  modal?.classList.remove('hidden');

  const winner = standings[0];
  if (winner && winnerEl) {
    winnerEl.textContent = `🏆 WINNER: ${winner.name}`;
  }

  if (list) {
    list.innerHTML = standings
      .map(s => `<div>#${s.rank} — <strong>${s.name}</strong></div>`)
      .join('');
  }
  hideRemovedBarsAndControls();
}

socket.on('raceStandings', standings => {
  showResultsModal(standings);
});

socket.on('returnToLobby', room => {
  raceActive = false;
  autoGasActive = false;
  updateAutoGasButtonVisual();
  updateEngineSound(0, false, false);
  document.getElementById('race-screen')?.classList.add('hidden');
  document.getElementById('homepage-screen')?.classList.remove('hidden');
  renderRoomPlayers(room);
});

let mirrorRenderSkip = 0;

function renderMirrorAndImpactCameras(dt) {
  mirrorRenderSkip++;
  const mobileView = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches;
  const renderEvery = mobileView ? 4 : 2;
  if (myKart && mirrorRenderer && mirrorCamera && scene && mirrorRenderSkip % renderEvery === 0) {
    const backDirX = -Math.sin(kartState.rotation);
    const backDirZ = -Math.cos(kartState.rotation);
    mirrorCamera.position.set(
      myKart.position.x + backDirX * 2.2,
      myKart.position.y + 2.1,
      myKart.position.z + backDirZ * 2.2
    );
    mirrorCamera.lookAt(
      myKart.position.x + backDirX * 28,
      myKart.position.y + 1.5,
      myKart.position.z + backDirZ * 28
    );
    mirrorRenderer.render(scene, mirrorCamera);
  }

  const impactBox = document.getElementById('skill-impact-cam');
  if (impactCamObj && (impactCamWaitingForHit || impactCamMaxTimer > 0)) {
    impactCamMaxTimer -= dt;

    if (impactRenderer && impactCamera && scene) {
      const focus = impactCamObj.position;
      impactCamera.position.set(focus.x + 9.0, focus.y + 7.5, focus.z + 9.0);
      impactCamera.lookAt(focus.x, focus.y + 1.0, focus.z);
      impactRenderer.render(scene, impactCamera);
    }

    if (impactCamMaxTimer <= 0) {
      impactCamObj = null;
      impactCamWaitingForHit = false;
      impactCamMaxTimer = 0;
      impactBox?.classList.add('hidden');
      // Main chase camera remains authoritative; the skill camera is only a picture-in-picture view.
      if (camera && myKart) camera.lookAt(myKart.position.x, myKart.position.y + 1.5, myKart.position.z);
    }
  } else {
    impactBox?.classList.add('hidden');
  }
}

let lastTime = performance.now();

function animateRace() {
  if (!document.getElementById('race-screen')?.classList.contains('hidden')) {
    animFrameId = requestAnimationFrame(animateRace);
  }

  const now = performance.now();
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  animateScenery(dt, now * 0.004);
  updateEffectsAndSkids(dt);

  if (angelReviveAnimTimer > 0 && myKart && myKart.userData.angel) {
    angelReviveAnimTimer -= dt;
    myKart.userData.angel.position.y = 4.6 + Math.sin(angelReviveAnimTimer * 8) * 0.35;
    if (angelReviveAnimTimer <= 0) {
      myKart.userData.angel.visible = false;
    }
  }

  if (raceActive && myKart) {
    raceTimeLeft = Math.max(0, raceTimeLeft - dt);
    const timerEl = document.getElementById('hud-timer');
    if (timerEl) timerEl.textContent = formatCountdownTime(raceTimeLeft);
    if (raceTimeLeft <= 0) {
      finishRaceLocally();
      return;
    }

    if (!kartDestroyed) {
      updateMyKart(dt);
      checkKartCollisions(dt);
      updateItemBoxes(dt);
      updateJumpPads(dt);
      updateTurboArrowPads(dt);
      updateTrapsMissilesAndMeteors(dt);
      checkLapProgress();
    } else if (myKart.position.y > 0 || kartState.verticalVel > 0) {
      myKart.position.y = Math.max(0, myKart.position.y + kartState.verticalVel * dt);
      kartState.verticalVel -= 35 * dt;
    }

    updateDirectionArrow();
    updateAIRacers(dt);
    drawMinimap();
  }

  if (myKart && camera) {
    const fwdX = Math.sin(kartState.rotation);
    const fwdZ = Math.cos(kartState.rotation);

    if (cameraMode === 1) {
      const desiredCamPos = new THREE.Vector3(
        myKart.position.x - fwdX * 10.5,
        myKart.position.y + 13.5,
        myKart.position.z - fwdZ * 10.5
      );
      camera.position.lerp(desiredCamPos, 0.16);
      camera.lookAt(
        myKart.position.x + fwdX * 6,
        myKart.position.y + 1.0,
        myKart.position.z + fwdZ * 6
      );
    } else if (cameraMode === 2) {
      const desiredCamPos = new THREE.Vector3(
        myKart.position.x + fwdX * 10.2,
        myKart.position.y + 4.3,
        myKart.position.z + fwdZ * 10.2
      );
      camera.position.lerp(desiredCamPos, 0.16);
      camera.lookAt(
        myKart.position.x,
        myKart.position.y + 1.1,
        myKart.position.z
      );
    } else {
      const camOffset = new THREE.Vector3(
        -fwdX * 12.5,
        6.4,
        -fwdZ * 12.5
      );
      const desiredCamPos = myKart.position.clone().add(camOffset);
      camera.position.lerp(desiredCamPos, 0.14);
      camera.lookAt(
        myKart.position.x + fwdX * 4,
        myKart.position.y + 1.8,
        myKart.position.z + fwdZ * 4
      );
    }
  }

  if (renderer && scene && camera) {
    const mobileRender = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches;
    mobileFrameCounter++;
    // Render the main view every animation frame. Half-rate rendering made mobile motion visibly judder.
    renderer.render(scene, camera);
  }

  renderMirrorAndImpactCameras(dt);
}

function updateDirectionArrow() {
  if (!directionArrow || !myKart || !trackSamples.length) return;
  const closest = getClosestTrackSample(myKart.position);
  const currentIdx = trackSamples.indexOf(closest.sample);
  const targetSample = trackSamples[(currentIdx + 12) % trackSamples.length];

  directionArrow.position.set(
    myKart.position.x,
    myKart.position.y + 3.7 + Math.sin(performance.now() * 0.008) * 0.2,
    myKart.position.z
  );

  const dx = targetSample.point.x - myKart.position.x;
  const dz = targetSample.point.z - myKart.position.z;
  directionArrow.rotation.y = Math.atan2(dx, dz);

  const offRoad = closest.dist > ROAD_HALF_WIDTH - 1.5;
  directionArrow.children.forEach(part => {
    part.material.color.setHex(offRoad ? 0xfacc15 : 0x4ade80);
  });
}

function updateEffectsAndSkids(dt) {
  for (let i = debrisPieces.length - 1; i >= 0; i--) {
    const p = debrisPieces[i];
    p.userData.life -= dt;
    p.userData.vy -= 26 * dt;
    p.position.x += p.userData.vx * dt;
    p.position.y = Math.max(0.15, p.position.y + p.userData.vy * dt);
    p.position.z += p.userData.vz * dt;
    p.rotation.x += p.userData.rx * dt;
    p.rotation.y += p.userData.ry * dt;
    p.rotation.z += p.userData.rz * dt;
    if (p.userData.life <= 0) {
      scene.remove(p);
      debrisPieces.splice(i, 1);
    }
  }

  for (let i = meteorFireParticles.length - 1; i >= 0; i--) {
    const fp = meteorFireParticles[i];
    fp.userData.life -= dt;
    fp.position.y += fp.userData.vy * dt;
    fp.position.x += fp.userData.vx * dt;
    fp.position.z += fp.userData.vz * dt;
    const s = Math.max(0.05, fp.userData.life / fp.userData.maxLife);
    fp.scale.setScalar(s);
    fp.material.opacity = s * 0.85;
    if (fp.userData.life <= 0) {
      scene.remove(fp);
      meteorFireParticles.splice(i, 1);
    }
  }

  for (let i = activeLightningBolts.length - 1; i >= 0; i--) {
    const lb = activeLightningBolts[i];
    lb.userData.life -= dt;
    if (lb.userData.life <= 0) {
      scene.remove(lb);
      activeLightningBolts.splice(i, 1);
    }
  }

  for (let i = effectRings.length - 1; i >= 0; i--) {
    const r = effectRings[i];
    r.userData.scale += r.userData.speed * dt;
    r.scale.set(r.userData.scale, r.userData.scale, 1);
    r.material.opacity = Math.max(0, 0.88 * (1 - r.userData.scale / r.userData.maxScale));
    if (r.userData.scale >= r.userData.maxScale) {
      scene.remove(r);
      effectRings.splice(i, 1);
    }
  }

  for (let i = skidMarks.length - 1; i >= 0; i--) {
    const m = skidMarks[i];
    m.userData.life -= dt;
    if (m.userData.life < 1.2) {
      m.material.opacity = Math.max(0, (m.userData.life / 1.2) * 0.72);
    }
    if (m.userData.life <= 0) {
      scene.remove(m);
      skidMarks.splice(i, 1);
    }
  }

  Object.values(activeTraps).forEach(trapObj => {
    if (trapObj.userData && trapObj.userData.pulseMesh) {
      const s = 0.85 + Math.sin(performance.now() * 0.014) * 0.35;
      trapObj.userData.pulseMesh.scale.set(s, s, s);
    }
  });
}

function animateScenery(dt, timeSec) {
  clouds.forEach(c => {
    c.position.x += c.userData.speed * dt;
    if (c.position.x > 480) c.position.x = -480;
  });

  for (let i = 0; i < windAnimatedTrees.length; i++) {
    const prop = windAnimatedTrees[i];
    const ud = prop.userData;
    if (ud.isAsteroid) {
      prop.rotation.y += 0.35 * dt;
      prop.position.y = ud.baseY + Math.sin(timeSec * 0.8 + ud.swayPhase) * 0.9;
    } else {
      prop.rotation.z = Math.sin(timeSec * 0.75 + ud.swayPhase) * 0.045;
      prop.rotation.x = Math.cos(timeSec * 0.55 + ud.swayPhase) * 0.025;
    }
  }

  for (let i = 0; i < ambientSceneryMotes.length; i++) {
    const m = ambientSceneryMotes[i];
    const ud = m.userData;
    m.position.x += ud.vx * dt;
    m.position.y += ud.vy * dt + Math.sin(timeSec * 1.6 + ud.phase) * 1.4 * dt;
    m.position.z += ud.vz * dt;

    if (m.position.x > 520) m.position.x = -520;
    if (m.position.y < 1.5) m.position.y = 66;
    if (m.position.y > 76) m.position.y = 4;
    if (m.position.z > 520) m.position.z = -520;
    if (m.position.z < -520) m.position.z = 520;
  }

  seaFishList.forEach(fish => {
    const ud = fish.userData;
    ud.angle += ud.speed * dt;
    const nx = ud.centerX + Math.cos(ud.angle) * ud.orbitRadius;
    const nz = ud.centerZ + Math.sin(ud.angle) * ud.orbitRadius;
    const jumpArc = Math.max(0, Math.sin(timeSec * 3.1 + ud.phase)) * ud.jumpHeight;
    const ny = -0.3 + jumpArc;
    fish.position.set(nx, ny, nz);
    const tx = -Math.sin(ud.angle) * (ud.speed >= 0 ? 1 : -1);
    const tz = Math.cos(ud.angle) * (ud.speed >= 0 ? 1 : -1);
    fish.rotation.y = Math.atan2(tx, tz);
    fish.rotation.x = Math.cos(timeSec * 3.1 + ud.phase) * 0.65;
  });

  seaWhalesList.forEach(whale => {
    const ud = whale.userData;
    ud.angle += ud.speed * dt;
    const nx = ud.centerX + Math.cos(ud.angle) * ud.orbitRadius;
    const nz = ud.centerZ + Math.sin(ud.angle) * ud.orbitRadius;
    const jumpArc = Math.max(0, Math.sin(timeSec * 1.65 + ud.phase)) * ud.jumpHeight;
    const ny = -0.5 + jumpArc;
    whale.position.set(nx, ny, nz);
    const tx = -Math.sin(ud.angle);
    const tz = Math.cos(ud.angle);
    whale.rotation.y = Math.atan2(tx, tz);
    whale.rotation.x = Math.cos(timeSec * 1.65 + ud.phase) * 0.72;
  });

  floatingSceneryProps.forEach(fr => {
    fr.rotation.z += 0.55 * dt;
    fr.position.y = fr.userData.baseY + Math.sin(timeSec * 1.3 + fr.userData.phase) * 3.0;
  });

  if (starsMesh) {
    starsMesh.rotation.y += 0.006 * dt;
  }

  birds.forEach(b => {
    const ud = b.userData;
    ud.orbitAngle += ud.orbitSpeed * dt;
    b.position.x = Math.cos(ud.orbitAngle) * ud.orbitRadius;
    b.position.z = Math.sin(ud.orbitAngle) * ud.orbitRadius;
    b.position.y = ud.baseY + Math.sin(timeSec * 1.4 + ud.flapOffset) * 2.2;
    b.rotation.y = -ud.orbitAngle;

    const flap = Math.sin(timeSec * 3.8 + ud.flapOffset) * 0.55;
    ud.wingA.rotation.z = flap;
    ud.wingB.rotation.z = -flap;
  });

  if (dragons.length === 2) {
    const [d1, d2] = dragons;
    const tNow = performance.now() * 0.0012;

    d1.position.set(
      Math.cos(tNow) * 75 - 18,
      88 + Math.sin(tNow * 2.2) * 8,
      Math.sin(tNow) * 65 - 45
    );
    d2.position.set(
      Math.cos(tNow + Math.PI) * 75 + 18,
      90 + Math.cos(tNow * 2.1) * 8,
      Math.sin(tNow + Math.PI) * 65 - 45
    );

    d1.lookAt(d2.position);
    d2.lookAt(d1.position);

    [d1, d2].forEach((d, idx) => {
      const wingFlap = Math.sin(tNow * 7.5 + idx) * 0.65;
      d.userData.wingL.rotation.z = wingFlap;
      d.userData.wingR.rotation.z = -wingFlap;

      d.userData.breathTimer -= dt;
      if (d.userData.breathTimer <= 0) {
        d.userData.breathTimer = 2.0;
        const targetDragon = idx === 0 ? d2 : d1;
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(1.55, 8, 8),
          new THREE.MeshBasicMaterial({ color: d.userData.color })
        );
        orb.position.copy(d.position).add(new THREE.Vector3(0, 2.5, 0));
        const dir = targetDragon.position.clone().sub(orb.position).normalize();
        orb.userData = { vel: dir.multiplyScalar(78), life: 1.3 };
        scene.add(orb);
        dragonFireballs.push(orb);
      }
    });
  }

  for (let i = dragonFireballs.length - 1; i >= 0; i--) {
    const fb = dragonFireballs[i];
    fb.position.addScaledVector(fb.userData.vel, dt);
    fb.userData.life -= dt;
    if (fb.userData.life <= 0) {
      scene.remove(fb);
      dragonFireballs.splice(i, 1);
    }
  }
}

function getClosestTrackSample(pos) {
  let best = trackSamples[0];
  let bestDistSq = Infinity;
  const posY = pos.y !== undefined ? pos.y : 0;

  for (let i = 0; i < trackSamples.length; i++) {
    const s = trackSamples[i];
    const dx = pos.x - s.point.x;
    const dz = pos.z - s.point.z;
    const dy = (posY - s.point.y) * 1.4;
    const dSq = dx * dx + dz * dz + dy * dy;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      best = s;
    }
  }
  return { sample: best, dist: Math.hypot(pos.x - best.point.x, pos.z - best.point.z), t: best.t };
}

function checkKartCollisions(dt) {
  if (crashCooldown > 0) {
    crashCooldown -= dt;
    return;
  }

  const rivals = [
    ...aiRacers.filter(b => !b.destroyed).map(b => b.mesh),
    ...(isBotSession ? [] : Object.values(remoteKarts))
  ];

  for (const other of rivals) {
    const dx = myKart.position.x - other.position.x;
    const dz = myKart.position.z - other.position.z;
    const dy = Math.abs(myKart.position.y - other.position.y);
    const dist = Math.hypot(dx, dz);

    if (dist < 4.4 && dy < 4.2) {
      crashCooldown = 0.42;
      const nx = dist > 0.001 ? dx / dist : Math.sin(kartState.rotation);
      const nz = dist > 0.001 ? dz / dist : Math.cos(kartState.rotation);

      myKart.position.x += nx * 2.2;
      myKart.position.z += nz * 2.2;
      // Strong visible arcade-kart shove instead of allowing overlapping meshes to ghost through.
      kartState.vx = nx * 30;
      kartState.vz = nz * 30;
      kartState.verticalVel = Math.max(kartState.verticalVel, 4.5);
      kartState.speed = Math.max(18, kartState.speed * 0.68);
      if (other.userData) {
        other.position.x -= nx * 0.9;
        other.position.z -= nz * 0.9;
      }

      spawnEffectRing(
        (myKart.position.x + other.position.x) * 0.5,
        (myKart.position.z + other.position.z) * 0.5,
        0xf97316,
        9,
        myKart.position.y + 0.35
      );
      dealKartDamage(16, null, 'crash');
      break;
    }
  }
}

function updateMyKart(dt) {
  const slowMult = kartState.slowTimer > 0 ? 0.72 : 1.0;
  if (kartState.slowTimer > 0) kartState.slowTimer -= dt;

  const isReversed = kartState.reverseTimer > 0;
  if (kartState.reverseTimer > 0) kartState.reverseTimer -= dt;

  const isUfoFloating = kartState.ufoFloatTimer > 0;
  if (kartState.ufoFloatTimer > 0) kartState.ufoFloatTimer -= dt;
  if (myKart.userData.ufoBeamMesh) {
    myKart.userData.ufoBeamMesh.visible = isUfoFloating;
  }

  const isBoosting = kartState.boostTimer > 0;
  if (kartState.boostTimer > 0) kartState.boostTimer -= dt;

  const maxSpeed = (BASE_KART_SPEED + (isBoosting ? 24 : 0)) * slowMult;
  const accel = (44 + (isBoosting ? 28 : 0)) * slowMult;

  if (kartState.shieldTimer > 0) kartState.shieldTimer -= dt;
  myKart.userData.shieldMesh.visible = kartState.shieldTimer > 0;

  let throttleInput = 0;
  if (keys['KeyW'] || keys['ArrowUp'] || autoGasActive) throttleInput = 1;
  else if (keys['KeyS'] || keys['ArrowDown']) throttleInput = -1;
  if (isReversed) throttleInput *= -1;

  if (throttleInput > 0 || isBoosting) {
    kartState.speed += accel * dt;
  } else if (throttleInput < 0) {
    kartState.speed -= accel * 1.2 * dt;
  } else {
    kartState.speed *= 0.94;
    if (Math.abs(kartState.speed) < 0.15) kartState.speed = 0;
  }

  const steerLeft = keys['KeyA'] || keys['ArrowLeft'];
  const steerRight = keys['KeyD'] || keys['ArrowRight'];
  const wantDrift = keys['ShiftLeft'] || keys['ShiftRight'];
  const dirSign = kartState.speed >= 0 ? 1 : -1;

  if (wantDrift && Math.abs(kartState.speed) > 16 && (steerLeft || steerRight || kartState.driftDir !== 0)) {
    if (kartState.driftDir === 0) kartState.driftDir = steerLeft ? 1 : -1;
    kartState.driftCharge += dt;
    const driftTurn = (kartState.driftDir * 1.45 + (steerLeft ? 1.1 : 0) + (steerRight ? -1.1 : 0)) * 1.65;
    kartState.rotation += driftTurn * dirSign * dt;
  } else {
    kartState.driftDir = 0;
    kartState.driftCharge = 0;

    if (Math.abs(kartState.speed) > 1) {
      if (steerLeft) kartState.rotation += 2.25 * dirSign * dt;
      if (steerRight) kartState.rotation -= 2.25 * dirSign * dt;
    }
  }

  if (!isBoosting) {
    const chargeGain = (Math.abs(kartState.speed) > 8 ? 14 : 6) * dt + (kartState.driftDir !== 0 ? 12 * dt : 0);
    kartState.turboFuel = Math.min(100, kartState.turboFuel + chargeGain);
    updateTurboHUD();
  }

  const body = myKart.userData.kartBody;
  if (body) {
    const targetRoll = kartState.driftDir * -0.26 + (steerLeft ? -0.08 : steerRight ? 0.08 : 0);
    const targetYawOffset = kartState.driftDir * 0.34;
    body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, targetRoll, 0.2);
    body.rotation.y = THREE.MathUtils.lerp(body.rotation.y, targetYawOffset, 0.2);
  }

  const closest = getClosestTrackSample(myKart.position);
  const roadY = closest.sample.point.y + 0.05;

  const isDriftingNow = kartState.driftDir !== 0;
  if (myKart.userData.sparks) {
    const [sL, sR] = myKart.userData.sparks;
    sL.visible = isDriftingNow;
    sR.visible = isDriftingNow;
    if (isDriftingNow) {
      const sparkColor = kartState.driftCharge >= 1.4 ? 0xa855f7 : kartState.driftCharge >= 0.7 ? 0xf97316 : 0x38bdf8;
      sL.material.color.setHex(sparkColor);
      sR.material.color.setHex(sparkColor);
      sL.rotation.x += 22 * dt;
      sR.rotation.x += 22 * dt;

      if (skidMarks.length < 60) {
        const cosR = Math.cos(kartState.rotation);
        const sinR = Math.sin(kartState.rotation);
        spawnSkidMark(
          myKart.position.x - cosR * 1.3 + sinR * 1.25,
          myKart.position.z + sinR * 1.3 + cosR * 1.25,
          roadY,
          kartState.rotation
        );
        spawnSkidMark(
          myKart.position.x + cosR * 1.3 + sinR * 1.25,
          myKart.position.z - sinR * 1.3 + cosR * 1.25,
          roadY,
          kartState.rotation
        );
      }
    }
  }

  kartState.speed = Math.max(-24, Math.min(maxSpeed, kartState.speed));

  updateEngineSound(Math.abs(kartState.speed), isBoosting, raceActive && !kartDestroyed);

  kartState.vx *= Math.pow(0.08, dt);
  kartState.vz *= Math.pow(0.08, dt);

  myKart.position.x += (Math.sin(kartState.rotation) * kartState.speed + kartState.vx) * dt;
  myKart.position.z += (Math.cos(kartState.rotation) * kartState.speed + kartState.vz) * dt;
  myKart.rotation.y = kartState.rotation;

  if (isUfoFloating) {
    const floatTargetY = roadY + 6.5;
    myKart.position.y = THREE.MathUtils.lerp(myKart.position.y, floatTargetY, Math.min(1, 3.2 * dt));
    kartState.verticalVel = 0;
  } else if (myKart.position.y > roadY || kartState.verticalVel > 0) {
    myKart.position.y += kartState.verticalVel * dt;
    const gravity = myKart.position.y > roadY + 1.5 ? 16 : 38;
    kartState.verticalVel -= gravity * dt;
    if (myKart.position.y <= roadY) {
      myKart.position.y = roadY;
      kartState.verticalVel = 0;
    }
  } else {
    myKart.position.y = THREE.MathUtils.lerp(myKart.position.y, roadY, 0.35);
  }

  const postMoveClosest = getClosestTrackSample(myKart.position);
  const maxAllowedDist = ROAD_HALF_WIDTH - 1.2;
  if (postMoveClosest.dist > maxAllowedDist) {
    const toCenter = postMoveClosest.sample.point.clone().sub(myKart.position).setY(0).normalize();
    myKart.position.x = postMoveClosest.sample.point.x - toCenter.x * maxAllowedDist;
    myKart.position.z = postMoveClosest.sample.point.z - toCenter.z * maxAllowedDist;
    const tan = postMoveClosest.sample.tangent;
    const forwardAlign = Math.sin(kartState.rotation) * tan.x + Math.cos(kartState.rotation) * tan.z;
    kartState.rotation = Math.atan2(tan.x * (forwardAlign >= 0 ? 1 : -1), tan.z * (forwardAlign >= 0 ? 1 : -1));
    kartState.speed = Math.max(20, Math.abs(kartState.speed) * 0.85) * (forwardAlign >= 0 ? 1 : -1);
  }

  const speedEl = document.getElementById('hud-speed');
  if (speedEl) speedEl.textContent = Math.round(Math.abs(kartState.speed) * 3.4);

  if (!isBotSession) {
    socket.emit('playerMove', {
      x: myKart.position.x,
      y: myKart.position.y,
      z: myKart.position.z,
      rotation: kartState.rotation,
      driftDir: kartState.driftDir,
      boosting: isBoosting,
      shielded: kartState.shieldTimer > 0,
      lap: kartState.lap
    });
  }
}

function updateAIRacers(dt) {
  aiRacers.forEach((bot, idx) => {
    if (bot.destroyed) {
      bot.respawnTimer -= dt;
      if (bot.mesh.userData && bot.mesh.userData.angel) {
        bot.mesh.userData.angel.position.y = 4.5 + Math.sin(performance.now() * 0.008) * 0.3;
      }
      if (bot.respawnTimer <= 0) {
        bot.destroyed = false;
        bot.hp = 100;
        bot.slowTimer = 0;
        bot.reverseTimer = 0;
        bot.ufoFloatTimer = 0;
        if (bot.mesh.userData && bot.mesh.userData.kartBody) {
          bot.mesh.userData.kartBody.visible = true;
          bot.mesh.userData.kartBody.rotation.set(0, 0, 0);
          bot.mesh.userData.kartBody.position.y = 0;
        }
        if (bot.mesh.userData && bot.mesh.userData.angel) {
          bot.mesh.userData.angel.visible = false;
        }
        if (bot.mesh.userData && bot.mesh.userData.ufoBeamMesh) {
          bot.mesh.userData.ufoBeamMesh.visible = false;
        }
      }
      return;
    }

    if (bot.slowTimer > 0) bot.slowTimer = Math.max(0, bot.slowTimer - dt * 2.5);
    if (bot.reverseTimer > 0) bot.reverseTimer = Math.max(0, bot.reverseTimer - dt * 2.5);
    if (bot.ufoFloatTimer > 0) bot.ufoFloatTimer = Math.max(0, bot.ufoFloatTimer - dt * 2.5);
    if (bot.boostTimer > 0) bot.boostTimer -= dt;

    if (bot.mesh.userData && bot.mesh.userData.ufoBeamMesh) {
      bot.mesh.userData.ufoBeamMesh.visible = bot.ufoFloatTimer > 0;
    }

    const worldSpeed = BASE_KART_SPEED;
    const approxCurveLength = trackSamples.length * 2.2;
    const prevT = bot.t;
    bot.t = (bot.t + (worldSpeed * dt) / approxCurveLength + 1) % 1;

    if (prevT < 0.5 && bot.t >= 0.5) bot.passedHalfway = true;
    if (bot.passedHalfway && prevT > 0.85 && bot.t < 0.15) {
      bot.passedHalfway = false;
      bot.lap++;
      if (bot.lap > 3) bot.finished = true;
    }

    const basePt = trackCurve.getPoint(bot.t);
    const elevY = getBridgeElevation(bot.t) + (bot.ufoFloatTimer > 0 ? 5.5 : 0);
    const tan = trackCurve.getTangent(bot.t).normalize();
    const rt = new THREE.Vector3().crossVectors(tan, new THREE.Vector3(0, 1, 0)).normalize();
    const weave = Math.sin(performance.now() * 0.002 + idx * 2) * 3.5;

    bot.mesh.position.set(
      basePt.x + rt.x * (bot.laneOffset + weave),
      elevY + 0.05,
      basePt.z + rt.z * (bot.laneOffset + weave)
    );
    bot.mesh.rotation.y = Math.atan2(tan.x, tan.z);

    Object.entries(activeTraps).forEach(([trapId, trapMesh]) => {
      const trap = trapMesh.userData;
      const dist = Math.hypot(bot.mesh.position.x - trapMesh.position.x, bot.mesh.position.z - trapMesh.position.z);
      const yDiff = Math.abs(bot.mesh.position.y - trapMesh.position.y);
      if (dist < 3.4 && yDiff < 2.8) {
        if (trap.type === 'question_reverse') {
          playSoundCue('hit');
          spawnEffectRing(bot.mesh.position.x, bot.mesh.position.z, 0xc084fc, 14, bot.mesh.position.y + 0.35);
          if (trap.ownerId === myPlayerId) {
            notifySkillImpactConfirmed(`❓ REVERSE -> ${bot.name}!`, bot.mesh);
          }
        } else {
          const isCritTrap = CRITICAL_SKILLS.has(trap.type);
          const exploded = damageBotWithSkill(bot, isCritTrap ? 999 : 28, isCritTrap);
          if (trap.ownerId === myPlayerId) {
            notifySkillImpactConfirmed(exploded ? `💥 BOOM ${bot.name}!` : `⚡ HIT ${bot.name}!`, bot.mesh);
          }
        }
        scene.remove(trapMesh);
        delete activeTraps[trapId];
      }
    });

    bot.skillTimer -= dt;
    if (bot.skillTimer <= 0) {
      bot.skillTimer = 5.4 + idx * 0.9;
      if (idx === 0) {
        spawnLocalTrap({
          id: `ai_trap_${idx}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          ownerId: bot.id,
          type: 'question_reverse',
          x: basePt.x - tan.x * 4.5,
          y: elevY + 0.05,
          z: basePt.z - tan.z * 4.5
        });
      } else if (idx === 1) {
        spawnBouncingBall(bot.id, bot.mesh.position, Math.atan2(tan.x, tan.z));
      } else {
        spawnMissile({
          attackerId: bot.id,
          skillKind: 'missile',
          x: bot.mesh.position.x,
          y: elevY + 1.25,
          z: bot.mesh.position.z,
          rotation: Math.atan2(tan.x, tan.z)
        });
      }
    }
  });
}

function updateItemBoxes(dt) {
  itemBoxes.forEach(box => {
    if (!box.userData.active) return;
    box.rotation.y += 2.2 * dt;
    box.rotation.x += 1.6 * dt;

    if (myKart.position.distanceTo(box.position) < 3.6) {
      box.userData.active = false;
      box.visible = false;
      setTimeout(() => {
        box.userData.active = true;
        box.visible = true;
      }, 3500);

      playSoundCue('boost');
      kartState.heldSkill = ALL_SKILLS[Math.floor(Math.random() * ALL_SKILLS.length)];
      updateSkillHUD();
    }
  });
}

function updateTurboArrowPads(dt) {
  const clockSec = performance.now() * 0.008;
  turboArrowPads.forEach(pad => {
    const ud = pad.userData;
    if (ud.cooldown > 0) ud.cooldown -= dt;

    const activeStep = Math.floor(clockSec + ud.phase) % ud.chevrons.length;
    ud.chevrons.forEach((ch, idx) => {
      const lit = idx === activeStep;
      ch.material.color.setHex(lit ? 0xffffff : ud.palette[idx % ud.palette.length]);
      ch.scale.set(lit ? 1.12 : 1.0, 1.0, lit ? 1.15 : 1.0);
    });

    const flatDist = Math.hypot(myKart.position.x - pad.position.x, myKart.position.z - pad.position.z);
    const heightDiff = Math.abs(myKart.position.y - pad.position.y);
    if (flatDist < 4.4 && heightDiff < 2.2 && ud.cooldown <= 0) {
      ud.cooldown = 1.4;
      kartState.boostTimer = Math.max(kartState.boostTimer, 0.75);
      playSoundCue('boost');
      spawnEffectRing(pad.position.x, pad.position.z, 0x22c55e, 9, pad.position.y + 0.25);
    }
  });
}

function updateJumpPads(dt) {
  jumpPads.forEach(pad => {
    pad.rotation.y += 2.5 * dt;
    if (pad.userData.cooldown > 0) pad.userData.cooldown -= dt;

    const flatDist = Math.hypot(myKart.position.x - pad.position.x, myKart.position.z - pad.position.z);
    const heightDiff = Math.abs(myKart.position.y - pad.position.y);
    if (flatDist < 3.2 && heightDiff < 2.0 && pad.userData.cooldown <= 0) {
      pad.userData.cooldown = 1.2;
      kartState.verticalVel = 18.5;
      playSoundCue('boost');
      spawnEffectRing(pad.position.x, pad.position.z, 0x22d3ee, 8, pad.position.y + 0.2);
    }
  });
}

function updateTrapsMissilesAndMeteors(dt) {
  Object.values(activeTraps).forEach(trapMesh => {
    const trap = trapMesh.userData;
    if (trap.ownerId === myPlayerId) return;
    const dist = Math.hypot(myKart.position.x - trapMesh.position.x, myKart.position.z - trapMesh.position.z);
    const yDiff = Math.abs(myKart.position.y - trapMesh.position.y);
    if (dist < 3.2 && yDiff < 2.6) {
      if (!isBotSession) {
        socket.emit('removeTrap', trap.id);
      }
      scene.remove(trapMesh);
      delete activeTraps[trap.id];

      if (trap.type === 'question_reverse') {
        kartState.reverseTimer = 3.5;
        kartState.slowTimer = 2.0;
        playSoundCue('hit');
        spawnEffectRing(myKart.position.x, myKart.position.z, 0xc084fc, 14, myKart.position.y + 0.35);
      } else {
        const isCrit = CRITICAL_SKILLS.has(trap.type);
        applySkillHitDamage(trap.ownerId, trap.type, isCrit ? 999 : 26);
      }
    }
  });

  for (let i = activeBouncingBalls.length - 1; i >= 0; i--) {
    const ball = activeBouncingBalls[i];
    const ud = ball.userData;
    ud.life -= dt;

    const roadInfo = getClosestTrackSample(ball.position);
    const roadSample = roadInfo.sample;
    const spd = Math.max(28, Math.hypot(ud.vx, ud.vz));
    // Gentle steering toward the track, without locking every ball into a straight line.
    if (roadInfo.dist > ROAD_HALF_WIDTH * 0.72) {
      const toRoadYaw = Math.atan2(roadSample.point.x - ball.position.x, roadSample.point.z - ball.position.z);
      ud.vx = THREE.MathUtils.lerp(ud.vx, Math.sin(toRoadYaw) * spd, Math.min(1, 1.35 * dt));
      ud.vz = THREE.MathUtils.lerp(ud.vz, Math.cos(toRoadYaw) * spd, Math.min(1, 1.35 * dt));
    }
    // Reflect from either side wall with a small random angle so each rebound feels different.
    if (roadInfo.dist > ROAD_HALF_WIDTH - 2.0) {
      const side = new THREE.Vector2(roadSample.right.x, roadSample.right.z).normalize();
      const velocity = new THREE.Vector2(ud.vx, ud.vz);
      const lateral = velocity.dot(side);
      velocity.addScaledVector(side, -2 * lateral);
      const jitter = (Math.random() - 0.5) * 0.42;
      const cs = Math.cos(jitter), sn = Math.sin(jitter);
      ud.vx = (velocity.x * cs - velocity.y * sn) * 0.88;
      ud.vz = (velocity.x * sn + velocity.y * cs) * 0.88;
      ball.position.x = roadSample.point.x + roadSample.right.x * Math.sign(ball.position.clone().sub(roadSample.point).dot(new THREE.Vector3(roadSample.right.x, 0, roadSample.right.z))) * (ROAD_HALF_WIDTH - 2.4);
      ball.position.z = roadSample.point.z + roadSample.right.z * Math.sign(ball.position.clone().sub(roadSample.point).dot(new THREE.Vector3(roadSample.right.x, 0, roadSample.right.z))) * (ROAD_HALF_WIDTH - 2.4);
    }
    ball.position.x += ud.vx * dt;
    ball.position.z += ud.vz * dt;
    ud.vy -= 34 * dt;
    ball.position.y += ud.vy * dt;

    const floorY = getClosestTrackSample(ball.position).sample.point.y + 1.05;
    if (ball.position.y <= floorY) {
      ball.position.y = floorY;
      ud.bouncesLeft--;
      spawnEffectRing(ball.position.x, ball.position.z, ud.colorHex || 0xfacc15, 7, floorY - 0.8);
      if (ud.bouncesLeft <= 0) {
        scene.remove(ball);
        activeBouncingBalls.splice(i, 1);
        continue;
      }
      ud.vy = 12.5 + Math.random() * 4.5;
      const reboundAngle = (Math.random() - 0.5) * 0.75;
      const oldVx = ud.vx, oldVz = ud.vz;
      ud.vx = oldVx * Math.cos(reboundAngle) - oldVz * Math.sin(reboundAngle);
      ud.vz = oldVx * Math.sin(reboundAngle) + oldVz * Math.cos(reboundAngle);
    }

    let hitEnemy = false;
    for (const bot of aiRacers) {
      if (!bot.destroyed && bot.id !== ud.attackerId && ball.position.distanceTo(bot.mesh.position) < 4.5) {
        spawnEffectRing(ball.position.x, ball.position.z, ud.colorHex || 0xfacc15, 16, ball.position.y);
        damageBotWithSkill(bot, 999, true);
        if (ud.attackerId === myPlayerId) {
          notifySkillImpactConfirmed(`⚽ BOOM! ${bot.name} HIT!`, bot.mesh);
        }
        hitEnemy = true;
        break;
      }
    }

    if (!hitEnemy && ud.attackerId !== myPlayerId && ball.position.distanceTo(myKart.position) < 3.8) {
      spawnEffectRing(ball.position.x, ball.position.z, ud.colorHex || 0xfacc15, 16, ball.position.y);
      applySkillHitDamage(ud.attackerId, 'bouncing_ball', 999);
      hitEnemy = true;
    }

    if (hitEnemy || ud.life <= 0) {
      scene.remove(ball);
      activeBouncingBalls.splice(i, 1);
    }
  }

  for (let i = activeMissiles.length - 1; i >= 0; i--) {
    const m = activeMissiles[i];
    const ud = m.userData;
    ud.life -= dt;

    let steerTarget = null;
    if (ud.attackerId === myPlayerId) {
      if (ud.lockedTargetObj && (!ud.lockedBotRef || !ud.lockedBotRef.destroyed)) {
        steerTarget = ud.lockedTargetObj.position;
      } else {
        const nextOpp = getTargetableOpponent(360);
        if (nextOpp) {
          ud.lockedTargetObj = nextOpp.mesh;
          ud.lockedBotRef = nextOpp.isBot ? nextOpp.botRef : null;
          steerTarget = nextOpp.mesh.position;
        }
      }
    }

    if (steerTarget) {
      const desiredYaw = Math.atan2(steerTarget.x - m.position.x, steerTarget.z - m.position.z);
      let diff = desiredYaw - ud.rotation;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      ud.rotation += THREE.MathUtils.clamp(diff, -8.5 * dt, 8.5 * dt);
    } else {
      const roadAhead = getRoadPointAhead(m.position, 5);
      const roadYaw = Math.atan2(roadAhead.x - m.position.x, roadAhead.z - m.position.z);
      let diff = roadYaw - ud.rotation;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      ud.rotation += THREE.MathUtils.clamp(diff, -5.0 * dt, 5.0 * dt);
    }

    const mSpeed = 88;
    m.rotation.y = ud.rotation;
    m.position.x += Math.sin(ud.rotation) * mSpeed * dt;
    m.position.z += Math.cos(ud.rotation) * mSpeed * dt;
    const roadY = getClosestTrackSample(m.position).sample.point.y + 1.25;
    m.position.y = THREE.MathUtils.lerp(m.position.y, roadY, 0.35);

    let hitSomething = false;
    for (const bot of aiRacers) {
      if (!bot.destroyed && bot.id !== ud.attackerId && m.position.distanceTo(bot.mesh.position) < 4.5) {
        const isCrit = CRITICAL_SKILLS.has(ud.skillKind);
        damageBotWithSkill(bot, isCrit ? 999 : 36, isCrit);
        if (ud.attackerId === myPlayerId) {
          notifySkillImpactConfirmed(`💥 CRIT HIT ${bot.name}!`, bot.mesh);
        }
        hitSomething = true;
        break;
      }
    }

    if (!hitSomething && ud.attackerId !== myPlayerId && m.position.distanceTo(myKart.position) < 3.6) {
      const isCrit = CRITICAL_SKILLS.has(ud.skillKind);
      applySkillHitDamage(ud.attackerId, ud.skillKind || 'missile', isCrit ? 999 : 34);
      hitSomething = true;
    }

    if (hitSomething || ud.life <= 0) {
      scene.remove(m);
      activeMissiles.splice(i, 1);
    }
  }

  for (let i = activeMeteors.length - 1; i >= 0; i--) {
    const met = activeMeteors[i];
    const ud = met.userData;

    if (ud.lockedEnemyMesh && (!ud.lockedBotRef || !ud.lockedBotRef.destroyed)) {
      ud.targetX = ud.lockedEnemyMesh.position.x;
      ud.targetZ = ud.lockedEnemyMesh.position.z;
      ud.groundY = getClosestTrackSample({ x: ud.targetX, z: ud.targetZ }).sample.point.y;
    }

    met.position.x = THREE.MathUtils.lerp(met.position.x, ud.targetX, Math.min(1, 14 * dt));
    met.position.z = THREE.MathUtils.lerp(met.position.z, ud.targetZ, Math.min(1, 14 * dt));
    met.position.y -= 78 * dt;

    if (ud.coreMesh) {
      ud.coreMesh.rotation.x += 12 * dt;
      ud.coreMesh.rotation.z += 9 * dt;
    }

    ud.trailTimer -= dt;
    if (ud.trailTimer <= 0 && meteorFireParticles.length < 45) {
      ud.trailTimer = 0.04;
      const sparkMat = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.45 ? 0xf97316 : 0xfacc15,
        transparent: true,
        opacity: 0.85
      });
      const spark = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), sparkMat);
      spark.position.set(
        met.position.x + (Math.random() - 0.5) * 3.2,
        met.position.y + 2.5 + Math.random() * 2.5,
        met.position.z + (Math.random() - 0.5) * 3.2
      );
      spark.userData = {
        vx: (Math.random() - 0.5) * 8,
        vy: 6 + Math.random() * 7,
        vz: (Math.random() - 0.5) * 8,
        life: 0.35,
        maxLife: 0.35
      };
      scene.add(spark);
      meteorFireParticles.push(spark);
    }

    if (met.position.y <= ud.groundY + 1.5) {
      spawnEffectRing(ud.targetX, ud.targetZ, 0xef4444, 24, ud.groundY + 0.35);
      spawnEffectRing(ud.targetX, ud.targetZ, 0xfacc15, 16, ud.groundY + 0.55);

      aiRacers.forEach(bot => {
        if (!bot.destroyed) {
          const dBot = Math.hypot(bot.mesh.position.x - ud.targetX, bot.mesh.position.z - ud.targetZ);
          if (dBot < 16 || (ud.lockedBotRef && ud.lockedBotRef === bot)) {
            damageBotWithSkill(bot, 999, true);
            if (ud.attackerId === myPlayerId) {
              notifySkillImpactConfirmed(`☄️ METEOR CRIT ${bot.name}!`, bot.mesh);
            }
          }
        }
      });

      if (ud.attackerId !== myPlayerId) {
        const dMe = Math.hypot(myKart.position.x - ud.targetX, myKart.position.z - ud.targetZ);
        if (dMe < 14) {
          applySkillHitDamage(ud.attackerId, 'meteor', 999);
        }
      }

      scene.remove(met);
      activeMeteors.splice(i, 1);
    }
  }
}

function checkLapProgress() {
  const closest = getClosestTrackSample(myKart.position);
  const t = closest.t;

  if (t > 0.42 && t < 0.65) {
    kartState.passedHalfway = true;
  }

  if (kartState.passedHalfway && t < 0.14) {
    kartState.passedHalfway = false;
    kartState.lap++;
    document.getElementById('hud-lap').textContent = String(Math.min(3, kartState.lap));

    if (kartState.lap > 3) {
      finishRaceLocally();
    }
  }
}

function drawMinimap() {
  const canvas = document.getElementById('minimap-canvas');
  if (!canvas || !trackSamples.length || !myKart) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < trackSamples.length; i += 5) {
    const p = trackSamples[i].point;
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }

  const pad = 16;
  const spanX = Math.max(10, maxX - minX);
  const spanZ = Math.max(10, maxZ - minZ);
  const scale = Math.min((w - pad * 2) / spanX, (h - pad * 2) / spanZ);
  const offX = (w - spanX * scale) * 0.5 - minX * scale;
  const offY = (h - spanZ * scale) * 0.5 - minZ * scale;

  ctx.beginPath();
  for (let i = 0; i < trackSamples.length; i += 6) {
    const p = trackSamples[i].point;
    const x = p.x * scale + offX;
    const y = p.z * scale + offY;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)';
  ctx.lineWidth = 4;
  ctx.stroke();

  if (!isBotSession) {
    Object.values(remoteKarts).forEach(rk => {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(rk.position.x * scale + offX, rk.position.z * scale + offY, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  aiRacers.forEach(bot => {
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(bot.mesh.position.x * scale + offX, bot.mesh.position.z * scale + offY, 3.2, 0, Math.PI * 2);
    ctx.fill();
  });

  const px = myKart.position.x * scale + offX;
  const py = myKart.position.z * scale + offY;
  ctx.fillStyle = '#4ade80';
  ctx.beginPath();
  ctx.arc(px, py, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

window.addEventListener('resize', () => {
  applyGameResponsiveFixes();
  if (!camera || !renderer) return;
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  const mobile = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 0.75 : 1.35));
  renderer.setSize(w, h);
  if (mirrorRenderer) mirrorRenderer.setSize(mobile ? 120 : 152, mobile ? 70 : 88);
  if (impactRenderer) impactRenderer.setSize(mobile ? 120 : 152, mobile ? 70 : 88);
});

function createBillboardPhotoTexture(imagePath) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 16;
  ctx.strokeRect(16, 16, 992, 480);

  const texture = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in texture && THREE.SRGBColorSpace) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.clearRect(0, 0, 1024, 512);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 1024, 512);

    const scale = Math.min(960 / img.width, 448 / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const dx = (1024 - drawW) * 0.5;
    const dy = (512 - drawH) * 0.5;
    ctx.drawImage(img, dx, dy, drawW, drawH);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 16;
    ctx.strokeRect(16, 16, 992, 480);
    texture.needsUpdate = true;
  };
  img.src = imagePath;

  return texture;
}

function addBillboardToTrack(imagePath, trackPositionT = 0.14) {
  if (!scene || !trackSamples.length) return;
  const clampedT = Math.max(0, Math.min(0.99, trackPositionT));
  const sampleIdx = Math.floor(clampedT * (trackSamples.length - 1));
  const s = trackSamples[sampleIdx];
  const sideOffset = ROAD_HALF_WIDTH + 12;
  const bx = s.point.x + s.right.x * sideOffset;
  const bz = s.point.z + s.right.z * sideOffset;
  const by = Math.max(0, s.point.y);

  const boardGroup = new THREE.Group();
  boardGroup.name = 'custom_track_billboard';
  boardGroup.position.set(bx, by, bz);

  const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.75 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.65 });

  const leftPost = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 16, 8), postMat);
  leftPost.position.set(-8.2, 8, 0);

  const rightPost = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 16, 8), postMat);
  rightPost.position.set(8.2, 8, 0);

  const backing = new THREE.Mesh(new THREE.BoxGeometry(23.2, 11.2, 0.8), frameMat);
  backing.position.set(0, 15.5, 0);

  const photoTex = createBillboardPhotoTexture(imagePath);
  const photoMat = new THREE.MeshBasicMaterial({ map: photoTex, side: THREE.DoubleSide });

  const frontPhoto = new THREE.Mesh(new THREE.PlaneGeometry(22.0, 10.0), photoMat);
  frontPhoto.position.set(0, 15.5, 0.42);

  const backPhoto = new THREE.Mesh(new THREE.PlaneGeometry(22.0, 10.0), photoMat);
  backPhoto.rotation.y = Math.PI;
  backPhoto.position.set(0, 15.5, -0.42);

  boardGroup.add(leftPost, rightPost, backing, frontPhoto, backPhoto);
  // Face the racing line so drivers see the photo board as they approach.
  boardGroup.lookAt(s.point.x, by + 15.5, s.point.z);
  scene.add(boardGroup);
  return boardGroup;
}
You’re out of attachments for now. Upgrade your plan for more, or try again tomorrow after 10:50 AM.




