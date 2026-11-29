import { useState } from 'react';
import { PROFILE, UI_COPY } from '@/data/profile';
import type { Lang } from '@/types/portfolio';
import { PixelClusterIcon } from '@/components/ui/Icons';

interface TimelineSectionProps {
  lang: Lang;
}

export function TimelineSection({ lang }: TimelineSectionProps) {
  const copy = UI_COPY[lang].timeline;
  const [expandedId, setExpandedId] = useState<string | null>('exp-upi-rta');

  const experiences = PROFILE.timeline.filter((item) => item.kind === 'experience');
  const education = PROFILE.timeline.filter((item) => item.kind === 'education');

  return (
    <section
      className="section section--stone reveal-on-scroll"
      id="rekam-jejak"
      aria-labelledby="timeline-heading"
    >
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <div className="section-index">
              <PixelClusterIcon />
              <span>{copy.index}</span>
            </div>
            <h2 id="timeline-heading" className="section-title">
              {copy.title}
            </h2>
          </div>
          <p className="section-lead">{copy.lead}</p>
        </div>

        <div className="timeline-groups">
          {/* Group 1: Experience */}
          <div className="timeline-group">
            <div className="timeline-group-head">
              <h3 className="timeline-group-title">{copy.experienceHeading}</h3>
              <span className="mono timeline-group-count">
                {experiences.length} {copy.experienceCountUnit}
              </span>
            </div>

            <div className="timeline-list">
              {experiences.map((item) => {
                const isOpen = expandedId === item.id;
                const panelId = `timeline-panel-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className={`timeline-item${isOpen ? ' timeline-item--open' : ''}`}
                  >
                    <span className="timeline-node" aria-hidden="true" />
                    <button
                      type="button"
                      className="timeline-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                    >
                      <span className="timeline-date">
                        {item.period[lang]}
                        {item.duration ? ` (${item.duration[lang]})` : ''}
                      </span>
                      <span className="timeline-heading">
                        <span className="timeline-role" style={{ display: 'block' }}>
                          {item.title[lang]}
                        </span>
                        <span className="timeline-org" style={{ display: 'block' }}>
                          {item.organization}
                          {item.employmentType ? ` · ${item.employmentType[lang]}` : ''}
                        </span>
                      </span>
                      <span className="timeline-toggle-label">
                        {isOpen ? copy.collapse : copy.expand}
                      </span>
                    </button>

                    {isOpen && (
                      <div id={panelId} className="timeline-body">
                        <p>{item.description[lang]}</p>
                        <div className="timeline-meta-line">{item.location}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Group 2: Education */}
          <div className="timeline-group">
            <div className="timeline-group-head">
              <h3 className="timeline-group-title">{copy.educationHeading}</h3>
              <span className="mono timeline-group-count">
                {education.length} {copy.educationCountUnit}
              </span>
            </div>

            <div className="education-grid">
              {education.map((edu, idx) => (
                <article
                  key={edu.id}
                  className={`education-card${idx === 0 ? ' education-card--featured' : ''}`}
                >
                  <div className="mono education-period">{edu.period[lang]}</div>
                  <h4 className="education-school">{edu.organization}</h4>
                  <div className="education-program">{edu.title[lang]}</div>
                  <p className="education-desc">{edu.description[lang]}</p>
                  <div className="timeline-meta-line">{edu.location}</div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
