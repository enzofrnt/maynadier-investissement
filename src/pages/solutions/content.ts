import type { Step } from '@/components/StepList';

interface Entry {
  title: string;
  text: string;
}

export const STEPS: Step[] = [
  {
    mark: 'R0',
    title: 'On fait connaissance',
    text: 'Vous posez vos questions. Nous voyons ensemble si je peux vous être utile.',
  },
  {
    mark: 'R1',
    title: 'Vous racontez',
    text: 'Votre famille, votre travail, vos projets et leurs dates.',
  },
  {
    mark: 'R2',
    title: 'Je vous explique',
    text: 'Les solutions possibles, leurs avantages et leurs limites.',
  },
  { mark: 'R3', title: 'Vous décidez', text: 'Nous mettons en place ce que vous avez choisi.' },
  {
    mark: 'Suivi',
    title: 'On garde le cap',
    text: 'Un enfant, un poste, une loi : quand la vie change, le plan s’ajuste.',
  },
];

export const COMMITMENTS: Entry[] = [
  {
    title: 'Avant de commencer',
    text: 'Un document d’entrée en relation : qui je suis, mes statuts, avec qui je travaille et comment je suis rémunéré.',
  },
  {
    title: 'Avant de vous conseiller',
    text: 'Une lettre de mission : ce que vous me demandez et ce que je m’engage à faire.',
  },
  {
    title: 'Avant de décider',
    text: 'Un conseil écrit : pourquoi cette solution vous convient, ce qu’elle coûte et ce qu’elle risque.',
  },
];

export const KEY_IDEAS: Entry[] = [
  {
    title: 'Le temps compte autant que la somme',
    text: 'Quand les gains restent placés, ils peuvent produire d’autres gains. Commencer tôt laisse plus de temps à cet effet, qui joue aussi dans l’autre sens en cas de perte.',
  },
  {
    title: 'Une tranche à 30 % n’est pas un impôt de 30 %',
    text: 'Le taux s’applique seulement à la part de revenu qui dépasse le seuil. Votre taux moyen est donc plus bas que votre tranche.',
  },
  {
    title: 'Le crédit amplifie, en bien comme en mal',
    text: 'Emprunter permet d’investir plus que son épargne. Si le bien rapporte moins que prévu, l’effort est plus lourd aussi.',
  },
  {
    title: 'Répartir réduit le risque, sans le supprimer',
    text: 'Plusieurs types de placements baissent rarement tous en même temps. Cela peut pourtant arriver.',
  },
];

export const GLOSSARY: Entry[] = [
  {
    title: 'Unité de compte',
    text: 'Un support d’assurance-vie ou de PER investi en actions, en obligations ou en immobilier. Sa valeur monte et baisse : vous pouvez perdre de l’argent.',
  },
  {
    title: 'Abattement',
    text: 'La part d’une somme qui n’est pas taxée. L’impôt se calcule seulement sur ce qui dépasse.',
  },
  {
    title: 'Amortissement',
    text: 'L’usure d’un bien, comptée comme une charge. En location meublée au régime réel, elle réduit le revenu imposable.',
  },
  {
    title: 'Arbitrage',
    text: 'Le fait de déplacer votre argent d’un support à un autre, à l’intérieur du même contrat.',
  },
  {
    title: 'Clause bénéficiaire',
    text: 'Le texte de votre assurance-vie qui dit à qui va l’argent à votre décès.',
  },
];

export interface Video {
  id: string;
  title: string;
}

export const VIDEOS: readonly [Video, ...Video[]] = [
  { id: 'Rs9Q-n3w17k', title: 'Acheter ou louer sa résidence principale ?' },
  { id: 'iTYDsorKltg', title: 'L’immobilier locatif clé en main' },
  { id: 'B_iQ9kMgtYs', title: 'Les SCPI' },
  { id: 'mjKu9ZGQ3iw', title: 'Les placements financiers' },
  { id: 'btKGpxSihh8', title: 'Le private equity : investir dans les PME' },
  { id: 'oM765GEScLg', title: 'Optimisation fiscale : les fondamentaux' },
];
