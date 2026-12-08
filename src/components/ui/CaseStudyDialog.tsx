import { useEffect, useRef, useState } from 'react';
import { UI_COPY } from '@/data/profile';
import type { Lang, ProjectItem } from '@/types/portfolio';
import { useDialogLightDismiss } from '@/hooks';
import { CloseIcon } from '@/components/ui/Icons';
import { NetworkTopologyDiagram } from '@/components/ui/NetworkTopologyDiagram';

interface CaseStudyDialogProps {
  project: ProjectItem | null;
  initialMediaIndex?: number;
  lang: Lang;
  onClose: () => void;
}

export function CaseStudyDialog({
  project,
  initialMediaIndex = 0,
  lang,
  onClose,
}: CaseStudyDialogProps) {
  const copy = UI_COPY[lang].projects;
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const isOpen = project !== null;
  const [activeMediaIdx, setActiveMediaIdx] = useState(initialMediaIndex);

  useDialogLightDismiss(dialogRef, isOpen);

  useEffect(() => {
    setActiveMediaIdx(initialMediaIndex);
  }, [project, initialMediaIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const mediaList = project?.media ?? [];
  const safeIdx = mediaList.length > 0 ? Math.min(activeMediaIdx, mediaList.length - 1) : 0;
  const currentMedia = mediaList[safeIdx];

  const showPrev = () => {
    if (mediaList.length <= 1) return;
    setActiveMediaIdx((prev) => (prev - 1 + mediaList.length) % mediaList.length);
  };

  const showNext = () => {
    if (mediaList.length <= 1) return;
    setActiveMediaIdx((prev) => (prev + 1) % mediaList.length);
  };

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
            {currentMedia && (
              <div className="modal-gallery">
                <div className="modal-gallery-stage">
                  <img
                    src={currentMedia.src}
                    alt={currentMedia.alt[lang]}
                    className="modal-gallery-img"
                  />
                </div>

                <div className="modal-gallery-bar">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                      {currentMedia.caption[lang]}
                    </div>
                    <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {safeIdx + 1} / {mediaList.length}
                    </div>
                  </div>

                  {mediaList.length > 1 && (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn btn--outline"
                        onClick={showPrev}
                        aria-label={lang === 'id' ? 'Foto sebelumnya' : 'Previous photo'}
                      >
                        {lang === 'id' ? 'Sebelumnya' : 'Prev'}
                      </button>
                      <button
                        type="button"
                        className="btn btn--outline"
                        onClick={showNext}
                        aria-label={lang === 'id' ? 'Foto berikutnya' : 'Next photo'}
                      >
                        {lang === 'id' ? 'Berikutnya' : 'Next'}
                      </button>
                    </div>
                  )}
                </div>

                {mediaList.length > 1 && (
                  <div className="modal-gallery-thumbs" role="group" aria-label={lang === 'id' ? 'Pilih foto dokumentasi' : 'Select documentation photo'}>
                    {mediaList.map((item, idx) => (
                      <button
                        key={item.src}
                        type="button"
                        className={`modal-thumb-btn${idx === safeIdx ? ' modal-thumb-btn--active' : ''}`}
                        aria-pressed={idx === safeIdx}
                        onClick={() => setActiveMediaIdx(idx)}
                      >
                        <img
                          src={item.src}
                          alt={item.alt[lang]}
                          className="modal-thumb-img"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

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
