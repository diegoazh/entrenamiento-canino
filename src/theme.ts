export type Theme = 'light' | 'dark';
export const THEME_KEY = 'entrenamiento-canino.theme';

export const resolveTheme = (stored: unknown, systemDark: boolean): Theme =>
  stored === 'light' || stored === 'dark' ? stored : systemDark ? 'dark' : 'light';

export function readPreference(storage: Pick<Storage, 'getItem'>): Theme | null {
  try {
    const value = storage.getItem(THEME_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch { return null; }
}

export function savePreference(storage: Pick<Storage, 'setItem'>, theme: Theme) {
  try { storage.setItem(THEME_KEY, theme); } catch { /* Session choice still applies. */ }
}

export function applyTheme(root: HTMLElement, theme: Theme) {
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}
