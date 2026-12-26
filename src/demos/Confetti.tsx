import type { MouseEvent } from "react";
import "./Confetti.css";

const COLORS = ["#2b3fd6", "#ff5c8a", "#ffb400", "#12b886", "#151a2d"];
const PIECES = 36;

export default function Confetti() {
  function burst(e: MouseEvent<HTMLButtonElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = e.currentTarget.parentElement!;

    for (let i = 0; i < PIECES; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.background = COLORS[i % COLORS.length];
      host.appendChild(piece);

      const angle = Math.random() * Math.PI * 2;
      const speed = 50 + Math.random() * 70;
      const x = Math.cos(angle) * speed;
      const y = Math.sin(angle) * speed - 40; // push the burst upward
      const spin = Math.random() * 720 - 360;

      piece.animate(
        [
          { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
          { transform: `translate(${x}px, ${y}px) rotate(${spin / 2}deg)`, opacity: 1, offset: 0.5 },
          { transform: `translate(${x * 1.3}px, ${y + 90}px) rotate(${spin}deg)`, opacity: 0 },
        ],
        { duration: 900 + Math.random() * 400, easing: "cubic-bezier(0.15, 0.7, 0.4, 1)", fill: "forwards" },
      ).onfinish = () => piece.remove();
    }
  }

  return (
    <div className="confetti">
      <button className="confetti-button" onClick={burst}>Celebrate</button>
    </div>
  );
}