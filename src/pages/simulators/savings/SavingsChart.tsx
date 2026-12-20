import { formatEuros } from '@/lib/format';

import { ChartCanvas } from '../shared/ChartCanvas';
import { CHART_WIDTH } from '../shared/chartSize';
import type { ChartCursor } from '../shared/useChartCursor';
import { findTurningPoint, type SavingsYear } from './savings';

const BASELINE = 214;

interface SavingsChartProps {
  startAge: number;
  first: SavingsYear[];
  second: SavingsYear[];
  cursor: ChartCursor;
}

/** Le total versé en surface, deux hypothèses de rendement en lignes. */
export function SavingsChart({ startAge, first, second, cursor }: SavingsChartProps) {
  const years = first.length - 1;
  const max = Math.max(
    1,
    ...first.flatMap((p) => [p.total, p.deposited]),
    ...second.map((p) => p.total),
  );
  const x = (year: number) => (year / years) * CHART_WIDTH;
  const y = (amount: number) => BASELINE - (amount / max) * (BASELINE - 20);
  const line = (points: SavingsYear[], pick: (point: SavingsYear) => number) =>
    points.map((point) => `${x(point.year).toFixed(1)} ${y(pick(point)).toFixed(1)}`).join('L');

  const turningPoints = [
    { point: findTurningPoint(first), className: 'fill-petrole' },
    { point: findTurningPoint(second), className: 'fill-cuivre' },
  ];
  const cursorYear = cursor.index === null ? undefined : first[cursor.index];
  const cursorSecond = cursor.index === null ? undefined : second[cursor.index];

  return (
    <ChartCanvas
      label="Évolution de l’épargne selon l’âge"
      height={240}
      cursor={cursor}
      textClass="text-[19px] md:text-[14px]"
    >
      {gridLevels(max).map((level) => (
        <g key={level}>
          <line
            className="stroke-petrole-pale"
            x1="0"
            x2={CHART_WIDTH}
            y1={y(level)}
            y2={y(level)}
          />
          <text className="text-[17px] md:text-[12.5px]" x="0" y={y(level) - 5}>
            {formatEuros(level)}
          </text>
        </g>
      ))}
      <path
        className="fill-petrole-moyen"
        d={`M0 ${BASELINE}L${line(first, (p) => p.deposited)}L${CHART_WIDTH} ${BASELINE}Z`}
      />
      <g fill="none" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path className="stroke-petrole" d={`M${line(first, (p) => p.total)}`} />
        <path className="stroke-cuivre" d={`M${line(second, (p) => p.total)}`} />
      </g>
      {turningPoints.map(
        ({ point, className }) =>
          point && (
            <circle
              key={className}
              className={className}
              stroke="#fff"
              strokeWidth="3"
              cx={x(point.year)}
              cy={y(point.total)}
              r="6"
            />
          ),
      )}
      {cursorYear && cursorSecond && (
        <g transform={`translate(${x(cursorYear.year)} 0)`} stroke="#fff" strokeWidth="2">
          <line className="stroke-noir" strokeWidth="1.5" y1="8" y2={BASELINE} />
          <circle className="fill-petrole-moyen" r="5" cy={y(cursorYear.deposited)} />
          <circle className="fill-petrole" r="5" cy={y(cursorYear.total)} />
          <circle className="fill-cuivre" r="5" cy={y(cursorSecond.total)} />
        </g>
      )}
      <text x="0" y="234">
        {startAge} ans
      </text>
      {ageMarks(startAge, years).map((age) => (
        <text key={age} x={x(age - startAge)} y="234" textAnchor="middle">
          {age} ans
        </text>
      ))}
      <text x={CHART_WIDTH} y="234" textAnchor="end">
        {startAge + years} ans
      </text>
    </ChartCanvas>
  );
}

/** Des montants ronds pour les lignes horizontales. */
function gridLevels(max: number) {
  const power = 10 ** Math.floor(Math.log10(max));
  const ceiling =
    [1, 2, 5, 10].map((factor) => factor * power).find((value) => value >= max) ?? max;
  const step = ceiling / 4;
  const levels: number[] = [];
  for (let level = step; level <= max * 0.999; level += step) levels.push(level);
  return levels;
}

/** Des âges ronds sous la courbe, sans chevaucher le premier ni le dernier. */
function ageMarks(startAge: number, years: number) {
  const gap = [1, 2, 5, 10, 20].find((value) => years / value <= 5) ?? 20;
  const ages: number[] = [];
  for (let age = Math.ceil((startAge + 0.01) / gap) * gap; age < startAge + years; age += gap) {
    const position = ((age - startAge) / years) * CHART_WIDTH;
    if (position > 62 && position < CHART_WIDTH - 66) ages.push(age);
  }
  return ages;
}
