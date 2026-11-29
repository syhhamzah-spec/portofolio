import { useState } from 'react';
import { PROFILE, UI_COPY } from '@/data/profile';
import type { Lang } from '@/types/portfolio';
import { CheckIcon, CopyIcon, PixelClusterIcon } from '@/components/ui/Icons';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const copy = UI_COPY[lang].contact;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="contact-band reveal-on-scroll" id="kontak" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div>
          <div className="section-index">
            <PixelClusterIcon />
            <span>{copy.index}</span>
          </div>
          <h2 id="contact-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
            {copy.title}
          </h2>
          <p className="contact-lead">{copy.lead}</p>
        </div>

        <div className="contact-actions-card">
          <div className="availability-line">
            <span className="status-dot-static" aria-hidden="true" />
            <span>{PROFILE.openToWork[lang]}</span>
          </div>

          <div className="contact-direct-list">
            <div className="contact-direct-row">
              <a href={`mailto:${PROFILE.email}`} className="btn btn--primary">
                {PROFILE.email}
              </a>
              <button type="button" className="btn btn--outline" onClick={handleCopyEmail}>
                {copiedEmail ? <CheckIcon /> : <CopyIcon />}
                <span>{copiedEmail ? copy.copiedEmail : copy.copyEmail}</span>
              </button>
            </div>

            <div className="contact-direct-row">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <span>{copy.linkedinBtn}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                {PROFILE.location[lang]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
