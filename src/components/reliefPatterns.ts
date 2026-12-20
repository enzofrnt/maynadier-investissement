/** Une couche du relief. `level` va de 0, la plus sombre, à 1, la plus claire. */
interface ReliefLayer {
  d: string;
  level: number;
  rotation?: number;
  /** Épaisseur du trait, quand la couche est un ruban et non une surface. */
  band?: number;
}

const spread = <T>(items: readonly T[], draw: (item: T) => string): ReliefLayer[] =>
  items.map((item, index) => ({ d: draw(item), level: index / (items.length - 1) }));

function contour(radius: number) {
  const points = Array.from({ length: 72 }, (_, index) => {
    const angle = (index * Math.PI) / 36;
    const r =
      radius *
      (1 +
        0.055 * Math.sin(2 * angle + 0.6) +
        0.03 * Math.sin(3 * angle + radius / 420) +
        0.012 * Math.sin(5 * angle - radius / 300));
    return `${(1130 + r * 1.12 * Math.cos(angle)).toFixed(0)} ${(395 + r * Math.sin(angle)).toFixed(0)}`;
  });
  return `M${points.join('L')}Z`;
}

function valley([top, height, phase]: readonly [number, number, number]) {
  let d = `M-60 1000L-60 ${top}`;
  for (let x = -60; x <= 1660; x += 20) {
    const wave = Math.sin(x / 330 + phase) + 0.45 * Math.sin(x / 170 + phase * 2.1);
    d += `L${x} ${(top + height * wave).toFixed(1)}`;
  }
  return `${d}L1660 1000Z`;
}

const VALLEYS = [
  [70, 60, 0.4],
  [190, 75, 2],
  [320, 70, 3.7],
  [440, 85, 5.2],
  [570, 65, 0.9],
  [690, 60, 2.8],
  [800, 45, 4.4],
] as const;

const STEPS = [
  { x: -60, y: 800, level: 0 },
  { x: 560, y: 590, level: 0.38 },
  { x: 900, y: 360, level: 0.7 },
  { x: 1270, y: 130, level: 1 },
];

const MONOGRAM = 'M-40 1160L190 150L560 720L1080 70L1330 1160';
const SHEET =
  'M480 -60H1690a46 46 0 0 1 46 46V1074a46 46 0 0 1 -46 46H480a46 46 0 0 1 -46 -46V-14a46 46 0 0 1 46 -46Z';

export const RELIEF_PATTERNS = {
  contours: spread([1250, 1090, 960, 800, 690, 545, 450, 330, 215, 125], contour),
  valleys: spread(VALLEYS, valley).map((layer) => ({ ...layer, level: 1 - layer.level })),
  monogram: [700, 580, 460, 340, 220, 110].map((band, index) => ({
    d: MONOGRAM,
    level: index / 5,
    band,
  })),
  pages: Array.from({ length: 8 }, (_, index) => ({
    d: SHEET,
    level: index / 7,
    rotation: -64 + index * 11.5,
  })),
  steps: STEPS.map(({ x, y, level }) => ({
    d: `M${x} 1000V${y + 50}a50 50 0 0 1 50 -50H1700V1000Z`,
    level,
  })),
} satisfies Record<string, ReliefLayer[]> as Record<
  'contours' | 'valleys' | 'monogram' | 'pages' | 'steps',
  ReliefLayer[]
>;

export type ReliefPattern = keyof typeof RELIEF_PATTERNS;
