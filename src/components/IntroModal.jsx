import React, { useEffect, useRef } from "react";
import { drawWhiteDuck } from "../game/sprites.js";

export default function IntroModal({ config, onStart }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animId;
    let time = 0;
    let last = performance.now();

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;

      ctx.clearRect(0, 0, 120, 120);
      ctx.save();
      ctx.translate(60, 74);
      ctx.scale(2.2, 2.2);
      drawWhiteDuck(ctx, 0, 0, {
        facing: "down",
        moving: true,
        inWater: false,
        quacking: Math.sin(time * 2.5) > 0.72,
        time
      });
      ctx.restore();

      animId = requestAnimationFrame(frame);
    }

    animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="overlay">
      <div className="card intro-card">
        <canvas ref={canvasRef} width={120} height={120} className="intro-duck" />
        <h1 className="pixel-font">{config.gameTitle}</h1>
        <p className="subtitle">{config.gameSubtitle}</p>
        <p className="body-text">{config.introMessage}</p>
        <div className="tip-box">
          Pakai tombol panah di bawah atau <b>tap langsung di taman</b> buat ajak itik jalan &amp; berenang!
        </div>
        <button className="primary-btn pixel-font" type="button" onClick={onStart}>
          MULAI MAIN
        </button>
      </div>
    </div>
  );
}
