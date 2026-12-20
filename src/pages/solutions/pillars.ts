export type PillarId = 'immobilier' | 'placements' | 'fiscalite' | 'succession' | 'entreprise';

/** Une solution, présentée avec son utilité, son public et son risque. */
export interface Solution {
  name: string;
  /** À quoi ça sert */
  purpose: string;
  /** Pour vous si */
  audience: string;
  /** À savoir avant */
  warning: string;
}

export interface Pillar {
  id: PillarId;
  name: string;
  title: string;
  solutions: Solution[];
  /** Le simulateur qui va avec, s'il existe. */
  tool?: { label: string; to: string };
}

export const PILLARS: readonly Pillar[] = [
  {
    id: 'immobilier',
    name: 'Immobilier',
    title: 'Se loger, louer, ou investir à plusieurs',
    solutions: [
      {
        name: 'Immobilier locatif',
        purpose:
          'Acheter un logement, le plus souvent à crédit, et le louer. Les loyers aident à rembourser.',
        audience: 'Vous pouvez emprunter et vous voulez un bien concret, sur plus de dix ans.',
        warning:
          'Impayés, travaux, logement vide : les loyers ne sont jamais certains. Il faut aussi du temps pour gérer et pour revendre.',
      },
      {
        name: 'Location meublée',
        purpose:
          'Louer avec les meubles. Au régime réel, une partie du prix du bien vient en déduction des loyers imposables.',
        audience:
          'Vous visez des revenus complémentaires et acceptez une comptabilité plus suivie.',
        warning:
          'Loyers impayés, logement vide, travaux : rien n’est garanti. Depuis 2025, les amortissements déduits augmentent la plus-value imposable à la revente, sauf exceptions.',
      },
      {
        name: 'SCPI',
        purpose: 'Détenir des parts d’immeubles gérés par une société spécialisée.',
        audience: 'Vous cherchez des revenus complémentaires, sans gérer de locataires.',
        warning: 'Ni le capital ni les revenus ne sont garantis. La revente peut prendre du temps.',
      },
      {
        name: 'Crédit immobilier',
        purpose:
          'Acheter avec l’argent de la banque, et garder une partie de votre épargne disponible.',
        audience: 'Vos revenus sont réguliers et vous avez un projet d’achat précis.',
        warning:
          'Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.',
      },
    ],
    tool: { label: 'Calculer une mensualité', to: '/simulateurs#credit' },
  },
  {
    id: 'placements',
    name: 'Placements',
    title: 'Donner un rôle à chaque somme',
    solutions: [
      {
        name: 'Assurance-vie',
        purpose: 'Mettre de l’argent de côté pour plusieurs projets, et préparer sa transmission.',
        audience:
          'Vous avez un projet à moyen ou long terme et voulez pouvoir retirer votre argent.',
        warning:
          'Les supports en unités de compte peuvent perdre de la valeur. La fiscalité dépend de la durée et des montants.',
      },
      {
        name: 'PEA et compte-titres',
        purpose:
          'Investir en actions et en fonds. Le PEA offre un cadre fiscal propre, surtout pour les actions européennes.',
        audience:
          'Vous avez du temps devant vous et supportez de voir la valeur baisser par moments.',
        warning:
          'La perte peut être importante. Un retrait trop tôt sur un PEA peut entraîner sa fermeture.',
      },
      {
        name: 'Produits structurés',
        purpose:
          'Un placement dont le gain dépend d’une règle fixée au départ, liée par exemple à un indice boursier.',
        audience: 'Vous voulez connaître les scénarios à l’avance et pouvez attendre l’échéance.',
        warning:
          'Le capital peut être perdu, en partie ou en totalité. Le remboursement dépend aussi de la solidité de la banque émettrice.',
      },
      {
        name: 'Capital-investissement',
        purpose:
          'Financer des entreprises qui ne sont pas cotées en Bourse. On parle aussi de « private equity ».',
        audience: 'Vous avez déjà une épargne solide et cette somme ne vous manquera pas.',
        warning: 'L’argent est souvent bloqué huit à dix ans, et la perte peut être totale.',
      },
    ],
    tool: { label: 'Estimer une épargne régulière', to: '/simulateurs#epargne' },
  },
  {
    id: 'fiscalite',
    name: 'Fiscalité',
    title: 'L’impôt se regarde à la fin, pas au début',
    solutions: [
      {
        name: 'Plan d’épargne retraite (PER)',
        purpose:
          'Se constituer un complément de retraite, avec des versements qui peuvent être déduits de vos revenus.',
        audience: 'Vous payez un impôt significatif et votre retraite est encore loin.',
        warning:
          'L’argent est bloqué jusqu’à la retraite, sauf cas prévus par la loi. Les sorties sont imposées.',
      },
      {
        name: 'Déficit foncier',
        purpose:
          'Rénover un logement loué vide. Certains travaux réduisent les loyers imposables, puis vos autres revenus dans une limite.',
        audience: 'Vous avez des revenus locatifs et un bien à rénover.',
        warning:
          'Tous les travaux ne comptent pas, et il faut garder le bien en location plusieurs années. Un chantier peut coûter plus que prévu.',
      },
      {
        name: 'FIP et FCPI',
        purpose:
          'Placer dans des fonds de PME. Selon la loi en vigueur, certains ouvrent droit à une réduction d’impôt.',
        audience: 'Vous acceptez le risque des petites entreprises, même sans l’avantage fiscal.',
        warning:
          'L’argent est bloqué plusieurs années et la perte peut dépasser l’impôt économisé.',
      },
      {
        name: 'Girardin industriel',
        purpose:
          'Financer du matériel pour des entreprises d’outre-mer, en échange d’une réduction d’impôt.',
        audience:
          'Votre impôt est élevé et stable, et vous comprenez que la somme versée n’est pas rendue.',
        warning:
          'Si l’opération ne respecte pas ses conditions, l’avantage peut être repris par l’administration.',
      },
    ],
    tool: { label: 'Trouver votre tranche d’imposition', to: '/simulateurs#impot' },
  },
  {
    id: 'succession',
    name: 'Succession',
    title: 'Transmettre de son vivant, ou l’organiser pour après',
    solutions: [
      {
        name: 'Donation',
        purpose:
          'Transmettre maintenant. Chaque parent peut donner 100 000 € à chaque enfant sans droits, tous les quinze ans.',
        audience: 'Vos besoins futurs sont couverts et vos proches ont un projet aujourd’hui.',
        warning:
          'On ne reprend pas ce qu’on a donné. Pour un bien immobilier, l’acte passe par un notaire.',
      },
      {
        name: 'Assurance-vie et clause bénéficiaire',
        purpose: 'Désigner qui reçoit l’argent du contrat, avec des règles fiscales particulières.',
        audience: 'Vous voulez protéger une personne précise, y compris hors de la famille.',
        warning:
          'Une clause ancienne ou mal rédigée peut produire l’inverse de ce que vous vouliez. L’âge au moment des versements change l’impôt.',
      },
      {
        name: 'Démembrement',
        purpose:
          'Séparer l’usage d’un bien de sa propriété. Vous gardez l’usage ou les loyers, vos enfants reçoivent le reste plus tard.',
        audience: 'Vous voulez transmettre tôt sans quitter votre maison ni perdre vos revenus.',
        warning:
          'Vendre demande l’accord de tous. Le partage des charges doit être clair dès le départ.',
      },
      {
        name: 'SCI familiale',
        purpose: 'Détenir un bien à plusieurs, et transmettre des parts peu à peu.',
        audience: 'Vous gérez un patrimoine immobilier en famille et voulez fixer les règles.',
        warning:
          'Il faut tenir des comptes et des assemblées. Les associés répondent des dettes sur leurs biens, selon leur part.',
      },
      {
        name: 'Testament',
        purpose: 'Écrire vos volontés, dans les limites prévues par la loi.',
        audience: 'Vous vivez en couple sans être mariés, ou votre famille est recomposée.',
        warning:
          'Les enfants ont une part réservée. Un notaire vérifie la forme et conserve le document.',
      },
    ],
    tool: { label: 'Estimer des droits de succession', to: '/simulateurs#succession' },
  },
  {
    id: 'entreprise',
    name: 'Entreprise',
    title: 'L’entreprise et le dirigeant, dans la même étude',
    solutions: [
      {
        name: 'Épargne salariale',
        purpose: 'Récompenser l’équipe avec un plan d’épargne que l’entreprise peut compléter.',
        audience: 'Vous avez au moins un salarié et voulez fidéliser autrement que par le salaire.',
        warning:
          'Les sommes sont en principe bloquées cinq ans, ou jusqu’à la retraite. Leur valeur peut baisser selon les fonds choisis.',
      },
      {
        name: 'Protection du dirigeant',
        purpose:
          'Prévoir un revenu en cas d’arrêt de travail, et protéger vos proches en cas de décès.',
        audience: 'Votre foyer ou votre entreprise dépend de votre activité.',
        warning:
          'Chaque contrat a ses exclusions et ses délais avant versement. Les cotisations ne sont pas rendues si rien n’arrive.',
      },
      {
        name: 'Trésorerie d’entreprise',
        purpose: 'Placer la part de trésorerie dont l’activité n’a pas besoin tout de suite.',
        audience: 'Votre société garde une réserve stable d’une année sur l’autre.',
        warning:
          'Selon le support, la valeur peut baisser ou l’argent rester bloqué. La réserve de sécurité passe d’abord.',
      },
      {
        name: 'Cession et transmission',
        purpose:
          'Préparer la vente ou la reprise de l’entreprise, et ce que deviendra l’argent reçu.',
        audience: 'Vous pensez passer la main, même dans plusieurs années.',
        warning:
          'Certaines décisions ne se rattrapent plus après la signature. Votre expert-comptable et votre notaire sont associés tôt.',
      },
    ],
  },
];
