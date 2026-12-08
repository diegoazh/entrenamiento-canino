import { useTranslation } from 'react-i18next';
import styles from './About.module.scss';
import aboutImage from '../assets/about.webp';
import aboutImage2 from '../assets/about2.webp';

export const About = () => {
  const { t } = useTranslation();
  return (
    <>
      <section id="about" aria-labelledby="about-title" className={styles.aboutSection}>
        <div className="section-shell">
          <h2 id="about-title" className="mb-10">{t('about.title')}</h2>
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
              <img src={aboutImage} alt={t('about.imageAlt')} className="brand-image w-full" loading="lazy" />
              <img src={aboutImage2} alt={t('about.imageAlt2')} className="brand-image w-full" loading="lazy" />
            </div>
            <div className="reading-copy space-y-5">
              {t('about.content').split('\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>
      <div className={styles.aboutContainer} aria-hidden="true"><div className={styles.aboutWave} /></div>
    </>
  );
};
