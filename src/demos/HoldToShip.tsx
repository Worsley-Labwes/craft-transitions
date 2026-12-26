import { useEffect, useState } from "react";
import "./HoldToShip.css";

export default function HoldToShip() {
  const [holding, setHolding] = useState(false);
  const [shipped, setShipped] = useState(false);

  useEffect(() => {
    if (!shipped) return;
    const timer = setTimeout(() => setShipped(false), 2500);
    return () => clearTimeout(timer);
  }, [shipped]);

  const start = () => !shipped && setHolding(true);
  const stop = () => setHolding(false);
  const isKey = (key: string) => key === " " || key === "Enter";

  return (
    <div className="ship" data-holding={holding} data-shipped={shipped}>
      <span className="ship-rocket" aria-hidden="true">🚀</span>
      <button
        className="ship-button"
        onPointerDown={start}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onKeyDown={(e) => isKey(e.key) && start()}
        onKeyUp={(e) => isKey(e.key) && stop()}
        onBlur={stop}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span
          className="ship-fill"
          onTransitionEnd={() => {
            if (!holding) return;
            setHolding(false);
            setShipped(true);
          }}
        />
        <span className="ship-label">{shipped ? "Shipped!" : "Hold to ship"}</span>
      </button>
      <span role="status" className="ship-note">{shipped ? "All 20 are live" : ""}</span>
    </div>
  );
}