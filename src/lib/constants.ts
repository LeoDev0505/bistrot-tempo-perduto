const contactEmail = 'altamareadivanessa@gmail.com';
const mapDestination = encodeURIComponent(
  'Il Bistrot del Tempo Perduto, Calata G.B. Cuneo, angolo Piazza Nino Bixio, 2a, 18100 Imperia',
);
const mapPlaceId = 'ChIJaZ3RVTls0hIR8Mpe-FMTvy8';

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
  mapEmbedSrc: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s3440489891704523504',
  mapLink: `https://www.google.com/maps/search/?api=1&query=${mapDestination}&query_place_id=${mapPlaceId}`,
  mapDirectionsLink: `https://www.google.com/maps/dir/?api=1&destination=${mapDestination}&destination_place_id=${mapPlaceId}`,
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
