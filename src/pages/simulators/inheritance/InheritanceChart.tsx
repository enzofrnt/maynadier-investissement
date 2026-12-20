import { formatPercent } from '@/lib/format';

import { ChartCanvas } from '../shared/ChartCanvas';
import type { Inheritance } from './inheritance';

const RING = { r: 66, cx: 90, cy: 90, fill: 'none', strokeWidth: 30 };

/** L'anneau en trois parts, comme le logo. */
export function InheritanceChart({ share, result }: { share: number; result: Inheritance }) {
  const total = share || 1;
  const slices = [
    { amount: result.untaxed, className: 'stroke-petrole-moyen' },
    { amount: result.taxable - result.duties, className: 'stroke-noir' },
    { amount: result.duties, className: 'stroke-cuivre' },
  ]
    .map((slice) => ({ ...slice, percent: (slice.amount / total) * 100 }))
    .filter((slice) => slice.percent > 0.05);
  const averageRate = formatPercent((result.duties / total) * 100);
  const bigText = 'fill-petrole font-titre text-[32px] font-bold tracking-[-0.03em] md:text-[30px]';

  return (
    <ChartCanvas label={`Les droits prennent ${averageRate} de la part reçue`}>
      <circle {...RING} className="stroke-white" />
      {slices.map(({ percent, className }, index) => {
        const gap = slices.length > 1 ? Math.min(1.2, percent / 2) : 0;
        const start = slices.slice(0, index).reduce((sum, slice) => sum + slice.percent, 0);
        return (
          <circle
            key={className}
            {...RING}
            className={className}
            pathLength="100"
            strokeDasharray={`${percent - gap} 200`}
            strokeDashoffset={-start}
            transform="rotate(-90 90 90)"
          />
        );
      })}
      <text className={bigText} x="196" y="52">
        {averageRate}
      </text>
      <text x="196" y="74">
        de la part reçue, en moyenne
      </text>
      <text className={bigText} x="196" y="124">
        {formatPercent(result.topRate)}
      </text>
      <text x="196" y="146">
        sur la tranche la plus haute
      </text>
    </ChartCanvas>
  );
}
