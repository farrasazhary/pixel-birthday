/**
 * Lumivara-Inspired Hi-Bit Painterly 2.5D Sprites
 * Crisp dark 1px outlines, multi-tone cel shading, soft elliptical shadows,
 * diagonal tree cast shadows, and high-detail lush rose bouquet grand ending.
 */

export function drawWhiteDuck(ctx, cx, cy, opts = {}) {
  const facing = opts.facing || "down";
  const moving = !!opts.moving;
  const inWater = !!opts.inWater;
  const quacking = !!opts.quacking;
  const withRose = !!opts.withRose;
  const t = opts.time || 0;

  const bob = moving ? Math.sin(t * 14) * 2.1 : Math.sin(t * 3.0) * 1.1;
  const waddleTilt = moving ? Math.sin(t * 14) * 0.09 : 0;
  const step = moving ? Math.sin(t * 14) : 0;
  const tailWag = Math.sin(t * (moving ? 16 : 4.5)) * 1.1;

  ctx.save();
  ctx.translate(Math.round(cx), Math.round(cy));

  // 1. Soft 2.5D ground shadow or animated concentric pond ripples
  if (inWater) {
    const rPulse = (t * 15) % 11;
    ctx.strokeStyle = `rgba(255, 255, 255, ${(0.65 - rPulse / 18).toFixed(2)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 6.5, 16 + rPulse, 6.5 + rPulse * 0.35, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
    ctx.beginPath();
    ctx.ellipse(0, 6.5, 14.5, 5.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = "rgba(24, 44, 24, 0.32)";
    ctx.beginPath();
    ctx.ellipse(0, 12.5, 14.5, 5.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.translate(0, Math.round(bob));
  ctx.rotate(waddleTilt);

  // Helper: Cute 3-toed webbed orange duck foot
  const drawWebbedFoot = (fx, fy, flipX = 1) => {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.scale(flipX, 1);

    // Ankle
    ctx.fillStyle = "#E07419";
    ctx.fillRect(-1.5, -3.5, 3, 4);

    // Fan-shaped 3-toed webbed foot
    ctx.fillStyle = "#F58A27";
    ctx.strokeStyle = "#3A261D";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.lineTo(-5.2, 2.5);
    ctx.quadraticCurveTo(-2.5, 1.5, -1.2, 3.3);
    ctx.quadraticCurveTo(0.8, 1.8, 2.5, 3.2);
    ctx.quadraticCurveTo(3.8, 1.6, 5.4, 2.0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle warm toe highlight
    ctx.fillStyle = "#FFB95E";
    ctx.fillRect(-2, 0.2, 4, 1.1);
    ctx.restore();
  };

  // 2. Webbed feet on land
  if (!inWater) {
    const leftY = 9.5 + (step > 0 ? -2.4 : 0.6);
    const rightY = 9.5 + (step < 0 ? -2.4 : 0.6);
    if (facing === "left" || facing === "right") {
      const dir = facing === "left" ? -1 : 1;
      drawWebbedFoot(-3.5, leftY, dir);
      drawWebbedFoot(3.5, rightY, dir);
    } else {
      drawWebbedFoot(-5.2, leftY, -1);
      drawWebbedFoot(5.2, rightY, 1);
    }
  }

  // Waterline clip when swimming
  if (inWater) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-28, -32, 56, 39);
    ctx.clip();
  }

  // Helper: Glossy cute duck eye with double white catchlight
  const drawEye = (ex, ey) => {
    ctx.fillStyle = "#231B18";
    ctx.beginPath();
    ctx.ellipse(ex, ey, 2.15, 2.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(ex - 0.65, ey - 0.9, 0.95, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + 0.65, ey + 0.75, 0.45, 0, Math.PI * 2);
    ctx.fill();
  };

  // Helper: Fluffy curved duck head tuft
  const drawHeadTuft = (tx, ty, flip = 1) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(flip, 1);
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#3A3236";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-2, 1);
    ctx.quadraticCurveTo(-4, -3.5, 0.5, -3.5);
    ctx.quadraticCurveTo(0, -1.2, 2.2, -2.5);
    ctx.quadraticCurveTo(3.5, -0.5, 1.5, 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  // ============================================================
  // SIDE PROFILE (LEFT / RIGHT) — Classic unmistakable cute duck!
  // ============================================================
  if (facing === "left" || facing === "right") {
    const dir = facing === "left" ? -1 : 1;
    ctx.save();
    ctx.scale(dir, 1);

    // A. Boat-shaped plump duck body + upturned duck tail + smooth curved neck
    const bodyGrad = ctx.createLinearGradient(0, -14, 0, 11);
    bodyGrad.addColorStop(0, "#FFFFFF");
    bodyGrad.addColorStop(0.62, "#F9FCFF");
    bodyGrad.addColorStop(1, "#D8E6F3");

    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = "#3A3236";
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    // Start at front chest -> smooth curved belly -> upturned tail tip -> back -> neck -> chest
    ctx.moveTo(9.5, -4);
    ctx.bezierCurveTo(13.5, 0.5, 12.5, 9.8, 2.5, 10.2);
    ctx.bezierCurveTo(-6.5, 10.5, -13.5, 7.2, -16.8, 0.5 + tailWag * 0.4);
    // Cute pointed upturned duck tail!
    ctx.quadraticCurveTo(-18.5, -2.8 + tailWag * 0.5, -14.2, -3.2 + tailWag * 0.4);
    ctx.quadraticCurveTo(-10.5, -2.5, -6.5, -3.2);
    // Smooth curve into back of neck
    ctx.quadraticCurveTo(-2.5, -4.5, -1.2, -8.5);
    ctx.lineTo(7.5, -8.5);
    ctx.quadraticCurveTo(8.5, -5.5, 9.5, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft fluffy chest feather shading
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.ellipse(5.5, 1.5, 5.2, 4.4, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // B. Layered scalloped duck wing with 3 visible feather tips!
    const wingGrad = ctx.createLinearGradient(-10, -2, 4, 7);
    wingGrad.addColorStop(0, "#FFFFFF");
    wingGrad.addColorStop(0.65, "#EEF5FC");
    wingGrad.addColorStop(1, "#CEDEEB");

    ctx.fillStyle = wingGrad;
    ctx.strokeStyle = "#7D8FA3";
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(4.5, -0.5);
    ctx.quadraticCurveTo(0, -3.8, -6.5, -1.8);
    // 3 cute scalloped feather tips at rear of wing
    ctx.quadraticCurveTo(-11.5, -0.5, -11.2, 2.2);
    ctx.quadraticCurveTo(-8.5, 3.2, -9.2, 4.8);
    ctx.quadraticCurveTo(-5.8, 5.6, -6.2, 6.6);
    ctx.quadraticCurveTo(1.8, 6.8, 4.8, 2.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fine feather line details on wing
    ctx.strokeStyle = "rgba(130, 152, 178, 0.55)";
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(-2.5, 0.8);
    ctx.quadraticCurveTo(-6.5, 1.2, -9.2, 2.2);
    ctx.moveTo(-1.5, 3.0);
    ctx.quadraticCurveTo(-5.0, 3.6, -7.5, 4.4);
    ctx.stroke();

    // C. Plump rounded duck head (flowing smoothly from neck)
    const headGrad = ctx.createRadialGradient(2, -13.5, 2, 2.5, -11, 10.5);
    headGrad.addColorStop(0, "#FFFFFF");
    headGrad.addColorStop(0.75, "#FAFCFF");
    headGrad.addColorStop(1, "#DCE9F5");

    ctx.fillStyle = headGrad;
    ctx.strokeStyle = "#3A3236";
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.ellipse(3.0, -11.0, 9.2, 8.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Blend neck seam cleanly into white plumage
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.ellipse(3.5, -5.5, 5.2, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cute fluffy head tuft
    drawHeadTuft(1.5, -18.8, 1);

    // D. Unmistakable broad, slightly upturned orange duck bill!
    const billGrad = ctx.createLinearGradient(10, -12, 18, -7);
    billGrad.addColorStop(0, "#FFAD42");
    billGrad.addColorStop(0.6, "#FF8C24");
    billGrad.addColorStop(1, "#E06D10");

    // Lower bill (opens when quacking!)
    if (quacking) {
      ctx.fillStyle = "#D64550";
      ctx.strokeStyle = "#3A261D";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(10.5, -8.5);
      ctx.quadraticCurveTo(15.5, -5.0, 18.2, -6.4);
      ctx.quadraticCurveTo(14.8, -8.8, 10.5, -8.5);
      ctx.fill();
      ctx.stroke();
    }

    // Upper broad spatula duck bill
    ctx.fillStyle = billGrad;
    ctx.strokeStyle = "#3A261D";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(10.4, -11.4);
    ctx.quadraticCurveTo(14.5, -11.0, 18.6, -10.8);
    ctx.quadraticCurveTo(20.6, -9.8, 19.2, -8.1);
    ctx.quadraticCurveTo(15.2, -7.2, 10.2, -8.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glossy bill highlight + tiny cute nostril dot
    ctx.fillStyle = "#FFD285";
    ctx.beginPath();
    ctx.ellipse(15.2, -10.0, 2.3, 0.75, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#A84A0A";
    ctx.beginPath();
    ctx.arc(13.2, -9.9, 0.65, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eye & soft rosy cheek
    drawEye(6.4, -12.0);
    ctx.fillStyle = "rgba(255, 148, 178, 0.7)";
    ctx.beginPath();
    ctx.ellipse(4.2, -8.8, 2.5, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  } else {
    // ============================================================
    // FRONT (DOWN) & BACK (UP) VIEWS — Plump Pear-Shaped Cute Duck!
    // ============================================================
    const bodyGrad = ctx.createLinearGradient(0, -6, 0, 11);
    bodyGrad.addColorStop(0, "#FFFFFF");
    bodyGrad.addColorStop(0.65, "#F7FBFF");
    bodyGrad.addColorStop(1, "#D5E4F2");

    // Plump pear-shaped duck body
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = "#3A3236";
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(-8.5, -3.5);
    ctx.bezierCurveTo(-13.8, 0.5, -13.5, 10.2, 0, 10.4);
    ctx.bezierCurveTo(13.5, 10.2, 13.8, 0.5, 8.5, -3.5);
    ctx.quadraticCurveTo(0, -6.5, -8.5, -3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Folded feathery side wings hugging the body
    const drawSideWing = (side) => {
      ctx.save();
      ctx.scale(side, 1);
      ctx.fillStyle = "#EDF4FB";
      ctx.strokeStyle = "#7D8FA3";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(9.2, -1.8);
      ctx.quadraticCurveTo(13.2, 1.5, 11.4, 6.2);
      ctx.quadraticCurveTo(9.2, 6.8, 8.2, 5.2);
      ctx.quadraticCurveTo(9.4, 2.5, 8.2, -0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
    drawSideWing(-1);
    drawSideWing(1);

    // Back view: cute upturned fluffy duck tail wiggling!
    if (facing === "up") {
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#7D8FA3";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-4.2, 4.5);
      ctx.quadraticCurveTo(tailWag, -2.5, 4.2, 4.5);
      ctx.quadraticCurveTo(0, 6.8, -4.2, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Front view: soft fluffy chest plumage highlight
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.ellipse(0, 2.5, 6.5, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rounded cute duck head
    const headGrad = ctx.createRadialGradient(0, -13, 2, 0, -10.5, 10.5);
    headGrad.addColorStop(0, "#FFFFFF");
    headGrad.addColorStop(0.78, "#FAFCFF");
    headGrad.addColorStop(1, "#DCE9F5");

    ctx.fillStyle = headGrad;
    ctx.strokeStyle = "#3A3236";
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.ellipse(0, -10.5, 9.6, 8.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Seamless fluffy neck blend
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.ellipse(0, -4.5, 6.2, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy head tuft
    drawHeadTuft(0, -18.5, 1);

    if (facing === "down") {
      drawEye(-4.4, -11.4);
      drawEye(4.4, -11.4);

      // Soft rosy cheeks
      ctx.fillStyle = "rgba(255, 148, 178, 0.72)";
      ctx.beginPath();
      ctx.ellipse(-7.0, -8.4, 2.3, 1.3, 0, 0, Math.PI * 2);
      ctx.ellipse(7.0, -8.4, 2.3, 1.3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Broad, flat, smiling orange duck bill (front view!)
      const billGrad = ctx.createLinearGradient(0, -10.5, 0, -5);
      billGrad.addColorStop(0, "#FFB347");
      billGrad.addColorStop(0.6, "#FF8C24");
      billGrad.addColorStop(1, "#DF6A10");

      if (quacking) {
        ctx.fillStyle = "#D64550";
        ctx.strokeStyle = "#3A261D";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(0, -5.8, 4.4, 2.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = billGrad;
      ctx.strokeStyle = "#3A261D";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-5.8, -8.2);
      ctx.quadraticCurveTo(0, -11.0, 5.8, -8.2);
      ctx.quadraticCurveTo(6.6, -6.2, 0, -5.8);
      ctx.quadraticCurveTo(-6.6, -6.2, -5.8, -8.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glossy highlight & two cute tiny nostrils
      ctx.fillStyle = "#FFD58C";
      ctx.beginPath();
      ctx.ellipse(0, -8.9, 2.5, 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#A84A0A";
      ctx.beginPath();
      ctx.arc(-1.8, -8.2, 0.55, 0, Math.PI * 2);
      ctx.arc(1.8, -8.2, 0.55, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Back view: subtle blush peeking at cheeks
      ctx.fillStyle = "rgba(255, 148, 178, 0.42)";
      ctx.beginPath();
      ctx.arc(-8.2, -8.5, 1.4, 0, Math.PI * 2);
      ctx.arc(8.2, -8.5, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 7. Cute tiny red rose resting on top of head after Grand Ending!
  if (withRose) {
    const rx = facing === "left" ? -3 : facing === "right" ? 3 : 0;
    ctx.fillStyle = "#2F7A48";
    ctx.beginPath();
    ctx.ellipse(rx - 4, -19, 3.3, 1.6, -0.3, 0, Math.PI * 2);
    ctx.ellipse(rx + 4, -19, 3.3, 1.6, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3A2426";
    ctx.beginPath();
    ctx.arc(rx, -20.5, 4.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#E63956";
    ctx.beginPath();
    ctx.arc(rx, -20.5, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FF99AC";
    ctx.beginPath();
    ctx.arc(rx - 0.8, -21.2, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  if (inWater) {
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Lush 2.5D Layered Tree (Sakura Pink or Emerald Broadleaf) with diagonal cast shadow
 */
export function drawTree(ctx, x, y, pink, time = 0) {
  const sway = Math.sin(time * 1.6 + x * 0.02) * 1.4;

  // Soft diagonal cast ground shadow (Lumivara signature depth!)
  ctx.fillStyle = "rgba(24, 46, 26, 0.28)";
  ctx.beginPath();
  ctx.ellipse(x + 12, y + 26, 30, 14, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Shaded wooden trunk with bark highlight
  ctx.fillStyle = "#2E221D";
  ctx.fillRect(x - 8, y - 4, 16, 28);
  ctx.fillStyle = "#7D4F32";
  ctx.fillRect(x - 6, y - 2, 12, 24);
  ctx.fillStyle = "#A16C48";
  ctx.fillRect(x - 5, y - 2, 4, 24);
  ctx.fillStyle = "#5A3722";
  ctx.fillRect(x + 3, y - 2, 3, 24);

  // Layered canopy clusters
  const dark = pink ? "#B84A6E" : "#2D6A3E";
  const mid = pink ? "#E87A9E" : "#4A9152";
  const light = pink ? "#FFB8CE" : "#76BC69";
  const highlight = pink ? "#FFE0EA" : "#9CD684";

  const puffs = [
    [-18, -14, 18],
    [18, -14, 18],
    [0, -24, 22],
    [-12, -26, 16],
    [12, -26, 16]
  ];

  // Dark outline & underside shadow
  ctx.fillStyle = "#253328";
  puffs.forEach(([ox, oy, r]) => {
    ctx.beginPath();
    ctx.arc(x + ox + sway, y + oy, r + 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = dark;
  puffs.forEach(([ox, oy, r]) => {
    ctx.beginPath();
    ctx.arc(x + ox + sway, y + oy + 2, r, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = mid;
  puffs.forEach(([ox, oy, r]) => {
    ctx.beginPath();
    ctx.arc(x + ox + sway, y + oy - 2, r - 2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = light;
  puffs.slice(2).forEach(([ox, oy, r]) => {
    ctx.beginPath();
    ctx.arc(x + ox - 2 + sway, y + oy - 6, r - 6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = highlight;
  ctx.beginPath();
  ctx.arc(x - 6 + sway, y - 34, 8, 0, Math.PI * 2);
  ctx.arc(x + 8 + sway, y - 31, 6, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Cozy Stone Garden Lantern (Lumivara Shrine vibe!)
 */
export function drawStoneLantern(ctx, x, y, time) {
  // Ground shadow
  ctx.fillStyle = "rgba(24, 46, 26, 0.28)";
  ctx.beginPath();
  ctx.ellipse(x + 4, y + 10, 10, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Base & pillar
  ctx.fillStyle = "#3A3634";
  ctx.fillRect(x - 6, y + 4, 12, 6);
  ctx.fillRect(x - 4, y - 8, 8, 13);
  ctx.fillStyle = "#B8B2A6";
  ctx.fillRect(x - 5, y + 5, 10, 4);
  ctx.fillRect(x - 3, y - 7, 6, 12);

  // Warm glowing lantern chamber
  const glow = 0.22 + Math.sin(time * 3 + x) * 0.06;
  const rad = ctx.createRadialGradient(x, y - 12, 2, x, y - 12, 24);
  rad.addColorStop(0, `rgba(255, 220, 130, ${glow})`);
  rad.addColorStop(1, "rgba(255, 220, 130, 0)");
  ctx.fillStyle = rad;
  ctx.beginPath();
  ctx.arc(x, y - 12, 24, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#3A3634";
  ctx.fillRect(x - 6, y - 17, 12, 10);
  ctx.fillStyle = "#FFE599";
  ctx.fillRect(x - 4, y - 15, 8, 6);

  // Stone roof cap
  ctx.fillStyle = "#3A3634";
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 16);
  ctx.lineTo(x, y - 24);
  ctx.lineTo(x + 10, y - 16);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#CFC8BA";
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 17);
  ctx.lineTo(x, y - 22.5);
  ctx.lineTo(x + 8, y - 17);
  ctx.closePath();
  ctx.fill();
}

/**
 * Cozy Wooden Garden Bench (adds serene "asri" park vibe!)
 */
export function drawBench(ctx, x, y) {
  // Soft ground shadow
  ctx.fillStyle = "rgba(24, 46, 26, 0.28)";
  ctx.fillRect(x - 22, y + 6, 44, 8);

  // Iron/dark wood legs
  ctx.fillStyle = "#3A2C24";
  ctx.fillRect(x - 18, y - 4, 4, 14);
  ctx.fillRect(x + 14, y - 4, 4, 14);

  // Backrest wooden planks (crisp pixel bevel)
  ctx.fillStyle = "#6E4428";
  ctx.fillRect(x - 22, y - 16, 44, 10);
  ctx.fillStyle = "#B87C4C";
  ctx.fillRect(x - 20, y - 14, 40, 3);
  ctx.fillRect(x - 20, y - 9, 40, 3);
  ctx.fillStyle = "#D6A170";
  ctx.fillRect(x - 20, y - 14, 40, 1);

  // Seat planks
  ctx.fillStyle = "#6E4428";
  ctx.fillRect(x - 22, y - 4, 44, 8);
  ctx.fillStyle = "#C68B59";
  ctx.fillRect(x - 20, y - 2, 40, 4);
  ctx.fillStyle = "#E0AE7D";
  ctx.fillRect(x - 20, y - 2, 40, 1.5);
}

/**
 * Lush Garden Bush with optional tiny pink roses
 */
export function drawBush(ctx, x, y, flowers) {
  ctx.fillStyle = "rgba(24, 46, 26, 0.28)";
  ctx.beginPath();
  ctx.ellipse(x + 2, y + 8, 18, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#24472B";
  ctx.beginPath();
  ctx.arc(x - 8, y, 10, 0, Math.PI * 2);
  ctx.arc(x + 8, y, 10, 0, Math.PI * 2);
  ctx.arc(x, y - 6, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#46894E";
  ctx.beginPath();
  ctx.arc(x - 7, y - 1, 8.5, 0, Math.PI * 2);
  ctx.arc(x + 7, y - 1, 8.5, 0, Math.PI * 2);
  ctx.arc(x, y - 7, 9.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#72BA6A";
  ctx.beginPath();
  ctx.arc(x - 3, y - 9, 5, 0, Math.PI * 2);
  ctx.arc(x + 5, y - 4, 4, 0, Math.PI * 2);
  ctx.fill();

  if (flowers) {
    const pts = [[-7, -2], [1, -9], [8, -1], [-1, 1]];
    pts.forEach(([fx, fy]) => {
      ctx.fillStyle = "#E85D75";
      ctx.fillRect(x + fx - 2, y + fy - 2, 4, 4);
      ctx.fillStyle = "#FFD1DC";
      ctx.fillRect(x + fx - 1, y + fy - 2, 2, 2);
    });
  }
}

/**
 * Pondside Cattails/Reeds or Mossy Garden Rock
 */
export function drawPondDetail(ctx, item, time) {
  const { x, y, type } = item;
  if (type === "rock") {
    ctx.fillStyle = "rgba(24, 46, 26, 0.25)";
    ctx.fillRect(x - 10, y + 2, 22, 6);
    ctx.fillStyle = "#6B706E";
    ctx.fillRect(x - 10, y - 6, 20, 10);
    ctx.fillRect(x - 8, y - 10, 14, 6);
    ctx.fillStyle = "#9BA19E";
    ctx.fillRect(x - 8, y - 8, 12, 4);
    // Cute green moss on rock
    ctx.fillStyle = "#5DA85A";
    ctx.fillRect(x - 6, y - 10, 8, 3);
    ctx.fillRect(x + 2, y - 6, 6, 3);
  } else {
    // Swaying pond reeds & cattails
    const sway = Math.round(Math.sin(time * 2.2 + x) * 2);
    const stalks = [[-6, 18], [0, 22], [6, 16]];
    stalks.forEach(([ox, h], idx) => {
      ctx.fillStyle = "#3E8248";
      ctx.fillRect(x + ox, y - h, 2, h + 4);
      ctx.fillRect(x + ox + sway * 0.5, y - h - 4, 2, 6);
      if (idx === 1) {
        // Brown cattail tip
        ctx.fillStyle = "#7D4E2D";
        ctx.fillRect(x + ox - 1 + sway * 0.5, y - h - 2, 4, 8);
      }
    });
  }
}

/**
 * Interactive Hi-Bit Reward Shrines / Objects
 */
export function drawRewardSpot(ctx, spot, time, collected) {
  const x = Math.round(spot.x);
  const y = Math.round(spot.y);
  const floatY = Math.sin(time * 3.2 + spot.x) * 2.2;

  // Magical radial aura when uncollected
  if (!collected) {
    const glow = 0.34 + Math.sin(time * 4) * 0.14;
    const aura = ctx.createRadialGradient(x, y + 6, 4, x, y + 6, 30);
    aura.addColorStop(0, `rgba(255, 226, 130, ${glow})`);
    aura.addColorStop(1, "rgba(255, 226, 130, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(x, y + 6, 30, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft shadow
  ctx.fillStyle = "rgba(26, 44, 28, 0.28)";
  ctx.beginPath();
  ctx.ellipse(x, y + 12, 18, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (spot.id === "memories") {
    // Cozy checkered picnic mat + detailed photo album
    ctx.fillStyle = "#2E2420";
    ctx.fillRect(x - 21, y + 1, 42, 18);
    ctx.fillStyle = "#FFF4F7";
    ctx.fillRect(x - 19, y + 3, 38, 14);
    ctx.fillStyle = "#F5B8C8";
    ctx.fillRect(x - 19, y + 3, 19, 7);
    ctx.fillRect(x, y + 10, 19, 7);

    // Floating Polaroid Album
    const ay = Math.round(y - 12 + floatY);
    ctx.fillStyle = "#2E2420";
    ctx.fillRect(x - 12, ay, 24, 18);
    ctx.fillStyle = "#B87A4B";
    ctx.fillRect(x - 10, ay + 2, 20, 14);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x - 7, ay + 4, 14, 10);
    ctx.fillStyle = "#6BC0DA";
    ctx.fillRect(x - 5, ay + 5, 10, 6);
    ctx.fillStyle = "#FF6B8B";
    ctx.fillRect(x - 2, ay + 7, 4, 3);
  } else if (spot.id === "notes") {
    // Ornate wooden mailbox with wax-sealed letter
    ctx.fillStyle = "#2E2420";
    ctx.fillRect(x - 4, y - 2, 8, 16);
    ctx.fillStyle = "#8C5A3C";
    ctx.fillRect(x - 3, y - 1, 6, 14);

    const my = Math.round(y - 18 + floatY);
    ctx.fillStyle = "#2E2420";
    ctx.fillRect(x - 13, my, 26, 16);
    ctx.fillStyle = "#D96B82";
    ctx.fillRect(x - 11, my + 2, 22, 12);
    ctx.fillStyle = "#F095A8";
    ctx.fillRect(x - 11, my + 2, 22, 4);
    // White envelope peeking out
    ctx.fillStyle = "#FFFDF6";
    ctx.fillRect(x - 8, my + 6, 12, 7);
    ctx.fillStyle = "#E63956";
    ctx.fillRect(x - 3, my + 8, 3, 3);
    // Gold flag
    ctx.fillStyle = "#F5C84C";
    ctx.fillRect(x + 12, my - 2, 4, 8);
  } else if (spot.id === "vouchers") {
    // Luxury pastel gift box with golden ribbon bow
    const gy = Math.round(y - 14 + floatY);
    ctx.fillStyle = "#2E2420";
    ctx.fillRect(x - 14, gy + 2, 28, 22);
    ctx.fillStyle = "#FF8FA3";
    ctx.fillRect(x - 12, gy + 4, 24, 18);
    ctx.fillStyle = "#FFB3C1";
    ctx.fillRect(x - 12, gy + 4, 24, 6);
    // Golden ribbons
    ctx.fillStyle = "#F5C84C";
    ctx.fillRect(x - 3, gy + 4, 6, 18);
    ctx.fillRect(x - 12, gy + 11, 24, 5);
    // Bow on top
    ctx.fillStyle = "#2E2420";
    ctx.beginPath();
    ctx.ellipse(x - 6, gy + 1, 6, 4, -0.2, 0, Math.PI * 2);
    ctx.ellipse(x + 6, gy + 1, 6, 4, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFE066";
    ctx.beginPath();
    ctx.ellipse(x - 6, gy + 1, 4.5, 2.8, -0.2, 0, Math.PI * 2);
    ctx.ellipse(x + 6, gy + 1, 4.5, 2.8, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Floating status badge above shrine
  const badgeY = Math.round(y - 32 + Math.sin(time * 4.5) * 2.5);
  if (collected) {
    ctx.fillStyle = "#2E2420";
    ctx.beginPath();
    ctx.arc(x, badgeY, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4CAF6E";
    ctx.beginPath();
    ctx.arc(x, badgeY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 3, badgeY);
    ctx.lineTo(x - 0.5, badgeY + 2.5);
    ctx.lineTo(x + 3.5, badgeY - 2.5);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#2E2420";
    ctx.beginPath();
    ctx.arc(x, badgeY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFF3B0";
    ctx.beginPath();
    ctx.arc(x, badgeY, 7.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#E63956";
    ctx.fillRect(x - 1.5, badgeY - 4.5, 3, 5.5);
    ctx.fillRect(x - 1.5, badgeY + 2.5, 3, 2.5);
  }
}

/**
 * Ornate Ivory & Rose Arch (Lumivara Mediterranean Fantasy Style!)
 */
export function drawRoseArch(ctx, cx, cy, time, unlocked) {
  const x = Math.round(cx);
  const y = Math.round(cy);

  // Stone plaza floor beneath arch
  ctx.fillStyle = "rgba(32, 46, 28, 0.26)";
  ctx.beginPath();
  ctx.ellipse(x, y + 24, 58, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#DDD2C0";
  ctx.beginPath();
  ctx.ellipse(x, y + 20, 52, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#F4ECE0";
  ctx.beginPath();
  ctx.ellipse(x, y + 19, 44, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Golden unlocked portal aura
  if (unlocked) {
    const glow = 0.34 + Math.sin(time * 3.5) * 0.14;
    const rad = ctx.createRadialGradient(x, y - 4, 6, x, y - 4, 48);
    rad.addColorStop(0, `rgba(255, 175, 200, ${glow})`);
    rad.addColorStop(0.6, `rgba(255, 220, 140, ${glow * 0.6})`);
    rad.addColorStop(1, "rgba(255, 175, 200, 0)");
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(x, y - 4, 48, 0, Math.PI * 2);
    ctx.fill();
  }

  // Limestone pillars & arch with dark outline
  ctx.strokeStyle = "#3A312C";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(x, y - 10, 34, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = "#3A312C";
  ctx.fillRect(x - 41, y - 10, 14, 34);
  ctx.fillRect(x + 27, y - 10, 14, 34);

  ctx.strokeStyle = "#FAF3E6";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(x, y - 10, 34, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = "#FAF3E6";
  ctx.fillRect(x - 39, y - 10, 10, 32);
  ctx.fillRect(x + 29, y - 10, 10, 32);

  // Vines & blooming roses around arch
  const rosePoints = [
    [-34, 8], [-35, -4], [-31, -18], [-22, -32], [-8, -42],
    [8, -42], [22, -32], [31, -18], [35, -4], [34, 8]
  ];
  rosePoints.forEach(([rx, ry], idx) => {
    ctx.fillStyle = "#3C8249";
    ctx.beginPath();
    ctx.arc(x + rx, y + ry, 6.5, 0, Math.PI * 2);
    ctx.fill();

    const rCol = unlocked ? (idx % 2 === 0 ? "#E63956" : "#FF758F") : "#C9BAC2";
    ctx.fillStyle = rCol;
    ctx.beginPath();
    ctx.arc(x + rx, y + ry - 1, 4.5, 0, Math.PI * 2);
    ctx.fill();
    if (unlocked) {
      ctx.fillStyle = "#FFD6E0";
      ctx.beginPath();
      ctx.arc(x + rx - 1, y + ry - 2, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Floating glowing heart gem in the center when unlocked
  if (unlocked) {
    const hy = y - 6 + Math.sin(time * 3.8) * 3;
    ctx.fillStyle = "#E63956";
    ctx.beginPath();
    ctx.arc(x - 4.5, hy - 2, 5, 0, Math.PI * 2);
    ctx.arc(x + 4.5, hy - 2, 5, 0, Math.PI * 2);
    ctx.moveTo(x - 9.2, hy - 0.5);
    ctx.lineTo(x, hy + 9);
    ctx.lineTo(x + 9.2, hy - 0.5);
    ctx.fill();
    ctx.fillStyle = "#FFD6E0";
    ctx.beginPath();
    ctx.arc(x - 5.5, hy - 3.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Cozy Wooden Garden Archway leading to the Next Stage
 * Lights up with warm golden sparkles and a bouncing arrow when unlocked!
 */
export function drawStageGate(ctx, cx, cy, time, unlocked) {
  const x = Math.round(cx);
  const y = Math.round(cy);

  // Cobble threshold
  ctx.fillStyle = "rgba(32, 46, 28, 0.25)";
  ctx.beginPath();
  ctx.ellipse(x, y + 22, 48, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  if (unlocked) {
    const glow = 0.34 + Math.sin(time * 3.8) * 0.14;
    const rad = ctx.createRadialGradient(x, y - 2, 6, x, y - 2, 44);
    rad.addColorStop(0, `rgba(255, 226, 130, ${glow})`);
    rad.addColorStop(1, "rgba(255, 226, 130, 0)");
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(x, y - 2, 44, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wooden archway pillars & beam
  ctx.fillStyle = "#3A281E";
  ctx.fillRect(x - 36, y - 24, 10, 44);
  ctx.fillRect(x + 26, y - 24, 10, 44);
  ctx.fillRect(x - 42, y - 32, 84, 12);

  ctx.fillStyle = "#9C663B";
  ctx.fillRect(x - 34, y - 22, 6, 40);
  ctx.fillRect(x + 28, y - 22, 6, 40);
  ctx.fillRect(x - 40, y - 30, 80, 8);
  ctx.fillStyle = "#C68D5B";
  ctx.fillRect(x - 40, y - 30, 80, 2);

  // Leafy vines on top beam
  ctx.fillStyle = "#488E50";
  ctx.fillRect(x - 30, y - 34, 18, 6);
  ctx.fillRect(x + 12, y - 34, 18, 6);
  ctx.fillStyle = unlocked ? "#FFD166" : "#C9BAC2";
  ctx.fillRect(x - 24, y - 34, 4, 4);
  ctx.fillRect(x + 20, y - 34, 4, 4);

  if (unlocked) {
    // Floating upward golden arrow guiding to next stage!
    const ay = Math.round(y - 6 + Math.sin(time * 5) * 3);
    ctx.fillStyle = "#3A281E";
    ctx.beginPath();
    ctx.moveTo(x, ay - 12);
    ctx.lineTo(x + 11, ay);
    ctx.lineTo(x + 5, ay);
    ctx.lineTo(x + 5, ay + 10);
    ctx.lineTo(x - 5, ay + 10);
    ctx.lineTo(x - 5, ay);
    ctx.lineTo(x - 11, ay);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FFE066";
    ctx.beginPath();
    ctx.moveTo(x, ay - 9);
    ctx.lineTo(x + 8, ay - 1);
    ctx.lineTo(x + 3, ay - 1);
    ctx.lineTo(x + 3, ay + 8);
    ctx.lineTo(x - 3, ay + 8);
    ctx.lineTo(x - 3, ay - 1);
    ctx.lineTo(x - 8, ay - 1);
    ctx.closePath();
    ctx.fill();
  } else {
    // Small lock icon when stage reward isn't collected yet
    ctx.fillStyle = "rgba(58, 40, 30, 0.72)";
    ctx.fillRect(x - 7, y - 6, 14, 12);
    ctx.strokeStyle = "#E8D8C8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y - 6, 4.5, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = "#E8D8C8";
    ctx.fillRect(x - 1.5, y - 2, 3, 4);
  }
}

/**
 * Cute Interactive Animal NPCs (Orange Cat, Lotus Frog, White Bunny) & Wooden Signpost
 * Supports live autonomous movement (walking paws, hopping arcs, facing direction!)
 */
export function drawNpc(ctx, npc, time) {
  const { x, y, kind } = npc;
  const facing = npc.facing || 1; // 1 = right, -1 = left
  const moving = !!npc.moving;
  const hopZ = npc.hopZ || 0; // vertical hop offset for frog & bunny!
  const stepCycle = moving ? Math.sin(time * 14) : 0;
  const bob = moving ? Math.abs(Math.sin(time * 12)) * 2.2 : Math.sin(time * 3.0 + x) * 0.9;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Soft ground shadow (shrinks slightly when jumping!)
  const shadowScale = Math.max(0.6, 1 - hopZ / 26);
  ctx.fillStyle = "rgba(24, 46, 26, 0.28)";
  ctx.beginPath();
  ctx.ellipse(0, 9, 13 * shadowScale, 5.5 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  if (kind === "sign") {
    // Cozy wooden garden signpost (stationary)
    ctx.fillStyle = "#3A281E";
    ctx.fillRect(-3, -4, 6, 15);
    ctx.fillStyle = "#8C5830";
    ctx.fillRect(-2, -3, 4, 13);

    ctx.fillStyle = "#3A281E";
    ctx.fillRect(-15, -20, 30, 18);
    ctx.fillStyle = "#C68D5B";
    ctx.fillRect(-13, -18, 26, 14);
    ctx.fillStyle = "#E0AE7D";
    ctx.fillRect(-13, -18, 26, 3);
    ctx.fillStyle = "#6E4424";
    ctx.fillRect(-9, -13, 18, 2);
    ctx.fillRect(-9, -9, 13, 2);
  } else if (kind === "cat") {
    ctx.save();
    ctx.scale(facing, 1);
    const breath = Math.sin(time * 2.6) * 0.7;

    // Animated wagging tail
    const tailWag = Math.sin(time * (moving ? 9 : 3.5)) * 0.35;
    ctx.save();
    ctx.translate(-9, 2);
    ctx.rotate(tailWag);
    ctx.strokeStyle = "#3A281E";
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-6, -4, -4, -10);
    ctx.stroke();
    ctx.strokeStyle = "#F4A259";
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();

    // Cute stepping paws when walking
    const leftPawY = 7 + (moving ? Math.max(0, stepCycle) * -2.6 : 0);
    const rightPawY = 7 + (moving ? Math.max(0, -stepCycle) * -2.6 : 0);
    ctx.fillStyle = "#FFF1DC";
    ctx.strokeStyle = "#3A281E";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(-4.5, leftPawY, 3, 2, 0, 0, Math.PI * 2);
    ctx.ellipse(4.5, rightPawY, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Plump orange body
    ctx.fillStyle = "#F4A259";
    ctx.strokeStyle = "#3A281E";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, 1 - bob * 0.4 + breath * 0.4, 10.5, 7.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cream chest patch
    ctx.fillStyle = "#FFF1DC";
    ctx.beginPath();
    ctx.ellipse(2.5, 2.5 - bob * 0.4, 5.2, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ears
    const hy = -8.5 - bob * 0.5 + breath;
    ctx.fillStyle = "#F4A259";
    ctx.beginPath();
    ctx.moveTo(-4, hy - 3);
    ctx.lineTo(-6, hy - 10);
    ctx.lineTo(1, hy - 6);
    ctx.moveTo(6, hy - 3);
    ctx.lineTo(8, hy - 10);
    ctx.lineTo(1, hy - 6);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.ellipse(1.5, hy, 8.6, 7.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tabby stripes
    ctx.fillStyle = "#C96F28";
    ctx.fillRect(0.5, hy - 6, 2, 3);
    ctx.fillRect(-2.5, hy - 5, 1.5, 2.5);
    ctx.fillRect(3.5, hy - 5, 1.5, 2.5);

    // Expressive eyes (open when walking, happy-closed when resting!)
    if (moving) {
      ctx.fillStyle = "#231B18";
      ctx.beginPath();
      ctx.arc(-1.5, hy - 0.5, 1.6, 0, Math.PI * 2);
      ctx.arc(5.0, hy - 0.5, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(-2.1, hy - 1.3, 0.9, 0.9);
      ctx.fillRect(4.4, hy - 1.3, 0.9, 0.9);
    } else {
      ctx.strokeStyle = "#2E2018";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(-1.5, hy - 0.5, 1.9, Math.PI, 0);
      ctx.arc(5.0, hy - 0.5, 1.9, Math.PI, 0);
      ctx.stroke();
    }

    ctx.fillStyle = "#FF8FA3";
    ctx.fillRect(0.8, hy + 1.5, 2.2, 1.5);
    ctx.restore();
  } else if (kind === "frog") {
    ctx.save();
    ctx.scale(facing, 1);

    // Subtle water ripple ring when hopping on pond
    if (hopZ > 0.5) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 8, 10 + hopZ * 0.4, 4.5 + hopZ * 0.2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.translate(0, -hopZ);

    // Back frog legs stretch out mid-hop!
    ctx.fillStyle = "#4DA656";
    ctx.strokeStyle = "#244728";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-6, 5 + hopZ * 0.15, 4.2, 2.4, hopZ > 1 ? 0.5 : 0, 0, Math.PI * 2);
    ctx.ellipse(6, 5 + hopZ * 0.15, 4.2, 2.4, hopZ > 1 ? -0.5 : 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Plump green frog body
    ctx.fillStyle = "#69C46A";
    ctx.beginPath();
    ctx.ellipse(0, 1, 9.5, 7.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#E8F7D4";
    ctx.beginPath();
    ctx.ellipse(0, 3.5, 6, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cute frog eye bumps
    [-4.5, 4.5].forEach((ex) => {
      ctx.fillStyle = "#69C46A";
      ctx.beginPath();
      ctx.arc(ex, -5.5, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#231B18";
      ctx.beginPath();
      ctx.arc(ex + 0.4, -5.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(ex - 0.5, -6.5, 1, 1);
    });

    ctx.fillStyle = "rgba(255, 148, 178, 0.75)";
    ctx.fillRect(-7, -1.5, 2.5, 1.5);
    ctx.fillRect(4.5, -1.5, 2.5, 1.5);
    ctx.restore();
  } else if (kind === "bunny") {
    ctx.save();
    ctx.scale(facing, 1);
    ctx.translate(0, -hopZ);

    const earTwitch = Math.sin(time * (moving ? 10 : 5.2)) * 0.14;

    // Fluffy cotton tail at back
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#3A3236";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(-9.5, 3, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Long twitching bunny ears
    [-2.5, 4.0].forEach((ex, i) => {
      ctx.save();
      ctx.translate(ex, -13);
      ctx.rotate((i === 0 ? -0.2 : 0.15) + earTwitch - hopZ * 0.02);
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#3A3236";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.ellipse(0, -5, 3, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFC2D4";
      ctx.beginPath();
      ctx.ellipse(0, -4.5, 1.4, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Little hopping bunny feet
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#3A3236";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(-4, 7.5 + hopZ * 0.1, 3.6, 2.1, 0, 0, Math.PI * 2);
    ctx.ellipse(4.5, 7.5 + hopZ * 0.1, 3.6, 2.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Plump white body & head
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#3A3236";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, 1.5, 9.5, 7.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(1.2, -8, 8.2, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Glossy eyes, blush & pink nose
    ctx.fillStyle = "#231B18";
    ctx.beginPath();
    ctx.arc(-1.8, -8.5, 1.7, 0, Math.PI * 2);
    ctx.arc(4.8, -8.5, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(-2.4, -9.3, 0.9, 0.9);
    ctx.fillRect(4.2, -9.3, 0.9, 0.9);

    ctx.fillStyle = "rgba(255, 148, 178, 0.72)";
    ctx.fillRect(-5.2, -6.5, 2.2, 1.3);
    ctx.fillRect(5.6, -6.5, 2.2, 1.3);
    ctx.fillStyle = "#FF8FA3";
    ctx.fillRect(1.0, -6.8, 2, 1.4);
    ctx.restore();
  }

  // Subtle floating "..." speech indicator above NPC
  const dotY = -26 - hopZ + Math.sin(time * 4 + x) * 1.8;
  ctx.fillStyle = "rgba(255, 253, 248, 0.92)";
  ctx.strokeStyle = "#5A4033";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(-9, dotY - 5, 18, 10, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#5A4033";
  ctx.fillRect(-5, dotY - 1, 2, 2);
  ctx.fillRect(-1, dotY - 1, 2, 2);
  ctx.fillRect(3, dotY - 1, 2, 2);

  ctx.restore();
}

/**
 * Detailed Hi-Bit Painted Rose for the Grand Ending Bouquet
 */
function drawDetailedRose(ctx, x, y, r, palette) {
  // Crisp outer silhouette
  ctx.fillStyle = "#2E1A22";
  ctx.beginPath();
  ctx.arc(x, y, r + 1.4, 0, Math.PI * 2);
  ctx.fill();

  // Outer deep petals
  ctx.fillStyle = palette.dark;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  // Layered scalloped petals
  ctx.fillStyle = palette.mid;
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 - 0.3;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * (r * 0.35), y + Math.sin(a) * (r * 0.35), r * 0.58, 0, Math.PI * 2);
    ctx.fill();
  }

  // Inner bright spiral petals
  ctx.fillStyle = palette.light;
  ctx.beginPath();
  ctx.arc(x - r * 0.1, y - r * 0.12, r * 0.52, 0, Math.PI * 2);
  ctx.fill();

  // Core swirl highlight
  ctx.fillStyle = palette.core;
  ctx.beginPath();
  ctx.arc(x - r * 0.15, y - r * 0.18, r * 0.26, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Grand Ending Scene: Starry Twilight Sky + Abundant Rose Bouquet + Fireworks + White Duck
 */
export function drawEndingBouquetScene(ctx, w, h, time, fireworks, petals) {
  // 1. Lush twilight gradient sky
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#121530");
  sky.addColorStop(0.45, "#232252");
  sky.addColorStop(0.85, "#46316B");
  sky.addColorStop(1, "#694178");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Twinkling stars
  for (let i = 0; i < 48; i++) {
    const sx = (i * 53 + 17) % w;
    const sy = (i * 31 + 11) % Math.floor(h * 0.62);
    const alpha = 0.4 + 0.6 * Math.abs(Math.sin(time * 2.4 + i));
    ctx.fillStyle = `rgba(255, 248, 214, ${alpha})`;
    const sz = i % 5 === 0 ? 2.5 : 1.5;
    ctx.fillRect(sx, sy, sz, sz);
  }

  // Soft glowing crescent moon
  const mx = w - 58;
  const my = 42;
  const moonGlow = ctx.createRadialGradient(mx, my, 8, mx, my, 42);
  moonGlow.addColorStop(0, "rgba(255, 243, 176, 0.35)");
  moonGlow.addColorStop(1, "rgba(255, 243, 176, 0)");
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(mx, my, 42, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFF3B0";
  ctx.beginPath();
  ctx.arc(mx, my, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#17183A";
  ctx.beginPath();
  ctx.arc(mx + 6, my - 3, 13, 0, Math.PI * 2);
  ctx.fill();

  // 2. Glowing Fireworks
  fireworks.forEach((fw) => {
    fw.particles.forEach((p) => {
      if (p.life > 0) {
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    });
  });

  // 3. Soft twilight garden lawn at bottom
  const lawnGrad = ctx.createLinearGradient(0, h - 54, 0, h);
  lawnGrad.addColorStop(0, "#355E4B");
  lawnGrad.addColorStop(1, "#223D34");
  ctx.fillStyle = lawnGrad;
  ctx.fillRect(0, h - 54, w, 54);
  ctx.fillStyle = "#4B8064";
  ctx.fillRect(0, h - 54, w, 3);

  // 4. HUGE LUSH RANGKAIAN BUNGA MAWAR (Abundant Rose Bouquet!)
  const bx = Math.floor(w / 2);
  const by = Math.floor(h * 0.64);

  // Soft warm aura behind the bouquet
  const aura = ctx.createRadialGradient(bx, by - 20, 12, bx, by - 20, 120);
  aura.addColorStop(0, "rgba(255, 160, 190, 0.28)");
  aura.addColorStop(1, "rgba(255, 160, 190, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(bx, by - 20, 120, 0, Math.PI * 2);
  ctx.fill();

  // Cream/gold luxury wrapping paper (back cone)
  ctx.fillStyle = "#3A2722";
  ctx.beginPath();
  ctx.moveTo(bx - 88, by - 36);
  ctx.lineTo(bx + 88, by - 36);
  ctx.lineTo(bx + 24, by + 62);
  ctx.lineTo(bx - 24, by + 62);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#F7E7D5";
  ctx.beginPath();
  ctx.moveTo(bx - 84, by - 34);
  ctx.lineTo(bx + 84, by - 34);
  ctx.lineTo(bx + 22, by + 59);
  ctx.lineTo(bx - 22, by + 59);
  ctx.closePath();
  ctx.fill();

  // Lush dark emerald leaves framing the bouquet
  const leaves = [
    [-76, -24, -0.5], [-64, -44, -0.3], [-42, -56, -0.2], [-14, -62, -0.1],
    [14, -62, 0.1], [42, -56, 0.2], [64, -44, 0.3], [76, -24, 0.5],
    [-70, -2, -0.7], [70, -2, 0.7]
  ];
  leaves.forEach(([lx, ly, rot]) => {
    ctx.save();
    ctx.translate(bx + lx, by + ly);
    ctx.rotate(rot);
    ctx.fillStyle = "#1E4D31";
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3F8C58";
    ctx.beginPath();
    ctx.ellipse(-2, -1, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // 25 Abundant Shaded Roses (Crimson, Rose Pink, Soft Blush, Warm Cream)
  const palettes = [
    { dark: "#8F142C", mid: "#D62446", light: "#FF5C7A", core: "#FFC2CE" },
    { dark: "#A61E48", mid: "#E63E6D", light: "#FF7AA2", core: "#FFD6E3" },
    { dark: "#B84464", mid: "#F07898", light: "#FFB3C6", core: "#FFF0F4" },
    { dark: "#C4956A", mid: "#F5D9BC", light: "#FFF1E2", core: "#FFFFFF" }
  ];

  const roses = [
    [-54, -42, 13, 1], [-30, -52, 14, 0], [-4, -56, 15, 2], [22, -53, 14, 0], [48, -45, 13, 1], [66, -30, 12, 0],
    [-64, -22, 13, 0], [-42, -30, 14, 2], [-18, -34, 15, 0], [8, -35, 15, 3], [34, -32, 14, 0], [56, -22, 13, 2],
    [-52, -6, 13, 2], [-28, -14, 15, 1], [-4, -17, 16, 0], [20, -15, 15, 1], [44, -9, 14, 0],
    [-34, 4, 13, 0], [-12, 2, 14, 3], [12, 2, 14, 0], [34, 4, 13, 1],
    [-18, 12, 12, 1], [0, 13, 13, 0], [18, 12, 12, 2]
  ];

  roses.forEach(([rx, ry, r, pIdx], i) => {
    const sway = Math.sin(time * 2 + i * 0.5) * 1.1;
    drawDetailedRose(ctx, bx + rx, by + ry + sway, r, palettes[pIdx]);
  });

  // Delicate white baby's breath accents
  const dots = [
    [-46, -38], [-18, -46], [16, -47], [46, -36],
    [-44, -18], [0, -26], [42, -19], [-24, -2], [24, -2]
  ];
  dots.forEach(([dx, dy]) => {
    ctx.fillStyle = "#FFFDF8";
    ctx.beginPath();
    ctx.arc(bx + dx, by + dy, 2.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Front luxury paper fold + satin crimson ribbon bow
  ctx.fillStyle = "#EEDAC4";
  ctx.beginPath();
  ctx.moveTo(bx - 52, by + 16);
  ctx.lineTo(bx + 52, by + 16);
  ctx.lineTo(bx + 22, by + 60);
  ctx.lineTo(bx - 22, by + 60);
  ctx.closePath();
  ctx.fill();

  // Satin ribbon band
  ctx.fillStyle = "#D62446";
  ctx.fillRect(bx - 34, by + 30, 68, 9);
  ctx.fillStyle = "#FF6B88";
  ctx.fillRect(bx - 34, by + 31, 68, 3);

  // Ribbon bow loops & tails
  ctx.fillStyle = "#C9184A";
  ctx.beginPath();
  ctx.ellipse(bx - 16, by + 30, 16, 9, -0.25, 0, Math.PI * 2);
  ctx.ellipse(bx + 16, by + 30, 16, 9, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FF5C7A";
  ctx.beginPath();
  ctx.ellipse(bx - 15, by + 29, 12, 6, -0.25, 0, Math.PI * 2);
  ctx.ellipse(bx + 15, by + 29, 12, 6, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#A4133C";
  ctx.beginPath();
  ctx.arc(bx, by + 33, 6.5, 0, Math.PI * 2);
  ctx.fill();

  // 5. Cute Hi-Bit White Duck happily standing next to the rose bouquet!
  ctx.save();
  ctx.translate(bx - 118, h - 38);
  ctx.scale(1.35, 1.35);
  drawWhiteDuck(ctx, 0, 0, {
    facing: "right",
    moving: false,
    inWater: false,
    quacking: Math.sin(time * 2.5) > 0.72,
    withRose: true,
    time
  });
  ctx.restore();

  // 6. Floating falling rose petals
  petals.forEach((pt) => {
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(time * 1.5 + pt.x * 0.05);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.2, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}
