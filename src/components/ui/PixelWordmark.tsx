interface PixelWordmarkProps {
  accessibleTitle: string;
}

/**
 * Custom architectural pixel-modular SVG wordmark ("HAMZAH") inspired by the
 * user's visual reference. Wraps an accessible visually-hidden H1 string so
 * screen readers, SEO, and text search read the full name cleanly.
 */
export function PixelWordmark({ accessibleTitle }: PixelWordmarkProps) {
  return (
    <h1 className="hero-h1">
      <span className="visually-hidden">{accessibleTitle}</span>
      <svg
        className="pixel-wordmark-svg"
        viewBox="0 0 60 8.2"
        fill="currentColor"
        role="img"
        aria-label="HAMZAH"
        shapeRendering="crispEdges"
      >
        {/* H (0..8) */}
        <rect x="0" y="0" width="1.25" height="8" />
        <rect x="6.75" y="0" width="1.25" height="8" />
        <rect x="0" y="3.4" width="8" height="1.2" />

        {/* A (10..18) with stepped pixel shoulders */}
        <rect x="11.4" y="0" width="5.2" height="1.2" />
        <rect x="10" y="1.2" width="1.25" height="6.8" />
        <rect x="16.75" y="1.2" width="1.25" height="6.8" />
        <rect x="10" y="4.2" width="8" height="1.2" />

        {/* M (20..30) with stepped architectural center */}
        <rect x="20" y="0" width="1.25" height="8" />
        <rect x="28.75" y="0" width="1.25" height="8" />
        <rect x="21.25" y="1.0" width="1.25" height="1.25" />
        <rect x="22.5" y="2.2" width="1.25" height="1.25" />
        <rect x="23.75" y="3.4" width="1.25" height="1.25" />
        <rect x="24.4" y="4.3" width="1.2" height="1.25" />
        <rect x="25.0" y="3.4" width="1.25" height="1.25" />
        <rect x="26.25" y="2.2" width="1.25" height="1.25" />
        <rect x="27.5" y="1.0" width="1.25" height="1.25" />

        {/* Z (32..40) with stepped pixel diagonal */}
        <rect x="32" y="0" width="8" height="1.2" />
        <rect x="32" y="6.8" width="8" height="1.2" />
        <rect x="37.4" y="1.2" width="1.4" height="1.2" />
        <rect x="36.05" y="2.35" width="1.4" height="1.2" />
        <rect x="34.7" y="3.5" width="1.4" height="1.2" />
        <rect x="33.35" y="4.65" width="1.4" height="1.2" />
        <rect x="32" y="5.75" width="1.4" height="1.15" />

        {/* A (42..50) */}
        <rect x="43.4" y="0" width="5.2" height="1.2" />
        <rect x="42" y="1.2" width="1.25" height="6.8" />
        <rect x="48.75" y="1.2" width="1.25" height="6.8" />
        <rect x="42" y="4.2" width="8" height="1.2" />

        {/* H (52..60) */}
        <rect x="52" y="0" width="1.25" height="8" />
        <rect x="58.75" y="0" width="1.25" height="8" />
        <rect x="52" y="3.4" width="8" height="1.2" />
      </svg>
    </h1>
  );
}
