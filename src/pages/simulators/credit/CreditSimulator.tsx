import { formatEuros } from '@/lib/format';

import { CHART_WIDTH } from '../shared/chartSize';
import { sampleValues, useFieldValues, type FieldSpecs } from '../shared/fields';
import { NumberField } from '../shared/NumberField';
import type { ResultContent } from '../shared/ResultCard';
import { SimulatorPanel, type SimulatorProps } from '../shared/SimulatorPanel';
import { useChartCursor } from '../shared/useChartCursor';
import { computeCredit, type CreditInput } from './credit';
import { CreditChart } from './CreditChart';

const FIELDS: FieldSpecs<CreditInput> = {
  amount: {
    label: 'Montant emprunté',
    min: 10_000,
    max: 1_000_000,
    step: 5000,
    initial: 250_000,
    unit: '€',
  },
  years: { label: 'Durée', min: 1, max: 25, step: 1, initial: 20, unit: 'ans' },
  rate: {
    label: 'Taux annuel, hors assurance',
    min: 0,
    max: 10,
    step: 0.05,
    initial: 3.5,
    unit: '%',
  },
  insuranceRate: {
    label: 'Assurance, par an sur le montant emprunté',
    min: 0,
    max: 1.5,
    step: 0.01,
    initial: 0.3,
    unit: '%',
  },
};

function describe(input: CreditInput, year: number | null = null): ResultContent {
  const { monthlyPayment, interest, insurance, schedule } = computeCredit(input);
  return {
    headline: formatEuros(monthlyPayment),
    caption: 'par mois, assurance comprise',
    reading: describeYear(schedule, year),
    rows: [
      { label: 'Montant emprunté', value: formatEuros(input.amount), swatch: 'petrole' },
      { label: 'Intérêts', value: formatEuros(interest), swatch: 'cuivre' },
      { label: 'Assurance', value: formatEuros(insurance), swatch: 'noir' },
      { label: 'Coût du crédit', value: formatEuros(interest + insurance) },
    ],
    notice:
      'Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.',
  };
}

function describeYear(schedule: ReturnType<typeof computeCredit>['schedule'], year: number | null) {
  const interestOf = (index: number) => formatEuros(schedule[index]?.interest ?? 0);
  if (year !== null) {
    const capital = formatEuros(schedule[year]?.capital ?? 0);
    return `Année ${year + 1} : ${capital} remboursés, ${interestOf(year)} d’intérêts.`;
  }
  return schedule.length > 1
    ? `Intérêts : ${interestOf(0)} la première année, ${interestOf(schedule.length - 1)} la dernière.`
    : `Intérêts sur l’année : ${interestOf(0)}.`;
}

const SAMPLES = sampleValues(FIELDS).flatMap((input) => [
  describe(input),
  describe(input, 0),
  describe(input, input.years - 1),
]);

export function CreditSimulator({ active }: SimulatorProps) {
  const [values, setValue] = useFieldValues(FIELDS);
  const { schedule } = computeCredit(values);
  const cursor = useChartCursor(schedule.length, (x) =>
    Math.floor((x / CHART_WIDTH) * schedule.length),
  );

  return (
    <SimulatorPanel
      id="credit"
      active={active}
      title="Combien coûte votre crédit ?"
      result={describe(values, cursor.index)}
      samples={SAMPLES}
      announceReading={cursor.byKeyboard}
      chart={<CreditChart schedule={schedule} cursor={cursor} />}
    >
      {(['amount', 'years', 'rate', 'insuranceRate'] as const).map((name) => (
        <NumberField
          key={name}
          spec={FIELDS[name]}
          value={values[name]}
          onChange={(value) => {
            setValue(name, value);
          }}
        />
      ))}
    </SimulatorPanel>
  );
}
