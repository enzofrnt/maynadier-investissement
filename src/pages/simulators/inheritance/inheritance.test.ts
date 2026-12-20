import { describe, expect, it } from 'vitest';

import { computeInheritance } from './inheritance';

describe('computeInheritance', () => {
  it('applique l’abattement puis le barème progressif à un enfant', () => {
    const result = computeInheritance({ share: 150_000, heir: 'child' });
    expect(result.taxable).toBe(50_000);
    expect(result.duties).toBeCloseTo(8194.35, 2);
    expect(result.topRate).toBe(20);
  });

  it('exonère l’époux et le partenaire de PACS', () => {
    const result = computeInheritance({ share: 500_000, heir: 'spouse' });
    expect(result).toMatchObject({ exempt: true, duties: 0, net: 500_000 });
  });

  it('applique le taux unique du neveu', () => {
    const { duties } = computeInheritance({ share: 100_000, heir: 'nephew' });
    expect(duties).toBeCloseTo(50_618.15, 2);
  });

  it('retrouve l’exemple officiel d’un frère', () => {
    const { duties } = computeInheritance({ share: 50_000, heir: 'sibling' });
    expect(duties).toBeCloseTo(12_887.6, 2);
  });

  it('taxe un cousin germain à 55 % et une personne sans lien à 60 %', () => {
    const duties = (heir: 'relative' | 'other') =>
      computeInheritance({ share: 101_594, heir }).duties;
    expect(duties('relative')).toBeCloseTo(55_000, 6);
    expect(duties('other')).toBeCloseTo(60_000, 6);
  });

  it('ne prend rien sous l’abattement', () => {
    const result = computeInheritance({ share: 80_000, heir: 'child' });
    expect(result).toMatchObject({ duties: 0, untaxed: 80_000, topRate: 0 });
  });
});
