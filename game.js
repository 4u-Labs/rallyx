/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(() => {
  'use strict';

  const S = window.RallyXSprites;
  const M = window.RallyXMaps;
  const A = window.RallyXAudio;

  const VIEW_W = 224;
  const VIEW_H = 224;
  const HUD_W = 64;
  const SCREEN_W = VIEW_W + HUD_W; // 288
  const SCREEN_H = 224;
  const TILE = 16;

  const DIR_VEC = {
    N: { x: 0, y: -1 },
    E: { x: 1, y: 0 },
    S: { x: 0, y: 1 },
    W: { x: -1, y: 0 }
  };
  const OPPOSITE = { N: 'S', S: 'N', E: 'W', W: 'E' };
  const DIAG_MAP = {
    'N,E': 'NE', 'E,N': 'NE',
    'E,S': 'SE', 'S,E': 'SE',
    'S,W': 'SW', 'W,S': 'SW',
    'W,N': 'NW', 'N,W': 'NW'
  };

  // --- Bilingual i18n ---
  const I18N = {
    pt: {
      title_short: 'RALLY-X · CONSOLE 1980',
      crt_on: '📺 CRT: ON',
      crt_off: '📺 CRT: OFF',
      sound_on: '🔊 Som: ON',
      sound_off: '🔇 Som: OFF',
      fullscreen: '⛶ Tela Cheia',
      install: '📲 Instalar App',
      help: '❓ Ajuda',
      donate: '♡ Apoiar',
      pwr_lbl: 'ENERGIA',
      ed_lbl: 'EDIÇÃO',
      skill_lbl: 'NÍVEL',
      coin_lbl: '25¢ FICHA',
      start_lbl: '1P INICIAR',
      pause_lbl: 'PAUSA',
      reset_lbl: 'RESET',
      smoke_lbl: 'FUMAÇA',
      led_pwr: 'LIGADO',
      led_crd: 'FICHA',
      led_fuel: 'COMB.',
      help_title: 'Manual do Console Rally-X (1980)',
      help_intro: 'Recriação fiel do clássico arcade de 1980. Colete as 10 bandeiras amarelas antes que o combustível acabe e despiste os carros vermelhos usando cortina de fumaça!',
      help_keys_title: 'Controles do Teclado & Console',
      help_k1: 'Setas / WASD / Joystick: Dirigir o carro azul',
      help_k2: 'Espaço / Z / X / Shift / Botão SMOKE: Soltar fumaça',
      help_k3: 'C ou 5 / 25¢ FICHA: Inserir ficha (crédito)',
      help_k4: '1 ou Enter / 1P INICIAR: Começar partida',
      help_k5: 'P: Pausa • M: Som • R: Reiniciar',
      help_scores_title: 'Melhores Pontuações (Local)',
      eco_title: '4u-Labs — Aplicativos, suporte e comunidade',
      eco_inst: 'Institucional',
      eco_comm: 'Comunidade & Redes',
      eco_portal: 'Portal 4U',
      eco_store: 'Loja de Apps',
      eco_help: 'Central de Ajuda',
      eco_about: 'Sobre 4U',
      eco_terms: 'Termos',
      eco_privacy: 'Privacidade',
      eco_donate: '♡ Apoiar o Projeto (PayPal)',
      hs_title: 'NOVO RECORDE! DIGITE SUAS INICIAIS',
      hs_save: 'SALVAR RECORDE',
      ios_install: 'Para instalar no iOS/Safari: toque em Compartilhar ➔ "Adicionar à Tela de Início".',
      privacy_link: 'Privacidade',
      terms_link: 'Termos',
      support_link: 'Suporte'
    },
    en: {
      title_short: 'RALLY-X · 1980 CONSOLE',
      crt_on: '📺 CRT: ON',
      crt_off: '📺 CRT: OFF',
      sound_on: '🔊 Sound: ON',
      sound_off: '🔇 Sound: OFF',
      fullscreen: '⛶ Fullscreen',
      install: '📲 Install App',
      help: '❓ Help',
      donate: '♡ Donate',
      pwr_lbl: 'POWER',
      ed_lbl: 'EDITION',
      skill_lbl: 'SKILL',
      coin_lbl: '25¢ COIN',
      start_lbl: '1P START',
      pause_lbl: 'PAUSE',
      reset_lbl: 'RESET',
      smoke_lbl: 'SMOKE',
      led_pwr: 'POWER',
      led_crd: 'CREDIT',
      led_fuel: 'FUEL',
      help_title: 'Rally-X Retro Console Manual (1980)',
      help_intro: 'Authentic 1980 arcade recreation. Collect all 10 yellow flags before fuel runs out and stun red chase cars with your smoke screen!',
      help_keys_title: 'Keyboard & Console Controls',
      help_k1: 'Arrows / WASD / Joystick: Steer the blue car',
      help_k2: 'Space / Z / X / Shift / SMOKE Button: Drop smoke',
      help_k3: 'C or 5 / 25¢ COIN: Insert coin (credit)',
      help_k4: '1 or Enter / 1P START: Start game',
      help_k5: 'P: Pause • M: Mute • R: Reset',
      help_scores_title: 'Top High Scores (Local)',
      eco_title: '4u-Labs — Apps, support and community',
      eco_inst: 'Institutional',
      eco_comm: 'Community & Social',
      eco_portal: '4U Portal',
      eco_store: 'App Store',
      eco_help: 'Help Center',
      eco_about: 'About 4U',
      eco_terms: 'Terms',
      eco_privacy: 'Privacy',
      eco_donate: '♡ Support Project (PayPal)',
      hs_title: 'NEW HIGH SCORE! ENTER INITIALS',
      hs_save: 'SAVE RECORD',
      ios_install: 'To install on iOS/Safari: tap Share ➔ "Add to Home Screen".',
      privacy_link: 'Privacy',
      terms_link: 'Terms',
      support_link: 'Support'
    }
  };

  function detectInitialLang() {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'pt' || urlLang === 'en') return urlLang;
    const saved = localStorage.getItem('4u_lang');
    if (saved === 'pt' || saved === 'en') return saved;
    return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  }

  let lang = detectInitialLang();
  const HS_STORAGE_KEY = 'rallyx_4ulabs_highscores_v1';
  const DEFAULT_SCORES = [
    { name: 'NAM', score: 20000 },
    { name: '4UL', score: 14500 },
    { name: 'FBG', score: 10000 },
    { name: 'RX8', score: 7500 },
    { name: 'ACE', score: 5000 }
  ];

  function loadHighScores() {
    try {
      const raw = localStorage.getItem(HS_STORAGE_KEY);
      if (!raw) return [...DEFAULT_SCORES];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed.slice(0, 5);
    } catch (_) {}
    return [...DEFAULT_SCORES];
  }

  function saveHighScores(list) {
    try {
      localStorage.setItem(HS_STORAGE_KEY, JSON.stringify(list.slice(0, 5)));
    } catch (_) {}
  }

  // --- DOM Elements ---
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const crtScreen = document.getElementById('crt-screen');
  const crtOffOverlay = document.getElementById('crt-off-overlay');
  const ledPower = document.getElementById('led-power');
  const ledCredit = document.getElementById('led-credit');
  const ledFuel = document.getElementById('led-fuel');
  const joystickEl = document.getElementById('arcade-joystick');
  const joystickKnob = document.getElementById('joystick-knob');
  const btnSmoke = document.getElementById('btn-smoke');
  const swPower = document.getElementById('sw-power');
  const swEdition = document.getElementById('sw-edition');
  const swSkill = document.getElementById('sw-skill');
  const btnCoin = document.getElementById('btn-coin');
  const btnStart = document.getElementById('btn-start');
  const btnPause = document.getElementById('btn-pause');
  const btnReset = document.getElementById('btn-reset');
  const btnCrt = document.getElementById('btn-crt');
  const btnSound = document.getElementById('btn-sound');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnLang = document.getElementById('btn-lang');
  const btn4uLabs = document.getElementById('btn-4ulabs');
  const btnHelp = document.getElementById('btn-help');
  const btnPwaInstall = document.getElementById('btn-pwa-install');

  const modal4u = document.getElementById('modal-4ulabs');
  const modalHelp = document.getElementById('modal-help');
  const modalHs = document.getElementById('modal-highscore');
  const hsListEl = document.getElementById('hs-table-body');
  const hsInput = document.getElementById('hs-initials-input');
  const hsSaveBtn = document.getElementById('hs-save-btn');

  // --- Game State ---
  let powerOn = true;
  let crtEnabled = true;
  let edition = '1980'; // '1980' | '1981'
  let skill = 'normal'; // 'normal' | 'pro'
  let paused = false;
  let credits = 0;
  let highScores = loadHighScores();
  let highScore = highScores[0].score;

  let state = 'ATTRACT'; // OFF | ATTRACT | DEMO | ROUND_INTRO | PLAYING | CRASH | ROUND_CLEAR | GAME_OVER
  let stateTimer = 0;
  let attractTime = 0;
  let globalTick = 0;

  let score = 0;
  let extraLifeAwarded = false;
  let lives = 3;
  let round = 1;
  let fuel = 100;
  let lowFuelBeepTimer = 0;

  let mapData = null;
  let mapCanvas = null;
  let roundCfg = null;

  let player = null;
  let enemies = [];
  let flags = [];
  let rocks = [];
  let smokes = [];
  let popups = [];
  let flagsCollectedThisRound = 0;
  let doublePointsActive = false;
  let smokeQueue = 0;
  let smokeQueueTimer = 0;
  let smokeCooldown = 0;
  let shakeTimer = 0;
  let fuelDrainRemaining = 0;
  let fuelTickStep = 0;

  // Input State
  let heldDir = null;
  let queuedDir = null;
  let queueTimer = 0;
  let joyPointerId = null;
  let smokePointerId = null;
  const activeKeys = new Set();

  function getEdPalette() {
    return S.EDITION_PALETTES[edition] || S.EDITION_PALETTES['1980'];
  }

  // --- Helper: Pre-render Maze Terrain ---
  function buildMapCanvas(map) {
    const pal = getEdPalette();
    const c = document.createElement('canvas');
    c.width = map.width;
    c.height = map.height;
    const mctx = c.getContext('2d');
    mctx.imageSmoothingEnabled = false;
    mctx.fillStyle = pal.ROAD;
    mctx.fillRect(0, 0, map.width, map.height);

    const isWall = (col, row) => {
      if (col < 0 || row < 0 || col >= map.cols || row >= map.rows) return true;
      return map.grid[row][col] === 1;
    };

    for (let r = 0; r < map.rows; r++) {
      for (let c0 = 0; c0 < map.cols; c0++) {
        if (map.grid[r][c0] === 1) {
          S.drawWallTile(mctx, isWall, c0, r, c0 * TILE, r * TILE, pal);
        }
      }
    }

    // Subtle start-grid line
    mctx.fillStyle = pal.BORDER;
    const px = map.playerSpawn.col * TILE;
    const py = map.playerSpawn.row * TILE;
    mctx.fillRect(px + 2, py + 15, 12, 1);
    return c;
  }

  function isPassable(col, row, allowRocks = false) {
    if (col < 0 || row < 0 || col >= mapData.cols || row >= mapData.rows) return false;
    if (mapData.grid[row][col] === 1) return false;
    if (!allowRocks && rocks.some((rk) => rk.col === col && rk.row === row)) return false;
    return true;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function checkConnectivity(testRocks) {
    const blocked = new Set(testRocks.map((r) => `${r.col},${r.row}`));
    const start = `${mapData.playerSpawn.col},${mapData.playerSpawn.row}`;
    const visited = new Set([start]);
    const q = [mapData.playerSpawn];
    let totalRoad = 0;
    for (let r = 0; r < mapData.rows; r++) {
      for (let c = 0; c < mapData.cols; c++) {
        if (mapData.grid[r][c] === 0 && !blocked.has(`${c},${r}`)) totalRoad++;
      }
    }
    while (q.length) {
      const cur = q.shift();
      for (const d of ['N', 'E', 'S', 'W']) {
        const nc = cur.col + DIR_VEC[d].x;
        const nr = cur.row + DIR_VEC[d].y;
        const key = `${nc},${nr}`;
        if (
          nc >= 0 && nr >= 0 && nc < mapData.cols && nr < mapData.rows &&
          mapData.grid[nr][nc] === 0 && !blocked.has(key) && !visited.has(key)
        ) {
          visited.add(key);
          q.push({ col: nc, row: nr });
        }
      }
    }
    return visited.size === totalRoad;
  }

  function createCar(col, row, dir, isPlayer) {
    return {
      x: col * TILE + 8,
      y: row * TILE + 8,
      dir,
      prevDir: dir,
      turnAnimTimer: 0,
      isPlayer,
      state: 'ACTIVE', // ACTIVE | SPINNING | WAITING
      spinTimer: 0,
      spinFrame: 0,
      waitTimer: 0,
      bias: Math.random()
    };
  }

  function setupRound(resetFlags = true) {
    roundCfg = M.getRoundConfig(round, edition, skill);
    mapData = M.parseMaze(roundCfg.mazeIndex);
    mapCanvas = buildMapCanvas(mapData);

    fuel = 100;
    lowFuelBeepTimer = 0;
    smokes = [];
    popups = [];
    smokeQueue = 0;
    smokeCooldown = 0;

    if (resetFlags) {
      flagsCollectedThisRound = 0;
      doublePointsActive = false;

      rocks = [];
      const rockPool = shuffle(mapData.rockCandidates);
      for (const rc of rockPool) {
        if (rocks.length >= roundCfg.rockCount) break;
        const candidate = [...rocks, rc];
        if (checkConnectivity(candidate)) {
          rocks.push({ col: rc.col, row: rc.row, x: rc.col * TILE + 8, y: rc.row * TILE + 8 });
        }
      }

      const flagPool = shuffle(mapData.flagCandidates).filter(
        (fc) => !rocks.some((rk) => rk.col === fc.col && rk.row === fc.row)
      );
      flags = [];
      for (let i = 0; i < Math.min(roundCfg.flagCount, flagPool.length); i++) {
        const f = flagPool[i];
        let type = 'NORMAL';
        if (i === 0) type = 'SPECIAL';
        else if (i === 1 && roundCfg.hasLuckyFlag) type = 'LUCKY';
        flags.push({
          col: f.col,
          row: f.row,
          x: f.col * TILE + 8,
          y: f.row * TILE + 8,
          type,
          collected: false
        });
      }
    }

    resetCarsToGrid();
  }

  function resetCarsToGrid() {
    player = createCar(mapData.playerSpawn.col, mapData.playerSpawn.row, 'N', true);
    enemies = [];
    for (let i = 0; i < roundCfg.enemyCount; i++) {
      const sp = mapData.enemySpawns[i % mapData.enemySpawns.length];
      const e = createCar(sp.col, sp.row, 'N', false);
      e.waitTimer = roundCfg.isChallenging ? 9999 : 0.4 + i * 0.55;
      e.state = 'WAITING';
      enemies.push(e);
    }
    heldDir = null;
    queuedDir = null;
    smokes = [];
    smokeQueue = 0;
  }

  function addScore(pts) {
    score += pts;
    if (score > highScore) highScore = score;
    if (!extraLifeAwarded && score >= 20000) {
      extraLifeAwarded = true;
      lives = Math.min(lives + 1, 5);
      A.playExtraLife();
      popups.push({ x: player.x, y: player.y - 12, text: '1UP!', timer: 1.4, color: '#48D8F8' });
    }
  }

  function startNewGame() {
    if (credits <= 0) return;
    credits--;
    score = 0;
    extraLifeAwarded = false;
    lives = 3;
    round = 1;
    setupRound(true);
    state = 'ROUND_INTRO';
    stateTimer = 2.8;
    A.playRoundStart(edition);
    updateLeds();
  }

  function insertCoin() {
    if (!powerOn) return;
    A.ensureContext();
    credits = Math.min(credits + 1, 9);
    A.playCoin();
    updateLeds();
  }

  function triggerSmoke() {
    if (!powerOn || paused) return;
    if (state !== 'PLAYING') return;
    if (fuel <= 2 || smokeCooldown > 0) return;
    fuel = Math.max(0, fuel - 4.0);
    smokeCooldown = 0.36;
    smokeQueue = 3;
    smokeQueueTimer = 0;
    A.playSmoke();
  }

  function dropSmokePuff() {
    const v = DIR_VEC[player.dir];
    const sx = player.x - v.x * 11;
    const sy = player.y - v.y * 11;
    smokes.push({ x: sx, y: sy, age: 0, maxAge: 2.8 });
  }

  function steerInput(dir) {
    if (!dir) return;
    heldDir = dir;
    queuedDir = dir;
    queueTimer = 0.38;
  }

  // --- Movement & AI ---
  function moveCar(car, speed, dt, desiredDir) {
    const col = Math.floor(car.x / TILE);
    const row = Math.floor(car.y / TILE);
    const cx = col * TILE + 8;
    const cy = row * TILE + 8;
    const distX = car.x - cx;
    const distY = car.y - cy;
    const aligned = Math.abs(distX) <= 2.4 && Math.abs(distY) <= 2.4;

    if (desiredDir) {
      if (desiredDir === OPPOSITE[car.dir]) {
        car.prevDir = car.dir;
        car.dir = desiredDir;
        car.turnAnimTimer = 0.05;
      } else if (desiredDir !== car.dir && aligned) {
        const dv = DIR_VEC[desiredDir];
        if (isPassable(col + dv.x, row + dv.y, false)) {
          car.x = cx;
          car.y = cy;
          car.prevDir = car.dir;
          car.dir = desiredDir;
          car.turnAnimTimer = 0.075;
        }
      }
    }

    const v = DIR_VEC[car.dir];
    const step = speed * dt;
    const nextX = car.x + v.x * step;
    const nextY = car.y + v.y * step;

    if (v.x !== 0) car.y += (cy - car.y) * Math.min(1, dt * 18);
    if (v.y !== 0) car.x += (cx - car.x) * Math.min(1, dt * 18);

    const leadCol = Math.floor((nextX + v.x * 7.2) / TILE);
    const leadRow = Math.floor((nextY + v.y * 7.2) / TILE);

    if (isPassable(leadCol, leadRow, false)) {
      car.x = nextX;
      car.y = nextY;
    } else {
      car.x = cx;
      car.y = cy;
      if (car.isPlayer) {
        const perp = (car.dir === 'N' || car.dir === 'S') ? ['E', 'W'] : ['N', 'S'];
        for (const alt of perp) {
          const av = DIR_VEC[alt];
          if (isPassable(col + av.x, row + av.y, false)) {
            if (queuedDir === alt || heldDir === alt) {
              car.prevDir = car.dir;
              car.dir = alt;
              car.turnAnimTimer = 0.075;
              break;
            }
          }
        }
      }
    }

    if (car.turnAnimTimer > 0) {
      car.turnAnimTimer = Math.max(0, car.turnAnimTimer - dt);
    }
  }

  function pickEnemyDir(enemy, target) {
    const col = Math.floor(enemy.x / TILE);
    const row = Math.floor(enemy.y / TILE);
    const cx = col * TILE + 8;
    const cy = row * TILE + 8;

    if (Math.abs(enemy.x - cx) > 1.8 || Math.abs(enemy.y - cy) > 1.8) {
      return enemy.dir;
    }

    const candidates = ['N', 'E', 'S', 'W'].filter((d) => {
      if (d === OPPOSITE[enemy.dir]) return false;
      const dv = DIR_VEC[d];
      return isPassable(col + dv.x, row + dv.y, false);
    });

    if (candidates.length === 0) {
      const opp = OPPOSITE[enemy.dir];
      const dv = DIR_VEC[opp];
      return isPassable(col + dv.x, row + dv.y, false) ? opp : enemy.dir;
    }

    if (candidates.length === 1) return candidates[0];

    const tx = target.x + (enemy.bias - 0.5) * 48;
    const ty = target.y + (0.5 - enemy.bias) * 48;

    let bestDir = candidates[0];
    let bestScore = Infinity;
    for (const d of candidates) {
      const dv = DIR_VEC[d];
      const nx = (col + dv.x) * TILE + 8;
      const ny = (row + dv.y) * TILE + 8;
      const dist = Math.hypot(nx - tx, ny - ty) + (Math.random() * 6);
      if (dist < bestScore) {
        bestScore = dist;
        bestDir = d;
      }
    }
    return bestDir;
  }

  function pickDemoPlayerDir() {
    const col = Math.floor(player.x / TILE);
    const row = Math.floor(player.y / TILE);
    const cx = col * TILE + 8;
    const cy = row * TILE + 8;
    if (Math.abs(player.x - cx) > 1.8 || Math.abs(player.y - cy) > 1.8) return player.dir;

    const targetFlag = flags.find((f) => !f.collected) || { x: 256, y: 128 };
    const candidates = ['N', 'E', 'S', 'W'].filter((d) => {
      if (d === OPPOSITE[player.dir]) return false;
      const dv = DIR_VEC[d];
      return isPassable(col + dv.x, row + dv.y, false);
    });
    if (!candidates.length) return OPPOSITE[player.dir];
    let best = candidates[0];
    let bestD = Infinity;
    for (const d of candidates) {
      const dv = DIR_VEC[d];
      const nx = (col + dv.x) * TILE + 8;
      const ny = (row + dv.y) * TILE + 8;
      const dist = Math.hypot(nx - targetFlag.x, ny - targetFlag.y);
      if (dist < bestD) { bestD = dist; best = d; }
    }
    return best;
  }

  // --- Update Loop ---
  function update(dt) {
    globalTick += dt;
    if (!powerOn || paused) return;

    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);

    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].timer -= dt;
      popups[i].y -= dt * 10;
      if (popups[i].timer <= 0) popups.splice(i, 1);
    }

    if (state === 'ATTRACT') {
      attractTime += dt;
      if (attractTime > 10.0) {
        round = 1;
        setupRound(true);
        state = 'DEMO';
        stateTimer = 11.0;
      }
      return;
    }

    if (state === 'DEMO') {
      stateTimer -= dt;
      const demoDir = pickDemoPlayerDir();
      moveCar(player, roundCfg.playerSpeed, dt, demoDir);
      for (const e of enemies) {
        if (e.state === 'WAITING') {
          e.waitTimer -= dt;
          if (e.waitTimer <= 0) e.state = 'ACTIVE';
        } else {
          const ed = pickEnemyDir(e, player);
          moveCar(e, roundCfg.enemySpeed * 0.9, dt, ed);
        }
      }
      if (stateTimer <= 0) {
        state = 'ATTRACT';
        attractTime = 0;
      }
      return;
    }

    if (state === 'ROUND_INTRO') {
      stateTimer -= dt;
      if (stateTimer <= 0) {
        state = 'PLAYING';
        A.startBgm(roundCfg.isChallenging ? 'challenging' : 'main', edition);
        A.startEngine();
      }
      return;
    }

    if (state === 'CRASH') {
      stateTimer -= dt;
      if (stateTimer <= 0) {
        lives--;
        if (lives <= 0) {
          state = 'GAME_OVER';
          stateTimer = 3.2;
          A.playGameOver();
          checkHighScoreEntry();
        } else {
          fuel = 100;
          resetCarsToGrid();
          state = 'ROUND_INTRO';
          stateTimer = 2.8;
          A.playRoundStart(edition);
        }
      }
      return;
    }

    if (state === 'ROUND_CLEAR') {
      if (fuelDrainRemaining > 0) {
        const drain = Math.min(fuelDrainRemaining, dt * 45);
        fuelDrainRemaining -= drain;
        fuel = Math.max(0, fuel - drain);
        const pts = Math.round(drain * 10);
        if (pts > 0) addScore(pts);
        fuelTickStep++;
        if (fuelTickStep % 3 === 0) A.playFuelTick(fuelTickStep);
      } else {
        stateTimer -= dt;
        if (stateTimer <= 0) {
          round++;
          setupRound(true);
          state = 'ROUND_INTRO';
          stateTimer = 2.8;
          A.playRoundStart(edition);
        }
      }
      return;
    }

    if (state === 'GAME_OVER') {
      stateTimer -= dt;
      if (stateTimer <= 0 && modalHs.hidden) {
        state = 'ATTRACT';
        attractTime = 0;
      }
      return;
    }

    // --- PLAYING ---
    if (queueTimer > 0) {
      queueTimer -= dt;
      if (queueTimer <= 0) queuedDir = null;
    }

    if (smokeCooldown > 0) smokeCooldown = Math.max(0, smokeCooldown - dt);
    if (smokeQueue > 0) {
      smokeQueueTimer -= dt;
      if (smokeQueueTimer <= 0) {
        dropSmokePuff();
        smokeQueue--;
        smokeQueueTimer = 0.085;
      }
    }

    if (fuel > 0) {
      fuel = Math.max(0, fuel - roundCfg.fuelDrainRate * dt);
      A.setEngineLowFuel(fuel < 22);
      if (fuel < 22) {
        lowFuelBeepTimer -= dt;
        if (lowFuelBeepTimer <= 0) {
          lowFuelBeepTimer = 0.48;
          A.playLowFuelBeep();
        }
      }
    } else {
      A.setEngineLowFuel(true);
      if (roundCfg.isChallenging) {
        for (const e of enemies) {
          if (e.state === 'WAITING') e.state = 'ACTIVE';
        }
      }
    }

    const activePlayerSpeed = fuel > 0 ? roundCfg.playerSpeed : roundCfg.playerSpeed * 0.45;
    const desired = queuedDir || heldDir;
    moveCar(player, activePlayerSpeed, dt, desired);

    for (let i = smokes.length - 1; i >= 0; i--) {
      smokes[i].age += dt;
      if (smokes[i].age >= smokes[i].maxAge) smokes.splice(i, 1);
    }

    // Check Flag Collection
    for (const fl of flags) {
      if (fl.collected) continue;
      if (Math.hypot(player.x - fl.x, player.y - fl.y) < 12) {
        fl.collected = true;
        flagsCollectedThisRound++;
        const basePts = 100 * flagsCollectedThisRound;
        const pts = doublePointsActive ? basePts * 2 : basePts;
        addScore(pts);

        if (fl.type === 'SPECIAL') {
          doublePointsActive = true;
          A.playFlag(flagsCollectedThisRound, true, false);
          popups.push({ x: fl.x, y: fl.y - 6, text: `${pts} 2X`, timer: 1.2, color: '#FFFF00' });
        } else if (fl.type === 'LUCKY') {
          const bonus = Math.round(fuel * 15);
          addScore(bonus);
          fuel = Math.min(100, fuel + 25);
          A.playFlag(flagsCollectedThisRound, false, true);
          popups.push({ x: fl.x, y: fl.y - 6, text: 'LUCKY', timer: 1.2, color: '#48D8F8' });
        } else {
          A.playFlag(flagsCollectedThisRound, false, false);
          popups.push({ x: fl.x, y: fl.y - 6, text: String(pts), timer: 0.9, color: '#FFFFFF' });
        }

        if (flagsCollectedThisRound >= flags.length) {
          state = 'ROUND_CLEAR';
          fuelDrainRemaining = fuel;
          stateTimer = 1.3;
          A.playRoundClear();
          return;
        }
      }
    }

    for (const rk of rocks) {
      if (Math.hypot(player.x - rk.x, player.y - rk.y) < 11) {
        triggerCrash();
        return;
      }
    }

    for (const e of enemies) {
      if (e.state === 'WAITING') {
        e.waitTimer -= dt;
        if (e.waitTimer <= 0) e.state = 'ACTIVE';
        continue;
      }

      if (e.state === 'SPINNING') {
        e.spinTimer -= dt;
        e.spinFrame += dt * 24;
        if (e.spinTimer <= 0) e.state = 'ACTIVE';
        continue;
      }

      let hitSmoke = false;
      for (const sm of smokes) {
        if (Math.hypot(e.x - sm.x, e.y - sm.y) < 13) {
          hitSmoke = true;
          break;
        }
      }
      if (hitSmoke) {
        e.state = 'SPINNING';
        e.spinTimer = 2.8;
        e.spinFrame = 0;
        A.playEnemySpin();
        continue;
      }

      const ed = pickEnemyDir(e, player);
      moveCar(e, roundCfg.enemySpeed, dt, ed);

      if (Math.hypot(player.x - e.x, player.y - e.y) < 11.5) {
        triggerCrash();
        return;
      }
    }

    updateLeds();
  }

  function triggerCrash() {
    state = 'CRASH';
    stateTimer = 1.6;
    shakeTimer = 0.45;
    A.playCrash();
  }

  // --- Rendering ---
  function getCarSprite(car, set) {
    if (car.state === 'SPINNING') {
      const idx = Math.floor(car.spinFrame) % S.DIRS_8.length;
      return set[S.DIRS_8[idx]];
    }
    if (car.turnAnimTimer > 0) {
      const diag = DIAG_MAP[`${car.prevDir},${car.dir}`];
      if (diag && set[diag]) return set[diag];
    }
    return set[car.dir];
  }

  function renderPlayfield() {
    const camX = Math.max(0, Math.min(mapData.width - VIEW_W, Math.round(player.x - VIEW_W / 2)));
    const camY = Math.max(0, Math.min(mapData.height - VIEW_H, Math.round(player.y - VIEW_H / 2)));

    ctx.save();
    if (shakeTimer > 0) {
      const sx = Math.round((Math.random() - 0.5) * 4);
      const sy = Math.round((Math.random() - 0.5) * 4);
      ctx.translate(sx, sy);
    }
    ctx.beginPath();
    ctx.rect(0, 0, VIEW_W, VIEW_H);
    ctx.clip();

    ctx.drawImage(mapCanvas, camX, camY, VIEW_W, VIEW_H, 0, 0, VIEW_W, VIEW_H);

    const atlas = S.ensureAtlas();
    const enemySet = edition === '1981' ? atlas.enemyCars1981 : atlas.enemyCars1980;
    const flagFrame = Math.floor(globalTick * 6) % 2;

    for (const rk of rocks) {
      const dx = Math.round(rk.x - 8 - camX);
      const dy = Math.round(rk.y - 8 - camY);
      if (dx > -16 && dy > -16 && dx < VIEW_W && dy < VIEW_H) {
        ctx.drawImage(atlas.rock, dx, dy);
      }
    }

    for (const fl of flags) {
      if (fl.collected) continue;
      const dx = Math.round(fl.x - 8 - camX);
      const dy = Math.round(fl.y - 8 - camY);
      if (dx > -16 && dy > -16 && dx < VIEW_W && dy < VIEW_H) {
        const sprite = fl.type === 'SPECIAL'
          ? atlas.specialFlag[flagFrame]
          : fl.type === 'LUCKY'
            ? atlas.luckyFlag[flagFrame]
            : atlas.flag[flagFrame];
        ctx.drawImage(sprite, dx, dy);
      }
    }

    for (const sm of smokes) {
      const dx = Math.round(sm.x - 8 - camX);
      const dy = Math.round(sm.y - 8 - camY);
      const frame = sm.age < 0.25 ? 0 : sm.age > sm.maxAge - 0.45 ? 0 : (Math.floor(sm.age * 8) % 2) + 1;
      ctx.drawImage(atlas.smoke[frame], dx, dy);
    }

    for (const e of enemies) {
      const dx = Math.round(e.x - 8 - camX);
      const dy = Math.round(e.y - 8 - camY);
      if (dx > -16 && dy > -16 && dx < VIEW_W && dy < VIEW_H) {
        ctx.drawImage(getCarSprite(e, enemySet), dx, dy);
      }
    }

    const px = Math.round(player.x - 8 - camX);
    const py = Math.round(player.y - 8 - camY);
    if (state === 'CRASH') {
      const elapsed = 1.6 - stateTimer;
      const expIdx = Math.min(3, Math.floor(elapsed * 8));
      ctx.drawImage(atlas.explosion[expIdx], px, py);
      if (elapsed > 0.22) {
        ctx.fillStyle = '#000000';
        ctx.fillRect(px - 8, py - 14, 34, 11);
        S.drawText(ctx, 'BANG!', px - 6, py - 12, '#FFFF00', 1);
      }
    } else {
      ctx.drawImage(getCarSprite(player, atlas.playerCars), px, py);
    }

    for (const p of popups) {
      const dx = Math.round(p.x - camX - S.measureText(p.text, 1) / 2);
      const dy = Math.round(p.y - camY);
      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.fillRect(dx - 1, dy - 1, S.measureText(p.text, 1) + 2, 9);
      S.drawText(ctx, p.text, dx, dy, p.color, 1);
    }

    if (state === 'ROUND_INTRO') {
      ctx.fillStyle = 'rgba(0,0,0,0.82)';
      ctx.fillRect(34, 86, 156, 46);
      ctx.strokeStyle = '#FFFF00';
      ctx.strokeRect(34.5, 86.5, 155, 45);
      const label = roundCfg.isChallenging ? 'CHALLENGING' : `ROUND ${round}`;
      const sub = roundCfg.isChallenging ? 'STAGE!' : 'PLAYER 1 READY!';
      S.drawText(ctx, label, 112 - S.measureText(label, 1) / 2, 96, '#FFFF00', 1);
      S.drawText(ctx, sub, 112 - S.measureText(sub, 1) / 2, 112, '#48D8F8', 1);
    } else if (state === 'ROUND_CLEAR') {
      ctx.fillStyle = 'rgba(0,0,0,0.82)';
      ctx.fillRect(42, 92, 140, 32);
      ctx.strokeStyle = '#28A800';
      ctx.strokeRect(42.5, 92.5, 139, 31);
      const msg = 'ROUND CLEAR!';
      S.drawText(ctx, msg, 112 - S.measureText(msg, 1) / 2, 104, '#FFFF00', 1);
    } else if (state === 'GAME_OVER') {
      ctx.fillStyle = 'rgba(0,0,0,0.86)';
      ctx.fillRect(46, 94, 132, 30);
      ctx.strokeStyle = '#E81818';
      ctx.strokeRect(46.5, 94.5, 131, 29);
      const msg = 'GAME OVER';
      S.drawText(ctx, msg, 112 - S.measureText(msg, 1) / 2, 105, '#E81818', 1);
    } else if (state === 'DEMO') {
      if (Math.floor(globalTick * 2.5) % 2 === 0) {
        ctx.fillStyle = 'rgba(0,0,0,0.72)';
        ctx.fillRect(58, 8, 108, 13);
        S.drawText(ctx, 'DEMO - INSERT COIN', 62, 11, '#FFFF00', 1);
      }
    }

    ctx.restore();
  }

  function renderHudSidebar() {
    const x0 = VIEW_W;
    const pal = getEdPalette();
    ctx.fillStyle = pal.HUD_BG;
    ctx.fillRect(x0, 0, HUD_W, SCREEN_H);

    // HI-SCORE (white header, red digits)
    S.drawText(ctx, 'HI-SCORE', x0 + 8, 5, '#FFFFFF', 1);
    const hsStr = String(highScore).padStart(6, ' ');
    S.drawText(ctx, hsStr, x0 + 20, 15, '#E81818', 1);

    // 1UP (white header, cyan digits)
    S.drawText(ctx, '1UP', x0 + 8, 28, '#FFFFFF', 1);
    const scStr = String(score).padStart(6, ' ');
    S.drawText(ctx, scStr, x0 + 20, 38, '#48D8F8', 1);

    // FUEL (green label + dotted scale + yellow bar)
    S.drawText(ctx, 'FUEL', x0 + 18, 53, '#28D800', 1);
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = i < 3 ? '#E81818' : '#FFFFFF';
      ctx.fillRect(x0 + 4 + i * 4, 63, 2, 2);
    }
    ctx.fillStyle = '#181818';
    ctx.fillRect(x0 + 4, 67, 56, 7);
    const barW = Math.round((fuel / 100) * 56);
    const lowFlash = fuel < 22 && Math.floor(globalTick * 8) % 2 === 0;
    ctx.fillStyle = fuel < 22 ? (lowFlash ? '#E81818' : '#FF8800') : '#FFFF00';
    if (barW > 0) ctx.fillRect(x0 + 4, 67, barW, 7);

    // Full-width Royal Blue Radar
    const rx = x0 + 2;
    const ry = 80;
    const rw = HUD_W - 4;
    const rh = 96;
    ctx.fillStyle = pal.RADAR_BG;
    ctx.fillRect(rx, ry, rw, rh);

    if (mapData) {
      const scaleX = rw / mapData.width;
      const scaleY = rh / mapData.height;

      for (const fl of flags) {
        if (fl.collected) continue;
        if (fl.type === 'SPECIAL' && Math.floor(globalTick * 10) % 2 === 0) continue;
        ctx.fillStyle = fl.type === 'LUCKY' ? '#48D8F8' : '#FFFF00';
        ctx.fillRect(Math.round(rx + fl.x * scaleX) - 1, Math.round(ry + fl.y * scaleY) - 1, 2, 2);
      }

      ctx.fillStyle = '#E81818';
      for (const e of enemies) {
        ctx.fillRect(Math.round(rx + e.x * scaleX) - 1, Math.round(ry + e.y * scaleY) - 1, 2, 2);
      }

      if (Math.floor(globalTick * 12) % 2 === 0) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(Math.round(rx + player.x * scaleX) - 1, Math.round(ry + player.y * scaleY) - 1, 2, 2);
      }
    }

    // Upright Miniature F1 Life Cars
    const atlas = S.ensureAtlas();
    const lifeSprite = edition === '1981' ? atlas.lifeCarYellow : atlas.lifeCarBlue;
    for (let i = 0; i < Math.max(0, lives - 1); i++) {
      ctx.drawImage(lifeSprite, x0 + 6 + i * 13, 182);
    }

    // ROUND & CREDIT
    S.drawText(ctx, `ROUND ${round}`, x0 + 6, 200, '#FFFFFF', 1);
    S.drawText(ctx, `CRD ${credits}`, x0 + 6, 212, '#FFFF00', 1);
  }

  function renderCastScreen() {
    ctx.fillStyle = S.PALETTE.CAST_BG;
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

    const atlas = S.ensureAtlas();
    const enemySet = edition === '1981' ? atlas.enemyCars1981 : atlas.enemyCars1980;
    const fFrame = Math.floor(globalTick * 5) % 2;

    S.drawText(ctx, 'CAST', 124, 14, '#FFFFFF', 1);

    ctx.drawImage(atlas.playerCars.E, 52, 34);
    S.drawText(ctx, 'MY CAR', 86, 39, '#FFFFFF', 1);

    ctx.drawImage(enemySet.E, 52, 56);
    S.drawText(ctx, 'RED CAR', 86, 61, '#FFFFFF', 1);

    ctx.drawImage(atlas.flag[fFrame], 52, 78);
    S.drawText(ctx, 'CHECK POINT', 86, 83, '#FFFFFF', 1);

    ctx.drawImage(atlas.specialFlag[fFrame], 52, 100);
    S.drawText(ctx, 'SPECIAL CHECK POINT', 86, 105, '#FFFFFF', 1);

    ctx.drawImage(atlas.luckyFlag[fFrame], 52, 122);
    S.drawText(ctx, 'LUCKY CHECK POINT', 86, 127, '#FFFFFF', 1);

    ctx.drawImage(atlas.rock, 52, 146);
    S.drawText(ctx, 'ROCK ( DANGER ! )', 86, 151, '#FFFFFF', 1);

    ctx.drawImage(atlas.smoke[2], 52, 170);
    S.drawText(ctx, 'SMOKE SCREEN', 86, 175, '#FFFFFF', 1);

    if (Math.floor(globalTick * 3) % 2 === 0) {
      const prompt = credits > 0 ? 'PRESS 1P START!' : 'INSERT 25¢ COIN';
      S.drawText(ctx, prompt, 144 - S.measureText(prompt, 1) / 2, 202, '#000000', 1);
    }
  }

  function renderAttract() {
    if (attractTime >= 5.0) {
      renderCastScreen();
      return;
    }

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#FFFF00' : '#E81818';
      ctx.fillRect(i * 8, 8, 8, 4);
      ctx.fillRect(i * 8, 52, 8, 4);
    }

    S.drawText(ctx, edition === '1981' ? 'NEW RALLY-X' : 'RALLY-X', edition === '1981' ? 24 : 60, 22, '#FFFF00', 3);

    const atlas = S.ensureAtlas();
    const enemySet = edition === '1981' ? atlas.enemyCars1981 : atlas.enemyCars1980;
    ctx.drawImage(atlas.playerCars.E, 46, 68);
    ctx.drawImage(atlas.smoke[2], 26, 68);
    ctx.drawImage(enemySet.E, 84, 68);
    ctx.drawImage(atlas.flag[Math.floor(globalTick * 5) % 2], 130, 68);
    ctx.drawImage(atlas.specialFlag[Math.floor(globalTick * 5) % 2], 164, 68);

    S.drawText(ctx, 'FLAG      100..1000 PTS', 48, 98, '#FFFFFF', 1);
    S.drawText(ctx, 'SPECIAL   2X BONUS!', 48, 112, '#FFFF00', 1);
    if (edition === '1981') {
      S.drawText(ctx, 'LUCKY     FUEL BONUS', 48, 126, '#48D8F8', 1);
    } else {
      S.drawText(ctx, 'SMOKE     STUN ENEMIES', 48, 126, '#48D8F8', 1);
    }

    S.drawText(ctx, `HIGH SCORE  ${String(highScore).padStart(6, '0')}`, 54, 148, '#E81818', 1);

    if (Math.floor(globalTick * 3) % 2 === 0) {
      const prompt = credits > 0 ? 'PRESS 1P START!' : 'INSERT 25¢ COIN';
      S.drawText(ctx, prompt, 144 - S.measureText(prompt, 1) / 2, 174, '#FFFF00', 1);
    }

    S.drawText(ctx, `CREDIT ${credits}  (${edition})`, 74, 194, '#FFFFFF', 1);
    S.drawText(ctx, '© 4U-LABS 1980 RETRO', 66, 208, '#988878', 1);
  }

  function render() {
    if (!powerOn) {
      ctx.fillStyle = '#040404';
      ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
      return;
    }

    if (state === 'ATTRACT') {
      renderAttract();
    } else {
      renderPlayfield();
      renderHudSidebar();
    }

    if (paused && state === 'PLAYING') {
      ctx.fillStyle = 'rgba(0,0,0,0.68)';
      ctx.fillRect(0, 0, VIEW_W, SCREEN_H);
      const pText = 'PAUSED';
      S.drawText(ctx, pText, VIEW_W / 2 - S.measureText(pText, 2) / 2, 102, '#FFFF00', 2);
    }
  }

  // --- Console LEDs & Controls Sync ---
  function updateLeds() {
    ledPower.classList.toggle('on', powerOn);
    ledCredit.classList.toggle('on', powerOn && credits > 0);
    const lowFuel = powerOn && state === 'PLAYING' && fuel < 22;
    ledFuel.classList.toggle('warn', lowFuel);
  }

  function updateJoystickVisual(dir) {
    const offsets = {
      N: 'translate(-50%, -82%)',
      S: 'translate(-50%, -18%)',
      W: 'translate(-82%, -50%)',
      E: 'translate(-18%, -50%)'
    };
    joystickKnob.style.transform = offsets[dir] || 'translate(-50%, -50%)';
  }

  // --- Keyboard Listeners ---
  const KEY_DIR = {
    ArrowUp: 'N', KeyW: 'N',
    ArrowRight: 'E', KeyD: 'E',
    ArrowDown: 'S', KeyS: 'S',
    ArrowLeft: 'W', KeyA: 'W'
  };

  window.addEventListener('keydown', (e) => {
    if (!modalHs.hidden || !modalHelp.hidden || !modal4u.hidden) {
      if (e.key === 'Escape') {
        modalHelp.hidden = true;
        modal4u.hidden = true;
      }
      return;
    }

    const dir = KEY_DIR[e.code];
    if (dir) {
      e.preventDefault();
      A.ensureContext();
      activeKeys.add(dir);
      steerInput(dir);
      updateJoystickVisual(dir);
      return;
    }

    if (e.code === 'Space' || e.code === 'KeyZ' || e.code === 'KeyX' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'ControlLeft') {
      e.preventDefault();
      A.ensureContext();
      btnSmoke.classList.add('pressed');
      triggerSmoke();
      return;
    }

    if (e.code === 'KeyC' || e.code === 'Digit5') {
      insertCoin();
    } else if (e.code === 'Digit1' || e.code === 'Enter') {
      if (state === 'ATTRACT' || state === 'DEMO' || state === 'GAME_OVER') {
        A.ensureContext();
        if (credits === 0) insertCoin();
        startNewGame();
      }
    } else if (e.code === 'KeyP') {
      togglePause();
    } else if (e.code === 'KeyM') {
      toggleMute();
    } else if (e.code === 'KeyR') {
      resetConsole();
    }
  });

  window.addEventListener('keyup', (e) => {
    const dir = KEY_DIR[e.code];
    if (dir) {
      activeKeys.delete(dir);
      const last = Array.from(activeKeys).pop() || null;
      heldDir = last;
      updateJoystickVisual(last);
    }
    if (e.code === 'Space' || e.code === 'KeyZ' || e.code === 'KeyX' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'ControlLeft') {
      btnSmoke.classList.remove('pressed');
    }
  });

  // --- Pointer Multi-Touch Joystick ---
  function handleJoystickPointer(e) {
    const rect = joystickEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < 10) {
      heldDir = null;
      updateJoystickVisual(null);
      return;
    }
    let dir;
    if (Math.abs(dx) > Math.abs(dy)) dir = dx > 0 ? 'E' : 'W';
    else dir = dy > 0 ? 'S' : 'N';
    steerInput(dir);
    updateJoystickVisual(dir);
  }

  joystickEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    A.ensureContext();
    joyPointerId = e.pointerId;
    joystickEl.setPointerCapture(e.pointerId);
    handleJoystickPointer(e);
  });

  joystickEl.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyPointerId) return;
    handleJoystickPointer(e);
  });

  const releaseJoystick = (e) => {
    if (e.pointerId !== joyPointerId) return;
    joyPointerId = null;
    heldDir = null;
    updateJoystickVisual(null);
  };
  joystickEl.addEventListener('pointerup', releaseJoystick);
  joystickEl.addEventListener('pointercancel', releaseJoystick);

  // --- Pointer Multi-Touch SMOKE Button ---
  btnSmoke.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    A.ensureContext();
    smokePointerId = e.pointerId;
    btnSmoke.setPointerCapture(e.pointerId);
    btnSmoke.classList.add('pressed');
    triggerSmoke();
  });

  const releaseSmoke = (e) => {
    if (e.pointerId !== smokePointerId) return;
    smokePointerId = null;
    btnSmoke.classList.remove('pressed');
  };
  btnSmoke.addEventListener('pointerup', releaseSmoke);
  btnSmoke.addEventListener('pointercancel', releaseSmoke);

  // --- Console Switches & Buttons ---
  function togglePause() {
    if (!powerOn || state !== 'PLAYING') return;
    paused = !paused;
    if (paused) A.stopBgm();
    else {
      A.startBgm(roundCfg.isChallenging ? 'challenging' : 'main', edition);
      A.startEngine();
    }
    A.playSwitchClick();
  }

  function toggleMute() {
    A.ensureContext();
    A.setMuted(!A.isMuted());
    if (!A.isMuted()) {
      A.playSwitchClick();
      if (state === 'PLAYING' && !paused) A.startEngine();
    }
    applyTranslations();
  }

  function resetConsole() {
    A.ensureContext();
    A.playSwitchClick();
    A.stopBgm();
    paused = false;
    state = 'ATTRACT';
    attractTime = 0;
  }

  swPower.addEventListener('click', () => {
    A.ensureContext();
    A.playSwitchClick();
    powerOn = !powerOn;
    swPower.classList.toggle('is-off', !powerOn);
    crtOffOverlay.classList.toggle('active', !powerOn);
    if (!powerOn) {
      A.stopBgm();
      paused = false;
    } else {
      crtScreen.classList.remove('warmup');
      void crtScreen.offsetWidth;
      crtScreen.classList.add('warmup');
      state = 'ATTRACT';
      attractTime = 0;
    }
    updateLeds();
  });

  swEdition.addEventListener('click', () => {
    A.ensureContext();
    A.playSwitchClick();
    edition = edition === '1980' ? '1981' : '1980';
    swEdition.classList.toggle('is-alt', edition === '1981');
    swEdition.querySelector('.sw-val').textContent = edition;
    if (mapData) mapCanvas = buildMapCanvas(mapData);
    if (state === 'PLAYING' && !paused) {
      A.startBgm(roundCfg.isChallenging ? 'challenging' : 'main', edition);
      A.startEngine();
    }
  });

  swSkill.addEventListener('click', () => {
    A.ensureContext();
    A.playSwitchClick();
    skill = skill === 'normal' ? 'pro' : 'normal';
    swSkill.classList.toggle('is-alt', skill === 'pro');
    swSkill.querySelector('.sw-val').textContent = skill === 'pro' ? 'PRO' : 'NORM';
  });

  btnCoin.addEventListener('click', insertCoin);
  btnStart.addEventListener('click', () => {
    if (!powerOn) return;
    A.ensureContext();
    if (credits === 0) insertCoin();
    startNewGame();
  });
  btnPause.addEventListener('click', togglePause);
  btnReset.addEventListener('click', resetConsole);

  btnCrt.addEventListener('click', () => {
    crtEnabled = !crtEnabled;
    crtScreen.classList.toggle('crt-on', crtEnabled);
    applyTranslations();
  });

  btnSound.addEventListener('click', toggleMute);

  btnFullscreen.addEventListener('click', () => {
    const el = document.querySelector('.console-cabinet');
    if (!document.fullscreenElement) {
      (el.requestFullscreen || document.documentElement.requestFullscreen).call(el).catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  // --- Modals & High Score Entry ---
  function renderHighScoreTable() {
    hsListEl.innerHTML = highScores
      .map((item, idx) => `<tr><td>#${idx + 1}</td><td>${item.name}</td><td>${item.score.toLocaleString()}</td></tr>`)
      .join('');
  }

  function checkHighScoreEntry() {
    if (score <= 0) return;
    const minTop = highScores.length < 5 ? 0 : highScores[highScores.length - 1].score;
    if (score > minTop) {
      hsInput.value = '4UL';
      modalHs.hidden = false;
      setTimeout(() => hsInput.focus(), 60);
    }
  }

  hsSaveBtn.addEventListener('click', () => {
    const clean = (hsInput.value || 'AAA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3) || 'AAA';
    highScores.push({ name: clean, score });
    highScores.sort((a, b) => b.score - a.score);
    highScores = highScores.slice(0, 5);
    highScore = highScores[0].score;
    saveHighScores(highScores);
    modalHs.hidden = true;
    renderHighScoreTable();
  });

  btnHelp.addEventListener('click', () => {
    renderHighScoreTable();
    modalHelp.hidden = false;
  });
  btn4uLabs.addEventListener('click', () => {
    modal4u.hidden = false;
  });
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) target.hidden = true;
    });
  });
  [modal4u, modalHelp].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) m.hidden = true;
    });
  });

  // --- Bilingual Translations ---
  function applyTranslations() {
    const dict = I18N[lang] || I18N.pt;
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    localStorage.setItem('4u_lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });

    btnCrt.textContent = crtEnabled ? dict.crt_on : dict.crt_off;
    btnSound.textContent = A.isMuted() ? dict.sound_off : dict.sound_on;
    btnLang.textContent = lang === 'pt' ? '🇧🇷 PT' : '🇺🇸 EN';
  }

  btnLang.addEventListener('click', () => {
    lang = lang === 'pt' ? 'en' : 'pt';
    applyTranslations();
  });

  // --- PWA Install & Service Worker ---
  let deferredPrompt = null;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone && btnPwaInstall) btnPwaInstall.style.display = 'none';

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (btnPwaInstall && !isStandalone) btnPwaInstall.style.display = 'inline-flex';
  });

  if (btnPwaInstall) {
    btnPwaInstall.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      } else {
        alert((I18N[lang] || I18N.pt).ios_install);
      }
    });
  }

  window.addEventListener('appinstalled', () => {
    if (btnPwaInstall) btnPwaInstall.style.display = 'none';
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  }

  // --- Main Fixed-Timestep Loop ---
  let lastTime = performance.now();
  let accumulator = 0;
  const FIXED_DT = 1 / 60;

  function loop(now) {
    const rawDt = Math.min(0.08, (now - lastTime) / 1000);
    lastTime = now;
    accumulator += rawDt;
    while (accumulator >= FIXED_DT) {
      update(FIXED_DT);
      accumulator -= FIXED_DT;
    }
    render();
    requestAnimationFrame(loop);
  }

  // Boot
  S.ensureAtlas();
  setupRound(true);
  applyTranslations();
  updateLeds();
  renderHighScoreTable();
  requestAnimationFrame(loop);
})();
