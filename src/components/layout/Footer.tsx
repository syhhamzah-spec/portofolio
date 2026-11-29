import { PROFILE, UI_COPY } from '@/data/profile';
import type { Lang } from '@/types/portfolio';
import { PixelClusterIcon } from '@/components/ui/Icons';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const copy = UI_COPY[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <PixelClusterIcon />
          <span>
            © {year} {copy.footer.credit}
          </span>
        </div>

        <nav className="footer-links" aria-label={lang === 'id' ? 'Navigasi footer' : 'Footer navigation'}>
          <a href="#tentang">{copy.nav.about}</a>
          <a href="#rekam-jejak">{copy.nav.timeline}</a>
          <a href="#proyek">{copy.nav.projects}</a>
          <a href="#sertifikasi">{copy.nav.certifications}</a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href="#top">{copy.footer.backToTop}</a>
        </nav>
      </div>
    </footer>
  );
}
