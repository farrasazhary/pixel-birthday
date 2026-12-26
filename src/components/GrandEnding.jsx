import React, { useEffect, useRef, useState } from "react";
import { playFireworkPop, startEndingMusic, stopMusic } from "../game/audio.js";
import { createRoseBouquetAnimator } from "../game/roseBouquetAnimation.js";
import { drawWhiteDuck } from "../game/sprites.js";

const END_W = 460;
const END_H = 340;

export default function GrandEnding({ config, onOpenBag, onBackToGarden }) {
  const canvasRef = useRef(null);
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    startEndingMusic();

    const canvas = canvasRef.current;
    if (!canvas) return () => stopMusic();
    const ctx = canvas.getContext("2d");

    const animator = createRoseBouquetAnimator(END_W, END_H);
    const fireworks = [];

    function spawnFirework() {
      const colors = ["#FFD166", "#FF758F", "#80ED99", "#90E0EF", "#FFF3B0", "#FFB3C6"];
      // Keep fireworks framing the upper-left and upper-right sky so the rose bouquet shines at center
      const leftSide = Math.random() > 0.5;
      const fx = leftSide ? 36 + Math.random() * 105 : END_W - 140 + Math.random() * 105;
      const fy = 40 + Math.random() * 75;
      const col = colors[Math.floor(Math.random() * colors.length)];
      const particles = [];
      for (let i = 0; i < 18; i++) {
        const ang = (Math.PI * 2 * i) / 18;
        const spd = 34 + Math.random() * 44;
        particles.push({
          x: fx,
          y: fy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1.0,
          color: i % 3 === 0 ? "#FFFFFF" : col
        });
      }
      fireworks.push({ particles });
      playFireworkPop();
    }

    let animId;
    let time = 0;
    let fwTimer = 2.6; // Let the stardust & wrapper form first, then fireworks celebrate the bloom!
    let last = performance.now();

    // Duck random patrol: walk smoothly to a random spot (stays clear of "Ulangi Mekar"),
    // then stop, face forward & hop cheerfully!
    const duckMinX = 42;
    const duckMaxX = 320;
    const duckWalkSpeed = 84;
    const hopDuration = 1.65;

    function pickNextTarget(currentX) {
      let next = duckMinX + Math.random() * (duckMaxX - duckMinX);
      let tries = 0;
      while (Math.abs(next - currentX) < 55 && tries < 10) {
        next = duckMinX + Math.random() * (duckMaxX - duckMinX);
        tries++;
      }
      return next;
    }

    const duck = {
      x: 78,
      targetX: pickNextTarget(78),
      mode: "walk", // 'walk' | 'hop'
      hopTimer: 0
    };

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;

      fwTimer -= dt;
      if (fwTimer <= 0) {
        spawnFirework();
        fwTimer = 1.15 + Math.random() * 0.75;
      }

      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        let alive = false;
        fw.particles.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 36 * dt;
          p.life -= dt * 0.85;
          if (p.life > 0) alive = true;
        });
        if (!alive) fireworks.splice(i, 1);
      }

      // Draw magical blooming rose bouquet + starry sky + fireworks + orbital star-ribbon
      animator.draw(ctx, time, fireworks);

      // Update duck random walk vs front-facing happy hop
      let duckFacing = "right";
      let duckMoving = false;
      let hopOffset = 0;
      let duckQuacking = false;

      if (duck.mode === "walk") {
        const diff = duck.targetX - duck.x;
        if (Math.abs(diff) <= duckWalkSpeed * dt) {
          duck.x = duck.targetX;
          duck.mode = "hop";
          duck.hopTimer = 0;
        } else {
          duck.x += Math.sign(diff) * duckWalkSpeed * dt;
          duckFacing = diff > 0 ? "right" : "left";
          duckMoving = true;
        }
      } else {
        // Stopped at random spot: face forward ("down") and do 2 joyful hops!
        duck.hopTimer += dt;
        duckFacing = "down";
        duckMoving = false;
        const p = Math.min(1, duck.hopTimer / hopDuration);
        const hopWave = Math.sin(p * Math.PI * 4);
        hopOffset = hopWave > 0 ? hopWave * 22 : 0;
        duckQuacking = hopWave > 0.45;

        if (duck.hopTimer >= hopDuration) {
          duck.targetX = pickNextTarget(duck.x);
          duck.mode = "walk";
          duck.hopTimer = 0;
        }
      }

      // Soft ground shadow stays anchored on the floor while duck hops
      const shadowScale = Math.max(0.55, 1 - hopOffset / 44);
      ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
      ctx.beginPath();
      ctx.ellipse(duck.x, END_H - 21, 18 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(duck.x, END_H - 36 - hopOffset);
      ctx.scale(1.25, 1.25);
      drawWhiteDuck(ctx, 0, 0, {
        facing: duckFacing,
        moving: duckMoving,
        inWater: false,
        quacking: duckQuacking,
        withRose: true,
        time
      });
      ctx.restore();

      // Tiny floating pink/gold sparkle right when the duck hops facing forward!
      if (hopOffset > 8) {
        const sparkAlpha = Math.min(1, (hopOffset - 8) / 14);
        ctx.fillStyle = `rgba(255, 180, 200, ${sparkAlpha.toFixed(2)})`;
        ctx.fillRect(Math.round(duck.x - 10), Math.round(END_H - 72 - hopOffset), 5, 5);
        ctx.fillStyle = `rgba(255, 232, 145, ${sparkAlpha.toFixed(2)})`;
        ctx.fillRect(Math.round(duck.x + 8), Math.round(END_H - 66 - hopOffset), 4, 4);
      }

      animId = requestAnimationFrame(frame);
    }

    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      stopMusic();
    };
  }, [replayCount]);

  return (
    <div className="overlay ending-overlay">
      <div className="ending-shell">
        <div className="ending-canvas-wrap">
          <canvas ref={canvasRef} width={END_W} height={END_H} className="ending-canvas" />
          <div className="ending-badge pixel-font">{config.ending.headline}</div>
          <button
            className="replay-bloom-btn"
            type="button"
            onClick={() => setReplayCount((c) => c + 1)}
            aria-label="Putar ulang animasi mawar"
          >
            ✨ Ulangi Mekar
          </button>
        </div>

        <div className="ending-letter-wrap">
          <p className="ending-sub">{config.ending.subheadline}</p>
          <div className="letter-paper">
            <h3 className="pixel-font">{config.ending.letterTitle}</h3>
            {config.ending.letterParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <p className="letter-sign">
              <span>{config.ending.letterClosing}</span>
              <br />
              <strong>{config.senderName}</strong>
            </p>
          </div>
          <div className="ending-actions">
            <button className="secondary-btn pixel-font" type="button" onClick={onOpenBag}>
              LIHAT KADO
            </button>
            <button className="primary-btn pixel-font" type="button" onClick={onBackToGarden}>
              MAIN LAGI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
