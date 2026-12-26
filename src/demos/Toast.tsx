import { useEffect, useState } from "react";
import "./Toast.css";

export default function Toast() {
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  // auto-close after 3s, unless the pointer or focus is on the toast
  useEffect(() => {
    if (!open || paused) return;
    const timer = setTimeout(() => setOpen(false), 3000);
    return () => clearTimeout(timer);
  }, [open, paused]);

  function close() {
    setOpen(false);
    setPaused(false);
  }

  return (
    <div className="toast-demo">
      <div
        className="toast"
        data-open={open}
        role="status"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <span>Changes saved</span>
        <button onClick={close} aria-label="Dismiss">×</button>
      </div>

      <button className="toast-trigger" onClick={() => setOpen(true)}>
        Show toast
      </button>
    </div>
  );
}