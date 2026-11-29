import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/** 3-square pixel cluster identity motif echoing the uploaded visual reference */
export function PixelClusterIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="4" height="4" />
      <rect x="10" y="2" width="4" height="4" />
      <rect x="6" y="10" width="4" height="4" />
    </svg>
  );
}

/** Crisp pixel-letter H mark for header action buttons */
export function PixelStepMark(props: IconProps) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="2.5" height="10" />
      <rect x="9.5" y="2" width="2.5" height="10" />
      <rect x="4.5" y="5.75" width="5" height="2.5" />
    </svg>
  );
}

/** Hero Pillar 1 glyph: pixel plus (Networking / Routing) */
export function PixelPlusGlyph(props: IconProps) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="15" y="4" width="6" height="10" />
      <rect x="15" y="22" width="6" height="10" />
      <rect x="4" y="15" width="10" height="6" />
      <rect x="22" y="15" width="10" height="6" />
      <rect x="15" y="15" width="6" height="6" opacity="0.28" />
    </svg>
  );
}

/** Hero Pillar 2 glyph: pixel octagon node (RF & Optical Lab) */
export function PixelOctagonGlyph(props: IconProps) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="11" y="4" width="14" height="5" />
      <rect x="11" y="27" width="14" height="5" />
      <rect x="4" y="11" width="5" height="14" />
      <rect x="27" y="11" width="5" height="14" />
      <rect x="8" y="8" width="4" height="4" />
      <rect x="24" y="8" width="4" height="4" />
      <rect x="8" y="24" width="4" height="4" />
      <rect x="24" y="24" width="4" height="4" />
    </svg>
  );
}

/** Hero Pillar 3 glyph: pixel cross-signal (Verified Credentials) */
export function PixelCrossGlyph(props: IconProps) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="6" y="6" width="6" height="6" />
      <rect x="24" y="6" width="6" height="6" />
      <rect x="15" y="15" width="6" height="6" />
      <rect x="6" y="24" width="6" height="6" />
      <rect x="24" y="24" width="6" height="6" />
      <rect x="15" y="5" width="6" height="4" opacity="0.35" />
      <rect x="27" y="15" width="4" height="6" opacity="0.35" />
    </svg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <circle cx="8" cy="8" r="3.2" />
      <path d="M8 1.5v1.8M8 12.7v1.8M1.5 8h1.8M12.7 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M12.6 3.4l-1.3 1.3M4.7 11.3l-1.3 1.3" />
    </svg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M12.8 10.1A5.4 5.4 0 0 1 5.9 3.2a5.4 5.4 0 1 0 6.9 6.9Z" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path d="M4 4l10 10M14 4L4 14" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1" />
      <path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path d="M3 8.5l3.2 3.2L13 4.8" />
    </svg>
  );
}
