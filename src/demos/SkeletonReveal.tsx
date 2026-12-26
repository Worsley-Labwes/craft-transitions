import { useEffect, useState } from "react";
import "./SkeletonReveal.css";

export default function SkeletonReveal() {
  const [loading, setLoading] = useState(true);

  // stands in for a real fetch
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div className="skel" data-loading={loading} aria-busy={loading}>
      {/* both layers share one cell, so nothing jumps on reveal */}
      <div className="skel-layers">
        <div className="skel-placeholder" aria-hidden="true">
          <span className="skel-bone skel-circle" />
          <span className="skel-bone skel-line" />
          <span className="skel-bone skel-line skel-short" />
        </div>

        <div className="skel-content" aria-hidden={loading}>
          <span className="skel-circle skel-avatar">WK</span>
          <strong>Wanjiru Kamau</strong>
          <span>Product designer</span>
        </div>
      </div>

      <button className="skel-reload" disabled={loading} onClick={() => setLoading(true)}>
        Reload
      </button>
    </div>
  );
}