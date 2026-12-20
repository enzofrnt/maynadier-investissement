import { describe, expect, it } from 'vitest';

import { computeCredit } from './credit';

describe('computeCredit', () => {
  it('calcule une mensualité constante, assurance comprise', () => {
    const credit = computeCredit({ amount: 250_000, years: 20, rate: 3.5, insuranceRate: 0.3 });
    expect(credit.monthlyPayment).toBeCloseTo(1449.9 + 62.5, 1);
    expect(credit.insurance).toBeCloseTo(15_000, 6);
  });

  it('accepte un taux nul', () => {
    const credit = computeCredit({ amount: 120_000, years: 10, rate: 0, insuranceRate: 0 });
    expect(credit.monthlyPayment).toBe(1000);
    expect(credit.interest).toBe(0);
  });

  it('rembourse tout le capital et répartit tous les intérêts', () => {
    const { schedule, interest } = computeCredit({
      amount: 200_000,
      years: 25,
      rate: 4,
      insuranceRate: 0.2,
    });
    const sum = (pick: (year: (typeof schedule)[number]) => number) =>
      schedule.reduce((total, year) => total + pick(year), 0);
    expect(sum((year) => year.capital)).toBeCloseTo(200_000, 4);
    expect(sum((year) => year.interest)).toBeCloseTo(interest, 4);
  });
});
