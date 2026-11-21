import { useRef, useState } from "react";
import { joystick } from "../game/EventBus";

const RADIUS = 44;

// Joystick ảo cho điện thoại: kéo núm, ghi vector (-1..1) vào biến `joystick` để Phaser đọc.
export function Joystick() {
  const baseRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  function move(e: React.PointerEvent) {
    const r = baseRef.current!.getBoundingClientRect();
    let dx = e.clientX - (r.left + r.width / 2);
    let dy = e.clientY - (r.top + r.height / 2);
    const len = Math.hypot(dx, dy);
    if (len > RADIUS) { dx = (dx / len) * RADIUS; dy = (dy / len) * RADIUS; }
    setKnob({ x: dx, y: dy });
    joystick.x = dx / RADIUS;
    joystick.y = dy / RADIUS;
  }

  function end() {
    setKnob({ x: 0, y: 0 });
    joystick.x = joystick.y = 0;
  }

  return (
    <div ref={baseRef} className="joystick"
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={e => { if (e.buttons || e.pointerType === "touch") move(e); }}
      onPointerUp={end} onPointerCancel={end}>
      <div className="joystick-knob" style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
    </div>
  );
}
