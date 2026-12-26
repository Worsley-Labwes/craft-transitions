import { useRef, useState } from "react";
import type { FormEvent } from "react";
import "./ErrorShake.css";

export default function ErrorShake() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    const field = input.current!;

    if (/^\S+@\S+\.\S+$/.test(field.value.trim())) {
      setError("");
      setSent(true);
      return;
    }

    setSent(false);
    setError("Enter an email like name@example.com");
    field.focus();

    // replays on every failed attempt
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      field.animate(
        { transform: [0, -10, 9, -7, 5, -3, 0].map((x) => `translateX(${x}px)`) },
        { duration: 450, easing: "ease-out" },
      );
    }
  }

  return (
    <form className="shake" onSubmit={submit} noValidate>
      <input
        ref={input}
        type="email"
        placeholder="Email address"
        aria-label="Email address"
        aria-invalid={!!error}
        aria-describedby="shake-message"
        onChange={() => {
          setError("");
          setSent(false);
        }}
      />
      <button type="submit">Subscribe</button>
      <p id="shake-message" className="shake-message" data-error={!!error} aria-live="polite">
        {error || (sent ? "Subscribed" : "")}
      </p>
    </form>
  );
}