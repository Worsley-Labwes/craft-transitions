import "./CheckboxCheck.css";

export default function CheckboxCheck() {
  return (
    <label className="check">
      <input type="checkbox" />
      <span className="check-box" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M5 12.5 10 17.5 19 7" pathLength="1" />
        </svg>
      </span>
      Notify me
    </label>
  );
}