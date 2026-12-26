import { useEffect, useState } from "react";
import "./TextSwap.css";

const LABELS = ["Save changes", "Saving…", "Saved"];

export default function TextSwap() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step === 0) return;
    const timer = setTimeout(() => setStep(step === 1 ? 2 : 0), 1400);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <>
      <button
        className="swap"
        onClick={() => step === 0 && setStep(1)}
        aria-label={LABELS[step]}
      >
        {LABELS.map((label, i) => (
          <span
            key={label}
            className="swap-label"
            data-pos={i === step ? "current" : i === (step + 2) % 3 ? "past" : "next"}
            aria-hidden="true"
          >
            {label}
          </span>
        ))}
      </button>
      <span className="swap-sr" aria-live="polite">{step > 0 && LABELS[step]}</span>
    </>
  );
}