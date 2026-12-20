export interface SavingsInput {
  initialAmount: number;
  monthly: number;
  years: number;
  /** Rendement supposé, en % par an. */
  rate: number;
}

export interface SavingsYear {
  /** Nombre d'années écoulées. */
  year: number;
  total: number;
  deposited: number;
  gain: number;
}

/** Les versements d'une année commencent à rapporter l'année suivante. */
export function computeSavings({ initialAmount, monthly, years, rate }: SavingsInput): SavingsYear {
  const yearlyRate = rate / 100;
  const growth = (1 + yearlyRate) ** years;
  const total =
    initialAmount * growth + monthly * 12 * (yearlyRate ? (growth - 1) / yearlyRate : years);
  const deposited = initialAmount + monthly * 12 * years;
  return { year: years, total, deposited, gain: total - deposited };
}

/** L'épargne à la fin de chaque année, du départ à la dernière. */
export const projectSavings = (input: SavingsInput): SavingsYear[] =>
  Array.from({ length: input.years + 1 }, (_, years) => computeSavings({ ...input, years }));

/** Étape clé : la première année où les gains dépassent tout ce qui a été versé. */
export const findTurningPoint = (projection: readonly SavingsYear[]) =>
  projection.find(({ year, gain, deposited }) => year > 0 && deposited > 0 && gain > deposited);
