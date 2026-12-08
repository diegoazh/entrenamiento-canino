import styles from './Training.module.scss';
import { useTranslation } from 'react-i18next';
import dogsImage from '../assets/adiestramiento-canino.webp';
import puppiesImage from '../assets/adiestramiento-cachorros.webp';
import aggressiveImage from '../assets/adiestramiento-agresividad.webp';
import tutorImage from '../assets/adiestramiento-tutores.webp';
import workImage from '../assets/adiestramiento-trabajo.webp';

interface IService {
  title: string;
  image: string;
  description: string;
}

export const Training = () => {
  const { t } = useTranslation();

  const services: IService[] = [
    {
      title: 'training.dogs.title',
      image: dogsImage,
      description: 'training.dogs.description',
    },
    {
      title: 'training.puppies.title',
      image: puppiesImage,
      description: 'training.puppies.description',
    },
    {
      title: 'training.aggressive.title',
      image: aggressiveImage,
      description: 'training.aggressive.description',
    },
    {
      title: 'training.work.title',
      image: workImage,
      description: 'training.work.description',
    },
    {
      title: 'training.tutor.title',
      image: tutorImage,
      description: 'training.tutor.description',
    },
  ];

  return (
    <>
      <section id="training" aria-labelledby="training-title" className={styles.trainingSection}>
        <div className="section-shell">
          <h2 id="training-title" className="mb-10">{t('menu.services')}</h2>
          <div className="space-y-12">
            {services.map((service) => (
              <article key={service.title} className="service-card grid items-start gap-6 md:grid-cols-[1fr_2fr] md:gap-10">
                <img src={service.image} alt={t(service.title)} loading="lazy" className="brand-image w-full" />
                <div className="min-w-0">
                  <h3 className="mb-6">{t(service.title)}</h3>
                  <div className="reading-copy space-y-5">
                    {t(service.description).split('\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </div>
                  <a href="#contact" className="text-link mt-6">{t('menu.contact')} <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className={styles.trainingContainer} aria-hidden="true"><div className={styles.trainingWave} /></div>
    </>
  );
};
