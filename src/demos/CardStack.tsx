import { useState } from "react";
import "./CardStack.css";

// back to front
const CARDS = [
  { title: "Savings", amount: "KSh 48,200", color: "#087f5b" },
  { title: "Travel", amount: "KSh 12,750", color: "#c92a5b" },
  { title: "Everyday", amount: "KSh 6,430", color: "#2b3fd6" },
];

export default function CardStack() {
  // tap toggles the fan on touch screens
  const [open, setOpen] = useState(false);

  return (
    <button
      className="stack"
      data-open={open}
      aria-pressed={open}
      aria-label="Spread out the cards"
      onClick={() => setOpen(!open)}
    >
      {CARDS.map(({ title, amount, color }) => (
        <span key={title} className="stack-card" style={{ background: color }}>
          <span>{title}</span>
          <strong>{amount}</strong>
        </span>
      ))}
    </button>
  );
}