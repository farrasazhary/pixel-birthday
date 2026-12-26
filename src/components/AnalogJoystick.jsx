import React, { useRef, useState } from "react";

const MAX_RADIUS = 36;
const DEAD_ZONE = 6;

export default function AnalogJoystick({ joystickRef, disabled }) {
  const baseRef = useRef(null);
  const knobRef = useRef(null);
  const pointerIdRef = useRef(null);
  const [active, setActive] = useState(false);

  function updateStick(clientX, clientY) {
    const base = baseRef.current;
    const knob = knobRef.current;
    if (!base || !knob) return;

    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);

    if (dist > MAX_RADIUS) {
      dx = (dx / dist) * MAX_RADIUS;
      dy = (dy / dist) * MAX_RADIUS;
    }

    knob.style.transform = `translate(${dx}px, ${dy}px)`;

    if (dist < DEAD_ZONE) {
      joystickRef.current.x = 0;
      joystickRef.current.y = 0;
    } else {
      joystickRef.current.x = dx / MAX_RADIUS;
      joystickRef.current.y = dy / MAX_RADIUS;
    }
  }

  function resetStick() {
    pointerIdRef.current = null;
    setActive(false);
    joystickRef.current.x = 0;
    joystickRef.current.y = 0;
    if (knobRef.current) {
      knobRef.current.style.transform = "translate(0px, 0px)";
    }
  }

  function handlePointerDown(e) {
    if (disabled) return;
    e.preventDefault();
    e.stopPropagation();
    pointerIdRef.current = e.pointerId;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setActive(true);
    updateStick(e.clientX, e.clientY);
  }

  function handlePointerMove(e) {
    if (pointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    updateStick(e.clientX, e.clientY);
  }

  function handlePointerUp(e) {
    if (pointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    resetStick();
  }

  return (
    <div
      ref={baseRef}
      className={`analog-base ${active ? "active" : ""}`}
      role="group"
      aria-label="Analog arah"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="analog-cross" aria-hidden="true" />
      <div ref={knobRef} className="analog-knob" />
    </div>
  );
}
