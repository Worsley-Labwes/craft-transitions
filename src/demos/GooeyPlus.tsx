import { useState } from "react";
import type { CSSProperties } from "react";
import "./GooeyPlus.css";

const ITEMS = [
  { icon: "✎", label: "Write", x: -72, y: -52 },
  { icon: "★", label: "Favourite", x: 0, y: -88 },
  { icon: "♫", label: "Music", x: 72, y: -52 },
];

const offset = (x: number, y: number) => ({ "--x": `${x}px`, "--y": `${y}px` }) as CSSProperties;

export default function GooeyPlus() {
  const [open, setOpen] = useState(false);

  return (
    <div className="goo" data-open={open}>
      <svg width="0" height="0" aria-hidden="true">
        <filter id="goo-filter">
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
        </filter>
      </svg>

      {/* shapes only: this layer gets the gooey filter */}
      <div className="goo-blobs" aria-hidden="true">
        {ITEMS.map((item) => (
          <span key={item.label} className="goo-dot goo-item" style={offset(item.x, item.y)} />
        ))}
        <span className="goo-dot" />
      </div>

      {/* crisp icons and click targets on top */}
      {ITEMS.map((item) => (
        <button
          key={item.label}
          className="goo-dot goo-item goo-icon"
          style={offset(item.x, item.y)}
          aria-label={item.label}
          disabled={!open}
          onClick={() => setOpen(false)}
        >
          {item.icon}
        </button>
      ))}
      <button
        className="goo-dot goo-icon goo-plus"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>+</span>
      </button>
    </div>
  );
}