import { useState } from "react";
import "./TextReveal.css";

const WORDS = "Good design is felt before it is noticed".split(" ");

export default function TextReveal() {
  // changing the key remounts the text, which replays the reveal
  const [run, setRun] = useState(0);

  return (
    <div className="reveal">
      <p key={run} className="reveal-text">
        {WORDS.map((word, i) => (
          <span key={i}>
            <span className="reveal-mask">
              <span className="reveal-word" style={{ animationDelay: `${i * 90}ms` }}>
                {word}
              </span>
            </span>{" "}
          </span>
        ))}
      </p>
      <button className="reveal-replay" onClick={() => setRun((n) => n + 1)}>
        Replay
      </button>
    </div>
  );
}