import { RELIEF_PATTERNS, type ReliefPattern } from './reliefPatterns';

/** Intensité des couches selon la couleur du bloc qui porte le relief. */
const TONES = {
  light: { color: 'var(--color-gris)', strength: 0.5, shadow: 0.17 },
  petrole: { color: 'var(--color-petrole)', strength: 1, shadow: 0.46 },
  noir: { color: 'var(--color-noir)', strength: 1, shadow: 0.46 },
} as const;

export type ReliefTone = keyof typeof TONES;

interface ReliefProps {
  pattern: ReliefPattern;
  tone: ReliefTone;
}

/** Fond en relief : des couches ton sur ton, de la plus sombre à la plus claire. */
export function Relief({ pattern, tone }: ReliefProps) {
  const { color, strength, shadow } = TONES[tone];
  const mix = (target: string, percent: number) =>
    `color-mix(in srgb, ${color}, ${target} ${(percent * strength).toFixed(2)}%)`;
  const shade = (level: number) =>
    level < 0.72 ? mix('#000', (0.72 - level) * 42) : mix('#fff', (level - 0.72) * 22);
  const edge = mix('#fff', 19);
  const filter = `drop-shadow(0 12px 26px rgb(0 0 0 / ${shadow}))`;

  return (
    <svg
      className="pointer-events-none absolute inset-0 -z-10 size-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {RELIEF_PATTERNS[pattern].map(({ d, level, rotation, band }, index) => (
        <g key={index} transform={rotation ? `rotate(${rotation} 420 1120)` : undefined}>
          {band ? (
            <g style={{ filter }} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={d} stroke={edge} strokeWidth={band + 3} />
              <path d={d} stroke={shade(level)} strokeWidth={band} />
            </g>
          ) : (
            <path d={d} style={{ filter }} fill={shade(level)} stroke={edge} strokeWidth={1.5} />
          )}
        </g>
      ))}
    </svg>
  );
}
