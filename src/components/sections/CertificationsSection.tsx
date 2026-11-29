import { useId, useMemo, useState } from 'react';
import { PROFILE, UI_COPY } from '@/data/profile';
import type { CertCategory, Lang } from '@/types/portfolio';
import { PixelClusterIcon } from '@/components/ui/Icons';

interface CertificationsSectionProps {
  lang: Lang;
}

type FilterKey = 'all' | CertCategory;

export function CertificationsSection({ lang }: CertificationsSectionProps) {
  const copy = UI_COPY[lang].certifications;
  const searchId = useId();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FilterKey>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROFILE.certifications.filter((cert) => {
      const catOk = category === 'all' || cert.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        cert.name.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        (cert.credentialId && cert.credentialId.toLowerCase().includes(q)) ||
        cert.summary[lang].toLowerCase().includes(q)
      );
    });
  }, [category, lang, query]);

  const handleReset = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <section
      className="section reveal-on-scroll"
      id="sertifikasi"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <div className="section-index">
              <PixelClusterIcon />
              <span>{copy.index}</span>
            </div>
            <h2 id="certifications-heading" className="section-title">
              {copy.title}
            </h2>
          </div>
          <p className="section-lead">{copy.lead}</p>
        </div>

        <div className="cert-controls">
          <div className="search-wrap">
            <label htmlFor={searchId} className="search-label">
              {copy.searchLabel}
            </label>
            <input
              id={searchId}
              type="search"
              className="text-input"
              placeholder={copy.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div
            className="filter-bar"
            style={{ marginBottom: 0 }}
            role="group"
            aria-label={lang === 'id' ? 'Filter kategori sertifikasi' : 'Filter certification category'}
          >
            {copy.filters.map((f) => (
              <button
                key={f.key}
                type="button"
                className="filter-btn"
                aria-pressed={category === f.key}
                onClick={() => setCategory(f.key as FilterKey)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite">
          {filtered.length === 0 ? (
            <div className="state-panel">
              <h3>{copy.emptyTitle}</h3>
              <p>{copy.emptyDesc}</p>
              <button type="button" className="btn btn--outline" onClick={handleReset}>
                {copy.resetBtn}
              </button>
            </div>
          ) : (
            <div className="cert-ledger">
              {filtered.map((cert, idx) => (
                <article key={cert.id} className="cert-row">
                  <div className="cert-main-col">
                    <span className="cert-idx mono">0{idx + 1}</span>
                    <div>
                      <h3 className="cert-name">{cert.name}</h3>
                      <p className="cert-summary">{cert.summary[lang]}</p>
                    </div>
                  </div>

                  <div>
                    <div className="cert-issuer">{cert.issuer}</div>
                    <div className="cert-dates">
                      {cert.issued[lang]}
                      {cert.expires ? ` · ${cert.expires[lang]}` : ''}
                    </div>
                  </div>

                  <div className="cert-id">
                    {cert.credentialId ? `${copy.idPrefix} ${cert.credentialId}` : copy.noId}
                  </div>

                  <div>
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline"
                      >
                        <span>{copy.verifyLink}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        LinkedIn Verified
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
