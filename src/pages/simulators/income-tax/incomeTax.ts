export type Household = 'single' | 'couple' | 'singleParent';

export interface IncomeTaxInput {
  /** Revenu net imposable du foyer, par an. */
  income: number;
  household: Household;
  children: number;
}

/**
 * Impôt 2026 sur les revenus de 2025, à revoir chaque année après le vote de la loi de finances.
 * Source : service-public.gouv.fr, fiches F1419 (barème), F2705 (plafond par demi-part)
 * et F34328 (décote), relues le 20 décembre 2026.
 */
const BRACKETS = [
  { from: 0, upTo: 11_600, rate: 0 },
  { from: 11_600, upTo: 29_579, rate: 11 },
  { from: 29_579, upTo: 84_577, rate: 30 },
  { from: 84_577, upTo: 181_917, rate: 41 },
  { from: 181_917, upTo: Infinity, rate: 45 },
] as const;
const HALF_SHARE_CAP = 1807;
const SINGLE_PARENT_CAP = 4262;
const REBATE = { single: 897, couple: 1483, rate: 0.4525 };

export interface TaxBracket {
  /** En %. */
  rate: number;
  /** Le revenu du foyer qui tombe dans cette tranche. */
  income: number;
  tax: number;
  /** Le remplissage de la tranche, de 0 à 1. */
  fill: number;
}

function applyBrackets(income: number, shares: number): TaxBracket[] {
  return BRACKETS.map(({ from, upTo, rate }) => {
    const perShare = Math.max(0, Math.min(income / shares, upTo) - from);
    const inBracket = perShare * shares;
    const fill = upTo === Infinity ? Number(perShare > 0) : perShare / (upTo - from);
    return { rate, income: inBracket, tax: (inBracket * rate) / 100, fill };
  });
}

const sumTax = (brackets: TaxBracket[]) => brackets.reduce((sum, { tax }) => sum + tax, 0);

export function computeIncomeTax({ income, household, children }: IncomeTaxInput) {
  const isSingleParent = household === 'singleParent' && children > 0;
  const baseShares = household === 'couple' ? 2 : 1;
  // Une demi-part pour chacun des deux premiers enfants, une part ensuite,
  // et une demi-part de plus pour un parent isolé
  const halfShares =
    Math.min(children, 2) + Math.max(0, children - 2) * 2 + (isSingleParent ? 1 : 0);
  const shares = baseShares + halfShares / 2;

  const withChildren = applyBrackets(income, shares);
  const withoutChildren = applyBrackets(income, baseShares);
  const maxBenefit = isSingleParent
    ? SINGLE_PARENT_CAP + (halfShares - 2) * HALF_SHARE_CAP
    : halfShares * HALF_SHARE_CAP;

  // L'avantage lié aux enfants est plafonné : au-delà, on part du calcul sans enfant
  // et on retire le plafond
  const isCapped = sumTax(withoutChildren) - sumTax(withChildren) > maxBenefit;
  const brackets = isCapped ? withoutChildren : withChildren;
  const cappedBenefit = isCapped ? maxBenefit : 0;
  const scaleTax = sumTax(brackets);
  const grossTax = scaleTax - cappedBenefit;

  const rebateBase = household === 'couple' ? REBATE.couple : REBATE.single;
  const rebate = Math.min(grossTax, Math.max(0, rebateBase - grossTax * REBATE.rate));
  const tax = grossTax - rebate;

  return {
    shares,
    brackets,
    /** Le rang de la tranche marginale dans `brackets`. */
    marginalIndex: Math.max(
      0,
      brackets.findLastIndex((bracket) => bracket.income > 0),
    ),
    scaleTax,
    cappedBenefit,
    rebate,
    tax,
    /** En %. */
    averageRate: income ? (tax / income) * 100 : 0,
  };
}
