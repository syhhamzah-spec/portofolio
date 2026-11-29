import type { Lang } from '@/types/portfolio';

interface VisualProps {
  lang: Lang;
}

/**
 * Theme-aware animated RF Slotted Line standing-wave visual for Project #2.
 */
export function SlottedLineVisual({ lang }: VisualProps) {
  const isId = lang === 'id';
  return (
    <div className="project-visual-box" aria-hidden="true">
      <div className="project-visual-head mono">
        <span>RF TRANSMISSION LINE · VSWR</span>
        <span style={{ color: 'var(--accent-text)' }}>ACTIVE TRACE</span>
      </div>
      <svg viewBox="0 0 360 110" style={{ width: '100%', height: 'auto' }}>
        <line x1="12" y1="88" x2="348" y2="88" stroke="var(--border-subtle)" strokeWidth="1" />
        <line x1="12" y1="54" x2="348" y2="54" stroke="var(--border-hairline)" strokeDasharray="4 4" strokeWidth="1" />

        <path
          d="M12,54 Q40,18 68,54 T124,54 T180,54 T236,54 T292,54 T348,54"
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          className="rf-wave-path"
          d="M12,54 Q40,14 68,54 T124,54 T180,54 T236,54 T292,54 T348,54"
          fill="none"
          stroke="var(--accent-text)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        <g className="rf-probe-mover">
          <line x1="0" y1="12" x2="0" y2="88" stroke="var(--ink-primary)" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="-4" y="10" width="8" height="8" fill="var(--accent)" stroke="var(--ink-primary)" strokeWidth="1" />
          <circle cx="0" cy="54" r="4.5" fill="var(--bg-surface)" stroke="var(--accent-text)" strokeWidth="2" />
        </g>

        <text x="12" y="103" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">
          {isId ? 'GENERATOR RF' : 'RF SOURCE'}
        </text>
        <text x="348" y="103" textAnchor="end" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">
          {isId ? 'BEBAN / LOAD' : 'TERMINATION'}
        </text>
      </svg>
    </div>
  );
}

/**
 * Theme-aware animated Fiber Optic total-internal-reflection light pulse visual for Project #3.
 */
export function FiberOpticVisual({ lang }: VisualProps) {
  const isId = lang === 'id';
  return (
    <div className="project-visual-box" aria-hidden="true">
      <div className="project-visual-head mono">
        <span>OPTICAL CORE · FTTH DEMO</span>
        <span style={{ color: 'var(--accent-text)' }}>LIGHT PULSE</span>
      </div>
      <svg viewBox="0 0 360 110" style={{ width: '100%', height: 'auto' }}>
        <rect x="12" y="20" width="336" height="62" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" strokeWidth="1.2" />
        <rect x="12" y="34" width="336" height="34" fill="var(--bg-muted)" stroke="var(--border-subtle)" strokeWidth="1" />

        <path
          d="M16,51 L64,36 L124,66 L184,36 L244,66 L304,36 L344,51"
          fill="none"
          stroke="var(--accent-text)"
          strokeWidth="2"
          strokeOpacity="0.3"
        />
        <path
          className="fiber-pulse-path"
          d="M16,51 L64,36 L124,66 L184,36 L244,66 L304,36 L344,51"
          fill="none"
          stroke="var(--accent-text)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {[
          [64, 36],
          [124, 66],
          [184, 36],
          [244, 66],
          [304, 36],
        ].map(([cx, cy]) => (
          <rect key={`${cx}-${cy}`} x={cx - 2.5} y={cy - 2.5} width="5" height="5" fill="var(--ink-primary)" />
        ))}

        <text x="12" y="101" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">
          {isId ? 'TRANSMITTER OPTIK' : 'OPTICAL TX'}
        </text>
        <text x="348" y="101" textAnchor="end" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">
          {isId ? 'RECEIVER / LAB DEMO' : 'OPTICAL RX'}
        </text>
      </svg>
    </div>
  );
}
