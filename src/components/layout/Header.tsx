import { useEffect, useRef, useState } from 'react';
import { PROFILE, UI_COPY } from '@/data/profile';
import type { Lang, SectionId } from '@/types/portfolio';
import { useDialogLightDismiss, type ResolvedScheme } from '@/hooks';
import { CloseIcon, MoonIcon, PixelStepMark, SunIcon } from '@/components/ui/Icons';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  resolvedScheme: ResolvedScheme;
  onToggleTheme: () => void;
  activeSection: SectionId | null;
}

export function Header({
  lang,
  onToggleLang,
  resolvedScheme,
  onToggleTheme,
  activeSection,
}: HeaderProps) {
  const copy = UI_COPY[lang].nav;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement | null>(null);

  useDialogLightDismiss(drawerRef, drawerOpen);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  const navItems: Array<{ id: SectionId; href: string; label: string }> = [
    { id: 'tentang', href: '#tentang', label: copy.about },
    { id: 'rekam-jejak', href: '#rekam-jejak', label: copy.timeline },
    { id: 'proyek', href: '#proyek', label: copy.projects },
    { id: 'sertifikasi', href: '#sertifikasi', label: copy.certifications },
  ];

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a href="#top" className="brand-link">
          <img
            src={PROFILE.photoPath}
            alt=""
            width={34}
            height={34}
            className="brand-avatar"
          />
          <span>{PROFILE.shortName}</span>
        </a>

        <nav className="header-capsule" aria-label={lang === 'id' ? 'Navigasi utama' : 'Primary navigation'}>
          <a
            href="#kontak"
            className="capsule-cta"
            aria-current={activeSection === 'kontak' ? 'location' : undefined}
          >
            {copy.contactCta}
          </a>
          <div className="capsule-nav">
            {navItems.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`capsule-link${isCurrent ? ' capsule-link--active' : ''}`}
                  aria-current={isCurrent ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="header-actions">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline header-cv-btn"
          >
            <PixelStepMark />
            <span>LinkedIn</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            className="btn btn--outline icon-toggle"
            onClick={onToggleLang}
          >
            <span>{lang === 'id' ? 'EN' : 'ID'}</span>
            <span className="visually-hidden">
              {lang === 'id' ? ' (Switch language to English)' : ' (Ganti bahasa ke Indonesia)'}
            </span>
          </button>

          <button
            type="button"
            className="btn btn--outline icon-toggle"
            onClick={onToggleTheme}
            aria-label={resolvedScheme === 'dark' ? copy.themeToLight : copy.themeToDark}
            title={resolvedScheme === 'dark' ? copy.themeToLight : copy.themeToDark}
          >
            {resolvedScheme === 'dark' ? <SunIcon /> : <MoonIcon />}
            <span className="visually-hidden">
              {resolvedScheme === 'dark' ? copy.themeLightShort : copy.themeDarkShort}
            </span>
          </button>

          <button
            type="button"
            className="btn btn--outline mobile-menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
          >
            <PixelStepMark />
            <span>{copy.menuButton}</span>
          </button>
        </div>
      </div>

      <div className="scroll-progress" aria-hidden="true" />

      <dialog
        ref={drawerRef}
        className="drawer-dialog"
        aria-labelledby="mobile-nav-title"
        onClose={() => {
          if (drawerRef.current) drawerRef.current.returnValue = '';
          setDrawerOpen(false);
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="dialog-head">
          <h1 id="mobile-nav-title" className="dialog-title">
            {PROFILE.shortName}
          </h1>
          <button
            type="button"
            className="btn btn--outline"
            onClick={closeDrawer}
            aria-label={copy.closeMenu}
            autoFocus
          >
            <CloseIcon />
          </button>
        </div>
        <div className="dialog-body">
          <ul className="drawer-nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="drawer-nav-link" onClick={closeDrawer}>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
            <li>
              <a href="#kontak" className="drawer-nav-link" onClick={closeDrawer}>
                <span>{copy.contactCta}</span>
              </a>
            </li>
          </ul>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
            onClick={closeDrawer}
          >
            <span>LinkedIn</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </dialog>
    </header>
  );
}
