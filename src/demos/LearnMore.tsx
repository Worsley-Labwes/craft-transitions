import "./LearnMore.css";

export default function LearnMore() {
  return (
    <a className="learn" href="https://github.com/Worsley-Labwes" target="_blank" rel="noreferrer">
      <span className="learn-circle" aria-hidden="true" />
      <svg className="learn-arrow" viewBox="0 0 24 24" aria-hidden="true">
        <path className="learn-stem" d="M4 12h14" />
        <path d="M12 6l6 6-6 6" />
      </svg>
      <span className="learn-label">Learn more</span>
    </a>
  );
}