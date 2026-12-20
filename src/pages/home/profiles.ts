export const BUDGET_ITEMS = ['Essentiel', 'Crédit', 'Loisirs', 'Épargne'] as const;

/** Une part du budget en %. 0 : absente. 'unknown' : hachurée, en plus des 100 %. */
export type BudgetShare = number | 'unknown';

export interface Profile {
  name: string;
  /** La fin de l'accroche « Votre patrimoine se construit… » */
  promise: string;
  /** Numéro d'une photo Unsplash, ou chemin d'une photo du site comme « /photos/nom.jpg ». */
  photo: string;
  alt: string;
  caption: string;
  /** Dans l'ordre de BUDGET_ITEMS. */
  budget: readonly [BudgetShare, BudgetShare, BudgetShare, BudgetShare];
  comment: string;
}

export const PROFILES: readonly [Profile, ...Profile[]] = [
  {
    name: 'Étudiants',
    promise: 'dès le premier salaire.',
    photo: '1580982333389-cca46f167381',
    alt: 'Deux jeunes en alternance travaillent ensemble dans un atelier',
    caption: 'Un métier, et un premier salaire.',
    budget: [40, 0, 50, 10],
    comment: 'Sans crédit, c’est le bon moment pour commencer à épargner.',
  },
  {
    name: 'Jeunes actifs',
    promise: 'à deux.',
    photo: '1758523671826-d7f8217ffac3',
    alt: 'Un jeune couple assis au milieu des cartons de son nouveau logement',
    caption: 'Les cartons, puis les clés.',
    budget: [50, 'unknown', 30, 20],
    comment: 'Un crédit va-t-il arriver ? C’est le moment de se poser la question.',
  },
  {
    name: 'Famille',
    promise: 'en famille.',
    photo: '1609220136736-443140cffec6',
    alt: 'Un père porte sa fille sur les épaules, son fils contre lui',
    caption: 'Dimanche, sans téléphone.',
    budget: [25, 35, 20, 20],
    comment: 'Le crédit de la maison prend sa place, et l’épargne garde la sienne.',
  },
  {
    name: 'Retraités',
    promise: 'même à la retraite.',
    photo: '1732471295848-230053f7416b',
    alt: 'Un couple de retraités regarde la mer depuis le pont d’un bateau',
    caption: 'En mer, un mardi.',
    budget: [30, 0, 55, 15],
    comment: 'Crédit terminé : place aux loisirs et à la transmission.',
  },
];

export const photoUrl = (photo: string, width: number) =>
  photo.startsWith('/') ? photo : `https://images.unsplash.com/photo-${photo}?w=${width}&q=80`;
