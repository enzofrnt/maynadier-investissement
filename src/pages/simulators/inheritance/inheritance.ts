export type Heir = 'child' | 'spouse' | 'grandchild' | 'sibling' | 'nephew' | 'relative' | 'other';

interface Bracket {
  upTo: number;
  /** En %. */
  rate: number;
}

interface HeirRules {
  allowance: number;
  brackets: Bracket[];
}

const DIRECT_LINE: Bracket[] = [
  { upTo: 8072, rate: 5 },
  { upTo: 12_109, rate: 10 },
  { upTo: 15_932, rate: 15 },
  { upTo: 552_324, rate: 20 },
  { upTo: 902_838, rate: 30 },
  { upTo: 1_805_677, rate: 40 },
  { upTo: Infinity, rate: 45 },
];

/**
 * Barème des droits de succession, à revoir chaque année en janvier.
 * Source : service-public.gouv.fr, fiche F35794, page du 19 août 2026, relue le 20 décembre 2026.
 */
const RULES: Record<Exclude<Heir, 'spouse'>, HeirRules> = {
  child: { allowance: 100_000, brackets: DIRECT_LINE },
  grandchild: { allowance: 1594, brackets: DIRECT_LINE },
  sibling: {
    allowance: 15_932,
    brackets: [
      { upTo: 24_430, rate: 35 },
      { upTo: Infinity, rate: 45 },
    ],
  },
  nephew: { allowance: 7967, brackets: [{ upTo: Infinity, rate: 55 }] },
  // Jusqu'au 4e degré : cousin germain, grand-oncle, petit-neveu
  relative: { allowance: 1594, brackets: [{ upTo: Infinity, rate: 55 }] },
  other: { allowance: 1594, brackets: [{ upTo: Infinity, rate: 60 }] },
};

export interface Inheritance {
  exempt: boolean;
  /** L'abattement prévu par la loi pour ce lien. */
  legalAllowance: number;
  /** La part qui n'est pas taxée. */
  untaxed: number;
  taxable: number;
  duties: number;
  net: number;
  /** Le taux de la dernière tranche atteinte, en %. */
  topRate: number;
}

export function computeInheritance({ share, heir }: { share: number; heir: Heir }): Inheritance {
  if (heir === 'spouse') {
    return {
      exempt: true,
      legalAllowance: share,
      untaxed: share,
      taxable: 0,
      duties: 0,
      net: share,
      topRate: 0,
    };
  }

  const { allowance, brackets } = RULES[heir];
  const taxable = Math.max(0, share - allowance);
  let duties = 0;
  let topRate = 0;
  let from = 0;
  for (const { upTo, rate } of brackets) {
    if (taxable <= from) break;
    duties += ((Math.min(taxable, upTo) - from) * rate) / 100;
    topRate = rate;
    from = upTo;
  }

  return {
    exempt: false,
    legalAllowance: allowance,
    untaxed: Math.min(share, allowance),
    taxable,
    duties,
    net: share - duties,
    topRate,
  };
}
