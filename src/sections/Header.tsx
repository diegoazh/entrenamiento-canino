import styles from './Header.module.scss';
import { ReactComponent as Logo } from '../assets/entrenamiento-canino.svg';
import { useTranslation } from 'react-i18next';

export const Header = () => {
  const { t } = useTranslation();
  return (
    <header id="menu">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 pt-5 md:flex-row md:justify-between md:px-10">
        <a href="#home" aria-label={t('menu.home')} className="shrink-0">
          <Logo role="img" aria-label="Ignacio Torres — Entrenamiento Canino" className={`h-28 w-28 md:h-36 md:w-36 ${styles.headerMenuLogoShadow}`} />
        </a>
        <nav aria-label={t('menu.home')} className="w-full md:w-auto">
          <ul className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-4">
            {(['home', 'services', 'about', 'contact'] as const).map((item) => (
              <li key={item}>
                <a className={`nav-link ${item === 'contact' ? 'action-link' : ''}`} href={`#${item === 'services' ? 'training' : item}`}>
                  {t(`menu.${item}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={styles.headerContainer} aria-hidden="true"><div className={styles.headerWave} /></div>
    </header>
  );
};
