import { useTranslation } from 'react-i18next';
import styles from './Contact.module.scss';

export const Contact = () => {
  const { t } = useTranslation();
  const contacts = [
    { name: 'WhatsApp', icon: 'pi-whatsapp', href: `https://wa.me/${t('contact.whatsAppNumber')}?text=${encodeURI(t('contact.whatsAppMessage'))}` },
    { name: 'Instagram', icon: 'pi-instagram', href: t('contact.instagramUrl') },
    { name: 'Facebook', icon: 'pi-facebook', href: t('contact.facebookUrl') },
  ];
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className={styles.contactSection}>
        <div className="section-shell">
          <h2 id="contact-title" className="mb-6">{t('contact.title')}</h2>
          <div className="action-group">
            {contacts.map((contact) => (
              <a key={contact.name} href={contact.href} target="_blank" rel="noopener noreferrer" className={`action-link ${styles.contactLink}`}>
                <i aria-hidden="true" className={`pi ${contact.icon}`} />
                <span>{contact.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <footer className={`flex flex-col items-center justify-center pb-10 ${styles.contactCopyRightSection}`}>
        <p className="relative px-5 text-center mb-8">{t('contact.copyRightText', { year: new Date().getFullYear() })}</p>
        <p className="relative px-5 text-center">Powered by{' '}<a href="http://diei.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline">DIEI</a></p>
      </footer>
    </>
  );
};
