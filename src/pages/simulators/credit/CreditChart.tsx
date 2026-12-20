import { ChartCanvas } from '../shared/ChartCanvas';
import { CHART_WIDTH } from '../shared/chartSize';
import type { ChartCursor } from '../shared/useChartCursor';
import type { CreditYear } from './credit';

const BASELINE = 154;
const SERIES = [
  { key: 'capital', className: 'fill-petrole' },
  { key: 'interest', className: 'fill-cuivre' },
  { key: 'insurance', className: 'fill-noir' },
] as const;

/** Une barre par année : capital, intérêts, assurance. */
export function CreditChart({ schedule, cursor }: { schedule: CreditYear[]; cursor: ChartCursor }) {
  const years = schedule.length;
  const step = CHART_WIDTH / years;
  const barWidth = Math.min(34, step * 0.74);
  const first = schedule[0];
  const yearlyCost = first ? first.capital + first.interest + first.insurance : 1;
  const scale = (BASELINE - 8) / yearlyCost;

  return (
    <ChartCanvas label="Remboursement du crédit année par année" cursor={cursor}>
      {cursor.index !== null && (
        <rect
          className="fill-white"
          x={step * cursor.index}
          width={step}
          height={BASELINE + 2}
          rx="5"
        />
      )}
      {schedule.map((year, index) => {
        let top = BASELINE;
        return (
          <g key={index}>
            {SERIES.map(({ key, className }) => {
              const height = year[key] * scale;
              top -= height;
              if (height <= 0.4) return null;
              return (
                <rect
                  key={key}
                  className={className}
                  x={step * index + (step - barWidth) / 2}
                  y={top}
                  width={barWidth}
                  height={Math.max(0.6, height - 1.5)}
                  rx={Math.min(3, barWidth / 4)}
                />
              );
            })}
          </g>
        );
      })}
      <text x="0" y="175">
        Année 1
      </text>
      {years > 1 && (
        <text x={CHART_WIDTH} y="175" textAnchor="end">
          Année {years}
        </text>
      )}
    </ChartCanvas>
  );
}
