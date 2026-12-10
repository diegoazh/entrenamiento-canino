import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from '../components/ThemeToggle';
import styles from './Header.module.scss';
import { ReactComponent as Logo } from '../assets/entrenamiento-canino.svg';
import { useTranslation } from 'react-i18next';

export const Header = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const tablet = window.matchMedia('(min-width: 768px)');
    const reset = () => setOpen(false);
    tablet.addEventListener('change', reset);
    return () => tablet.removeEventListener('change', reset);
  }, []);
  return (
    <header id="menu" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }}>
      <div className={styles.headerInner}>
        <a href="#home" aria-label={t('menu.home')} className="shrink-0">
          <Logo role="img" aria-label="Ignacio Torres — Entrenamiento Canino" className={styles.logo} />
        </a>
        <div className={styles.controls}>
          <ThemeToggle />
          <button ref={toggleRef} type="button" className={`icon-button ${styles.menuToggle}`}
            aria-controls="site-navigation" aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
            <i aria-hidden="true" className={`pi ${open ? 'pi-times' : 'pi-bars'}`} />
          </button>
        </div>
        <nav id="site-navigation" aria-label="Navegación principal"
          className={`${styles.navigation} ${open ? styles.open : ''}`}>
          <ul className="flex flex-wrap justify-center gap-x-2">
            {(['home', 'services', 'about', 'contact'] as const).map((item) => (
              <li key={item}>
                <a className="nav-link" onClick={() => setOpen(false)} href={`#${item === 'services' ? 'training' : item}`}>
                  {t(`menu.${item}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
