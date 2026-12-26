import type { PointerEvent } from "react";
import "./Tilt3D.css";

const MAX_DEG = 14;

export default function Tilt3D() {
  function move(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - box.left) / box.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - box.top) / box.height, 0), 1);

    el.style.setProperty("--rx", `${(0.5 - y) * MAX_DEG * 2}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * MAX_DEG * 2}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
    el.dataset.active = "true";
  }

  function reset(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    delete el.dataset.active;
  }

  return (
    <div
      className="tilt"
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerUp={reset}
      onPointerCancel={reset}
    >
      <div className="tilt-card">
        <span className="tilt-title">Admit one</span>
        <span className="tilt-sub">Move across the pass</span>
      </div>
    </div>
  );
}