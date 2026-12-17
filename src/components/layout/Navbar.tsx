import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';
import { useScrolled } from '@/hooks/useScrolled';
import { useTranslation } from 'react-i18next';

const menuEase = [0.4, 0, 0.2, 1] as const;

const drawerVariants: Variants = {
  enter: {
    opacity: 0,
    transition: { duration: 0.5, ease: menuEase, type: 'tween' },
  },
  closed: {
    opacity: 0,
    transition: { duration: 0.5, ease: menuEase, type: 'tween' },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.5, ease: menuEase, type: 'tween' },
  },
};

const drawerContentVariants: Variants = {
  enter: {
    y: 4,
    transition: { duration: 0.55, ease: menuEase, type: 'tween' },
  },
  closed: {
    y: 0,
    transition: { duration: 0.5, ease: menuEase, type: 'tween' },
  },
  open: {
    y: 0,
    transition: { duration: 0.55, ease: menuEase, type: 'tween' },
  },
};

const menuTextVariants: Variants = {
  enter: {
    opacity: 0,
    x: 1,
    transition: { duration: 0.5, ease: menuEase, type: 'tween' },
  },
  closed: {
    opacity: 0,
    x: 0,
    transition: { duration: 0.5, ease: menuEase, type: 'tween' },
  },
  open: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.06 + index * 0.04,
      duration: 0.68,
      ease: menuEase,
      type: 'tween',
    },
  }),
};

export function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(false);
  const resetScrollOnUnlock = useRef(false);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobileNavigation = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  const { t, i18n } = useTranslation();
  const solid = scrolled || !isHome || open;

  useLayoutEffect(() => {
    if (!scrollLocked) return;

    const root = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const previousRootOverflow = root.style.overflow;
    const previousRootOverflowX = root.style.overflowX;
    const previousRootOverflowY = root.style.overflowY;
    const previousRootOverscroll = root.style.overscrollBehavior;
    const previousScrollBehavior = root.style.scrollBehavior;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    root.style.overflowX = 'hidden';
    root.style.overflowY = 'scroll';
    root.style.overscrollBehavior = 'none';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';

    return () => {
      root.style.overflow = previousRootOverflow;
      root.style.overflowX = previousRootOverflowX;
      root.style.overflowY = previousRootOverflowY;
      root.style.overscrollBehavior = previousRootOverscroll;
      root.style.scrollBehavior = 'auto';
      Object.assign(body.style, previousBodyStyles);
      window.scrollTo(0, resetScrollOnUnlock.current ? 0 : scrollY);
      resetScrollOnUnlock.current = false;
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, [scrollLocked]);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia('(min-width: 1024px)');
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }

    closeOnDesktop();
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleMenuKey(event: KeyboardEvent) {
      const toggle = mobileToggle.current;
      const menu = mobileNavigation.current;
      if (!toggle?.getClientRects().length || !menu) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        toggle.focus();
      }

      if (event.key === 'Tab') {
        const items = [toggle, ...menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
        const current = items.findIndex((item) => item === document.activeElement);
        if (event.shiftKey ? current <= 0 : current === -1 || current === items.length - 1) {
          event.preventDefault();
          (event.shiftKey ? items[items.length - 1] : toggle).focus();
        }
      }
    }

    document.addEventListener('keydown', handleMenuKey);
    return () => document.removeEventListener('keydown', handleMenuKey);
  }, [open]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const handleMobileLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.currentTarget.pathname !== location.pathname &&
      event.button === 0 &&
      !event.metaKey && !event.altKey && !event.ctrlKey && !event.shiftKey
    ) {
      resetScrollOnUnlock.current = true;
    }
    setOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all ${
          scrollLocked ? 'duration-500 lg:duration-700' : 'duration-700'
        } ${
          solid
            ? 'bg-espresso-950/85 backdrop-blur-xl border-b border-cream/5'
            : 'bg-transparent'
        }`}
      >
        <nav aria-label={t('navbar.navigationLabel')} className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
          {/* Aggiunto "relative" al contenitore padre */}
          <div className="relative flex h-20 md:h-24 items-center justify-between gap-4">
            
            {/* Blocco 1: Logo (Aggiunto z-10 per tenerlo sopra) */}
            <Link
              to="/"
              className="group flex flex-col leading-none shrink-0 z-10"
              onClick={() => setOpen(false)}
            >
              <span className="font-serif text-xl md:text-2xl text-cream tracking-wide transition-colors duration-500 group-hover:text-amber-gold">
                Il Bistrot
              </span>
              <span className="font-serif text-[0.65rem] md:text-xs tracking-[0.3em] uppercase text-amber-gold/80 mt-1">
                del Tempo Perduto
              </span>
            </Link>

            {/* Blocco 2: Desktop nav (POSIZIONAMENTO ASSOLUTO AL CENTRO MATEMATICO) */}
            <ul className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-3 xl:gap-10 w-max">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `link-underline text-xs uppercase tracking-[0.2em] font-sans transition-colors duration-500 whitespace-nowrap ${
                        isActive
                          ? 'text-amber-gold'
                          : 'text-cream/80 hover:text-cream'
                      }`
                    }
                  >
                    {t(`navbar.links.${link.to.replace('/', '') || 'home'}`, link.label)}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Blocco 3: CTA + Lingue (Aggiunto z-10 per tenerlo sopra) */}
            <div className="flex items-center justify-end gap-3 xl:gap-6 shrink-0 z-10">
              
              <div className="hidden lg:flex gap-2 text-xs uppercase tracking-[0.2em] font-sans text-cream/50">
                <button onClick={() => changeLanguage('it')} className={i18n.language === 'it' ? 'text-amber-gold' : 'hover:text-cream transition-colors'}>IT</button>
                <span>|</span>
                <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'text-amber-gold' : 'hover:text-cream transition-colors'}>EN</button>
                <span>|</span>
                <button onClick={() => changeLanguage('fr')} className={i18n.language === 'fr' ? 'text-amber-gold' : 'hover:text-cream transition-colors'}>FR</button>
              </div>

              <Link
                to="/reservations"
                className="hidden lg:inline-flex items-center justify-center px-5 xl:px-6 py-3 text-xs uppercase tracking-[0.2em] font-sans border border-amber-gold/60 text-amber-gold hover:bg-amber-gold hover:text-espresso-950 transition-all duration-500 whitespace-nowrap"
              >
                {t('navbar.book')}
              </Link>

              <motion.button
                ref={mobileToggle}
                aria-label={t(open ? 'navbar.closeMenu' : 'navbar.openMenu')}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                className="lg:hidden text-cream p-2"
                onClick={() => {
                  if (open) {
                    setOpen(false);
                    return;
                  }
                  setScrollLocked(true);
                  setOpen(true);
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={open ? 'close' : 'open'}
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1], type: 'tween' }}
                    className="block"
                  >
                    {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer (Invariato) */}
      <AnimatePresence onExitComplete={() => {
        if (!open) setScrollLocked(false);
      }}>
        {open && (
          <motion.div
            ref={mobileNavigation}
            initial="enter"
            animate="open"
            exit="closed"
            variants={drawerVariants}
            className="mobile-menu-viewport no-scrollbar fixed inset-x-0 top-0 z-40 touch-pan-y overflow-x-hidden overflow-y-auto overscroll-none border-t-[5rem] border-espresso-950 bg-espresso-950 md:border-t-[6rem] lg:hidden"
            id="mobile-navigation"
          >
            <motion.div
              variants={drawerContentVariants}
              className="flex min-h-full flex-col items-center pb-6"
            >
              <nav
                aria-label={t('navbar.mobileNavigationLabel')}
                className="mt-12 flex flex-col items-center gap-8"
              >
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.to}
                    custom={i}
                    variants={menuTextVariants}
                  >
                    <NavLink
                      to={link.to}
                      onClick={handleMobileLinkClick}
                      className={({ isActive }) =>
                        `font-serif text-3xl transition-colors duration-500 ${
                          isActive ? 'text-amber-gold' : 'text-cream hover:text-amber-gold'
                        }`
                      }
                    >
                      {t(`navbar.links.${link.to.replace('/', '') || 'home'}`, link.label)}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              
              <motion.div
                custom={NAV_LINKS.length}
                variants={menuTextVariants}
                className="mt-12 flex flex-col items-center gap-6"
              >
                <Link
                  to="/reservations"
                  onClick={handleMobileLinkClick}
                  className="inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-[0.2em] border border-amber-gold text-amber-gold hover:bg-amber-gold hover:text-espresso-950 transition-all duration-500"
                >
                  {t('navbar.bookTable')}
                </Link>

                <div className="flex gap-4 text-sm uppercase tracking-[0.2em] font-sans text-cream/50 mt-4">
                  <button onClick={() => changeLanguage('it')} className={i18n.language === 'it' ? 'text-amber-gold' : 'hover:text-cream transition-colors'}>IT</button>
                  <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'text-amber-gold' : 'hover:text-cream transition-colors'}>EN</button>
                  <button onClick={() => changeLanguage('fr')} className={i18n.language === 'fr' ? 'text-amber-gold' : 'hover:text-cream transition-colors'}>FR</button>
                </div>
              </motion.div>

              <motion.p
                custom={NAV_LINKS.length + 1}
                variants={menuTextVariants}
                className="mt-8 text-xs tracking-[0.2em] uppercase text-cream/40 text-center px-6"
              >
                {t('navbar.tagline')}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
