import { useState } from 'react';
import type { Lang } from '@/types/portfolio';

interface NetworkTopologyDiagramProps {
  lang: Lang;
}

type SegmentId = 'exam' | 'workshop' | 'admin' | 'wifi';

const SEGMENT_NOTES: Record<SegmentId, { id: string; en: string }> = {
  exam: {
    id: 'Segmen Prioritas TKA: 84 PC ujian di 2 laboratorium terisolasi dengan prioritas bandwidth & keamanan jaringan CBT.',
    en: 'TKA Priority Segment: 84 examination PCs across 2 isolated labs with bandwidth priority and CBT network security.',
  },
  workshop: {
    id: 'Segmen Bengkel: LAN terpisah untuk aktivitas praktikum bengkel agar trafik tidak mengganggu jaringan ujian.',
    en: 'Workshops Segment: Dedicated LAN separating workshop traffic from examination laboratories.',
  },
  admin: {
    id: 'Segmen Administrasi: Isolasi jalur kantor internal sekolah dengan pengelolaan DHCP & NAT terpisah.',
    en: 'Admin Segment: Isolated internal school office network with separate DHCP and NAT rules.',
  },
  wifi: {
    id: 'Segmen Wi-Fi Guru: Akses nirkabel guru dengan manajemen bandwidth (QoS) agar stabil saat jam ujian.',
    en: 'Teacher Wi-Fi Segment: Managed wireless access with QoS bandwidth limits during exam sessions.',
  },
};

export function NetworkTopologyDiagram({ lang }: NetworkTopologyDiagramProps) {
  const isId = lang === 'id';
  const [activeSeg, setActiveSeg] = useState<SegmentId>('exam');

  const segStroke = (id: SegmentId) =>
    activeSeg === id ? 'var(--accent-text)' : 'var(--border-subtle)';
  const segStrokeW = (id: SegmentId) => (activeSeg === id ? 2.2 : 1.2);

  return (
    <figure className="diagram-frame" style={{ margin: 0 }}>
      <svg
        viewBox="0 0 520 265"
        role="img"
        aria-label={
          isId
            ? 'Skema arsitektur segmentasi jaringan multi-router MikroTik untuk SMKS Informatika Pasundan mencakup 84 PC di dua lab ujian, bengkel, administrasi, dan Wi-Fi guru'
            : 'MikroTik multi-router segmentation schematic for SMKS Informatika Pasundan covering 84 PCs across two exam labs, workshops, administration, and teacher Wi-Fi'
        }
        style={{ width: '100%', height: 'auto' }}
      >
        {/* Base Connection Lines */}
        <g stroke="var(--border-subtle)" strokeWidth="1.5" fill="none">
          <path d="M260 44 V78" />
          <path d="M260 124 V148" />
          <path d="M74 148 H449" />
          <path d="M74 148 V174" />
          <path d="M198 148 V174" />
          <path d="M322 148 V174" />
          <path d="M449 148 V174" />
        </g>

        {/* Highlighted Active Route Path with animated packet flow */}
        <g stroke="var(--accent)" strokeWidth="2.4" fill="none">
          <path d="M260 44 V78" className="packet-flow-line" />
          {activeSeg === 'exam' && <path d="M260 124 V148 H74 V174" className="packet-flow-line" />}
          {activeSeg === 'workshop' && <path d="M260 124 V148 H198 V174" className="packet-flow-line" />}
          {activeSeg === 'admin' && <path d="M260 124 V148 H322 V174" className="packet-flow-line" />}
          {activeSeg === 'wifi' && <path d="M260 124 V148 H449 V174" className="packet-flow-line" />}
        </g>

        {/* ISP / WAN Node */}
        <rect
          x="170"
          y="10"
          width="180"
          height="34"
          rx="6"
          fill="var(--bg-surface)"
          stroke="var(--border-subtle)"
          strokeWidth="1.2"
        />
        <text
          x="260"
          y="31"
          textAnchor="middle"
          fill="var(--ink-primary)"
          fontSize="11.5"
          fontFamily="var(--font-mono)"
          fontWeight="500"
        >
          ISP UPLINK / WAN
        </text>

        {/* Core Multi-Router MikroTik Node */}
        <rect
          x="125"
          y="78"
          width="270"
          height="46"
          rx="8"
          fill="var(--pill-bg)"
          stroke="var(--accent)"
          strokeWidth="1.6"
        />
        <text
          x="260"
          y="98"
          textAnchor="middle"
          fill="var(--pill-ink)"
          fontSize="12"
          fontFamily="var(--font-sans)"
          fontWeight="700"
        >
          MIKROTIK MULTI-ROUTER CORE
        </text>
        <text
          x="260"
          y="114"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="10"
          fontFamily="var(--font-mono)"
        >
          DHCP / NAT / BANDWIDTH &amp; PRIORITY
        </text>

        {/* Segment 1: Exam Lab 1 & 2 (84 PCs) */}
        <g
          className="topology-node"
          onMouseEnter={() => setActiveSeg('exam')}
          onClick={() => setActiveSeg('exam')}
        >
          <rect
            x="14"
            y="174"
            width="120"
            height="78"
            rx="6"
            fill="var(--bg-surface)"
            stroke={segStroke('exam')}
            strokeWidth={segStrokeW('exam')}
          />
          <text x="74" y="196" textAnchor="middle" fill={activeSeg === 'exam' ? 'var(--accent-text)' : 'var(--ink-muted)'} fontSize="10" fontFamily="var(--font-mono)" fontWeight="500">
            {isId ? 'PRIORITAS TKA' : 'TKA PRIORITY'}
          </text>
          <text x="74" y="216" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontFamily="var(--font-sans)" fontWeight="700">
            {isId ? '2 Lab Ujian' : '2 Exam Labs'}
          </text>
          <text x="74" y="235" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11" fontFamily="var(--font-mono)">
            84 PCs (Isolated)
          </text>
        </g>

        {/* Segment 2: Workshops */}
        <g
          className="topology-node"
          onMouseEnter={() => setActiveSeg('workshop')}
          onClick={() => setActiveSeg('workshop')}
        >
          <rect
            x="144"
            y="174"
            width="108"
            height="78"
            rx="6"
            fill="var(--bg-surface)"
            stroke={segStroke('workshop')}
            strokeWidth={segStrokeW('workshop')}
          />
          <text x="198" y="196" textAnchor="middle" fill={activeSeg === 'workshop' ? 'var(--accent-text)' : 'var(--ink-muted)'} fontSize="10" fontFamily="var(--font-mono)">
            SEG 02
          </text>
          <text x="198" y="218" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontFamily="var(--font-sans)" fontWeight="700">
            {isId ? 'Bengkel' : 'Workshops'}
          </text>
          <text x="198" y="236" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10" fontFamily="var(--font-mono)">
            Segmented LAN
          </text>
        </g>

        {/* Segment 3: Administration */}
        <g
          className="topology-node"
          onMouseEnter={() => setActiveSeg('admin')}
          onClick={() => setActiveSeg('admin')}
        >
          <rect
            x="268"
            y="174"
            width="108"
            height="78"
            rx="6"
            fill="var(--bg-surface)"
            stroke={segStroke('admin')}
            strokeWidth={segStrokeW('admin')}
          />
          <text x="322" y="196" textAnchor="middle" fill={activeSeg === 'admin' ? 'var(--accent-text)' : 'var(--ink-muted)'} fontSize="10" fontFamily="var(--font-mono)">
            SEG 03
          </text>
          <text x="322" y="218" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontFamily="var(--font-sans)" fontWeight="700">
            {isId ? 'Administrasi' : 'Admin Area'}
          </text>
          <text x="322" y="236" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10" fontFamily="var(--font-mono)">
            Internal Office
          </text>
        </g>

        {/* Segment 4: Teacher Wi-Fi */}
        <g
          className="topology-node"
          onMouseEnter={() => setActiveSeg('wifi')}
          onClick={() => setActiveSeg('wifi')}
        >
          <rect
            x="392"
            y="174"
            width="114"
            height="78"
            rx="6"
            fill="var(--bg-surface)"
            stroke={segStroke('wifi')}
            strokeWidth={segStrokeW('wifi')}
          />
          <text x="449" y="196" textAnchor="middle" fill={activeSeg === 'wifi' ? 'var(--accent-text)' : 'var(--ink-muted)'} fontSize="10" fontFamily="var(--font-mono)">
            SEG 04
          </text>
          <text x="449" y="218" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontFamily="var(--font-sans)" fontWeight="700">
            {isId ? 'Wi-Fi Guru' : 'Teacher Wi-Fi'}
          </text>
          <text x="449" y="236" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10" fontFamily="var(--font-mono)">
            QoS Managed
          </text>
        </g>
      </svg>

      <div className="topology-tabs" role="group" aria-label={isId ? 'Pilih segmen jaringan' : 'Select network segment'}>
        {(
          [
            { id: 'exam', label: isId ? 'Lab Ujian (84 PC)' : 'Exam Labs (84 PCs)' },
            { id: 'workshop', label: isId ? 'Bengkel' : 'Workshops' },
            { id: 'admin', label: isId ? 'Administrasi' : 'Admin' },
            { id: 'wifi', label: isId ? 'Wi-Fi Guru' : 'Teacher Wi-Fi' },
          ] as const
        ).map((seg) => (
          <button
            key={seg.id}
            type="button"
            className="topology-seg-btn"
            aria-pressed={activeSeg === seg.id}
            onClick={() => setActiveSeg(seg.id)}
          >
            {seg.label}
          </button>
        ))}
      </div>

      <figcaption className="diagram-caption" aria-live="polite">
        {SEGMENT_NOTES[activeSeg][lang]}
      </figcaption>
    </figure>
  );
}
