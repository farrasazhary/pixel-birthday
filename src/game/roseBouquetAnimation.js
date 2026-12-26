/**
 * Realistic Blooming Rose Bouquet Animation (Grand Ending)
 * - Authentic multi-layered curved rose petals (no circular/geometric spirals!)
 * - Real petal-by-petal unfurling bloom animation (tight bud -> full blooming rose)
 * - Pointed serrated emerald rose leaves, folded bouquet paper & satin ribbon bow
 * - Magical stardust sparkles, sweeping orbital star-ribbon & twinkling 4-point stars
 */

function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function smooth(x) {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
}

function backOut(x) {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function seededRand(seed) {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function drawFourPointStar(ctx, x, y, size, alpha) {
  if (alpha <= 0.02 || size <= 0.5) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.16, -size * 0.16, size, 0);
  ctx.quadraticCurveTo(size * 0.16, size * 0.16, 0, size);
  ctx.quadraticCurveTo(-size * 0.16, size * 0.16, -size, 0);
  ctx.quadraticCurveTo(-size * 0.16, -size * 0.16, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Draw a single pointed, realistic emerald rose leaf with center vein
 */
function drawRoseLeaf(ctx, x, y, angle, len, progress) {
  if (progress <= 0.01) return;
  const s = backOut(progress);
  const L = len * s;
  const W = L * 0.36;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Leaf gradient
  const grad = ctx.createLinearGradient(0, 0, L, 0);
  grad.addColorStop(0, "#1E5631");
  grad.addColorStop(0.55, "#3B8C4F");
  grad.addColorStop(1, "#69B568");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(L * 0.28, -W, L * 0.72, -W * 0.85, L, 0);
  ctx.bezierCurveTo(L * 0.72, W * 0.85, L * 0.28, W, 0, 0);
  ctx.closePath();
  ctx.fill();

  // Subtle dark outline
  ctx.strokeStyle = "rgba(18, 46, 24, 0.75)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Delicate center vein & side veins
  ctx.strokeStyle = "rgba(162, 224, 145, 0.5)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L * 0.1, 0);
  ctx.lineTo(L * 0.86, 0);
  ctx.moveTo(L * 0.35, 0);
  ctx.lineTo(L * 0.55, -W * 0.45);
  ctx.moveTo(L * 0.35, 0);
  ctx.lineTo(L * 0.55, W * 0.45);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw ONE realistic ruffled rose petal using curved cubic Beziers
 * with deep velvety base shadow, rich midtone, and bright curled-back lip highlight!
 */
function drawRosePetal(ctx, dist, width, height, palette, tiltAngle) {
  ctx.save();
  ctx.rotate(tiltAngle);
  ctx.translate(0, -dist);

  // Heart/cupped ruffled rose petal path
  ctx.beginPath();
  ctx.moveTo(0, height * 0.38);
  // Left curved cheek up to ruffled upper-left lip
  ctx.bezierCurveTo(
    -width * 0.72,
    height * 0.22,
    -width * 0.88,
    -height * 0.45,
    -width * 0.26,
    -height * 0.62
  );
  // Slight organic dip/curl in top center of rose petal
  ctx.quadraticCurveTo(0, -height * 0.52, width * 0.26, -height * 0.62);
  // Right curved cheek back to base
  ctx.bezierCurveTo(
    width * 0.88,
    -height * 0.45,
    width * 0.72,
    height * 0.22,
    0,
    height * 0.38
  );
  ctx.closePath();

  // Velvety radial/linear petal shading (dark tucked base -> bright curled top edge)
  const grad = ctx.createLinearGradient(0, height * 0.38, 0, -height * 0.64);
  grad.addColorStop(0, palette.deep);
  grad.addColorStop(0.45, palette.mid);
  grad.addColorStop(0.84, palette.light);
  grad.addColorStop(1, palette.rim);

  ctx.fillStyle = grad;
  ctx.fill();

  // Soft shadow crease so overlapping petals read clearly as 3D layers
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // Delicate curled-lip specular rim along top edge of petal
  ctx.strokeStyle = palette.highlight;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-width * 0.48, -height * 0.44);
  ctx.quadraticCurveTo(0, -height * 0.66, width * 0.48, -height * 0.44);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw a COMPLETE REALISTIC BLOOMING ROSE
 * Unfurls organically from a tight bud -> outer petals opening wide -> inner cupped rosebud!
 */
function drawRealisticRose(ctx, x, y, radius, palette, bloomProg, time, seed) {
  if (bloomProg <= 0.01) return;

  const pop = backOut(bloomProg);
  const open = smooth(bloomProg);
  const sway = Math.sin(time * 1.9 + seed) * 0.04;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);

  // Soft shadow behind rose for 3D bouquet depth
  ctx.fillStyle = "rgba(18, 6, 14, 0.48)";
  ctx.beginPath();
  ctx.arc(0, radius * 0.14 * pop, radius * 0.96 * pop, 0, Math.PI * 2);
  ctx.fill();

  // Layer 1: Outer wide petals (5 large ruffled petals that unfurl outward as `open` grows)
  const outerCount = 5;
  const outerOpen = smooth((bloomProg - 0.12) / 0.88);
  for (let i = 0; i < outerCount; i++) {
    const ang = (i * Math.PI * 2) / outerCount + seed * 0.9;
    const dist = radius * lerp(0.14, 0.44, outerOpen) * pop;
    const pw = radius * lerp(0.42, 0.72, outerOpen) * pop;
    const ph = radius * lerp(0.45, 0.78, outerOpen) * pop;
    drawRosePetal(ctx, dist, pw, ph, palette, ang);
  }

  // Layer 2: Mid overlapping cupped petals (5 petals offset by half a step)
  const midCount = 5;
  const midOpen = smooth((bloomProg - 0.05) / 0.9);
  for (let i = 0; i < midCount; i++) {
    const ang = ((i + 0.5) * Math.PI * 2) / midCount + seed * 0.9;
    const dist = radius * lerp(0.08, 0.28, midOpen) * pop;
    const pw = radius * lerp(0.36, 0.58, midOpen) * pop;
    const ph = radius * lerp(0.4, 0.62, midOpen) * pop;
    drawRosePetal(ctx, dist, pw, ph, palette, ang);
  }

  // Layer 3: Inner cupped petals (4 tighter petals framing the bud)
  const innerCount = 4;
  for (let i = 0; i < innerCount; i++) {
    const ang = (i * Math.PI * 2) / innerCount + seed * 1.4 + 0.35;
    const dist = radius * lerp(0.03, 0.14, open) * pop;
    const pw = radius * lerp(0.28, 0.42, open) * pop;
    const ph = radius * lerp(0.3, 0.46, open) * pop;
    drawRosePetal(ctx, dist, pw, ph, palette, ang);
  }

  // Layer 4: Tight velvety rosebud heart (3 small folded petals)
  const budR = radius * 0.24 * pop;
  ctx.fillStyle = palette.deep;
  ctx.beginPath();
  ctx.arc(0, 0, budR, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + seed;
    drawRosePetal(ctx, budR * 0.22, budR * 1.15, budR * 1.25, palette, ang);
  }

  // Subtle living shimmer highlight on the rose heart
  const shimmer = 0.2 + 0.16 * Math.sin(time * 2.5 + seed);
  ctx.fillStyle = `rgba(255, 245, 248, ${shimmer.toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(-budR * 0.18, -budR * 0.18, budR * 0.32, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draw delicate baby's breath (gypsophila) tiny white blossom sprig
 */
function drawBabysBreath(ctx, x, y, progress, scale) {
  if (progress <= 0.01) return;
  const s = backOut(progress) * scale;
  const offsets = [
    [-6, -4], [0, -8], [6, -3], [-3, 3], [4, 4]
  ];
  offsets.forEach(([ox, oy]) => {
    ctx.fillStyle = "rgba(255, 253, 248, 0.92)";
    ctx.beginPath();
    ctx.arc(x + ox * s, y + oy * s, 2.6 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFF3B0";
    ctx.beginPath();
    ctx.arc(x + ox * s, y + oy * s, 0.9 * s, 0, Math.PI * 2);
    ctx.fill();
  });
}

export function createRoseBouquetAnimator(width, height) {
  const cx = width * 0.52;
  const cy = height * 0.54;
  const scale = Math.min(width / 460, height / 340);

  // Rich realistic rose color palettes
  const palettes = {
    crimson: {
      deep: "#6E0B1E",
      mid: "#C41838",
      light: "#EB3456",
      rim: "#FF7590",
      outline: "rgba(74, 8, 22, 0.55)",
      highlight: "rgba(255, 200, 212, 0.55)"
    },
    velvetRed: {
      deep: "#5C091B",
      mid: "#A81332",
      light: "#D9264B",
      rim: "#FF6384",
      outline: "rgba(62, 6, 18, 0.58)",
      highlight: "rgba(255, 185, 200, 0.5)"
    },
    rosePink: {
      deep: "#942347",
      mid: "#DE4D7B",
      light: "#FF85AA",
      rim: "#FFC2D4",
      outline: "rgba(110, 24, 52, 0.45)",
      highlight: "rgba(255, 232, 240, 0.65)"
    },
    peach: {
      deep: "#A84A32",
      mid: "#EB7E63",
      light: "#FFB094",
      rim: "#FFE0D1",
      outline: "rgba(130, 54, 38, 0.4)",
      highlight: "rgba(255, 244, 235, 0.65)"
    },
    cream: {
      deep: "#B08A68",
      mid: "#E8C8A4",
      light: "#FFF0DC",
      rim: "#FFFFFF",
      outline: "rgba(140, 108, 78, 0.4)",
      highlight: "rgba(255, 255, 255, 0.75)"
    }
  };

  // Lush leaves fanning around the bouquet
  const leafSpecs = [
    { x: -78, y: -22, ang: -2.65, len: 54, delay: 1.15 },
    { x: -76, y: -56, ang: -2.32, len: 58, delay: 1.2 },
    { x: -52, y: -86, ang: -2.0, len: 56, delay: 1.25 },
    { x: -16, y: -98, ang: -1.68, len: 58, delay: 1.3 },
    { x: 22, y: -96, ang: -1.4, len: 58, delay: 1.32 },
    { x: 56, y: -82, ang: -1.1, len: 56, delay: 1.36 },
    { x: 80, y: -52, ang: -0.78, len: 58, delay: 1.4 },
    { x: 80, y: -18, ang: -0.45, len: 54, delay: 1.45 },
    { x: -62, y: 10, ang: 2.95, len: 46, delay: 1.5 },
    { x: 64, y: 10, ang: 0.2, len: 46, delay: 1.52 }
  ];

  // 19 lush overlapping realistic roses arranged in a full dome bouquet!
  const roseSpecs = [
    // Back upper dome
    { x: -72, y: -54, r: 24, pal: "rosePink", delay: 2.05 },
    { x: -42, y: -80, r: 26, pal: "crimson", delay: 1.92 },
    { x: -8, y: -88, r: 27, pal: "cream", delay: 1.88 },
    { x: 28, y: -82, r: 26, pal: "crimson", delay: 1.95 },
    { x: 60, y: -62, r: 25, pal: "peach", delay: 2.05 },

    // Mid lush ring
    { x: -80, y: -18, r: 25, pal: "crimson", delay: 1.85 },
    { x: -50, y: -44, r: 28, pal: "peach", delay: 1.72 },
    { x: -18, y: -56, r: 30, pal: "velvetRed", delay: 1.58 },
    { x: 18, y: -54, r: 29, pal: "rosePink", delay: 1.62 },
    { x: 52, y: -40, r: 28, pal: "crimson", delay: 1.74 },
    { x: 78, y: -14, r: 25, pal: "cream", delay: 1.88 },

    // Focal hero center roses (bloom first!)
    { x: -46, y: -10, r: 27, pal: "cream", delay: 1.55 },
    { x: -14, y: -22, r: 32, pal: "crimson", delay: 1.35 },
    { x: 22, y: -20, r: 31, pal: "velvetRed", delay: 1.42 },
    { x: 50, y: -8, r: 27, pal: "rosePink", delay: 1.58 },

    // Lower collar roses resting on the wrapper
    { x: -34, y: 16, r: 25, pal: "rosePink", delay: 1.68 },
    { x: 2, y: 14, r: 28, pal: "crimson", delay: 1.48 },
    { x: 36, y: 16, r: 25, pal: "peach", delay: 1.7 }
  ];

  const babysBreath = [
    { x: -64, y: -74, delay: 2.2 },
    { x: -26, y: -96, delay: 2.25 },
    { x: 14, y: -96, delay: 2.28 },
    { x: 52, y: -76, delay: 2.3 },
    { x: -68, y: 4, delay: 2.35 },
    { x: 68, y: 4, delay: 2.35 },
    { x: -28, y: -36, delay: 2.15 },
    { x: 34, y: -34, delay: 2.18 }
  ];

  // Twinkling background 4-point stars
  const bgStars = Array.from({ length: 28 }, (_, i) => ({
    x: seededRand(i * 7 + 1) * width,
    y: seededRand(i * 7 + 2) * height * 0.88,
    size: (2.2 + seededRand(i * 7 + 3) * 3.8) * scale,
    phase: seededRand(i * 7 + 4) * Math.PI * 2,
    speed: 1.8 + seededRand(i * 7 + 5) * 2.2
  }));

  // Rising golden/pink magic stardust particles during the bloom!
  const magicDust = Array.from({ length: 55 }, (_, i) => ({
    x: cx + (seededRand(i * 11 + 1) - 0.5) * 230 * scale,
    startY: height + 10 + seededRand(i * 11 + 2) * 70,
    speed: 22 + seededRand(i * 11 + 3) * 34,
    size: (1.2 + seededRand(i * 11 + 4) * 1.8) * scale,
    phase: seededRand(i * 11 + 5) * Math.PI * 2,
    gold: i % 2 === 0
  }));

  function drawWrapperAndBow(ctx, t) {
    const wrapProg = smooth((t - 0.2) / 1.15);
    if (wrapProg <= 0.01) return;

    const s = backOut(wrapProg);
    const wy = cy + 44 * scale;

    ctx.save();
    ctx.translate(cx, wy);
    ctx.scale(s, s);
    ctx.translate(-cx, -wy);
    ctx.globalAlpha = Math.min(1, wrapProg * 1.4);

    // Back flared luxury cream/ivory bouquet paper wings
    const backGrad = ctx.createLinearGradient(cx - 105 * scale, cy - 55 * scale, cx + 105 * scale, cy + 50 * scale);
    backGrad.addColorStop(0, "#EBD8C3");
    backGrad.addColorStop(0.5, "#FFF5E8");
    backGrad.addColorStop(1, "#E2C8AE");

    ctx.fillStyle = backGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 106 * scale, cy - 34 * scale);
    ctx.quadraticCurveTo(cx - 54 * scale, cy - 88 * scale, cx, cy - 66 * scale);
    ctx.quadraticCurveTo(cx + 54 * scale, cy - 88 * scale, cx + 106 * scale, cy - 34 * scale);
    ctx.lineTo(cx + 30 * scale, cy + 54 * scale);
    ctx.lineTo(cx - 30 * scale, cy + 54 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(195, 160, 120, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Lower flared paper skirt
    const skirtGrad = ctx.createLinearGradient(cx - 48 * scale, wy, cx + 48 * scale, wy + 76 * scale);
    skirtGrad.addColorStop(0, "#D9BEA2");
    skirtGrad.addColorStop(0.5, "#F7E7D5");
    skirtGrad.addColorStop(1, "#CFAF8E");

    ctx.fillStyle = skirtGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 26 * scale, wy - 4 * scale);
    ctx.lineTo(cx + 26 * scale, wy - 4 * scale);
    ctx.lineTo(cx + 52 * scale, wy + 72 * scale);
    ctx.quadraticCurveTo(cx, wy + 84 * scale, cx - 52 * scale, wy + 72 * scale);
    ctx.closePath();
    ctx.fill();

    // Gold trim accent along wrapper edges
    ctx.strokeStyle = "rgba(235, 194, 110, 0.65)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.restore();
  }

  function drawFrontFoldAndBow(ctx, t) {
    const foldProg = smooth((t - 0.55) / 1.0);
    if (foldProg <= 0.01) return;

    const wy = cy + 44 * scale;

    // Front overlapping V-folds cradling the lower roses
    ctx.save();
    ctx.globalAlpha = Math.min(1, foldProg * 1.4);

    // Left front paper fold
    ctx.fillStyle = "#F5E4D0";
    ctx.beginPath();
    ctx.moveTo(cx - 88 * scale, cy - 6 * scale);
    ctx.quadraticCurveTo(cx - 32 * scale, cy + 12 * scale, cx + 10 * scale, wy + 6 * scale);
    ctx.lineTo(cx - 24 * scale, wy + 8 * scale);
    ctx.closePath();
    ctx.fill();

    // Right front paper fold
    ctx.fillStyle = "#EAD3BA";
    ctx.beginPath();
    ctx.moveTo(cx + 88 * scale, cy - 6 * scale);
    ctx.quadraticCurveTo(cx + 32 * scale, cy + 12 * scale, cx - 10 * scale, wy + 6 * scale);
    ctx.lineTo(cx + 24 * scale, wy + 8 * scale);
    ctx.closePath();
    ctx.fill();

    // Satin Crimson Ribbon Bow popping in with Back-Out!
    const bowProg = clamp01((t - 0.85) / 0.85);
    if (bowProg > 0.01) {
      const bs = backOut(bowProg);
      ctx.save();
      ctx.translate(cx, wy + 2 * scale);
      ctx.scale(bs, bs);

      // Flowing ribbon tails
      ctx.fillStyle = "#B81434";
      ctx.beginPath();
      ctx.moveTo(-6 * scale, 4 * scale);
      ctx.quadraticCurveTo(-24 * scale, 34 * scale, -40 * scale, 68 * scale);
      ctx.lineTo(-26 * scale, 64 * scale);
      ctx.quadraticCurveTo(-12 * scale, 34 * scale, 2 * scale, 8 * scale);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(6 * scale, 4 * scale);
      ctx.quadraticCurveTo(24 * scale, 34 * scale, 40 * scale, 68 * scale);
      ctx.lineTo(26 * scale, 64 * scale);
      ctx.quadraticCurveTo(12 * scale, 34 * scale, -2 * scale, 8 * scale);
      ctx.closePath();
      ctx.fill();

      // Waist ribbon band
      ctx.fillStyle = "#D62446";
      ctx.fillRect(-26 * scale, -5 * scale, 52 * scale, 10 * scale);

      // Left & right wide satin bow loops
      const loopGrad = ctx.createLinearGradient(0, -16 * scale, 0, 14 * scale);
      loopGrad.addColorStop(0, "#FF6B88");
      loopGrad.addColorStop(0.5, "#D92146");
      loopGrad.addColorStop(1, "#94102B");
      ctx.fillStyle = loopGrad;

      ctx.beginPath();
      ctx.ellipse(-22 * scale, -1 * scale, 22 * scale, 11 * scale, -0.22, 0, Math.PI * 2);
      ctx.ellipse(22 * scale, -1 * scale, 22 * scale, 11 * scale, 0.22, 0, Math.PI * 2);
      ctx.fill();

      // Inner loop shadow folds
      ctx.fillStyle = "#8C0E27";
      ctx.beginPath();
      ctx.ellipse(-19 * scale, 0, 11 * scale, 4.5 * scale, -0.22, 0, Math.PI * 2);
      ctx.ellipse(19 * scale, 0, 11 * scale, 4.5 * scale, 0.22, 0, Math.PI * 2);
      ctx.fill();

      // Center satin knot
      ctx.fillStyle = "#E63256";
      ctx.beginPath();
      ctx.ellipse(0, 0, 8.5 * scale, 7.5 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 200, 212, 0.45)";
      ctx.beginPath();
      ctx.ellipse(-2 * scale, -2 * scale, 3.2 * scale, 2 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    ctx.restore();
  }

  function draw(ctx, t, fireworks = []) {
    // 1. Deep starry night backdrop
    const bg = ctx.createRadialGradient(cx, cy - 20 * scale, 12, cx, cy, width * 0.85);
    bg.addColorStop(0, "#191129");
    bg.addColorStop(0.6, "#090814");
    bg.addColorStop(1, "#04040A");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Twinkling 4-pointed background stars
    const starVis = smooth((t - 0.2) / 1.2);
    bgStars.forEach((st) => {
      const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * st.speed + st.phase));
      drawFourPointStar(ctx, st.x, st.y, st.size * (0.7 + tw * 0.4), tw * starVis * 0.85);
    });

    // Soft warm glow behind the blooming roses
    const auraAlpha = smooth((t - 1.0) / 1.8) * 0.26;
    if (auraAlpha > 0.01) {
      const aura = ctx.createRadialGradient(cx, cy - 34 * scale, 10, cx, cy - 34 * scale, 145 * scale);
      aura.addColorStop(0, `rgba(255, 130, 165, ${auraAlpha.toFixed(2)})`);
      aura.addColorStop(1, "rgba(255, 130, 165, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy - 34 * scale, 145 * scale, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fireworks in the sky
    fireworks.forEach((fw) => {
      fw.particles.forEach((p) => {
        if (p.life > 0) {
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.0 * scale, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });
    });

    // 2. Back bouquet wrapper paper
    drawWrapperAndBow(ctx, t);

    // 3. Pointed emerald rose leaves sprouting outward
    leafSpecs.forEach((lf, i) => {
      const p = clamp01((t - lf.delay) / 0.75);
      const sway = Math.sin(t * 1.7 + i) * 0.04;
      drawRoseLeaf(ctx, cx + lf.x * scale, cy + lf.y * scale, lf.ang + sway, lf.len * scale, p);
    });

    // 4. Delicate baby's breath clusters
    babysBreath.forEach((bb) => {
      const p = clamp01((t - bb.delay) / 0.65);
      drawBabysBreath(ctx, cx + bb.x * scale, cy + bb.y * scale, p, scale);
    });

    // 5. Realistic Multi-Petal Roses blooming open layer-by-layer!
    roseSpecs.forEach((rs, idx) => {
      const p = clamp01((t - rs.delay) / 1.1);
      drawRealisticRose(
        ctx,
        cx + rs.x * scale,
        cy + rs.y * scale,
        rs.r * scale,
        palettes[rs.pal],
        p,
        t,
        idx + 1.3
      );
    });

    // 6. Front wrapper V-fold & Satin Crimson Ribbon Bow
    drawFrontFoldAndBow(ctx, t);

    // 7. Rising golden & rose stardust sparkles floating around the bouquet
    magicDust.forEach((d) => {
      const cycleH = height + 90;
      const y = height + 20 - (((t * d.speed + d.startY) % cycleH));
      const x = d.x + Math.sin(t * 1.8 + d.phase) * 14 * scale;
      const fade = clamp01(1 - Math.abs(y - height * 0.45) / (height * 0.55));
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 3.5 + d.phase));
      ctx.fillStyle = d.gold
        ? `rgba(255, 232, 160, ${(fade * tw * 0.85).toFixed(2)})`
        : `rgba(255, 185, 208, ${(fade * tw * 0.85).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(x, y, d.size, 0, Math.PI * 2);
      ctx.fill();
    });

    // 8. Sweeping Orbital Glowing Star-Ribbon (after roses finish blooming!)
    const ribbonProg = clamp01((t - 2.9) / 1.8);
    if (ribbonProg > 0) {
      ctx.save();
      ctx.strokeStyle = "rgba(255, 250, 240, 0.58)";
      ctx.lineWidth = 1.3 * scale;
      ctx.beginPath();

      const steps = 64;
      const maxStep = Math.floor(steps * smooth(ribbonProg));
      const starMarks = [];

      for (let i = 0; i <= maxStep; i++) {
        const u = i / steps;
        const angle = lerp(-0.35, Math.PI * 1.05, u);
        const rx = 128 * scale;
        const ry = 42 * scale;
        const px = cx + Math.cos(angle) * rx;
        const py = cy + 20 * scale + Math.sin(angle) * ry - (px - cx) * 0.34;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);

        if (i === Math.floor(steps * 0.22) || i === Math.floor(steps * 0.58) || i === Math.floor(steps * 0.88)) {
          starMarks.push({ x: px, y: py, phase: i });
        }
      }
      ctx.stroke();

      starMarks.forEach((m) => {
        const tw = 0.55 + 0.45 * Math.sin(t * 4 + m.phase);
        drawFourPointStar(ctx, m.x, m.y, (5.5 + tw * 2.5) * scale, tw);
      });

      // Small upper-left sparkle loop
      const leftLoop = smooth((t - 3.4) / 1.1);
      if (leftLoop > 0) {
        const lx = cx - 108 * scale;
        const ly = cy - 72 * scale;
        ctx.strokeStyle = `rgba(255, 250, 240, ${(0.45 * leftLoop).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(lx, ly, 16 * scale, Math.PI * 0.65, Math.PI * (0.65 + 1.25 * leftLoop));
        ctx.stroke();
        drawFourPointStar(
          ctx,
          lx + 6 * scale,
          ly - 14 * scale,
          5 * scale,
          leftLoop * (0.6 + 0.4 * Math.sin(t * 3.5))
        );
      }

      ctx.restore();
    }
  }

  return { draw };
}
