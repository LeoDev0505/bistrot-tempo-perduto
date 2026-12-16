const contactEmail = 'altamareadivanessa@gmail.com';

export const RESTAURANT = {
  name: 'Il Bistrot del Tempo Perduto',
  phone: '+39 389 902 4014',
  phoneHref: 'tel:+393899024014',
  email: contactEmail,
  emailHref: `mailto:${contactEmail}`,
  address: {
    street: 'Calata G.B. Cuneo, angolo Piazza Nino Bixio, 2a',
    city: 'Imperia',
    region: 'Liguria',
    postalCode: '18100',
    country: 'Italia',
  },
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/il_bistrot_del_tempoperduto/' },
    { label: 'Facebook', href: 'https://www.facebook.com/ilbistrotdeltempoperduto/?locale=it_IT' },
    { label: 'Tripadvisor', href: 'https://www.tripadvisor.it/Restaurant_Review-g194781-d13392039-Reviews-Il_Bistrot_Del_Tempo_Perduto-Imperia_Italian_Riviera_Liguria.html' },
  ],
  mapEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2879.3900249539343!2d8.037149!3d43.886026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d26ce37beea121%3A0x6b107b30932bc6e7!2sPiazza%20Nino%20Bixio%2C%2018100%20Imperia%20IM!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Piazza+Nino+Bixio+1+Imperia',
  mapDirectionsLink:
    'https://www.google.com/maps/dir/?api=1&destination=Piazza+Nino+Bixio+1+Imperia',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'La Casa', to: '/about' },
  { label: 'Menù', to: '/menu' },
  { label: 'Cantina', to: '/wine' },
  { label: 'Contatti', to: '/contact' },
];

export const BUSINESS_DETAILS = {
  legalName: 'Il Bistrot Del Tempo Perduto Di Crommar Vanessa Ghislaine',
  controller: 'Vanessa Ghislaine Crommar',
  vatNumber: '01771390083',
  registeredOffice: `${RESTAURANT.address.street} – ${RESTAURANT.address.postalCode} ${RESTAURANT.address.city} (IM)`,
  registration: 'REA IM-234285',
};

export const IMAGE = {
  heroMain: '/images/unsplash-sala-2400.avif',
  // The original URLs are unavailable. Keep the existing SmartImage gradient.
  dishSeafood: null,
  atmosphereCandle: null,
  wineCellar: '/images/winepage.jpg',
  wineGlasses: '/images/unsplash-sala-1200.avif',
};
