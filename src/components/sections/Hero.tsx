import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { PROFILE, UI_COPY } from '@/data/profile';
import type { Lang } from '@/types/portfolio';
import {
  PixelClusterIcon,
  PixelCrossGlyph,
  PixelOctagonGlyph,
  PixelPlusGlyph,
} from '@/components/ui/Icons';
import { PixelWordmark } from '@/components/ui/PixelWordmark';

interface HeroProps {
  lang: Lang;
}

function formatBandungTime() {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function Hero({ lang }: HeroProps) {
  const copy = UI_COPY[lang].hero;
  const heroRef = useRef<HTMLElement | null>(null);
  const [wibTime, setWibTime] = useState<string>(() => formatBandungTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setWibTime(formatBandungTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--px', nx.toFixed(3));
    el.style.setProperty('--py', ny.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  const handleCardMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  };

  const handleCardLeave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  const pillarGlyphs = [
    <PixelPlusGlyph key="plus" className="hero-pillar-glyph" />,
    <PixelOctagonGlyph key="oct" className="hero-pillar-glyph" />,
    <PixelCrossGlyph key="cross" className="hero-pillar-glyph" />,
  ];

  return (
    <section
      ref={heroRef}
      className="hero"
      aria-label={lang === 'id' ? 'Perkenalan utama' : 'Hero introduction'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="container hero-stage">
        <div className="hero-telemetry-bar mono">
          <span className="hero-telemetry-item">
            <span className="status-dot-static" aria-hidden="true" />
            <span>BANDUNG, ID · {wibTime} WIB</span>
          </span>
          <span className="hero-telemetry-item">
            TELECOM.SYS · UPI PURWAKARTA
          </span>
        </div>

        <div className="hero-wordmark-wrap">
          <div className="hero-super">
            <span>{copy.superLabel}</span>
            <PixelClusterIcon />
          </div>
          <PixelWordmark
            accessibleTitle={`${PROFILE.fullName}, ${PROFILE.headline[lang]}`}
          />
        </div>

        <div className="hero-visual-stack">
          <div className="hero-portrait-frame">
            <div className="hero-portrait-orbit" aria-hidden="true" />
            <img
              src={PROFILE.photoPath}
              alt={
                lang === 'id'
                  ? 'Potret Syahbudin Hamzah Hasan mengenakan jaket navy dan kemeja putih'
                  : 'Portrait of Syahbudin Hamzah Hasan wearing a navy work jacket over a white collared shirt'
              }
              width={400}
              height={400}
              fetchPriority="high"
              className="hero-portrait-img"
            />
          </div>

          <div className="hero-pillars">
            {copy.pillars.map((pillar, idx) => (
              <a
                key={pillar.href}
                href={pillar.href}
                className={`hero-pillar${idx === 1 ? ' hero-pillar--featured' : ''}`}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
              >
                <div className="hero-pillar-top">
                  <span className="hero-pillar-index mono">0{idx + 1}</span>
                  <span className="hero-pillar-chip">{pillar.chip}</span>
                </div>
                {pillarGlyphs[idx]}
                <span className="hero-pillar-action">{pillar.action}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-meta-bar">
          <div className="hero-intro-block">
            <span className="hero-intro-label mono">{copy.introEyebrow}</span>
            <p className="hero-intro-heading">{copy.introHeading}</p>
            <p className="hero-role-summary">{PROFILE.heroSummary[lang]}</p>
            <p className="hero-intro-meta mono">
              {PROFILE.headline[lang]} · {PROFILE.location[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
