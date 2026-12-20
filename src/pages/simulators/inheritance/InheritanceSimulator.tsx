import { useState } from 'react';

import { RadioPills, type RadioOption } from '@/components/RadioPills';
import { formatEuros } from '@/lib/format';

import { sampleValues, useFieldValues, type FieldSpecs } from '../shared/fields';
import { NumberField } from '../shared/NumberField';
import type { ResultContent } from '../shared/ResultCard';
import { SimulatorPanel, type SimulatorProps } from '../shared/SimulatorPanel';
import { computeInheritance, type Heir } from './inheritance';
import { InheritanceChart } from './InheritanceChart';

const FIELDS: FieldSpecs<{ share: number }> = {
  share: {
    label: 'Part reçue par cet héritier',
    min: 0,
    max: 2_000_000,
    step: 5000,
    initial: 150_000,
    unit: '€',
  },
};

const HEIRS: RadioOption<Heir>[] = [
  { value: 'child', label: 'Son enfant ou son parent' },
  { value: 'spouse', label: 'Son époux ou partenaire de PACS' },
  { value: 'grandchild', label: 'Son petit-enfant' },
  { value: 'sibling', label: 'Son frère ou sa sœur' },
  { value: 'nephew', label: 'Son neveu ou sa nièce' },
  { value: 'relative', label: 'Son cousin germain' },
  { value: 'other', label: 'Sans lien de parenté' },
];

/** Les cas particuliers de la fiche officielle qui changent le résultat. */
const SPECIAL_CASES: Partial<Record<Heir, string>> = {
  grandchild:
    'Si son parent est décédé, il peut profiter à sa place de l’abattement de 100 000 €, partagé avec ses frères et sœurs.',
  sibling:
    'Il peut être exonéré s’il vivait avec le défunt depuis cinq ans, n’est pas en couple marié, et a plus de 50 ans ou une infirmité.',
  nephew: 'S’il hérite à la place de son parent décédé, un barème plus doux peut s’appliquer.',
};

function describe(share: number, heir: Heir): ResultContent {
  const { exempt, legalAllowance, untaxed, taxable, duties, net } = computeInheritance({
    share,
    heir,
  });
  return {
    headline: formatEuros(duties),
    caption: 'de droits à payer par cet héritier',
    reading: exempt
      ? 'L’époux et le partenaire de PACS ne paient pas de droits.'
      : `Les premiers ${formatEuros(legalAllowance)} ne sont pas taxés.`,
    rows: [
      { label: 'Part sans impôt', value: formatEuros(untaxed), swatch: 'petrole-moyen' },
      {
        label: 'Part imposée, une fois les droits payés',
        value: formatEuros(taxable - duties),
        swatch: 'noir',
      },
      { label: 'Droits', value: formatEuros(duties), swatch: 'cuivre' },
      { label: 'Il lui reste en tout', value: formatEuros(net) },
    ],
    notice: SPECIAL_CASES[heir],
    veil:
      duties === 0
        ? {
            title: 'Pas de droits dans ce cas',
            text: exempt
              ? 'L’époux et le partenaire de PACS sont exonérés.'
              : `Sa part ne dépasse pas l’abattement de ${formatEuros(legalAllowance)}.`,
          }
        : undefined,
  };
}

const SAMPLES = sampleValues(FIELDS).flatMap(({ share }) =>
  HEIRS.map(({ value }) => describe(share, value)),
);

export function InheritanceSimulator({ active }: SimulatorProps) {
  const [{ share }, setValue] = useFieldValues(FIELDS);
  const [heir, setHeir] = useState<Heir>('child');

  return (
    <SimulatorPanel
      id="succession"
      active={active}
      title="Quels droits pour un héritier ?"
      result={describe(share, heir)}
      samples={SAMPLES}
      chart={<InheritanceChart share={share} result={computeInheritance({ share, heir })} />}
    >
      <NumberField
        spec={FIELDS.share}
        value={share}
        onChange={(value) => {
          setValue('share', value);
        }}
      />
      <fieldset className="mb-6 min-w-0">
        <legend className="mb-2.75 font-bold">Cet héritier est, pour la personne décédée</legend>
        <RadioPills name="lien" options={HEIRS} value={heir} onChange={setHeir} />
      </fieldset>
    </SimulatorPanel>
  );
}
