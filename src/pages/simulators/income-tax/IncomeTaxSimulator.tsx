import { useState } from 'react';

import { RadioPills, type RadioOption } from '@/components/RadioPills';
import { InlineLink } from '@/components/TextLink';
import { formatEuros, formatNumber, formatPercent } from '@/lib/format';

import { sampleValues, useFieldValues, type FieldSpecs } from '../shared/fields';
import { NumberField } from '../shared/NumberField';
import type { ResultContent } from '../shared/ResultCard';
import { SimulatorPanel, type SimulatorProps } from '../shared/SimulatorPanel';
import { computeIncomeTax, type Household, type IncomeTaxInput } from './incomeTax';
import { IncomeTaxChart } from './IncomeTaxChart';

const OFFICIAL_SIMULATOR_URL =
  'https://simulateur-ir-ifi.impots.gouv.fr/calcul_impot/2026/complet/index.htm';

const FIELDS: FieldSpecs<{ income: number; children: number }> = {
  income: {
    label: 'Revenu net imposable du foyer, par an',
    min: 0,
    max: 400_000,
    step: 500,
    initial: 36_000,
    unit: '€',
  },
  children: { label: 'Enfants à charge', min: 0, max: 6, step: 1, initial: 0, unit: '' },
};

const HOUSEHOLDS: RadioOption<Household>[] = [
  { value: 'single', label: 'Seul, ou en concubinage' },
  { value: 'couple', label: 'Marié ou pacsé' },
  { value: 'singleParent', label: 'Parent isolé' },
];

function describe(input: IncomeTaxInput): ResultContent {
  const result = computeIncomeTax(input);
  const { shares, brackets, marginalIndex, scaleTax, cappedBenefit, rebate, tax } = result;
  const marginalRate = `${brackets[marginalIndex]?.rate ?? 0} %`;
  const marginalIncome = formatEuros(brackets[marginalIndex]?.income ?? 0);

  return {
    headline: marginalRate,
    caption: `votre tranche d’imposition, avec ${formatNumber(shares, 2)} part${shares >= 2 ? 's' : ''}`,
    reading:
      marginalIndex === 0
        ? 'Votre revenu reste dans la tranche à 0 %.'
        : `Le taux de ${marginalRate} ne touche que ${marginalIncome} de vos revenus.`,
    rows: [
      { label: 'Impôt selon le barème', value: formatEuros(scaleTax) },
      ...(cappedBenefit
        ? [{ label: 'Avantage pour enfants, au plafond', value: formatEuros(-cappedBenefit) }]
        : []),
      ...(rebate ? [{ label: 'Décote pour petit impôt', value: formatEuros(-rebate) }] : []),
      { label: 'Impôt estimé sur l’année', value: formatEuros(tax) },
      { label: 'Taux moyen sur l’ensemble', value: formatPercent(result.averageRate) },
    ],
    notice:
      'Estimation hors réductions et crédits d’impôt. Seul l’avis de l’administration fait foi.',
  };
}

const SAMPLES = sampleValues(FIELDS).flatMap((values) =>
  HOUSEHOLDS.map(({ value }) => describe({ ...values, household: value })),
);

export function IncomeTaxSimulator({ active }: SimulatorProps) {
  const [values, setValue] = useFieldValues(FIELDS);
  const [household, setHousehold] = useState<Household>('single');
  const input = { ...values, household };
  const { brackets, marginalIndex } = computeIncomeTax(input);
  const helpClass = 'mb-6 max-w-[52ch] text-[16px]';

  return (
    <SimulatorPanel
      id="impot"
      active={active}
      title="Quelle est votre tranche d’imposition ?"
      result={describe(input)}
      samples={SAMPLES}
      chart={<IncomeTaxChart brackets={brackets} marginalIndex={marginalIndex} />}
    >
      <NumberField
        spec={FIELDS.income}
        value={values.income}
        onChange={(value) => {
          setValue('income', value);
        }}
      />
      <p className={helpClass}>
        Il figure sur votre avis d’impôt. Pour des salaires, comptez en général 90 % du montant net
        imposable de vos fiches de paie.
      </p>
      <fieldset className="mb-6 min-w-0">
        <legend className="mb-2.75 font-bold">Votre situation</legend>
        <RadioPills name="foyer" options={HOUSEHOLDS} value={household} onChange={setHousehold} />
      </fieldset>
      <NumberField
        spec={FIELDS.children}
        value={values.children}
        onChange={(value) => {
          setValue('children', value);
        }}
      />
      <p className={helpClass}>
        <InlineLink to={OFFICIAL_SIMULATOR_URL} className="font-bold underline-offset-[5px]">
          Faire le calcul complet sur impots.gouv.fr
        </InlineLink>
      </p>
    </SimulatorPanel>
  );
}
