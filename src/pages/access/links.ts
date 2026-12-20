export interface AccessLink {
  name: string;
  description: string;
  url: string;
  /** Faux : le lien reste ici, mais n'apparaît pas sur le site. */
  visible: boolean;
  /** Une image de public/logos-partenaires. Sans logo, le nom s'affiche à la place. */
  logo?: string;
  /** Vrai pour un logo blanc, à poser sur un fond sombre. */
  darkLogo?: boolean;
}

/**
 * Les liens masqués viennent du site d'un confrère.
 * À activer seulement si les clients du cabinet ont ces contrats.
 */
export const CONTRACT_GROUPS: { title: string; links: AccessLink[] }[] = [
  {
    title: 'Épargne et assurance-vie',
    links: [
      {
        name: 'Apicil',
        logo: '/logos-partenaires/apicil.png',
        description: 'Assurance-vie et retraite',
        url: 'https://front-cristalliance.avepargne.fr/connexion#/',
        visible: true,
      },
      {
        name: 'Suravenir',
        logo: '/logos-partenaires/suravenir.png',
        description: 'Assurance-vie et retraite',
        url: 'https://espaceclient.suravenir.fr/',
        visible: true,
      },
      {
        name: 'Swiss Life',
        logo: '/logos-partenaires/swisslife.png',
        description: 'Assurance et épargne',
        url: 'https://myswisslife.fr/connection/login',
        visible: true,
      },
      {
        name: 'Oddo BHF',
        logo: '/logos-partenaires/oddo.png',
        description: 'Espace Omnium',
        url: 'https://partenaires-omnium.oddo-bhf.com/',
        visible: true,
      },
      {
        name: 'Amundi',
        logo: '/logos-partenaires/amundi.png',
        darkLogo: true,
        description: 'Épargne salariale et titres',
        url: 'https://epargnant.amundi-tc.com/#/connexion',
        visible: true,
      },
      {
        name: 'Inter Invest',
        description: 'Espace investisseur',
        url: 'https://connexion.inter-invest.fr/',
        visible: false,
      },
    ],
  },
  {
    title: 'SCPI',
    links: [
      {
        name: 'Atland Voisin',
        description: 'Espace associé',
        url: 'https://extranet.atland-voisin.com/login',
        visible: false,
      },
      {
        name: 'Alderan',
        description: 'Espace associé',
        url: 'https://falcon.alderan.fr/login',
        visible: false,
      },
      {
        name: 'Norma Capital',
        description: 'Espace associé',
        url: 'https://monespace.normacapital.fr/login',
        visible: false,
      },
      {
        name: 'Corum',
        description: 'Espace associé',
        url: 'https://www.corum.fr/connexion',
        visible: false,
      },
      {
        name: 'Praemia REIM',
        description: 'Espace associé',
        url: 'https://www.praemiareim.fr/fr/login',
        visible: false,
      },
    ],
  },
];

export const OFFICIAL_LINKS: AccessLink[] = [
  {
    name: 'Impôts',
    description: 'Déclarer, payer, retrouver un avis',
    url: 'https://www.impots.gouv.fr',
    visible: true,
  },
  {
    name: 'Info Retraite',
    description: 'Relevé de carrière et estimation',
    url: 'https://www.info-retraite.fr',
    visible: true,
  },
  {
    name: 'Service Public',
    description: 'Vos droits et vos démarches',
    url: 'https://www.service-public.gouv.fr',
    visible: true,
  },
  {
    name: 'Notaires de France',
    description: 'Trouver un notaire',
    url: 'https://www.notaires.fr/fr',
    visible: true,
  },
  {
    name: 'ORIAS',
    description: 'Vérifier l’inscription d’un conseiller',
    url: 'https://www.orias.fr',
    visible: true,
  },
  {
    name: 'ABE Info Service',
    description: 'Repérer une arnaque financière',
    url: 'https://www.abe-infoservice.fr/',
    visible: true,
  },
];
