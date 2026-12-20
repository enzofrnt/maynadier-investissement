export const CONTACT = {
  name: 'Théo Maynadier',
  /** Avec des espaces insécables, pour ne jamais être coupé en fin de ligne. */
  phone: '06 75 89 26 91',
  phoneUrl: 'tel:+33675892691',
  email: 'theo@maynadier.fr',
  emailUrl: 'mailto:theo@maynadier.fr',
  bookingUrl: 'https://calendly.com/theo-maynadier-cgp/60min',
  linkedinUrl: 'https://www.linkedin.com/in/theo-maynadier-a19251150/',
  linkedinPostsUrl: 'https://www.linkedin.com/in/theo-maynadier-a19251150/recent-activity/all/',
  cardUrl: '/contact/theo-maynadier.vcf',
} as const;

export const FINZZACT = {
  url: 'https://www.finzzle-groupe.com/finzzact-philanthropie/',
  image:
    'https://www.finzzle-groupe.com/wp-content/uploads/2023/10/Learn-More-2000-x-1124-px-1.png',
  alt: 'FinzzAct, le programme d’actions solidaires de Finzzle groupe : des mains d’enfants autour d’un globe couvert de feuilles',
} as const;

export const PATHS = {
  home: '/',
  solutions: '/ingenierie-patrimoniale',
  news: '/a-la-page',
  simulators: '/simulateurs',
  access: '/vos-acces',
  recommend: '/recommander',
  legal: '/mentions-legales',
} as const;

/** Les pages du menu et du pied de page, dans l'ordre. */
export const NAVIGATION = [
  { to: PATHS.home, label: 'Accueil' },
  { to: PATHS.solutions, label: 'Ingénierie patrimoniale' },
  { to: PATHS.news, label: 'À la page' },
  { to: PATHS.simulators, label: 'Simulateurs' },
  { to: PATHS.access, label: 'Vos accès' },
  { to: PATHS.recommend, label: 'Recommander' },
] as const;
