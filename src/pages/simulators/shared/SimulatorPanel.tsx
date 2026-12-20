import clsx from 'clsx';
import type { ReactNode } from 'react';

import { useHydrated } from '@/lib/useHydrated';

import { CHART_WIDTH } from './chartSize';
import { ResultCard, type ResultContent } from './ResultCard';

export interface SimulatorProps {
  active: boolean;
}

interface SimulatorPanelProps extends SimulatorProps {
  id: string;
  title: string;
  /** Les champs du formulaire. */
  children: ReactNode;
  chart: ReactNode;
  chartHeight?: number;
  result: ResultContent;
  /** Les résultats extrêmes, qui réservent la hauteur du plus grand. */
  samples: ResultContent[];
  announceReading?: boolean;
}

/** Le formulaire à gauche, le résultat à droite. La hauteur ne change ni avec un curseur ni avec un onglet. */
export function SimulatorPanel({
  id,
  active,
  title,
  children,
  chart,
  chartHeight = 180,
  result,
  samples,
  announceReading,
}: SimulatorPanelProps) {
  const hydrated = useHydrated();

  return (
    <section
      id={id}
      role="tabpanel"
      aria-labelledby={`onglet-${id}`}
      className={clsx(
        'col-start-1 row-start-1 grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-7 px-4.5 pt-7.5 pb-4.5',
        'md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:content-stretch md:gap-14 md:py-12 md:pr-10 md:pl-12',
        !active && 'invisible',
      )}
    >
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <h2 className="mb-7.5 text-petit">{title}</h2>
        {children}
      </form>
      <div className="grid grid-cols-[minmax(0,1fr)] max-md:items-start">
        <ResultCard content={result} chart={chart} announceReading={announceReading} />
        {hydrated && (
          <div aria-hidden="true" className="invisible contents">
            {samples.map((sample, index) => (
              <ResultCard
                key={index}
                content={sample}
                chart={<div style={{ aspectRatio: `${CHART_WIDTH} / ${chartHeight}` }} />}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
