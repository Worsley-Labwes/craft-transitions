import { useState } from "react";
import type { CSSProperties } from "react";
import "./LikeButton.css";

const SPARKS = 8;

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const count = 963 + (liked ? 1 : 0);

  return (
    <button
      className="like"
      aria-pressed={liked}
      aria-label={`Like, ${count} likes`}
      onClick={() => setLiked(!liked)}
    >
      <span className="like-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21S3 15.5 3 9a4.8 4.8 0 0 1 9-2.4A4.8 4.8 0 0 1 21 9c0 6.500-9 12-9 12Z" />
        </svg>
        {Array.from({ length: SPARKS }, (_, i) => (
          <span key={i} className="like-spark" style={{ "--a": `${(360 / SPARKS) * i}deg` } as CSSProperties} />
        ))}
      </span>
      <span className="like-count">{count}</span>
    </button>
  );
}