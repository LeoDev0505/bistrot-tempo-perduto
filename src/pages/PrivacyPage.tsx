import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BUSINESS_DETAILS, RESTAURANT } from '@/lib/constants';

const sections = ['controller', 'hosting', 'contact', 'maps', 'cookies', 'details', 'rights'] as const;

export default function PrivacyPage() {
  const { t } = useTranslation();
  const title = t('privacy.title');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} — ${RESTAURANT.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <article className="mx-auto max-w-3xl px-6 pb-20 pt-36 md:px-10 md:pb-28 md:pt-44">
      <h1 className="font-serif text-5xl leading-tight text-cream md:text-6xl">{title}</h1>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section}>
            <h2 className="font-serif text-2xl text-amber-light">
              {t(`privacy.${section}.heading`)}
            </h2>
            <p className="mt-2 leading-relaxed text-cream/80">
              {t(`privacy.${section}.body`, BUSINESS_DETAILS)}
            </p>
            {section === 'controller' && (
              <a className="mt-2 inline-block break-all text-sm text-amber-light underline" href={RESTAURANT.emailHref}>
                {RESTAURANT.email}
              </a>
            )}
            {section === 'hosting' && (
              <a className="mt-2 inline-block text-sm text-amber-light underline" href="https://www.netlify.com/pdf/netlify-dpa.pdf">
                {t('privacy.netlifyLink')}
              </a>
            )}
            {section === 'contact' && (
              <a className="mt-2 inline-block text-sm text-amber-light underline" href="https://www.whatsapp.com/legal/privacy-policy-eea">
                {t('privacy.whatsappLink')}
              </a>
            )}
            {section === 'maps' && (
              <a className="mt-2 inline-block text-sm text-amber-light underline" href="https://policies.google.com/privacy">
                {t('privacy.googleLink')}
              </a>
            )}
            {section === 'rights' && (
              <a className="mt-2 inline-block text-sm text-amber-light underline" href="https://www.garanteprivacy.it/">
                {t('privacy.authorityLink')}
              </a>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
