import styles from './Header.module.scss';
import { ReactComponent as Logo } from '../assets/entrenamiento-canino.svg';
import { useTranslation } from 'react-i18next';

export const Header = () => {
  const { t } = useTranslation();
  return (
    <header id="menu">
      <div className={styles.headerInner}>
        <a href="#home" aria-label={t('menu.home')} className="shrink-0">
          <Logo role="img" aria-label="Ignacio Torres — Entrenamiento Canino" className={styles.logo} />
        </a>
        <nav aria-label={t('menu.home')} className="min-w-0">
          <ul className="flex flex-wrap justify-center gap-x-2">
            {(['home', 'services', 'about', 'contact'] as const).map((item) => (
              <li key={item}>
                <a className="nav-link" href={`#${item === 'services' ? 'training' : item}`}>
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
