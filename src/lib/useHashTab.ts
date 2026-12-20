import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import type { ScrollState } from './useScrollToHash';
import { useHydrated } from './useHydrated';

/** Un onglet actif, suivi par l'ancre de l'adresse : /simulateurs#impot ouvre l'onglet Impôt. */
export function useHashTab<Id extends string>(ids: readonly [Id, ...Id[]]) {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const requested = hydrated ? ids.find((id) => `#${id}` === hash) : undefined;
  const [active, setActive] = useState<Id>(requested ?? ids[0]);

  if (requested && requested !== active) setActive(requested);

  const select = (id: Id) => {
    setActive(id);
    const state: ScrollState = { keepScroll: true };
    void navigate({ hash: id }, { replace: true, state });
  };

  return [active, select] as const;
}
