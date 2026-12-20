import { useEffect, useRef } from 'react';
import { NavigationType, useLocation, useNavigationType } from 'react-router';

export interface ScrollState {
  keepScroll?: boolean;
}

/** Pour un onglet, on s'arrête sur la liste d'onglets, qui reste ainsi visible au-dessus. */
function findTarget(id: string) {
  const element = document.getElementById(id);
  if (element?.getAttribute('role') !== 'tabpanel') return element;
  const tab = document.getElementById(element.getAttribute('aria-labelledby') ?? '');
  return tab?.closest('[role=tablist]') ?? element;
}

/** Place la page au bon endroit à chaque changement d'adresse. Le retour arrière est laissé au navigateur. */
export function useScrollToHash() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const firstLoad = previousPath.current === null;
    const samePage = previousPath.current === location.pathname;
    previousPath.current = location.pathname;

    if ((location.state as ScrollState | null)?.keepScroll) return;
    if (navigationType === NavigationType.Pop && !firstLoad) return;

    if (location.hash) {
      const target = findTarget(decodeURIComponent(location.hash.slice(1)));
      target?.scrollIntoView({ behavior: samePage ? 'auto' : 'instant' });
    } else if (!firstLoad) {
      window.scrollTo({ top: 0, behavior: samePage ? 'auto' : 'instant' });
    }
  }, [location, navigationType]);
}
