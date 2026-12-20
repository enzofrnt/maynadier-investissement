import clsx from 'clsx';

import { Container } from '@/components/Container';

const REVIEWS = [
  {
    quote:
      '« C’est quelqu’un de très humain, extrêmement à l’écoute et toujours d’une clarté sans faille dans ses explications. »',
    source: 'Valentin, extrait d’un avis Google du 16 juin 2023',
  },
  {
    quote: '« Je recommande, très à l’écoute, hyper réactif et de très bon conseil. »',
    source: 'Sarah, avis Google du 17 juin 2023',
  },
  {
    quote:
      '« Il a une très bonne approche notamment pour les débutants et sera toujours à l’écoute et disponible pour vous. »',
    source: 'Mathys, extrait d’un avis Google du 20 juin 2023',
  },
];

export function ReviewsSection() {
  return (
    <Container className="grid gap-7 md:grid-cols-[1.35fr_1fr] md:gap-x-18 md:gap-y-8.5">
      <h2 className="col-span-full text-moyen">Ce que les clients en disent</h2>
      {REVIEWS.map(({ quote, source }, index) => (
        <figure key={source} className={clsx(index === 0 && 'row-span-2')}>
          <blockquote
            className={clsx(
              'font-titre font-medium',
              index === 0
                ? 'text-[clamp(28px,3.3vw,42px)] leading-[1.2] tracking-[-0.02em] text-petrole'
                : 'text-[22px] leading-[1.35]',
            )}
          >
            {quote}
          </blockquote>
          <figcaption className="mt-3 text-[15px] text-brun">{source}</figcaption>
        </figure>
      ))}
      <p className="col-span-full mt-1.75 text-[14px]">
        Trois avis choisis parmi les dix publiés sur Google en juin 2023, note moyenne de 5 sur 5.
      </p>
    </Container>
  );
}
