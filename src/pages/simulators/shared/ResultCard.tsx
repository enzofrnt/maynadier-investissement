import clsx from 'clsx';
import type { ReactNode } from 'react';

import { SWATCH_COLORS, type Swatch } from './fields';

export interface ResultContent {
  headline: string;
  caption: string;
  /** La phrase sous le graphique. */
  reading: string;
  rows: { label: string; value: string; swatch?: Swatch }[];
  notice?: string;
  /** Un message posé sur le résultat grisé, quand il n'y a rien à calculer. */
  veil?: { title: string; text: string };
}

interface ResultCardProps {
  content: ResultContent;
  chart: ReactNode;
  announceReading?: boolean;
}

export function ResultCard({ content, chart, announceReading = false }: ResultCardProps) {
  const { headline, caption, reading, rows, notice, veil } = content;

  return (
    <div className="relative col-start-1 row-start-1 flex min-w-0 flex-col rounded-[20px] bg-gris px-5 py-6 md:px-8.5 md:pt-8.5 md:pb-7.5">
      <div
        aria-hidden={veil !== undefined}
        className={clsx(
          'flex flex-1 flex-col transition duration-400',
          veil && 'opacity-20 grayscale',
        )}
      >
        <div aria-live="polite">
          <p className="font-titre text-[clamp(46px,6vw,76px)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-petrole tabular-nums">
            {headline}
          </p>
          <p className="mt-1.5 mb-4.5 text-[18px] max-md:min-h-[3.1em]">{caption}</p>
        </div>
        {chart}
        <p
          aria-live={announceReading ? 'polite' : undefined}
          className="mt-2.5 mb-4.5 min-h-[3.1em] text-[16px] tabular-nums md:min-h-[1.55em]"
        >
          {reading}
        </p>
        <dl className="grid gap-2.25">
          {/* Deux lignes peuvent porter le même nom, avec deux rendements égaux : la clé est le rang */}
          {rows.map(({ label, value, swatch }, index) => (
            <div key={index} className="flex justify-between gap-4">
              <dt className="flex items-center gap-2.5">
                {swatch && (
                  <i className={clsx('size-3.75 flex-none rounded-[5px]', SWATCH_COLORS[swatch])} />
                )}
                {label}
              </dt>
              <dd className="font-bold whitespace-nowrap tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-auto pt-4.5 text-[16px]">{notice}</p>
      </div>
      <div
        aria-live="polite"
        className="pointer-events-none absolute inset-x-6 top-45 grid justify-items-center"
      >
        {veil && (
          <div className="max-w-[32ch] rounded-panneau bg-white px-8 py-7 text-center shadow-tirage transition duration-400 ease-souple starting:translate-y-2 starting:opacity-0">
            <p className="font-titre text-[28px] leading-[1.1] font-medium text-balance text-petrole">
              {veil.title}
            </p>
            <p className="mt-2.5">{veil.text}</p>
          </div>
        )}
      </div>
    </div>
  );
}
