import clsx from 'clsx';
import type { ReactNode } from 'react';

import { CHART_WIDTH } from './chartSize';
import type { ChartCursor } from './useChartCursor';

interface ChartCanvasProps {
  label: string;
  height?: number;
  textClass?: string;
  /** Présent quand le graphique se lit année par année. */
  cursor?: ChartCursor;
  children: ReactNode;
}

export function ChartCanvas({
  label,
  height = 180,
  textClass = 'text-[17px] md:text-[14px]',
  cursor,
  children,
}: ChartCanvasProps) {
  return (
    <svg
      viewBox={`0 0 ${CHART_WIDTH} ${height}`}
      role="img"
      aria-label={label}
      tabIndex={cursor ? 0 : undefined}
      className={clsx(
        'h-auto w-full touch-pan-y overflow-visible fill-noir focus-visible:rounded-[6px] focus-visible:outline-offset-[6px]',
        textClass,
      )}
      {...cursor?.handlers}
    >
      {children}
    </svg>
  );
}
