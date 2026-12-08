import { useTranslation } from 'react-i18next';
import styles from './Home.module.scss';

export const Home = () => {
  const { t } = useTranslation();
  const paragraphs = t('home.content').split('\n').filter(Boolean);
  return (
    <>
      <section id="home" aria-labelledby="home-title" className={styles.homeSection}>
        <div className="section-shell">
          <p className="eyebrow">Ignacio Torres</p>
          <h1 id="home-title" className="mb-8 max-w-4xl">{t('training.dogs.title')}</h1>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="lead">{paragraphs[0]}</p>
              <a href="#contact" className="action-link mt-6">{t('menu.contact')} <span aria-hidden="true">↗</span></a>
              <a href="#training" className="text-link mt-3">{t('menu.services')} <span aria-hidden="true">↓</span></a>
            </div>
            <div className="reading-copy space-y-5">
              {paragraphs.slice(1).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>
      <div className={styles.homeContainer} aria-hidden="true"><div className={styles.homeWave} /></div>
    </>
  );
};
