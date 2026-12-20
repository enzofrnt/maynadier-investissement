import { describe, expect, it } from 'vitest';

import { computeSavings, findTurningPoint, projectSavings } from './savings';

const input = { initialAmount: 0, monthly: 100, years: 45 };

describe('computeSavings', () => {
  it('additionne les versements quand le rendement est nul', () => {
    const result = computeSavings({ ...input, rate: 0 });
    expect(result).toMatchObject({ total: 54_000, deposited: 54_000, gain: 0 });
  });

  it('fait rapporter les versements à partir de l’année suivante', () => {
    expect(computeSavings({ ...input, years: 1, rate: 5 }).total).toBeCloseTo(1200, 6);
    expect(computeSavings({ ...input, years: 2, rate: 5 }).total).toBeCloseTo(2460, 6);
  });

  it('accepte une perte', () => {
    expect(computeSavings({ ...input, rate: -5 }).gain).toBeLessThan(0);
  });
});

describe('findTurningPoint', () => {
  it('trouve l’année où les gains dépassent les versements', () => {
    const projection = projectSavings({ ...input, rate: 10 });
    const turningPoint = findTurningPoint(projection);
    expect(turningPoint).toBeDefined();
    const previous = projection[(turningPoint?.year ?? 0) - 1];
    expect(previous && previous.gain <= previous.deposited).toBe(true);
  });

  it('ne trouve rien sans rendement', () => {
    expect(findTurningPoint(projectSavings({ ...input, rate: 0 }))).toBeUndefined();
  });
});
