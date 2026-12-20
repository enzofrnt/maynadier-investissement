import clsx from 'clsx';

import type { SimulatorProps } from './shared/SimulatorPanel';

export function RetirementPanel({ active }: SimulatorProps) {
  return (
    <section
      id="retraite"
      role="tabpanel"
      aria-labelledby="onglet-retraite"
      className={clsx(
        'col-start-1 row-start-1 grid min-w-0 content-start p-2 md:content-stretch md:p-3',
        !active && 'invisible',
      )}
    >
      <a
        href="https://www.info-retraite.fr"
        className="flex flex-col rounded-[16px] pb-6.5 transition-colors duration-250 hover:bg-gris"
      >
        <img
          src="https://images.unsplash.com/photo-1508963493744-76fce69379c0?w=1800&q=75"
          alt=""
          loading="lazy"
          className="mb-6.5 h-0 min-h-45 w-full flex-[1_1_220px] rounded-[14px] object-cover object-[50%_62%]"
        />
        <h2 className="mx-3 mb-2 text-petit underline decoration-cuivre decoration-3 underline-offset-8 md:mx-6">
          Votre retraite
        </h2>
        <p className="px-3 text-[17px] md:px-6 md:text-[18px]">
          Consultez votre relevé de carrière et une estimation de votre pension, sur le site
          officiel info-retraite.fr.
        </p>
      </a>
    </section>
  );
}
