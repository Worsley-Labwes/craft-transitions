import { useState } from "react";
import "./NumberPop.css";

export default function NumberPop() {
  const [value, setValue] = useState(1280);
  const text = value.toLocaleString("en-US");

  return (
    <div className="pop">
      <span className="pop-sr" aria-live="polite">{text}</span>
      <span className="pop-number" aria-hidden="true">
        {text.split("").map((char, i) => (
          // keyed from the right: only digits that change remount and animate
          <span
            key={`${text.length - i}-${char}`}
            className="pop-digit"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {char}
          </span>
        ))}
      </span>
      <button
        className="pop-button"
        onClick={() => setValue((v) => v + Math.ceil(Math.random() * 900))}
      >
        Add sales
      </button>
    </div>
  );
}