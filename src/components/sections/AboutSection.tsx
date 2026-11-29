import { useState } from 'react';
import { PROFILE, UI_COPY } from '@/data/profile';
import type { Lang } from '@/types/portfolio';
import { PixelClusterIcon } from '@/components/ui/Icons';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const copy = UI_COPY[lang].about;
  const [activeIndex, setActiveIndex] = useState<string>(PROFILE.capabilities[0].index);

  const activeCap =
    PROFILE.capabilities.find((c) => c.index === activeIndex) ?? PROFILE.capabilities[0];

  return (
    <section className="section reveal-on-scroll" id="tentang" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <div className="section-index">
              <PixelClusterIcon />
              <span>{copy.index}</span>
            </div>
            <h2 id="about-heading" className="section-title">
              {copy.title}
            </h2>
          </div>
          <p className="section-lead">{copy.lead}</p>
        </div>

        <div className="about-layout">
          <div className="about-sticky">
            <div className="about-prose">
              {PROFILE.aboutParagraphs[lang].map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="active-focus-card" aria-live="polite">
              <div className="active-focus-top mono">
                <span>{lang === 'id' ? 'FOKUS TERPILIH' : 'SELECTED FOCUS'}</span>
                <span style={{ color: 'var(--accent-text)' }}>{activeCap.index} / 04</span>
              </div>
              <h3 className="active-focus-title">{activeCap.title[lang]}</h3>
              <ul className="tech-list">
                {activeCap.evidence.map((ev) => (
                  <li key={ev} className="tech-tag tech-tag--active">
                    {ev}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="capability-list"
            style={{ marginTop: 0 }}
            role="list"
          >
            {PROFILE.capabilities.map((cap) => {
              const isSelected = cap.index === activeIndex;
              return (
                <button
                  key={cap.index}
                  type="button"
                  className={`capability-row capability-btn${isSelected ? ' capability-row--active' : ''}`}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setActiveIndex(cap.index)}
                  onClick={() => setActiveIndex(cap.index)}
                >
                  <span className="capability-num">{cap.index}</span>
                  <div>
                    <h3 className="capability-title">{cap.title[lang]}</h3>
                    <p className="capability-items">{cap.details[lang]}</p>
                    <ul className="tech-list" style={{ marginTop: '0.65rem' }}>
                      {cap.evidence.map((ev) => (
                        <li key={ev} className="tech-tag">
                          {ev}
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
