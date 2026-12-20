import { Link } from 'react-router';

import { Container } from '@/components/Container';
import { StandaloneLink } from '@/components/TextLink';
import { FINZZACT, PATHS } from '@/config/site';

export function SolidaritySection() {
  return (
    <Container className="grid gap-8.5">
      <Link to={PATHS.recommend} className="block overflow-hidden rounded-[20px] md:rounded-bloc">
        <img
          src={FINZZACT.image}
          loading="lazy"
          width="2000"
          height="600"
          alt={FINZZACT.alt}
          className="w-full"
        />
      </Link>
      <div className="grid gap-7 md:grid-cols-[1.2fr_1fr] md:gap-x-16 md:gap-y-2.5">
        <h2 className="row-span-2 text-grand">Une recommandation peut aller plus loin</h2>
        <p>
          Une part des commissions soutient des associations de la Fondation Epic. Parler du cabinet
          autour de vous y contribue.
        </p>
        <p>
          <StandaloneLink to={PATHS.recommend}>Comment recommander</StandaloneLink>
        </p>
      </div>
    </Container>
  );
}
