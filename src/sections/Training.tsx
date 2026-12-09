import styles from './Training.module.scss';
import { ServiceDescription } from '../components/ServiceDescription';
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
    <section id="training" aria-labelledby="training-title" className={styles.trainingSection}>
      <div className="section-shell">
        <h2 id="training-title" className="mb-10">{t('menu.services')}</h2>
        <div className="space-y-8">
          {services.map((service, index) => (
            <article key={service.title} className="service-card">
              <span className="program-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mb-6">{t(service.title)}</h3>
              <img src={service.image} alt={t(service.title)} loading="lazy" className="program-image" />
              <div className="min-w-0">
                <ServiceDescription text={t(service.description)} />
                <a href="#contact" className="action-link mt-6">{t('menu.contact')}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
