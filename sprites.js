/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
(function (root) {
  'use strict';

  const EDITION_PALETTES = {
    '1980': {
      ROAD: '#D89C5C',
      GRASS: '#28A800',
      BORDER: '#A84800',
      HUD_BG: '#000000',
      RADAR_BG: '#0038A8',
      ENEMY_COCKPIT: '#48D8F8',
      LIFE_CAR: '#2060FF'
    },
    '1981': {
      ROAD: '#F8A040',
      GRASS: '#F82898',
      BORDER: '#380078',
      HUD_BG: '#000000',
      RADAR_BG: '#0038A8',
      ENEMY_COCKPIT: '#1830B8',
      LIFE_CAR: '#FFFF00'
    }
  };

  const PALETTE = {
    ...EDITION_PALETTES['1980'],
    WHITE: '#FFFFFF',
    YELLOW: '#FFFF00',
    RED: '#E81818',
    BLUE: '#2060FF',
    CYAN: '#48D8F8',
    COCKPIT_PLAYER: '#FFFF90',
    COCKPIT_ENEMY: '#48D8F8',
    SMOKE_FILL: '#FFFFB0',
    ROCK_DARK: '#584838',
    ROCK_MID: '#988878',
    ROCK_LIGHT: '#D0C0B0',
    ORANGE: '#FF8800',
    CAST_BG: '#F09038'
  };

  // 16x16 Authentic Triangular Open-Wheel F1 Car facing North (N):
  // '.' transparent, 'B' body, 'C' cockpit, 'K' black (tires, axles & twin rear exhausts)
  const CAR_N = [
    '................',
    '.......BB.......',
    '...KKK.BB.KKK...',
    '...KKKKBBKKKK...',
    '...KKK.BB.KKK...',
    '......BBBB......',
    '....BBBBBBBB....',
    '...BBBBCCBBBB...',
    '....BBCCCCBB....',
    '.KKK.BCCCCB.KKK.',
    '.KKK.BCCCCB.KKK.',
    '.KKKKBCCCCBKKKK.',
    '.KKK.BBBBBB.KKK.',
    '.KKK.KK..KK.KKK.',
    '.....KK..KK.....',
    '................'
  ];

  // 16x16 Triangular Open-Wheel F1 Car facing North-East (NE):
  const CAR_NE = [
    '................',
    '........KK......',
    '.......KKK..BB..',
    '.......KKK.BBB..',
    '......KK.BBBB...',
    '.....BBBBBBB....',
    '....BBBBCCBB.KK.',
    '...BBBBCCCCBKKK.',
    '..K.BBCCCCBBKKK.',
    '.KKK.BCCCCBBKK..',
    'KKKK.BBBBBB.....',
    '.KKKBBBBB.......',
    '..KK.KK.KKK.....',
    '....KK..KKKK....',
    '.........KKK....',
    '................'
  ];

  // 16x16 Bumpy Cauliflower Comic Smoke Screen (3 frames)
  const SMOKE_FRAMES = [
    [
      '................',
      '................',
      '.....KKKK.......',
      '...KKSSSSKK.....',
      '..KSSSSSSSSK....',
      '..KSSSKSSSSSK...',
      '..KSSSSSSSSSK...',
      '...KSSSKSSSK....',
      '...KKSSSSSKK....',
      '.....KKKKK......',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................'
    ],
    [
      '................',
      '....KKKK.KKK....',
      '..KKSSSSKSSSK...',
      '.KSSSSSSSSSSSK..',
      '.KSSKSSSSSSKSSK.',
      'KSSSSSSSSSSSSSSK',
      'KSSSKSSSSSSKSSSK',
      'KSSSSSSKKSSSSSSK',
      '.KSSSSSSSSSSSSK.',
      '.KSSKSSSSSSKSSK.',
      '..KKSSSSSSSSKK..',
      '....KKKKKKKK....',
      '................',
      '................',
      '................',
      '................'
    ],
    [
      '...KKKK..KKKK...',
      '.KKSSSSKKSSSSK..',
      'KSSSSSSSSSSSSSK.',
      'KSSKSSSSSSSKSSK.',
      'KSSSSSSKSSSSSSSK',
      'KSSKSSSSSSSKSSSK',
      'KSSSSSSSSSSSSSSK',
      'KSSSKSSKKSSKSSSK',
      'KSSSSSSSSSSSSSSK',
      '.KSSKSSSSSSKSSSK',
      '.KSSSSSSSSSSSSK.',
      '..KKSSKSSSKSSKK.',
      '....KKKKKKKKK...',
      '................',
      '................',
      '................'
    ]
  ];

  // 16x16 Yellow Flag (2 frames)
  const FLAG_FRAMES = [
    [
      '................',
      '......FF........',
      '......FFFFF.....',
      '......FFFFFFFF..',
      '......FFFFFFFFF.',
      '......FFFFFFF...',
      '......FFFF......',
      '......FF........',
      '......FF........',
      '......FF........',
      '......FF........',
      '......FF........',
      '......FF........',
      '.....FFFF.......',
      '....FFFFFF......',
      '................'
    ],
    [
      '................',
      '......FF........',
      '......FFFFFF....',
      '......FFFFFFFFF.',
      '......FFFFFFF...',
      '......FFFFFFFF..',
      '......FFFF......',
      '......FF........',
      '......FF........',
      '......FF........',
      '......FF........',
      '......FF........',
      '......FF........',
      '.....FFFF.......',
      '....FFFFFF......',
      '................'
    ]
  ];

  // 16x16 Rock / Boulder
  const ROCK_MATRIX = [
    '................',
    '....KKKKKKKK....',
    '..KKLLLLMMMMKK..',
    '.KLLLLLMMMMMMMK.',
    '.KLLLMMMMDDDDMK.',
    'KLLMMMMDDDDDDDMK',
    'KLMMMDDDDDDDDDMK',
    'KMMMDDDMMDDDDDMK',
    'KMMMDDMMMMDDDDMK',
    'KMMMDDDDDDDDDDMK',
    '.KMMDDDDDDDDDMK.',
    '.KDDDDDDDDDDDK..',
    '..KKDDDDDDDKK...',
    '....KKKKKKKK....',
    '................',
    '................'
  ];

  // 16x16 Explosion frames (4 frames)
  const EXPLOSION_FRAMES = [
    [
      '................',
      '................',
      '......YYYY......',
      '....YYWWWWYY....',
      '...YWWWWWWWWY...',
      '..YWWWWWWWWWWY..',
      '..YWWWWWWWWWWY..',
      '...YWWWWWWWWY...',
      '....YYWWWWYY....',
      '......YYYY......',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................'
    ],
    [
      '.....YY..YY.....',
      '...YYOOYYOOYY...',
      '..YOOYYYYYYOOY..',
      '.YOYYWWWWWWYYOY.',
      '.YOYWWWWWWWWYOY.',
      'YOYWWWWWWWWWWYOY',
      'YOYWWWWWWWWWWYOY',
      '.YOYWWWWWWWWYOY.',
      '.YOYYWWWWWWYYOY.',
      '..YOOYYYYYYOOY..',
      '...YYOOYYOOYY...',
      '.....YY..YY.....',
      '................',
      '................',
      '................',
      '................'
    ],
    [
      '..RR...YY...RR..',
      '.ROOR.YOOY.ROOR.',
      '..ROOYYYYYYOOR..',
      '.RROOYYWWYYOORR.',
      'ROOYYWWWWWWYYOOR',
      '.OYWWWWWWWWWWYO.',
      'ROOYYWWWWWWYYOOR',
      '.RROOYYWWYYOORR.',
      '..ROOYYYYYYOOR..',
      '.ROOR.YOOY.ROOR.',
      '..RR...YY...RR..',
      '................',
      '................',
      '................',
      '................',
      '................'
    ],
    [
      '.R..R......R..R.',
      'R.OO..R..R..OO.R',
      '..R..OYYYYO..R..',
      '...ROYY..YYOR...',
      '.R.OY......YO.R.',
      '..OY........YO..',
      '.R.OY......YO.R.',
      '...ROYY..YYOR...',
      '..R..OYYYYO..R..',
      'R.OO..R..R..OO.R',
      '.R..R......R..R.',
      '................',
      '................',
      '................',
      '................',
      '................'
    ]
  ];

  // Upright miniature F1 life car (10x14)
  const LIFE_CAR_MATRIX = [
    '....BB....',
    '.KK.BB.KK.',
    '.KKKBBKKK.',
    '....BB....',
    '..BBBBBB..',
    '..BBCCBB..',
    '.KKBCCBKK.',
    '.KKBCCBKK.',
    '.KKBBBBKK.',
    '..K.KK.K..',
    '....KK....',
    '..........',
    '..........',
    '..........'
  ];

  // Compact 5x7 arcade bitmap font
  const FONT_5X7 = {
    ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
    'A': ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    'B': ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
    'C': ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
    'D': ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
    'E': ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
    'F': ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
    'G': ['01111', '10000', '10000', '10111', '10001', '10001', '01110'],
    'H': ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
    'I': ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
    'J': ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
    'K': ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
    'L': ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
    'M': ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
    'N': ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
    'O': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    'P': ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    'Q': ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
    'R': ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    'S': ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    'T': ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    'U': ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    'V': ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
    'W': ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
    'X': ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
    'Y': ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    'Z': ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
    '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
    '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
    '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
    '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
    '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
    '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
    '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
    '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
    '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
    ':': ['00000', '00100', '00100', '00000', '00100', '00100', '00000'],
    '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
    '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
    '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
    '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
    '(': ['00010', '00100', '01000', '01000', '01000', '00100', '00010'],
    ')': ['01000', '00100', '00010', '00010', '00010', '00100', '01000'],
    '?': ['01110', '10001', '00001', '00110', '00100', '00000', '00100'],
    '*': ['00100', '10101', '01110', '11111', '01110', '10101', '00100'],
    '©': ['01110', '10001', '10111', '10100', '10111', '10001', '01110'],
    '¢': ['00100', '01110', '10100', '10100', '10100', '01110', '00100']
  };

  function rotateMatrixCW(mat) {
    const h = mat.length;
    const w = mat[0].length;
    const out = [];
    for (let c = 0; c < w; c++) {
      let row = '';
      for (let r = h - 1; r >= 0; r--) {
        row += mat[r][c];
      }
      out.push(row);
    }
    return out;
  }

  function makeCanvas(w, h) {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function renderMatrix(matrix, colorMap, scale = 1) {
    const h = matrix.length;
    const w = matrix[0].length;
    const canvas = makeCanvas(w * scale, h * scale);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < h; y++) {
      const row = matrix[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        if (ch === '.' || !colorMap[ch]) continue;
        ctx.fillStyle = colorMap[ch];
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    return canvas;
  }

  const CAR_E = rotateMatrixCW(CAR_N);

  const DIRS_8 = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'];

  function buildCarSet(bodyColor, cockpitColor) {
    const colors = { B: bodyColor, C: cockpitColor, K: '#000000' };
    const n0 = CAR_N;
    const e0 = rotateMatrixCW(n0);
    const s0 = rotateMatrixCW(e0);
    const w0 = rotateMatrixCW(s0);

    const ne0 = CAR_NE;
    const se0 = rotateMatrixCW(ne0);
    const sw0 = rotateMatrixCW(se0);
    const nw0 = rotateMatrixCW(sw0);

    return {
      E: renderMatrix(e0, colors),
      SE: renderMatrix(se0, colors),
      S: renderMatrix(s0, colors),
      SW: renderMatrix(sw0, colors),
      W: renderMatrix(w0, colors),
      NW: renderMatrix(nw0, colors),
      N: renderMatrix(n0, colors),
      NE: renderMatrix(ne0, colors)
    };
  }

  let atlas = null;

  function ensureAtlas() {
    if (atlas || typeof document === 'undefined') return atlas;

    const smokeColors = { S: PALETTE.SMOKE_FILL, K: '#000000' };
    const flagColors = { F: PALETTE.YELLOW };
    const rockColors = {
      K: '#000000',
      D: PALETTE.ROCK_DARK,
      M: PALETTE.ROCK_MID,
      L: PALETTE.ROCK_LIGHT
    };
    const expColors = {
      W: '#FFFFFF',
      Y: PALETTE.YELLOW,
      O: PALETTE.ORANGE,
      R: PALETTE.RED
    };

    const specialFlag = FLAG_FRAMES.map((mat) => {
      const c = renderMatrix(mat, flagColors);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(1, 8, 6, 7);
      ctx.fillStyle = '#E81818';
      ctx.fillRect(2, 9, 4, 1);
      ctx.fillRect(2, 10, 1, 1);
      ctx.fillRect(2, 11, 4, 1);
      ctx.fillRect(5, 12, 1, 1);
      ctx.fillRect(2, 13, 4, 1);
      return c;
    });

    const luckyFlag = FLAG_FRAMES.map((mat) => {
      const c = renderMatrix(mat, flagColors);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#000000';
      ctx.fillRect(1, 8, 6, 7);
      ctx.fillStyle = PALETTE.CYAN;
      ctx.fillRect(2, 9, 1, 5);
      ctx.fillRect(2, 13, 4, 1);
      return c;
    });

    const lifeCarBlue = renderMatrix(LIFE_CAR_MATRIX, { B: PALETTE.BLUE, C: '#FFFF90', K: '#000000' });
    const lifeCarYellow = renderMatrix(LIFE_CAR_MATRIX, { B: '#FFFF00', C: '#2060FF', K: '#000000' });

    atlas = {
      playerCars: buildCarSet(PALETTE.BLUE, PALETTE.COCKPIT_PLAYER),
      enemyCars1980: buildCarSet(PALETTE.RED, EDITION_PALETTES['1980'].ENEMY_COCKPIT),
      enemyCars1981: buildCarSet(PALETTE.RED, EDITION_PALETTES['1981'].ENEMY_COCKPIT),
      enemyCars: buildCarSet(PALETTE.RED, PALETTE.COCKPIT_ENEMY),
      smoke: SMOKE_FRAMES.map((m) => renderMatrix(m, smokeColors)),
      flag: FLAG_FRAMES.map((m) => renderMatrix(m, flagColors)),
      specialFlag,
      luckyFlag,
      rock: renderMatrix(ROCK_MATRIX, rockColors),
      explosion: EXPLOSION_FRAMES.map((m) => renderMatrix(m, expColors)),
      lifeCar: lifeCarBlue,
      lifeCarBlue,
      lifeCarYellow
    };
    return atlas;
  }

  function drawText(ctx, text, x, y, color = '#FFFFFF', scale = 1) {
    const str = String(text).toUpperCase();
    ctx.fillStyle = color;
    let cx = Math.round(x);
    const cy = Math.round(y);
    for (let i = 0; i < str.length; i++) {
      const glyph = FONT_5X7[str[i]] || FONT_5X7[' '];
      for (let r = 0; r < 7; r++) {
        const line = glyph[r];
        for (let c = 0; c < 5; c++) {
          if (line[c] === '1') {
            ctx.fillRect(cx + c * scale, cy + r * scale, scale, scale);
          }
        }
      }
      cx += 6 * scale;
    }
  }

  function measureText(text, scale = 1) {
    if (!text) return 0;
    return (text.length * 6 - 1) * scale;
  }

  function drawWallTile(ctx, isWallFn, col, row, px, py, pal = EDITION_PALETTES['1980']) {
    ctx.fillStyle = pal.GRASS;
    ctx.fillRect(px, py, 16, 16);

    const up = isWallFn(col, row - 1);
    const down = isWallFn(col, row + 1);
    const left = isWallFn(col - 1, row);
    const right = isWallFn(col + 1, row);

    ctx.fillStyle = pal.BORDER;
    if (!up) ctx.fillRect(px, py, 16, 2);
    if (!down) ctx.fillRect(px, py + 14, 16, 2);
    if (!left) ctx.fillRect(px, py, 2, 16);
    if (!right) ctx.fillRect(px + 14, py, 2, 16);

    if (up && left && !isWallFn(col - 1, row - 1)) ctx.fillRect(px, py, 2, 2);
    if (up && right && !isWallFn(col + 1, row - 1)) ctx.fillRect(px + 14, py, 2, 2);
    if (down && left && !isWallFn(col - 1, row + 1)) ctx.fillRect(px, py + 14, 2, 2);
    if (down && right && !isWallFn(col + 1, row + 1)) ctx.fillRect(px + 14, py + 14, 2, 2);

    ctx.fillStyle = pal.ROAD;
    if (!up && !left) {
      ctx.fillRect(px, py, 2, 1);
      ctx.fillRect(px, py, 1, 2);
      ctx.fillStyle = pal.BORDER;
      ctx.fillRect(px + 2, py + 2, 1, 1);
    }
    if (!up && !right) {
      ctx.fillStyle = pal.ROAD;
      ctx.fillRect(px + 14, py, 2, 1);
      ctx.fillRect(px + 15, py, 1, 2);
      ctx.fillStyle = pal.BORDER;
      ctx.fillRect(px + 13, py + 2, 1, 1);
    }
    if (!down && !left) {
      ctx.fillStyle = pal.ROAD;
      ctx.fillRect(px, py + 15, 2, 1);
      ctx.fillRect(px, py + 14, 1, 2);
      ctx.fillStyle = pal.BORDER;
      ctx.fillRect(px + 2, py + 13, 1, 1);
    }
    if (!down && !right) {
      ctx.fillStyle = pal.ROAD;
      ctx.fillRect(px + 14, py + 15, 2, 1);
      ctx.fillRect(px + 15, py + 14, 1, 2);
      ctx.fillStyle = pal.BORDER;
      ctx.fillRect(px + 13, py + 13, 1, 1);
    }
  }

  const api = {
    EDITION_PALETTES,
    PALETTE,
    DIRS_8,
    CAR_E,
    CAR_NE,
    SMOKE_FRAMES,
    FLAG_FRAMES,
    ROCK_MATRIX,
    EXPLOSION_FRAMES,
    FONT_5X7,
    ensureAtlas,
    drawText,
    measureText,
    drawWallTile
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.RallyXSprites = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
