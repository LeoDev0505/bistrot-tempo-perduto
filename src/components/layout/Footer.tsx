import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_DETAILS, NAV_LINKS, RESTAURANT } from '@/lib/constants';
import { OpeningHours } from '@/components/ui/OpeningHours';
import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();
  const { legalName, vatNumber, registeredOffice, registration } = BUSINESS_DETAILS;

  return (
    <footer className="bg-espresso-950 border-t border-cream/5 grain-overlay">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl text-cream">Il Bistrot</h3>
            <p className="font-serif text-sm tracking-[0.3em] uppercase text-amber-gold/80 mt-1">
              del Tempo Perduto
            </p>
            <p className="mt-6 text-sm leading-relaxed text-cream/50 max-w-xs">
              {t('footer.description')}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-amber-gold/90 mb-6">
              {t('footer.explore')}
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="link-underline text-sm text-cream/70 hover:text-cream transition-colors"
                  >
                    {/* Riutilizziamo le traduzioni della Navbar! */}
                    {t(`navbar.links.${link.to.replace('/', '') || 'home'}`, link.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/reservations"
                  className="link-underline text-sm text-cream/70 hover:text-cream transition-colors"
                >
                  {t('footer.reservations')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-amber-gold/90 mb-6">
              {t('footer.hours')}
            </h4>
            {/* Se OpeningHours ha testi da tradurre, dovremo farlo nel suo componente! */}
            <OpeningHours />
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-amber-gold/90 mb-6">
              {t('footer.contacts')}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-amber-gold/60 shrink-0" />
                <span className="text-sm text-cream/70 leading-relaxed">
                  {RESTAURANT.address.street}
                  <br />
                  {RESTAURANT.address.postalCode} {RESTAURANT.address.city},{' '}
                  {RESTAURANT.address.region}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-amber-gold/60 shrink-0" />
                <a
                  href={RESTAURANT.phoneHref}
                  className="text-sm text-cream/70 hover:text-cream transition-colors"
                >
                  {RESTAURANT.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-amber-gold/60 shrink-0" />
                <a
                  href={RESTAURANT.emailHref}
                  className="text-sm text-cream/70 hover:text-cream transition-colors break-all"
                >
                  {RESTAURANT.email}
                </a>
              </li>
            </ul>

            {/* Social */}
            <div className="mt-10 flex flex-wrap justify-center gap-y-4 gap-x-[clamp(0.25rem,calc(50vw_-_9.75rem),1.5rem)] md:justify-start md:gap-x-6">
              {RESTAURANT.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-xs uppercase tracking-[0.2em] text-cream/60 hover:text-amber-gold transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-cream/5 pt-9 text-center md:pt-12">
          <div className="mx-auto max-w-3xl">
            <p className="text-balance font-serif text-2xl leading-tight text-cream md:text-3xl">
              {legalName}
            </p>
            <p className="mt-3 text-balance text-sm leading-relaxed text-cream/80">
              {registeredOffice}
            </p>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm leading-relaxed text-cream/80">
              <span>{t('footer.vat', { value: vatNumber })}</span>
              <span aria-hidden="true" className="text-amber-light/70">·</span>
              <span>{registration}</span>
            </p>
            <Link
              to="/privacy"
              className="mt-4 inline-block rounded-sm px-1 py-2 text-sm text-amber-light underline decoration-amber-gold/60 underline-offset-4 hover:text-cream focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-amber-gold"
            >
              {t('footer.privacy')}
            </Link>
          </div>
          <div className="mx-auto mt-6 max-w-2xl border-t border-amber-gold/20 pt-7 md:mt-8 md:pt-8">
            <a
              href="https://www.instagram.com/leo__lunardi/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('footer.creditLink')}
              className="group inline-flex max-w-full items-center gap-3 rounded-sm text-left text-cream/90 hover:text-cream focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-amber-gold md:gap-4"
            >
              <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-sm border border-amber-gold/50 font-serif text-2xl leading-none text-amber-light group-hover:border-amber-light md:h-14 md:w-14 md:text-3xl">
                2L
              </span>
              <span>
                <span className="block text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-cream/75">{t('footer.credit')}</span>
                <span className="block font-serif text-2xl font-medium leading-tight md:text-[1.75rem]">Leonardo Lunardi</span>
              </span>
              <Instagram aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-amber-light/85" />
            </a>
            <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs leading-relaxed text-cream/65">
              <span>{t('footer.location')}</span>
              <span>© {new Date().getFullYear()} {RESTAURANT.name}. {t('footer.rights')}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
