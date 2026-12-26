import { useState } from "react";
import "./SuccessCheck.css";

export default function SuccessCheck() {
  // changing the key remounts the SVG, which replays the animation
  const [run, setRun] = useState(0);

  return (
    <div className="success">
      <svg key={run} className="success-icon" viewBox="0 0 80 80" role="img" aria-label="Payment sent">
        <circle className="success-fill" cx="40" cy="40" r="36" />
        <circle className="success-ring" cx="40" cy="40" r="36" pathLength="1" />
        <path className="success-tick" d="M25 41 L36 52 L56 30" pathLength="1" />
      </svg>
      <button className="success-replay" onClick={() => setRun((n) => n + 1)}>
        Replay
      </button>
    </div>
  );
}