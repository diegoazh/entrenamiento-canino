import { useTranslation } from 'react-i18next';
import styles from './Home.module.scss';

export const Home = () => {
  const { t } = useTranslation();
  const paragraphs = t('home.content').split('\n').filter(Boolean);
  return (
    <section id="home" aria-labelledby="home-title" className={styles.homeSection}>
      <div className="section-shell">
        <div className={styles.heroPanel}>
          <p className="eyebrow">Ignacio Torres</p>
          <h1 id="home-title" className="mb-6">{t('training.dogs.title')}</h1>
          <p className="lead">{paragraphs[0]}</p>
          <div className="action-group mt-6">
            <a href="#contact" className="action-link">{t('menu.contact')}</a>
            <a href="#training" className="text-link">{t('menu.services')}</a>
          </div>
        </div>
        <div className={`reading-copy space-y-5 ${styles.approach}`}>
          {paragraphs.slice(1).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
};
