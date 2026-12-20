import { useState } from 'react';

export type Swatch = 'petrole' | 'petrole-moyen' | 'cuivre' | 'noir';

export const SWATCH_COLORS: Record<Swatch, string> = {
  petrole: 'bg-petrole',
  'petrole-moyen': 'bg-petrole-moyen',
  cuivre: 'bg-cuivre',
  noir: 'bg-noir',
};

export interface FieldSpec {
  label: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  unit: '€' | '%' | 'ans' | '';
  /** La couleur de la ligne correspondante sur le graphique. */
  swatch?: Swatch;
}

type Numbers<Form> = { [Name in keyof Form]: number };
export type FieldSpecs<Form extends Numbers<Form>> = { [Name in keyof Form]: FieldSpec };

function pick<Form extends Numbers<Form>>(
  specs: FieldSpecs<Form>,
  bound: 'min' | 'initial' | 'max',
) {
  return Object.fromEntries(
    Object.entries<FieldSpec>(specs).map(([name, spec]) => [name, spec[bound]]),
  ) as Form;
}

/** Les cas extrêmes du formulaire : ils donnent la plus grande hauteur possible du résultat. */
export const sampleValues = <Form extends Numbers<Form>>(specs: FieldSpecs<Form>) => [
  pick(specs, 'min'),
  pick(specs, 'initial'),
  pick(specs, 'max'),
];

export function useFieldValues<Form extends Numbers<Form>>(specs: FieldSpecs<Form>) {
  const [values, setValues] = useState(() => pick(specs, 'initial'));
  const setValue = (name: keyof Form, value: number) => {
    setValues((current) => ({ ...current, [name]: value }));
  };
  return [values, setValue] as const;
}
