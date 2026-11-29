import { useEffect, useRef } from 'react';
import { UI_COPY } from '@/data/profile';
import type { Lang, ProjectItem } from '@/types/portfolio';
import { useDialogLightDismiss } from '@/hooks';
import { CloseIcon } from '@/components/ui/Icons';
import { NetworkTopologyDiagram } from '@/components/ui/NetworkTopologyDiagram';

interface CaseStudyDialogProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export function CaseStudyDialog({ project, lang, onClose }: CaseStudyDialogProps) {
  const copy = UI_COPY[lang].projects;
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const isOpen = project !== null;

  useDialogLightDismiss(dialogRef, isOpen);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog"
      aria-labelledby="case-study-dialog-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="dialog-head">
            <div>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                {project.index} / {project.period[lang]} / {project.affiliation}
              </div>
              <h1 id="case-study-dialog-title" className="dialog-title">
                {project.title[lang]}
              </h1>
            </div>
            <button
              type="button"
              className="btn btn--outline"
              onClick={onClose}
              aria-label={copy.dialogClose}
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>

          <div className="dialog-body">
            <p className="project-desc">{project.summary[lang]}</p>

            {project.hasTopologyDiagram && <NetworkTopologyDiagram lang={lang} />}

            <div>
              <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem' }}>{copy.dialogScope}</h2>
              <ul className="project-highlights">
                {project.highlights[lang].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            {project.collaborators && (
              <p className="mono" style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                {lang === 'id' ? 'Kontributor:' : 'Contributors:'} {project.collaborators}
              </p>
            )}

            <div>
              <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem' }}>{copy.dialogTech}</h2>
              <ul className="tech-list">
                {project.technologies.map((tech) => (
                  <li key={tech} className="tech-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="dialog-foot">
            <button type="button" className="btn btn--primary" onClick={onClose}>
              {copy.dialogClose}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
