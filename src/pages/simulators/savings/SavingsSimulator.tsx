import { formatEuros, formatNumber } from '@/lib/format';

import { CHART_WIDTH } from '../shared/chartSize';
import { sampleValues, useFieldValues, type FieldSpecs } from '../shared/fields';
import { NumberField } from '../shared/NumberField';
import type { ResultContent } from '../shared/ResultCard';
import { SimulatorPanel, type SimulatorProps } from '../shared/SimulatorPanel';
import { useChartCursor } from '../shared/useChartCursor';
import { findTurningPoint, projectSavings } from './savings';
import { SavingsChart } from './SavingsChart';

interface SavingsForm {
  startAge: number;
  years: number;
  monthly: number;
  initialAmount: number;
  firstRate: number;
  secondRate: number;
}

const FIELDS: FieldSpecs<SavingsForm> = {
  startAge: { label: 'Vous commencez à', min: 0, max: 80, step: 1, initial: 20, unit: 'ans' },
  years: { label: 'Pendant', min: 1, max: 50, step: 1, initial: 45, unit: 'ans' },
  monthly: { label: 'Versement par mois', min: 0, max: 5000, step: 50, initial: 100, unit: '€' },
  initialAmount: {
    label: 'Somme de départ',
    min: 0,
    max: 500_000,
    step: 1000,
    initial: 0,
    unit: '€',
  },
  firstRate: {
    label: 'Premier rendement estimé, par an',
    min: -5,
    max: 10,
    step: 0.5,
    initial: 5,
    unit: '%',
    swatch: 'petrole',
  },
  secondRate: {
    label: 'Deuxième rendement estimé, par an',
    min: -5,
    max: 10,
    step: 0.5,
    initial: 10,
    unit: '%',
    swatch: 'cuivre',
  },
};

const formatRate = (rate: number) => `${formatNumber(rate, 2)} %`;

function project({ firstRate, secondRate, ...input }: SavingsForm) {
  return {
    first: projectSavings({ ...input, rate: firstRate }),
    second: projectSavings({ ...input, rate: secondRate }),
  };
}

/** Les montants d'une année : celle que l'on montre sur la courbe, sinon la dernière. */
function describe(form: SavingsForm, shownYear: number | null = null): ResultContent {
  const { first, second } = project(form);
  const year = shownYear ?? form.years;
  const total = formatEuros(first[year]?.total ?? 0);
  const firstRate = formatRate(form.firstRate);
  return {
    headline: total,
    caption: `à ${form.startAge + year} ans, avec ${firstRate} par an`,
    reading: describeYear(form, shownYear),
    rows: [
      {
        label: 'Total versé',
        value: formatEuros(first[year]?.deposited ?? 0),
        swatch: 'petrole-moyen',
      },
      { label: `À ${firstRate} par an`, value: total, swatch: 'petrole' },
      {
        label: `À ${formatRate(form.secondRate)} par an`,
        value: formatEuros(second[year]?.total ?? 0),
        swatch: 'cuivre',
      },
    ],
    notice:
      'Ce sont des hypothèses : aucun rendement n’est garanti et vous pouvez perdre de l’argent. Viser 10 % suppose un risque élevé.',
  };
}

function describeYear(form: SavingsForm, year: number | null) {
  const { first, second } = project(form);
  const firstTurn = findTurningPoint(first)?.year;
  const secondTurn = findTurningPoint(second)?.year;
  const keyStep = (rate: number) =>
    `Étape clé : à ${formatRate(rate)}, vos gains dépassent vos versements`;

  if (year === null) {
    if (firstTurn) return `${keyStep(form.firstRate)} à ${form.startAge + firstTurn} ans.`;
    if (secondTurn) return `${keyStep(form.secondRate)} à ${form.startAge + secondTurn} ans.`;
    return 'Passez sur la courbe pour suivre chaque année.';
  }
  if (year === 0) return 'Le départ.';
  if (year === firstTurn && year === secondTurn) {
    return 'Étape clé : vos gains dépassent vos versements.';
  }
  if (year === firstTurn) return `${keyStep(form.firstRate)}.`;
  if (year === secondTurn) return `${keyStep(form.secondRate)}.`;
  return `Après ${year} ${year > 1 ? 'ans' : 'an'} de versements.`;
}

const SAMPLES = sampleValues(FIELDS).flatMap((form) => [
  describe(form),
  describe(form, 0),
  describe(form, form.years),
]);

export function SavingsSimulator({ active }: SimulatorProps) {
  const [values, setValue] = useFieldValues(FIELDS);
  const { first, second } = project(values);
  const cursor = useChartCursor(first.length, (x) => Math.round((x / CHART_WIDTH) * values.years));

  const field = (name: keyof SavingsForm) => (
    <NumberField
      spec={FIELDS[name]}
      value={values[name]}
      onChange={(value) => {
        setValue(name, value);
      }}
    />
  );

  return (
    <SimulatorPanel
      id="epargne"
      active={active}
      title="Que devient votre épargne avec le temps ?"
      result={describe(values, cursor.index)}
      samples={SAMPLES}
      chartHeight={240}
      announceReading={cursor.byKeyboard}
      chart={
        <SavingsChart startAge={values.startAge} first={first} second={second} cursor={cursor} />
      }
    >
      {field('startAge')}
      {field('years')}
      {field('monthly')}
      {field('initialAmount')}
      <p className="mt-3.5 mb-4 font-titre text-[23px] leading-tight font-medium text-balance text-petrole">
        Définissez les rendements que vous estimez, pour les comparer.
      </p>
      {field('firstRate')}
      {field('secondRate')}
    </SimulatorPanel>
  );
}
