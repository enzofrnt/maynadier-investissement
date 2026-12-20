import { formatEuros } from '@/lib/format';

import { ChartCanvas } from '../shared/ChartCanvas';
import { CHART_WIDTH } from '../shared/chartSize';
import type { TaxBracket } from './incomeTax';

const GAUGE = { x: 62, y: 6, height: 24, rx: 7 };
const GAUGE_WIDTH = 240;

interface IncomeTaxChartProps {
  brackets: TaxBracket[];
  marginalIndex: number;
}

/** Une jauge par tranche, remplie par la part de revenu qui y tombe. */
export function IncomeTaxChart({ brackets, marginalIndex }: IncomeTaxChartProps) {
  return (
    <ChartCanvas label={`Votre tranche d’imposition est à ${brackets[marginalIndex]?.rate ?? 0} %`}>
      {brackets.map(({ rate, fill, tax }, index) => (
        <g key={rate} transform={`translate(0 ${index * 36})`}>
          <text className="text-[16px] font-bold" x="0" y="24">
            {rate} %
          </text>
          <rect {...GAUGE} className="fill-white" width={GAUGE_WIDTH} />
          {fill > 0 && (
            <rect
              {...GAUGE}
              className={index === marginalIndex ? 'fill-cuivre' : 'fill-petrole'}
              width={Math.max(8, fill * GAUGE_WIDTH)}
            />
          )}
          <text x={CHART_WIDTH} y="24" textAnchor="end">
            {formatEuros(tax)}
          </text>
        </g>
      ))}
    </ChartCanvas>
  );
}
