import React, { useEffect, useRef } from "react";
import { playStep } from "../game/audio.js";
import { drawMap, getStage, HEIGHT, isBlocked, isWater, WIDTH } from "../game/map.js";
import {
  drawBench,
  drawBush,
  drawNpc,
  drawPondDetail,
  drawRewardSpot,
  drawRoseArch,
  drawStageGate,
  drawStoneLantern,
  drawTree,
  drawWhiteDuck
} from "../game/sprites.js";

const VIEW_W = 640;
const VIEW_H = 860;

export default function GameCanvas({
  stageIndex,
  started,
  paused,
  collected,
  endingSeen,
  keysRef,
  joystickRef,
  quackSignal,
  onNearbyChange
}) {
  const canvasRef = useRef(null);
  const camRef = useRef({ x: 160, y: 280 });
  const duckRef = useRef({
    x: 480,
    y: 800,
    facing: "up",
    moving: false,
    inWater: false,
    quackTimer: 0,
    stepTimer: 0,
    targetX: null,
    targetY: null
  });
  const particlesRef = useRef([]);
  const footprintsRef = useRef([]);
  const splashesRef = useRef([]);
  const footSideRef = useRef(1);
  const wasInWaterRef = useRef(false);
  const npcRuntimeRef = useRef([]);
  const ambientRef = useRef(
    Array.from({ length: 30 }, (_, i) => ({
      x: (i * 89) % WIDTH,
      y: (i * 113) % HEIGHT,
      vy: 6 + (i % 5) * 2.2,
      vx: -4 + (i % 4) * 3,
      kind: i % 5 === 0 ? "butterfly" : i % 2 === 0 ? "petal" : "mote"
    }))
  );
  const lastNearbyIdRef = useRef(null);

  // Move duck cleanly to stage spawn point whenever stageIndex changes!
  useEffect(() => {
    const st = getStage(stageIndex);
    duckRef.current.x = st.spawn.x;
    duckRef.current.y = st.spawn.y;
    duckRef.current.facing = "up";
    duckRef.current.targetX = null;
    duckRef.current.targetY = null;
    duckRef.current.inWater = false;

    camRef.current.x = Math.max(0, Math.min(WIDTH - VIEW_W, st.spawn.x - VIEW_W / 2));
    camRef.current.y = Math.max(0, Math.min(HEIGHT - VIEW_H, st.spawn.y - VIEW_H / 2));
    footprintsRef.current = [];
    splashesRef.current = [];
    wasInWaterRef.current = false;

    // Initialize live autonomous NPC states for this stage
    npcRuntimeRef.current = (st.npcs || []).map((npc, i) => ({
      ...npc,
      homeX: npc.x,
      homeY: npc.y,
      targetX: npc.x,
      targetY: npc.y,
      facing: i % 2 === 0 ? 1 : -1,
      moving: false,
      hopZ: 0,
      hopProg: 0,
      cheerTimer: 0,
      waitTimer: 1.0 + i * 0.6
    }));

    lastNearbyIdRef.current = null;
    onNearbyChange(null);
  }, [stageIndex, onNearbyChange]);

  // Trigger duck quack animation + floating hearts + nearby animal NPCs happily jumping!
  useEffect(() => {
    if (quackSignal === 0) return;
    const duck = duckRef.current;
    duck.quackTimer = 0.35;
    for (let i = 0; i < 4; i++) {
      particlesRef.current.push({
        x: duck.x + (Math.random() * 18 - 9),
        y: duck.y - 24,
        vy: -24 - Math.random() * 16,
        vx: (Math.random() - 0.5) * 16,
        life: 0.95,
        color: i % 2 === 0 ? "#FF5C7A" : "#FFD166"
      });
    }

    // Nearby animals happily hop & emit sparkles when the duck quacks!
    npcRuntimeRef.current.forEach((npc) => {
      if (npc.kind === "sign") return;
      if (Math.hypot(duck.x - npc.x, duck.y - npc.y) < 175) {
        npc.cheerTimer = 0.68;
        npc.facing = duck.x >= npc.x ? 1 : -1;
        for (let i = 0; i < 3; i++) {
          particlesRef.current.push({
            x: npc.x + (Math.random() * 16 - 8),
            y: npc.y - 22,
            vy: -22 - Math.random() * 14,
            vx: (Math.random() - 0.5) * 14,
            life: 0.85,
            color: i % 2 === 0 ? "#FF8FA3" : "#FFF3B0"
          });
        }
      }
    });
  }, [quackSignal]);

  // Main 60fps requestAnimationFrame loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    const stage = getStage(stageIndex);
    let animId;
    let time = 0;
    let last = performance.now();

    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;

      const stageRewardCollected = !stage.rewardSpot || collected.has(stage.rewardSpot.id);

      if (started && !paused) {
        const duck = duckRef.current;
        const keys = keysRef.current;
        const joy = joystickRef?.current || { x: 0, y: 0 };
        let dx = 0;
        let dy = 0;

        if (keys.left) dx -= 1;
        if (keys.right) dx += 1;
        if (keys.up) dy -= 1;
        if (keys.down) dy += 1;

        let analogMag = 1;
        if (dx === 0 && dy === 0 && Math.hypot(joy.x, joy.y) > 0.08) {
          dx = joy.x;
          dy = joy.y;
          analogMag = Math.min(1, Math.hypot(joy.x, joy.y));
        }

        if (dx !== 0 || dy !== 0) {
          duck.targetX = null;
          duck.targetY = null;
        } else if (duck.targetX !== null && duck.targetY !== null) {
          const tx = duck.targetX - duck.x;
          const ty = duck.targetY - duck.y;
          const dist = Math.hypot(tx, ty);
          if (dist > 8) {
            dx = tx / dist;
            dy = ty / dist;
          } else {
            duck.targetX = null;
            duck.targetY = null;
          }
        }

        const moving = Math.hypot(dx, dy) > 0.05;
        duck.moving = moving;

        if (moving) {
          const len = Math.hypot(dx, dy);
          dx /= len;
          dy /= len;

          if (Math.abs(dx) > Math.abs(dy)) {
            duck.facing = dx < 0 ? "left" : "right";
          } else {
            duck.facing = dy < 0 ? "up" : "down";
          }

          const speed = (duck.inWater ? 118 : 156) * analogMag;
          const nextX = duck.x + dx * speed * dt;
          const nextY = duck.y + dy * speed * dt;

          if (!isBlocked(stageIndex, nextX, duck.y)) {
            duck.x = nextX;
          } else {
            duck.targetX = null;
          }
          if (!isBlocked(stageIndex, duck.x, nextY)) {
            duck.y = nextY;
          } else {
            duck.targetY = null;
          }

          duck.stepTimer -= dt;
          if (duck.stepTimer <= 0) {
            playStep(duck.inWater);
            duck.stepTimer = 0.28;

            if (duck.inWater) {
              // Water splash droplets while swimming
              for (let i = 0; i < 4; i++) {
                const ang = Math.random() * Math.PI * 2;
                splashesRef.current.push({
                  x: duck.x + Math.cos(ang) * 8,
                  y: duck.y + 8 + Math.sin(ang) * 3,
                  vx: Math.cos(ang) * (18 + Math.random() * 16),
                  vy: -16 - Math.random() * 14,
                  life: 0.48
                });
              }
            } else {
              // Cute alternating duck footprints on land that slowly fade out
              const side = footSideRef.current;
              footSideRef.current *= -1;
              const perpX = Math.abs(dx) > Math.abs(dy) ? 0 : side * 5;
              const perpY = Math.abs(dx) > Math.abs(dy) ? side * 3 : 0;
              footprintsRef.current.push({
                x: duck.x + perpX,
                y: duck.y + 11 + perpY,
                life: 1.6,
                maxLife: 1.6
              });
              if (footprintsRef.current.length > 36) {
                footprintsRef.current.shift();
              }
            }
          }
        }

        const nowInWater = isWater(stageIndex, duck.x, duck.y);
        // Bigger splash burst right when stepping into the pond!
        if (nowInWater && !wasInWaterRef.current) {
          for (let i = 0; i < 9; i++) {
            const ang = (Math.PI * 2 * i) / 9 + Math.random() * 0.3;
            splashesRef.current.push({
              x: duck.x + Math.cos(ang) * 6,
              y: duck.y + 8,
              vx: Math.cos(ang) * (24 + Math.random() * 20),
              vy: -24 - Math.random() * 18,
              life: 0.58
            });
          }
        }
        wasInWaterRef.current = nowInWater;
        duck.inWater = nowInWater;
        if (duck.quackTimer > 0) duck.quackTimer -= dt;

        // Fade out footprints
        const prints = footprintsRef.current;
        for (let i = prints.length - 1; i >= 0; i--) {
          prints[i].life -= dt;
          if (prints[i].life <= 0) prints.splice(i, 1);
        }

        // Update water splash droplets
        const splashes = splashesRef.current;
        for (let i = splashes.length - 1; i >= 0; i--) {
          const sp = splashes[i];
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vy += 95 * dt;
          sp.life -= dt;
          if (sp.life <= 0) splashes.splice(i, 1);
        }

        const parts = particlesRef.current;
        for (let i = parts.length - 1; i >= 0; i--) {
          parts[i].x += parts[i].vx * dt;
          parts[i].y += parts[i].vy * dt;
          parts[i].life -= dt;
          if (parts[i].life <= 0) parts.splice(i, 1);
        }

        ambientRef.current.forEach((a) => {
          if (a.kind === "butterfly") {
            a.x += Math.cos(time * 1.3 + a.y * 0.02) * 18 * dt;
            a.y += Math.sin(time * 1.9 + a.x * 0.02) * 14 * dt;
          } else {
            a.x += (a.vx + Math.sin(time * 1.4 + a.y * 0.02) * 8) * dt;
            a.y += a.vy * dt;
          }
          if (a.y > HEIGHT) a.y = 0;
          if (a.y < 0) a.y = HEIGHT;
          if (a.x < 0) a.x = WIDTH;
          if (a.x > WIDTH) a.x = 0;
        });

        // Update autonomous animal NPC movement (strolling cat, hopping frog & bunny!)
        npcRuntimeRef.current.forEach((npc) => {
          if (npc.kind === "sign") return;

          // Happy jump reaction when player presses QUACK! nearby
          if (npc.cheerTimer > 0) {
            npc.cheerTimer = Math.max(0, npc.cheerTimer - dt);
            npc.moving = false;
            const prog = 1 - npc.cheerTimer / 0.68;
            npc.hopZ = Math.abs(Math.sin(prog * Math.PI * 2)) * 15;
            return;
          }

          // Pause politely when the white duck comes near so it's easy to chat!
          const distToDuck = Math.hypot(duck.x - npc.x, duck.y - npc.y);
          if (distToDuck < 66) {
            npc.moving = false;
            npc.hopZ = 0;
            npc.facing = duck.x >= npc.x ? 1 : -1;
            return;
          }

          if (npc.moving) {
            const dxN = npc.targetX - npc.x;
            const dyN = npc.targetY - npc.y;
            const dist = Math.hypot(dxN, dyN);
            const speed = npc.kind === "cat" ? 34 : npc.kind === "bunny" ? 56 : 48;

            if (dist > 3) {
              const step = Math.min(dist, speed * dt);
              const nx = npc.x + (dxN / dist) * step;
              const ny = npc.y + (dyN / dist) * step;

              if (!isBlocked(stageIndex, nx, ny)) {
                npc.x = nx;
                npc.y = ny;
                if (Math.abs(dxN) > 2) npc.facing = dxN > 0 ? 1 : -1;

                // Bouncy parabolic hop for frog & bunny!
                if (npc.kind === "frog" || npc.kind === "bunny") {
                  npc.hopProg += dt * (npc.kind === "bunny" ? 3.8 : 2.8);
                  const cycle = npc.hopProg % 1;
                  npc.hopZ = Math.sin(cycle * Math.PI) * (npc.kind === "frog" ? 13 : 9.5);
                }
              } else {
                npc.moving = false;
                npc.hopZ = 0;
                npc.waitTimer = 1.2;
              }
            } else {
              npc.moving = false;
              npc.hopZ = 0;
              npc.waitTimer = npc.kind === "cat" ? 2.2 + Math.random() * 2.0 : 1.1 + Math.random() * 1.4;
            }
          } else {
            npc.hopZ = 0;
            npc.waitTimer -= dt;
            if (npc.waitTimer <= 0) {
              const wanderRadius = npc.kind === "cat" ? 68 : npc.kind === "bunny" ? 76 : 56;
              const ang = Math.random() * Math.PI * 2;
              const rad = 24 + Math.random() * (wanderRadius - 24);
              const tx = npc.homeX + Math.cos(ang) * rad;
              const ty = npc.homeY + Math.sin(ang) * rad;
              if (!isBlocked(stageIndex, tx, ty)) {
                npc.targetX = tx;
                npc.targetY = ty;
                npc.moving = true;
                npc.hopProg = 0;
              } else {
                npc.waitTimer = 0.8;
              }
            }
          }
        });

        // Check proximity to reward spot, next-stage gate, Rose Arch, or live NPCs/signposts
        let found = null;
        if (stage.rewardSpot && Math.hypot(duck.x - stage.rewardSpot.x, duck.y - stage.rewardSpot.y) < 62) {
          found = stage.rewardSpot;
        } else if (stage.nextGate && Math.hypot(duck.x - stage.nextGate.x, duck.y - stage.nextGate.y) < 74) {
          found = stage.nextGate;
        } else if (stage.roseArch && Math.hypot(duck.x - stage.roseArch.x, duck.y - stage.roseArch.y) < 82) {
          found = stage.roseArch;
        } else {
          for (let i = 0; i < npcRuntimeRef.current.length; i++) {
            const npc = npcRuntimeRef.current[i];
            if (Math.hypot(duck.x - npc.x, duck.y - npc.y) < 58) {
              found = { ...npc, isNpc: true };
              break;
            }
          }
        }

        const nextId = found ? found.id : null;
        if (nextId !== lastNearbyIdRef.current) {
          lastNearbyIdRef.current = nextId;
          onNearbyChange(found);
        }
      }

      // Smoothly eased camera following the white duck
      const duck = duckRef.current;
      const targetCamX = Math.max(0, Math.min(WIDTH - VIEW_W, duck.x - VIEW_W / 2));
      const targetCamY = Math.max(0, Math.min(HEIGHT - VIEW_H, duck.y - VIEW_H / 2));
      camRef.current.x += (targetCamX - camRef.current.x) * Math.min(1, dt * 8);
      camRef.current.y += (targetCamY - camRef.current.y) * Math.min(1, dt * 8);

      const camX = Math.round(camRef.current.x);
      const camY = Math.round(camRef.current.y);

      ctx.clearRect(0, 0, VIEW_W, VIEW_H);
      ctx.save();
      ctx.translate(-camX, -camY);

      // 1. Current stage's lush hi-bit terrain
      drawMap(ctx, stageIndex, time);

      // 1b. Soft fading duck footprints on land
      footprintsRef.current.forEach((fp) => {
        const alpha = Math.max(0, fp.life / fp.maxLife) * 0.42;
        ctx.fillStyle = `rgba(68, 52, 34, ${alpha.toFixed(2)})`;
        ctx.fillRect(Math.round(fp.x) - 2, Math.round(fp.y) - 1, 5, 3);
        ctx.fillRect(Math.round(fp.x) - 3, Math.round(fp.y) - 2, 2, 2);
        ctx.fillRect(Math.round(fp.x) + 1, Math.round(fp.y) - 2, 2, 2);
      });

      // 2. Stage Exit Gate OR Final Stage Rose Arch
      if (stage.nextGate) {
        drawStageGate(ctx, stage.nextGate.x, stage.nextGate.y, time, stageRewardCollected);
      }
      if (stage.roseArch) {
        drawRoseArch(ctx, stage.roseArch.x, stage.roseArch.y, time, true);
      }

      // 3. Y-sorted 2.5D props, trees, reward & white duck
      const drawList = [];

      stage.benches.forEach((b) => {
        drawList.push({ y: b.y + 4, fn: () => drawBench(ctx, b.x, b.y) });
      });

      stage.bushes.forEach((bs) => {
        drawList.push({ y: bs.y + 6, fn: () => drawBush(ctx, bs.x, bs.y, bs.flowers) });
      });

      stage.pondDetails.forEach((pd) => {
        drawList.push({ y: pd.y + 2, fn: () => drawPondDetail(ctx, pd, time) });
      });

      npcRuntimeRef.current.forEach((npc) => {
        drawList.push({ y: npc.y + 4, fn: () => drawNpc(ctx, npc, time) });
      });

      if (stage.rewardSpot) {
        const s = stage.rewardSpot;
        drawList.push({
          y: s.y,
          fn: () => drawRewardSpot(ctx, s, time, collected.has(s.id))
        });
      }

      stage.lanterns.forEach((lt) => {
        drawList.push({
          y: lt.y + 8,
          fn: () => drawStoneLantern(ctx, lt.x, lt.y, time)
        });
      });

      stage.trees.forEach((tr) => {
        drawList.push({
          y: tr.y + 22,
          fn: () => drawTree(ctx, tr.x, tr.y, tr.pink, time)
        });
      });

      drawList.push({
        y: duck.y + 8,
        fn: () =>
          drawWhiteDuck(ctx, duck.x, duck.y, {
            facing: duck.facing,
            moving: duck.moving,
            inWater: duck.inWater,
            quacking: duck.quackTimer > 0,
            withRose: endingSeen,
            time
          })
      });

      drawList.sort((a, b) => a.y - b.y);
      drawList.forEach((item) => item.fn());

      // 4. Tap-to-walk ring
      if (duck.targetX !== null && duck.targetY !== null) {
        const pulse = 5 + Math.sin(time * 8) * 2;
        ctx.strokeStyle = "rgba(255, 248, 220, 0.85)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(duck.targetX, duck.targetY, pulse * 1.3, pulse * 0.7, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Water splash droplets & floating hearts from Quack!
      splashesRef.current.forEach((sp) => {
        ctx.globalAlpha = Math.max(0, sp.life * 2);
        ctx.fillStyle = "#E6F9FF";
        ctx.fillRect(Math.round(sp.x) - 2, Math.round(sp.y) - 2, 4, 4);
        ctx.globalAlpha = 1;
      });

      particlesRef.current.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x) - 2, Math.round(p.y) - 2, 4, 4);
        ctx.globalAlpha = 1;
      });

      // 6. Drifting petals, pixel butterflies & sunlit motes
      ambientRef.current.forEach((a) => {
        const ax = Math.round(a.x);
        const ay = Math.round(a.y);
        if (a.kind === "butterfly") {
          const flap = Math.sin(time * 16 + a.x) > 0 ? 4 : 2;
          ctx.fillStyle = "#FFF3B0";
          ctx.fillRect(ax - flap, ay - 2, flap, 4);
          ctx.fillRect(ax + 1, ay - 2, flap, 4);
          ctx.fillStyle = "#4A3A32";
          ctx.fillRect(ax, ay - 2, 1, 4);
        } else if (a.kind === "petal") {
          ctx.fillStyle =
            stage.mood === "rose" ? "rgba(255, 130, 165, 0.85)" : "rgba(255, 198, 216, 0.8)";
          ctx.fillRect(ax, ay, 4, 2);
        } else {
          ctx.fillStyle = "rgba(255, 248, 190, 0.65)";
          ctx.fillRect(ax, ay, 2, 2);
        }
      });

      ctx.restore();

      animId = requestAnimationFrame(loop);
    }

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [stageIndex, started, paused, collected, endingSeen, keysRef, joystickRef, onNearbyChange]);

  function handlePointerDown(e) {
    if (!started || paused) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = VIEW_W / rect.width;
    const scaleY = VIEW_H / rect.height;
    const clickX = (e.clientX - rect.left) * scaleX + camRef.current.x;
    const clickY = (e.clientY - rect.top) * scaleY + camRef.current.y;

    duckRef.current.targetX = Math.max(54, Math.min(WIDTH - 54, clickX));
    duckRef.current.targetY = Math.max(54, Math.min(HEIGHT - 54, clickY));
  }

  return (
    <canvas
      ref={canvasRef}
      width={VIEW_W}
      height={VIEW_H}
      className="game-canvas"
      aria-label="Taman Itik"
      onPointerDown={handlePointerDown}
    />
  );
}
