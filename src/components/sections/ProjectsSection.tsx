import { useState } from 'react';
import { PROFILE, UI_COPY } from '@/data/profile';
import type { Lang, ProjectCategory, ProjectItem } from '@/types/portfolio';
import { PixelClusterIcon } from '@/components/ui/Icons';
import { NetworkTopologyDiagram } from '@/components/ui/NetworkTopologyDiagram';
import { FiberOpticVisual, SlottedLineVisual } from '@/components/ui/ProjectVisuals';

interface ProjectsSectionProps {
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

type FilterKey = 'all' | ProjectCategory;

export function ProjectsSection({ lang, onSelectProject }: ProjectsSectionProps) {
  const copy = UI_COPY[lang].projects;
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [isFiltering, setIsFiltering] = useState(false);

  const handleFilterChange = (next: FilterKey) => {
    if (next === activeFilter) return;
    setIsFiltering(true);
    window.setTimeout(() => {
      setActiveFilter(next);
      setIsFiltering(false);
    }, 120);
  };

  const filtered =
    activeFilter === 'all'
      ? PROFILE.projects
      : PROFILE.projects.filter((p) => p.category === activeFilter);

  return (
    <section
      className="section reveal-on-scroll"
      id="proyek"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <div className="section-index">
              <PixelClusterIcon />
              <span>{copy.index}</span>
            </div>
            <h2 id="projects-heading" className="section-title">
              {copy.title}
            </h2>
          </div>
          <p className="section-lead">{copy.lead}</p>
        </div>

        <div className="filter-bar" role="group" aria-label={lang === 'id' ? 'Filter kategori proyek' : 'Filter project category'}>
          {copy.filters.map((f) => (
            <button
              key={f.key}
              type="button"
              className="filter-btn"
              aria-pressed={activeFilter === f.key}
              onClick={() => handleFilterChange(f.key as FilterKey)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div aria-live="polite">
          {isFiltering ? (
            <div className="state-panel" role="status">
              <p>{copy.loadingText}</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="state-panel">
              <h3>{copy.emptyTitle}</h3>
              <p>{copy.emptyDesc}</p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => handleFilterChange('all')}
              >
                {copy.resetBtn}
              </button>
            </div>
          ) : (
            <div className="projects-grid">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className={`project-card${project.flagship ? ' project-card--flagship' : ''}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
                    <div className="project-meta">
                      <span>
                        {project.index} / {project.flagship ? copy.flagshipLabel : project.affiliation}
                      </span>
                      <span>{project.period[lang]}</span>
                    </div>

                    <h3 className="project-title">{project.title[lang]}</h3>
                    <p className="project-desc">{project.summary[lang]}</p>

                    <ul className="project-highlights">
                      {project.highlights[lang].slice(0, project.flagship ? 3 : 2).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <ul className="tech-list">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="tech-tag">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn btn--outline"
                        onClick={() => onSelectProject(project)}
                      >
                        {copy.openCaseStudy}
                      </button>
                    </div>
                  </div>

                  {project.hasTopologyDiagram && <NetworkTopologyDiagram lang={lang} />}
                  {project.id === 'slotted-line-vswr' && <SlottedLineVisual lang={lang} />}
                  {project.id === 'fiber-optic-lab-tour' && <FiberOpticVisual lang={lang} />}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
