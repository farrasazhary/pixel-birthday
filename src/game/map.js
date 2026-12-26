/**
 * 4-Stage Lush ("Asri") Hi-Bit Pixel 2.5D Garden World
 * Stage 1: Taman Kenangan (Sunlit Flower Meadow -> Reward: Album Kenangan)
 * Stage 2: Kolam Teratai (Serene Lotus Pond -> Reward: Pesan & Doa)
 * Stage 3: Taman Lentera (Golden-Hour Picnic Grove -> Reward: Voucher LDR)
 * Stage 4: Taman Mawar (Final Stage -> Grand Ending Rose Bouquet!)
 */
export const TILE = 48;
export const COLS = 20;
export const ROWS = 20;
export const WIDTH = COLS * TILE;   // 960
export const HEIGHT = ROWS * TILE;  // 960

// 0 = grass, 1 = dirt/stone path, 2 = pond water,
// 3 = wooden bridge, 4 = flowerbed, 5 = lush hedge border
export const STAGES = [
  // ==========================================================
  // STAGE 1: TAMAN KENANGAN (Padang Bunga & Sakura Cerah)
  // ==========================================================
  {
    index: 0,
    name: "Taman Kenangan",
    subtitle: "Stage 1 — Cari Album Kenangan kita di taman bunga!",
    mood: "day",
    spawn: { x: 480, y: 800 },
    rewardSpot: { id: "memories", label: "Album Kenangan", x: 310, y: 420 },
    nextGate: { id: "next_stage", label: "Ke Kolam Teratai", x: 480, y: 122 },
    rawMap: [
      "55555555555555555555",
      "50400000111100000405",
      "50004000111100040005",
      "50000000011000000005",
      "50400040011004000405",
      "50000111111111100005",
      "50040100000000104005",
      "50000104400440100005",
      "50400104000040100405",
      "50000111100000100005",
      "50000100000220100005",
      "50040100002220104005",
      "50000104000220100005",
      "50400111111111100405",
      "50000000011000000005",
      "50040040011004004005",
      "50000000011000000005",
      "50400000011000000405",
      "50000040000004000005",
      "55555555555555555555"
    ],
    trees: [
      { x: 96, y: 108, pink: true },
      { x: 220, y: 112, pink: false },
      { x: 740, y: 112, pink: false },
      { x: 856, y: 108, pink: true },
      { x: 96, y: 310, pink: true },
      { x: 860, y: 310, pink: false },
      { x: 102, y: 540, pink: false },
      { x: 858, y: 540, pink: true },
      { x: 110, y: 745, pink: true },
      { x: 848, y: 745, pink: true },
      { x: 240, y: 830, pink: false },
      { x: 720, y: 830, pink: false }
    ],
    benches: [
      { x: 340, y: 228 },
      { x: 620, y: 228 },
      { x: 340, y: 696 }
    ],
    bushes: [
      { x: 382, y: 158, flowers: true },
      { x: 578, y: 158, flowers: true },
      { x: 185, y: 455, flowers: true },
      { x: 775, y: 455, flowers: true }
    ],
    pondDetails: [
      { x: 515, y: 585, type: "reeds" },
      { x: 625, y: 540, type: "rock" }
    ],
    lanterns: [
      { x: 396, y: 196 },
      { x: 564, y: 196 },
      { x: 396, y: 742 },
      { x: 564, y: 742 }
    ],
    npcs: [
      { id: "npc-cat", kind: "cat", label: "Kucing Oren", x: 625, y: 270 },
      { id: "sign-1", kind: "sign", label: "Papan Taman", x: 536, y: 725 }
    ]
  },

  // ==========================================================
  // STAGE 2: KOLAM TERATAI (Oasis Kolam & Jembatan Kayu)
  // ==========================================================
  {
    index: 1,
    name: "Kolam Teratai",
    subtitle: "Stage 2 — Berenang atau lewat jembatan buat cari Pesan & Doa!",
    mood: "pond",
    spawn: { x: 480, y: 810 },
    rewardSpot: { id: "notes", label: "Pesan & Doa", x: 480, y: 480 },
    nextGate: { id: "next_stage", label: "Ke Taman Lentera", x: 480, y: 122 },
    rawMap: [
      "55555555555555555555",
      "50400000111100000405",
      "50000000111100000005",
      "50040000011000040005",
      "50000222233222200005",
      "50002222233222220005",
      "50402222000022220405",
      "50002220044002220005",
      "50002220011002220005",
      "50003333111133330005",
      "50003333111133330005",
      "50002220011002220005",
      "50002220044002220005",
      "50402222000022220405",
      "50002222233222220005",
      "50000222233222200005",
      "50040000011000040005",
      "50000000011000000005",
      "50400040000004000405",
      "55555555555555555555"
    ],
    trees: [
      { x: 96, y: 108, pink: false },
      { x: 215, y: 105, pink: true },
      { x: 745, y: 105, pink: true },
      { x: 856, y: 108, pink: false },
      { x: 92, y: 360, pink: false },
      { x: 868, y: 360, pink: false },
      { x: 92, y: 600, pink: true },
      { x: 868, y: 600, pink: true },
      { x: 112, y: 780, pink: false },
      { x: 848, y: 780, pink: false }
    ],
    benches: [
      { x: 295, y: 175 },
      { x: 665, y: 175 },
      { x: 295, y: 805 },
      { x: 665, y: 805 }
    ],
    bushes: [
      { x: 382, y: 155, flowers: true },
      { x: 578, y: 155, flowers: true },
      { x: 148, y: 480, flowers: false },
      { x: 812, y: 480, flowers: false }
    ],
    pondDetails: [
      { x: 235, y: 290, type: "reeds" },
      { x: 725, y: 290, type: "reeds" },
      { x: 215, y: 410, type: "rock" },
      { x: 745, y: 410, type: "reeds" },
      { x: 215, y: 560, type: "reeds" },
      { x: 745, y: 560, type: "rock" },
      { x: 245, y: 695, type: "reeds" },
      { x: 715, y: 695, type: "reeds" }
    ],
    lanterns: [
      { x: 400, y: 192 },
      { x: 560, y: 192 },
      { x: 400, y: 770 },
      { x: 560, y: 770 }
    ],
    npcs: [
      { id: "npc-frog", kind: "frog", label: "Kodok Teratai", x: 345, y: 495 },
      { id: "sign-2", kind: "sign", label: "Papan Jembatan", x: 536, y: 750 }
    ]
  },

  // ==========================================================
  // STAGE 3: TAMAN LENTERA SENJA (Taman Piknik Hangat)
  // ==========================================================
  {
    index: 2,
    name: "Taman Lentera",
    subtitle: "Stage 3 — Temuin Kado Voucher LDR di taman lentera senja!",
    mood: "sunset",
    spawn: { x: 480, y: 810 },
    rewardSpot: { id: "vouchers", label: "Voucher LDR", x: 680, y: 420 },
    nextGate: { id: "next_stage", label: "Ke Taman Mawar", x: 480, y: 122 },
    rawMap: [
      "55555555555555555555",
      "50400000111100000405",
      "50004000111100040005",
      "50000000011000000005",
      "50400111111111100405",
      "50000100000000100005",
      "50040104000040104005",
      "50000100011000100005",
      "50000100111111100005",
      "50400100111111100405",
      "50000100011000100005",
      "50040104000040104005",
      "50000100000000100005",
      "50400111111111100405",
      "50000000011000000005",
      "50040040011004004005",
      "50000000011000000005",
      "50400000011000000405",
      "50000040000004000005",
      "55555555555555555555"
    ],
    trees: [
      { x: 96, y: 108, pink: true },
      { x: 220, y: 100, pink: true },
      { x: 740, y: 100, pink: true },
      { x: 856, y: 108, pink: true },
      { x: 96, y: 310, pink: false },
      { x: 862, y: 310, pink: false },
      { x: 96, y: 540, pink: true },
      { x: 862, y: 540, pink: true },
      { x: 108, y: 745, pink: false },
      { x: 852, y: 745, pink: false },
      { x: 240, y: 830, pink: true },
      { x: 720, y: 830, pink: true }
    ],
    benches: [
      { x: 350, y: 340 },
      { x: 350, y: 560 },
      { x: 610, y: 560 }
    ],
    bushes: [
      { x: 382, y: 158, flowers: true },
      { x: 578, y: 158, flowers: true },
      { x: 480, y: 320, flowers: true },
      { x: 480, y: 580, flowers: true }
    ],
    pondDetails: [],
    lanterns: [
      { x: 396, y: 196 },
      { x: 564, y: 196 },
      { x: 265, y: 455 },
      { x: 695, y: 455 },
      { x: 396, y: 455 },
      { x: 564, y: 455 },
      { x: 396, y: 742 },
      { x: 564, y: 742 }
    ],
    npcs: [
      { id: "npc-bunny", kind: "bunny", label: "Kelinci Senja", x: 325, y: 450 },
      { id: "sign-3", kind: "sign", label: "Papan Lentera", x: 536, y: 725 }
    ]
  },

  // ==========================================================
  // STAGE 4 (FINAL STAGE): TAMAN MAWAR -> HADIAH UTAMA!
  // ==========================================================
  {
    index: 3,
    name: "Taman Mawar",
    subtitle: "Stage Terakhir — Jalan lurus ke Gerbang Mawar buat hadiah utamanya!",
    mood: "rose",
    spawn: { x: 480, y: 810 },
    rewardSpot: null,
    nextGate: null,
    roseArch: { id: "ending", label: "Hadiah Utama Taman Mawar", x: 480, y: 175 },
    rawMap: [
      "55555555555555555555",
      "54444000111100044445",
      "54400001111110000445",
      "54004001111110040045",
      "50044001111110044005",
      "50440000111100004405",
      "50400040011004000405",
      "50004400011000440005",
      "50404000011000040405",
      "50400040011004000405",
      "50004400011000440005",
      "50404000011000040405",
      "50400040011004000405",
      "50004400011000440005",
      "50404000011000040405",
      "50400040011004000405",
      "50004400011000440005",
      "50400000011000000405",
      "54400040000004000445",
      "55555555555555555555"
    ],
    trees: [
      { x: 130, y: 165, pink: true },
      { x: 830, y: 165, pink: true },
      { x: 250, y: 250, pink: true },
      { x: 710, y: 250, pink: true },
      { x: 145, y: 410, pink: true },
      { x: 815, y: 410, pink: true },
      { x: 250, y: 520, pink: true },
      { x: 710, y: 520, pink: true },
      { x: 145, y: 680, pink: true },
      { x: 815, y: 680, pink: true },
      { x: 250, y: 780, pink: true },
      { x: 710, y: 780, pink: true }
    ],
    benches: [
      { x: 320, y: 380 },
      { x: 640, y: 380 },
      { x: 320, y: 630 },
      { x: 640, y: 630 }
    ],
    bushes: [
      { x: 365, y: 235, flowers: true },
      { x: 595, y: 235, flowers: true },
      { x: 365, y: 480, flowers: true },
      { x: 595, y: 480, flowers: true },
      { x: 365, y: 715, flowers: true },
      { x: 595, y: 715, flowers: true }
    ],
    pondDetails: [],
    lanterns: [
      { x: 392, y: 280 },
      { x: 568, y: 280 },
      { x: 392, y: 440 },
      { x: 568, y: 440 },
      { x: 392, y: 600 },
      { x: 568, y: 600 },
      { x: 392, y: 750 },
      { x: 568, y: 750 }
    ],
    npcs: [
      { id: "npc-rose-cat", kind: "cat", label: "Kucing Penjaga", x: 560, y: 345 }
    ]
  }
];

// Pre-parse tile matrices for all stages
STAGES.forEach((st) => {
  st.tiles = st.rawMap.map((row) => row.split("").map((c) => parseInt(c, 10)));
});

export function getStage(stageIndex) {
  return STAGES[Math.max(0, Math.min(STAGES.length - 1, stageIndex))];
}

function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function px2(g, x, y, w, h, color) {
  g.fillStyle = color;
  g.fillRect(
    Math.floor(x / 2) * 2,
    Math.floor(y / 2) * 2,
    Math.max(2, Math.floor(w / 2) * 2),
    Math.max(2, Math.floor(h / 2) * 2)
  );
}

export function getTileAtPixel(stageIndex, pxX, pxY) {
  const st = getStage(stageIndex);
  const c = Math.floor(pxX / TILE);
  const r = Math.floor(pxY / TILE);
  if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return 5;
  return st.tiles[r][c];
}

export function isBlocked(stageIndex, pxX, pxY) {
  const st = getStage(stageIndex);
  const t = getTileAtPixel(stageIndex, pxX, pxY);
  if (t === 5) return true;

  for (let i = 0; i < st.trees.length; i++) {
    const tr = st.trees[i];
    if (Math.hypot(pxX - tr.x, pxY - (tr.y + 18)) < 19) return true;
  }
  for (let i = 0; i < st.benches.length; i++) {
    const b = st.benches[i];
    if (Math.abs(pxX - b.x) < 22 && Math.abs(pxY - b.y) < 12) return true;
  }
  return false;
}

export function isWater(stageIndex, pxX, pxY) {
  return getTileAtPixel(stageIndex, pxX, pxY) === 2;
}

const cachedStageCanvases = {};

function buildStageTerrain(stage) {
  const off = document.createElement("canvas");
  off.width = WIDTH;
  off.height = HEIGHT;
  const g = off.getContext("2d");
  g.imageSmoothingEnabled = false;

  const tiles = stage.tiles;

  // Stage-specific lush turf palette (keeping the exact hi-bit pixel feel he loved!)
  const grassPalettes = {
    day: ["#6FA356", "#689B50", "#76AA5B", "#62944B"],
    pond: ["#649E5A", "#5D9554", "#6EA762", "#558C4D"],
    sunset: ["#789E52", "#6E944B", "#82A858", "#658A44"],
    rose: ["#669B56", "#5F9350", "#6FA45D", "#588B4A"]
  };
  const grassShades = grassPalettes[stage.mood] || grassPalettes.day;

  // 1. Crisp 4px hi-bit mottled pixel meadow
  for (let y = 0; y < HEIGHT; y += 4) {
    for (let x = 0; x < WIDTH; x += 4) {
      const macro =
        Math.sin(x * 0.015 + stage.index) * Math.cos(y * 0.015) +
        Math.sin((x + y) * 0.024) * 0.5;
      const n = hash2(x * 0.25 + stage.index * 7, y * 0.25);
      let idx = 1;
      if (macro + n * 0.6 > 0.75) idx = 2;
      else if (macro + n * 0.6 > 0.25) idx = 0;
      else if (macro + n * 0.6 < -0.35) idx = 3;
      g.fillStyle = grassShades[idx];
      g.fillRect(x, y, 4, 4);
    }
  }

  // 2. Crisp 2px pixel grass blades & clover
  for (let i = 0; i < 900; i++) {
    const gx = Math.floor(hash2(i + stage.index * 31, 10) * WIDTH);
    const gy = Math.floor(hash2(i + stage.index * 31, 11) * HEIGHT);
    const t = getTileAtPixel(stage.index, gx, gy);
    if (t === 0 || t === 4) {
      const bright = hash2(i, 12) > 0.48;
      px2(g, gx, gy, 2, 4, bright ? "#96C96E" : "#4E7F3E");
      px2(g, gx + 4, gy + 2, 2, 4, bright ? "#88BC62" : "#457437");
      if (hash2(i, 15) > 0.85) {
        px2(g, gx + 2, gy - 2, 2, 2, "#A8D97C");
      }
    }
  }

  // 3. Organic pixel-dithered warm path + stepping flagstones
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 1) {
        const x0 = c * TILE;
        const y0 = r * TILE;
        for (let py = -4; py < TILE + 4; py += 2) {
          for (let px = -4; px < TILE + 4; px += 2) {
            const wx = x0 + px;
            const wy = y0 + py;
            const distEdge = Math.min(px + 4, TILE + 4 - px, py + 4, TILE + 4 - py);
            const jitter = hash2(wx, wy);
            if (distEdge > 6 || jitter > 0.45) {
              g.fillStyle =
                stage.mood === "rose"
                  ? jitter > 0.65
                    ? "#E8D9C8"
                    : jitter > 0.25
                      ? "#DCC8B5"
                      : "#CEB8A3"
                  : jitter > 0.65
                    ? "#DFC49B"
                    : jitter > 0.25
                      ? "#D1B388"
                      : "#C4A378";
              g.fillRect(wx, wy, 2, 2);
            }
          }
        }
      }
    }
  }

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 1) {
        const x = c * TILE;
        const y = r * TILE;
        for (let k = 0; k < 3; k++) {
          const sx = x + 6 + Math.floor(hash2(c * 7 + k, r) * 24);
          const sy = y + 6 + Math.floor(hash2(c, r * 11 + k) * 24);
          const sw = 10 + Math.floor(hash2(k, c + r) * 8);
          const sh = 6 + Math.floor(hash2(c + r, k) * 6);
          px2(g, sx + 2, sy + 2, sw, sh, "#9E825E");
          px2(g, sx, sy, sw, sh, stage.mood === "rose" ? "#EFE6DC" : "#DDD0BA");
          px2(g, sx + 2, sy, sw - 4, 2, "#FAF4EC");
        }
      }
    }
  }

  // 4. Crisp hi-bit pond water (for stages containing water tiles)
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 2 || tiles[r][c] === 3) {
        const x0 = c * TILE;
        const y0 = r * TILE;
        for (let py = 0; py < TILE; py += 2) {
          for (let px = 0; px < TILE; px += 2) {
            const wx = x0 + px;
            const wy = y0 + py;
            const d = Math.hypot(wx - 10 * TILE, wy - 10 * TILE);
            const n = hash2(wx * 0.5, wy * 0.5) * 14;
            let col = "#5AB5D4";
            if (d + n < 120) col = "#2D7FA8";
            else if (d + n < 200) col = "#3E98C2";
            else if (d + n > 260) col = "#7ACCE2";
            g.fillStyle = col;
            g.fillRect(wx, wy, 2, 2);
          }
        }
      }
    }
  }

  // Pond shoreline rim
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 2) {
        const x = c * TILE;
        const y = r * TILE;
        if (tiles[r - 1]?.[c] !== 2 && tiles[r - 1]?.[c] !== 3) {
          px2(g, x, y - 2, TILE, 4, "#92B872");
          px2(g, x, y + 2, TILE, 4, "#B5E7F5");
        }
        if (tiles[r + 1]?.[c] !== 2 && tiles[r + 1]?.[c] !== 3) {
          px2(g, x, y + TILE - 4, TILE, 4, "#25668A");
          px2(g, x, y + TILE, TILE, 4, "#548746");
        }
        if (tiles[r]?.[c - 1] !== 2 && tiles[r]?.[c - 1] !== 3) {
          px2(g, x, y, 4, TILE, "#9ADDF0");
        }
        if (tiles[r]?.[c + 1] !== 2 && tiles[r]?.[c + 1] !== 3) {
          px2(g, x + TILE - 4, y, 4, TILE, "#9ADDF0");
        }
      }
    }
  }

  // 5. Crisp 2.5D pixel wooden bridge (auto-detects horizontal vs vertical!)
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 3) {
        const x = c * TILE;
        const y = r * TILE;
        const horizontal = tiles[r]?.[c - 1] === 3 || tiles[r]?.[c + 1] === 3;
        if (horizontal && !(tiles[r - 1]?.[c] === 3 && tiles[r + 1]?.[c] === 3)) {
          px2(g, x, y + 38, TILE, 8, "rgba(22, 58, 86, 0.4)");
          for (let p = 0; p < 4; p++) {
            const bx = x + p * 12;
            px2(g, bx, y + 6, 10, 34, p % 2 === 0 ? "#B87E4C" : "#A76E3E");
            px2(g, bx + 2, y + 8, 6, 4, "#D2A270");
            px2(g, bx + 10, y + 6, 2, 34, "#6C4222");
          }
          px2(g, x, y + 4, TILE, 6, "#88542C");
          px2(g, x, y + 36, TILE, 6, "#88542C");
          px2(g, x, y + 4, TILE, 2, "#CB9460");
          px2(g, x, y + 36, TILE, 2, "#CB9460");
        } else {
          // Vertical bridge planks
          for (let p = 0; p < 4; p++) {
            const by = y + p * 12;
            px2(g, x + 6, by, 36, 10, p % 2 === 0 ? "#B87E4C" : "#A76E3E");
            px2(g, x + 8, by + 2, 32, 4, "#D2A270");
            px2(g, x + 6, by + 10, 36, 2, "#6C4222");
          }
          px2(g, x + 4, y, 6, TILE, "#88542C");
          px2(g, x + 38, y, 6, TILE, "#88542C");
          px2(g, x + 4, y, 2, TILE, "#CB9460");
          px2(g, x + 38, y, 2, TILE, "#CB9460");
        }
      }
    }
  }

  // 6. Lush pixel wildflower & rose patches
  const flowerColors =
    stage.mood === "rose"
      ? ["#E63956", "#FF758F", "#FFB3C6", "#FFF0F4", "#D92646"]
      : ["#FF8FA3", "#FFF3B0", "#FFFFFF", "#FFB3C6", "#C8A2FF"];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 4) {
        const x = c * TILE;
        const y = r * TILE;
        for (let f = 0; f < 10; f++) {
          const fx = x + 6 + Math.floor(hash2(c * 13 + f, r) * 34);
          const fy = y + 6 + Math.floor(hash2(c, r * 17 + f) * 34);
          px2(g, fx - 2, fy + 2, 6, 4, "#3B7A3E");
          const col = flowerColors[(r + c + f) % flowerColors.length];
          px2(g, fx - 2, fy - 2, 6, 4, col);
          px2(g, fx, fy - 4, 2, 6, col);
          px2(g, fx, fy - 2, 2, 2, stage.mood === "rose" ? "#FFD6E0" : "#FFCA3A");
        }
      }
    }
  }

  // 7. Lush pixel hedge border
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 5) {
        const x = c * TILE;
        const y = r * TILE;
        px2(g, x, y, TILE, TILE, "#2E5231");
        for (let b = 0; b < 3; b++) {
          const bx = x + 4 + b * 14;
          const by = y + 10 + (b % 2 === 0 ? 0 : 8);
          px2(g, bx, by + 4, 16, 18, "#254428");
          px2(g, bx + 2, by, 14, 16, "#437743");
          px2(g, bx + 4, by + 2, 10, 8, "#639E59");
          if ((r + c + b) % (stage.mood === "rose" ? 2 : 4) === 0) {
            px2(g, bx + 6, by + 4, 4, 4, stage.mood === "rose" ? "#E63956" : "#FF8FA3");
          }
        }
      }
    }
  }

  // 8. Warm dappled sunlit pools (extra warm golden tint in sunset stage!)
  const sunTint =
    stage.mood === "sunset"
      ? "rgba(255, 200, 120, 0.17)"
      : stage.mood === "rose"
        ? "rgba(255, 215, 228, 0.14)"
        : "rgba(255, 248, 196, 0.13)";

  for (let i = 0; i < 16; i++) {
    const sx = 120 + hash2(i + stage.index * 5, 88) * (WIDTH - 240);
    const sy = 120 + hash2(i + stage.index * 5, 99) * (HEIGHT - 240);
    const rad = 52 + hash2(i, 77) * 44;
    const sunGrad = g.createRadialGradient(sx, sy, 4, sx, sy, rad);
    sunGrad.addColorStop(0, sunTint);
    sunGrad.addColorStop(1, "rgba(255, 248, 196, 0)");
    g.fillStyle = sunGrad;
    g.beginPath();
    g.arc(sx, sy, rad, 0, Math.PI * 2);
    g.fill();
  }

  return off;
}

export function drawMap(ctx, stageIndex, time) {
  const stage = getStage(stageIndex);
  if (!cachedStageCanvases[stage.index]) {
    cachedStageCanvases[stage.index] = buildStageTerrain(stage);
  }
  ctx.drawImage(cachedStageCanvases[stage.index], 0, 0);

  // Animated water shimmers & lotus lily pads on water tiles
  const tiles = stage.tiles;
  ctx.fillStyle = "rgba(232, 249, 255, 0.48)";
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 2) {
        const x = c * TILE;
        const y = r * TILE;
        const wave = Math.round(Math.sin(time * 2.2 + r * 1.1 + c * 0.7) * 4) * 2;
        ctx.fillRect(x + 10 + wave, y + 14, 12, 2);
        ctx.fillRect(x + 22 - wave, y + 32, 10, 2);
      }
    }
  }

  // Lily pads on Stage 2 (Kolam Teratai)
  if (stage.index === 1) {
    const pads = [
      { x: 315, y: 315, lotus: true },
      { x: 645, y: 315, lotus: true },
      { x: 315, y: 650, lotus: true },
      { x: 645, y: 650, lotus: false },
      { x: 280, y: 565, lotus: false },
      { x: 680, y: 400, lotus: true }
    ];
    pads.forEach((p, idx) => {
      const bob = Math.round(Math.sin(time * 2 + idx) * 1.5);
      ctx.fillStyle = "rgba(20, 62, 86, 0.32)";
      ctx.fillRect(p.x - 10, p.y - 2 + bob, 20, 12);
      ctx.fillStyle = "#429654";
      ctx.fillRect(p.x - 10, p.y - 6 + bob, 20, 12);
      ctx.fillRect(p.x - 12, p.y - 4 + bob, 24, 8);
      ctx.fillStyle = "#66BC72";
      ctx.fillRect(p.x - 8, p.y - 4 + bob, 12, 6);
      ctx.fillStyle = "#3E98C2";
      ctx.fillRect(p.x + 6, p.y - 2 + bob, 6, 4);
      if (p.lotus) {
        ctx.fillStyle = "#FF85A1";
        ctx.fillRect(p.x - 4, p.y - 8 + bob, 8, 6);
        ctx.fillStyle = "#FFD6E0";
        ctx.fillRect(p.x - 2, p.y - 10 + bob, 4, 4);
      }
    });
  }
}
