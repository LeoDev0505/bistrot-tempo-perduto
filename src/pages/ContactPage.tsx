import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { OpeningHours } from '@/components/ui/OpeningHours';
import { ButtonLink } from '@/components/ui/Button';
import { RESTAURANT } from '@/lib/constants';
import { useTranslation } from 'react-i18next';

export default function ContactPage() {
  const { t } = useTranslation();
  const [mapEnabled, setMapEnabled] = useState(false);

  return (
    <>
      <PageHero
        eyebrow={t('contactPage.heroEyebrow')}
        title={t('contactPage.heroTitle')}
        image="/images/trovaci.jpg"
      >
        <p className="mt-6 max-w-xl text-cream/60 leading-relaxed">
          {t('contactPage.heroDescription')}
        </p>
      </PageHero>

      <section className="relative py-20 md:py-32 bg-espresso-950 grain-overlay">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Info column */}
            <div className="lg:col-span-5">
              <SectionLabel label={t('contactPage.whereLabel')} />
              <Reveal delay={0.1}>
                <h2 className="mt-8 font-serif text-3xl md:text-4xl lg:text-5xl text-cream leading-[1.1] mb-10">
                  {t('contactPage.restaurantName')}
                </h2>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="space-y-8">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 mt-1 text-amber-gold/70 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-amber-gold/70 mb-2">
                        {t('contactPage.addressLabel')}
                      </p>
                      <p className="text-cream/80 leading-relaxed">
                        {RESTAURANT.address.street}
                        <br />
                        {RESTAURANT.address.postalCode} {RESTAURANT.address.city},{' '}
                        {RESTAURANT.address.region}
                        <br />
                        {RESTAURANT.address.country}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 mt-1 text-amber-gold/70 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-amber-gold/70 mb-2">
                        {t('contactPage.phoneLabel')}
                      </p>
                      <a
                        href={RESTAURANT.phoneHref}
                        className="text-cream/80 hover:text-amber-gold transition-colors"
                      >
                        {RESTAURANT.phone}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 mt-1 text-amber-gold/70 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-amber-gold/70 mb-2">
                        {t('contactPage.emailLabel')}
                      </p>
                      <a
                        href={RESTAURANT.emailHref}
                        className="text-cream/80 hover:text-amber-gold transition-colors break-all"
                      >
                        {RESTAURANT.email}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 mt-1 text-amber-gold/70 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-amber-gold/70 mb-2">
                        {t('contactPage.hoursLabel')}
                      </p>
                      <OpeningHours compact />
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-10">
                  <ButtonLink to="/reservations" variant="solid" withArrow>
                    {t('contactPage.bookBtn')}
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            {/* Map column */}
            <div className="lg:col-span-7">
              <Reveal y={40}>
                <div className={`relative h-[400px] md:h-[500px] lg:h-full lg:min-h-[600px] overflow-hidden border border-cream/10 bg-charcoal-dark ${mapEnabled ? 'max-md:flex max-md:flex-col max-md:bg-espresso-950' : ''}`}>
                  {mapEnabled && (
                    <div className="absolute inset-0 max-md:relative max-md:flex-1">
                      <iframe
                        title={t('contactPage.mapTitle')}
                        src={RESTAURANT.mapEmbedSrc}
                        className="absolute top-0 left-0 w-full h-full"
                        style={{ border: 0, filter: 'grayscale(0.4) contrast(0.95) brightness(0.85)' }}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                      <div className="pointer-events-none absolute inset-0 bg-espresso-950/20" />
                    </div>
                  )}
                  <div className={mapEnabled
                    ? 'max-md:order-first max-md:flex max-md:justify-center md:absolute md:top-4 md:right-4'
                    : 'absolute inset-x-0 top-0 bottom-28 flex flex-col items-center justify-center gap-5 px-6 text-center'}
                  >
                    {!mapEnabled && (
                      <p id="map-notice" className="max-w-sm text-sm leading-relaxed text-cream/80">
                        {t('contactPage.mapNotice')}
                      </p>
                    )}
                    <button
                      type="button"
                      aria-describedby={mapEnabled ? undefined : 'map-notice'}
                      onClick={() => setMapEnabled(enabled => !enabled)}
                      className={`border border-amber-gold/50 bg-espresso-950 px-4 py-2 text-xs uppercase tracking-[0.2em] text-amber-gold hover:bg-amber-gold hover:text-espresso-950 transition-colors ${mapEnabled ? 'max-md:min-h-11 max-md:border-transparent max-md:px-3 max-md:text-[10px] max-md:tracking-[0.16em] max-md:hover:bg-amber-gold/10 max-md:hover:text-amber-gold' : ''}`}
                    >
                      {t(mapEnabled ? 'contactPage.mapDisable' : 'contactPage.mapEnable')}
                    </button>
                  </div>

                  {/* Directions + Open in map buttons */}
                  <div className={`absolute bottom-4 right-4 flex flex-col sm:flex-row gap-2 ${mapEnabled ? 'max-md:static max-md:grid max-md:grid-cols-2 max-md:p-2' : ''}`}>
                    <a
                      href={RESTAURANT.mapDirectionsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 bg-amber-gold text-espresso-950 px-4 py-2 text-xs uppercase tracking-[0.2em] hover:bg-amber-light transition-all duration-500 ${mapEnabled ? 'max-md:min-h-11 max-md:justify-center max-md:px-2 max-md:text-center max-md:text-[10px] max-md:leading-tight max-md:tracking-[0.12em]' : ''}`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      {t('contactPage.directionsBtn')}
                    </a>
                    <a
                      href={RESTAURANT.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 bg-espresso-950/80 backdrop-blur-sm border border-amber-gold/30 px-4 py-2 text-xs uppercase tracking-[0.2em] text-amber-gold hover:bg-amber-gold hover:text-espresso-950 transition-all duration-500 ${mapEnabled ? 'max-md:min-h-11 max-md:justify-center max-md:px-2 max-md:text-center max-md:text-[10px] max-md:leading-tight max-md:tracking-[0.12em]' : ''}`}
                    >
                      {t('contactPage.openMapBtn')}
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Social row */}
      <section className="relative py-16 md:py-20 bg-charcoal-dark grain-overlay border-t border-cream/5">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <Reveal>
              <p className="font-serif text-2xl md:text-3xl text-cream italic">
                {t('contactPage.socialTitle')}
              </p>
            </Reveal>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap justify-center gap-y-4 gap-x-[clamp(0.25rem,calc(50vw_-_9.75rem),2rem)]"
            >
              {RESTAURANT.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-xs uppercase tracking-[0.2em] text-cream/70 hover:text-amber-gold transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
