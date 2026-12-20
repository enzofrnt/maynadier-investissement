import type { PillarId } from './pillars';

/** Chaque pilier garde sa couleur, dans l'en-tête de la page comme dans les onglets. */
export const PILLAR_COLORS: Record<PillarId, { tile: string; swatch: string }> = {
  immobilier: { tile: 'bg-petrole text-white', swatch: 'before:bg-petrole' },
  placements: { tile: 'bg-petrole-doux text-noir', swatch: 'before:bg-petrole-doux' },
  fiscalite: { tile: 'bg-cuivre text-noir', swatch: 'before:bg-cuivre' },
  succession: { tile: 'bg-noir text-white', swatch: 'before:bg-noir' },
  entreprise: { tile: 'bg-brun text-white', swatch: 'before:bg-brun' },
};
