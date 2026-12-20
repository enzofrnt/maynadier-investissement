import { useSyncExternalStore } from 'react';

const KEY = 'linkedin-accepte';
const listeners = new Set<() => void>();

/** Sert de secours quand le navigateur refuse le stockage, en navigation privée par exemple. */
let sessionValue = false;

function read() {
  try {
    return localStorage.getItem(KEY) === 'oui' || sessionValue;
  } catch {
    return sessionValue;
  }
}

function write(accepted: boolean) {
  sessionValue = accepted;
  try {
    if (accepted) localStorage.setItem(KEY, 'oui');
    else localStorage.removeItem(KEY);
  } catch {
    // Le choix vaut alors pour cette visite seulement
  }
  listeners.forEach((notify) => {
    notify();
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** L'accord du visiteur pour charger LinkedIn, gardé dans son navigateur. */
export function useLinkedInConsent() {
  const accepted = useSyncExternalStore(subscribe, read, () => false);
  return [accepted, write] as const;
}
