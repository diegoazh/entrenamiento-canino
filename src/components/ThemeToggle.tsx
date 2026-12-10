import { useEffect, useState } from 'react';
import { applyTheme, readPreference, resolveTheme, savePreference, Theme } from '../theme';

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document === 'undefined' ? 'light' : resolveTheme(document.documentElement.dataset.theme, false));
  const [manual, setManual] = useState<Theme | null>(() => {
    try { return readPreference(window.localStorage); } catch { return null; }
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => {
      const next = resolveTheme(manual, media.matches);
      applyTheme(document.documentElement, next);
      setTheme(next);
    };
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [manual]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setManual(next);
    setTheme(next);
    applyTheme(document.documentElement, next);
    try { savePreference(window.localStorage, next); } catch { /* Storage access may be denied. */ }
  };

  return (
    <button type="button" className="icon-button" onClick={toggle}
      aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}>
      <i aria-hidden="true" className={`pi ${theme === 'dark' ? 'pi-sun' : 'pi-moon'}`} />
    </button>
  );
};
