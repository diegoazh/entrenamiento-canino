import { useTranslation } from 'react-i18next';
import styles from './About.module.scss';
import aboutImage from '../assets/about.webp';
import aboutImage2 from '../assets/about2.webp';

export const About = () => {
  const { t } = useTranslation();
  return (
    <section id="about" aria-labelledby="about-title" className={styles.aboutSection}>
      <div className="section-shell">
        <h2 id="about-title" className="mb-10">{t('about.title')}</h2>
        <div className="space-y-8">
          <div className="grid max-w-lg grid-cols-2 gap-4">
            <img src={aboutImage} alt={t('about.imageAlt')} className="brand-image w-full" loading="lazy" />
            <img src={aboutImage2} alt={t('about.imageAlt2')} className="brand-image w-full" loading="lazy" />
          </div>
          <div className="reading-copy space-y-5">
            {t('about.content').split('\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
};
