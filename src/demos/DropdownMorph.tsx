import { useEffect, useRef, useState } from "react";
import "./DropdownMorph.css";

const ITEMS = ["Edit", "Duplicate", "Archive", "Delete"];

export default function DropdownMorph() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  // close on a click or tap outside
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current!.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="morph" ref={root} onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="morph-panel" data-open={open}>
        <button
          ref={trigger}
          className="morph-trigger"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Options <span className="morph-chevron" aria-hidden="true">▾</span>
        </button>

        <ul className="morph-list">
          {ITEMS.map((item, i) => (
            <li key={item} style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}>
              <button onClick={close}>{item}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}