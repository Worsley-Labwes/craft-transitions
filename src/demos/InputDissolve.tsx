import { useRef, useState } from "react";
import "./InputDissolve.css";

export default function InputDissolve() {
  const [value, setValue] = useState("Nairobi to Mombasa");
  const [ghost, setGhost] = useState("");
  const input = useRef<HTMLInputElement>(null);

  function clear() {
    setGhost(value);
    setValue("");
    input.current?.focus();
  }

  return (
    <div className="dissolve">
      <input
        ref={input}
        value={value}
        maxLength={18}
        placeholder={ghost ? "" : "Search trips"}
        aria-label="Search trips"
        onChange={(e) => {
          setGhost("");
          setValue(e.target.value);
        }}
        onKeyDown={(e) => e.key === "Escape" && value && clear()}
      />

      {/* a copy of the old text, laid over the input while it dissolves */}
      {ghost && (
        <span className="dissolve-ghost" aria-hidden="true">
          {ghost.split("").map((char, i) => (
            <span
              key={i}
              style={{ animationDelay: `${i * 20}ms` }}
              onAnimationEnd={i === ghost.length - 1 ? () => setGhost("") : undefined}
            >
              {char}
            </span>
          ))}
        </span>
      )}

      {value && (
        <button className="dissolve-clear" onClick={clear} aria-label="Clear search">
          ×
        </button>
      )}
    </div>
  );
}