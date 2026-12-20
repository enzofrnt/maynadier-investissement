import { useState, type KeyboardEvent, type PointerEvent } from 'react';

import { CHART_WIDTH } from './chartSize';

/** Suit l'année montrée sur un graphique, à la souris, au doigt ou avec les flèches du clavier. */
export function useChartCursor(count: number, indexAt: (x: number) => number) {
  const [cursor, setCursor] = useState<{ index: number; byKeyboard: boolean } | null>(null);
  const clamp = (index: number) => Math.max(0, Math.min(count - 1, index));

  const follow = (event: PointerEvent<SVGSVGElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - left) / width) * CHART_WIDTH;
    setCursor({ index: clamp(indexAt(x)), byKeyboard: false });
  };

  return {
    index: cursor && clamp(cursor.index),
    byKeyboard: cursor?.byKeyboard ?? false,
    handlers: {
      onPointerMove: follow,
      onPointerDown: follow,
      onPointerLeave: (event: PointerEvent) => {
        if (event.pointerType !== 'touch') setCursor(null);
      },
      onBlur: () => {
        setCursor(null);
      },
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const step = event.key === 'ArrowRight' ? 1 : -1;
        const start = step > 0 ? 0 : count - 1;
        setCursor({ index: cursor ? clamp(cursor.index + step) : start, byKeyboard: true });
      },
    },
  };
}

export type ChartCursor = ReturnType<typeof useChartCursor>;
