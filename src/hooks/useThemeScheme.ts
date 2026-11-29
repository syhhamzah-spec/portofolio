import { useCallback, useEffect, useState } from 'react';

type StoredScheme = 'light' | 'dark' | null;
export type ResolvedScheme = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-color-scheme';

function readSystemScheme(): ResolvedScheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme(): StoredScheme {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applyMetaColorScheme(stored: StoredScheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', stored ?? 'light dark');
  }
}

/**
 * Two-state color-scheme toggle following modern-web-guidance (`dark-mode-toggle`):
 * - Default follows OS preference (`<meta name="color-scheme" content="light dark">`).
 * - Toggling picks the opposite of the currently rendered scheme.
 * - If the target matches the current system preference, removes stored override so
 *   the site resumes following system changes instead of permanently pinning.
 */
export function useThemeScheme() {
  const [storedScheme, setStoredScheme] = useState<StoredScheme>(() => readStoredScheme());
  const [systemScheme, setSystemScheme] = useState<ResolvedScheme>(() => readSystemScheme());

  const resolvedScheme: ResolvedScheme = storedScheme ?? systemScheme;

  useEffect(() => {
    applyMetaColorScheme(storedScheme);
  }, [storedScheme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      setSystemScheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleScheme = useCallback(() => {
    const currentSystem = readSystemScheme();
    const target: ResolvedScheme = resolvedScheme === 'dark' ? 'light' : 'dark';

    if (target === currentSystem) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setStoredScheme(null);
      applyMetaColorScheme(null);
    } else {
      try {
        window.localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setStoredScheme(target);
      applyMetaColorScheme(target);
    }
  }, [resolvedScheme]);

  return {
    resolvedScheme,
    isOverridden: storedScheme !== null,
    toggleScheme,
  };
}
