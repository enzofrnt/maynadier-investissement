import { useSyncExternalStore } from 'react';

const subscribe = () => () => undefined;

/**
 * Faux pendant le rendu fait à l'avance, vrai dans le navigateur.
 * À utiliser avant de lire ce que seul le navigateur connaît : ancre, paramètres, stockage.
 */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
