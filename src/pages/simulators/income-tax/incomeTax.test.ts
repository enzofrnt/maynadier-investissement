import { describe, expect, it } from 'vitest';

import { computeIncomeTax } from './incomeTax';

describe('computeIncomeTax', () => {
  it('applique le barème progressif', () => {
    const result = computeIncomeTax({ income: 36_000, household: 'single', children: 0 });
    expect(result.tax).toBeCloseTo(3903.99, 2);
    expect(result.brackets[result.marginalIndex]?.rate).toBe(30);
  });

  it.each([
    ['single', 30_000, 2103.99],
    ['couple', 60_000, 4207.98],
    ['couple', 90_000, 13_207.98],
  ] as const)('retrouve l’exemple officiel : %s, %i €', (household, income, expected) => {
    expect(computeIncomeTax({ income, household, children: 0 }).tax).toBeCloseTo(expected, 2);
  });

  it('compte les parts du foyer', () => {
    const shares = (household: 'single' | 'couple' | 'singleParent', children: number) =>
      computeIncomeTax({ income: 50_000, household, children }).shares;
    expect(shares('single', 0)).toBe(1);
    expect(shares('couple', 2)).toBe(3);
    expect(shares('couple', 3)).toBe(4);
    expect(shares('singleParent', 1)).toBe(2);
    expect(shares('singleParent', 0)).toBe(1);
  });

  it('plafonne l’avantage lié aux enfants', () => {
    const without = computeIncomeTax({ income: 200_000, household: 'couple', children: 0 });
    const withTwo = computeIncomeTax({ income: 200_000, household: 'couple', children: 2 });
    expect(withTwo.cappedBenefit).toBe(3614);
    expect(without.tax - withTwo.tax).toBeCloseTo(3614, 6);
  });

  it('retire la décote des petits impôts, sans descendre sous zéro', () => {
    const small = computeIncomeTax({ income: 13_000, household: 'single', children: 0 });
    expect(small.rebate).toBeGreaterThan(0);
    expect(small.tax).toBe(0);
  });

  it('accepte un revenu nul', () => {
    const result = computeIncomeTax({ income: 0, household: 'single', children: 0 });
    expect(result).toMatchObject({ tax: 0, averageRate: 0, marginalIndex: 0 });
  });
});
