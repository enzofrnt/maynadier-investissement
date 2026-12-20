import { useState } from 'react';
import { Link } from 'react-router';

import { Block } from '@/components/Block';
import { ButtonLink } from '@/components/Button';
import { Container } from '@/components/Container';
import { PATHS } from '@/config/site';
import { formatEuros } from '@/lib/format';

const LINKS = [
  {
    to: `${PATHS.solutions}#videos`,
    title: 'Six vidéos pour comprendre',
    text: 'Résidence principale, locatif, SCPI, placements, PME et fiscalité, expliqués simplement.',
  },
  {
    to: PATHS.news,
    title: 'À la page',
    text: 'L’actualité du patrimoine, lue et expliquée par votre conseiller.',
  },
  {
    to: PATHS.access,
    title: 'Déjà client ?',
    text: 'Vos espaces en ligne et les sites officiels sont réunis ici.',
  },
];

export function ExploreSection() {
  return (
    <Container className="grid items-center gap-7 md:grid-cols-[1.25fr_1fr] md:gap-14">
      <SavingsTeaser />
      <div className="grid gap-2.5">
        {LINKS.map(({ to, title, text }) => (
          <Link
            key={to}
            to={to}
            className="rounded-[20px] px-1 py-3.5 transition-colors duration-250 hover:bg-gris md:px-6 md:py-5"
          >
            <h3 className="mb-2 text-[28px] underline decoration-cuivre decoration-2 underline-offset-[6px]">
              {title}
            </h3>
            <p>{text}</p>
          </Link>
        ))}
      </div>
    </Container>
  );
}

const YEARS = 15;

/** Quinze ans de versements, sans aucun rendement. */
function SavingsTeaser() {
  const [monthly, setMonthly] = useState(300);
  const amountClass = 'whitespace-nowrap text-petrole tabular-nums';

  return (
    <Block as="div" className="px-5.5 py-8 md:px-12 md:pt-12 md:pb-12.5">
      <h2 className="mb-7.5 max-w-[14ch] text-[clamp(30px,3.5vw,44px)]">
        Mettre de côté, mois après mois
      </h2>
      <label htmlFor="essai" className="font-bold">
        Votre effort d’épargne par mois
      </label>
      <input
        type="range"
        id="essai"
        min={50}
        max={1500}
        step={50}
        value={monthly}
        onChange={(event) => {
          setMonthly(event.target.valueAsNumber);
        }}
        className="h-7 w-full cursor-pointer accent-petrole"
      />
      <p aria-live="polite" className="mt-4 mb-7 min-h-[4.7em] max-w-[34ch] text-[21px]">
        <strong className={amountClass}>{formatEuros(monthly)}</strong> par mois pendant quinze ans,
        c’est <strong className={amountClass}>{formatEuros(monthly * 12 * YEARS)}</strong> versés,
        avant tout gain ou perte.
      </p>
      <ButtonLink to={`${PATHS.simulators}#epargne`} variant="secondary">
        Continuer le calcul
      </ButtonLink>
    </Block>
  );
}
