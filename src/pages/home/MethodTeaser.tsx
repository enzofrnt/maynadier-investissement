import { ButtonLink } from '@/components/Button';
import { Container } from '@/components/Container';
import { Print } from '@/components/Print';
import { PATHS } from '@/config/site';

export function MethodTeaser() {
  return (
    <Container
      spacing="pt-18 pb-10 md:pt-30 md:pb-18"
      className="grid items-center gap-7 md:grid-cols-[1.1fr_1fr] md:gap-20"
    >
      <div className="text-[18px]">
        <h2 className="text-grand">On écoute d’abord, on note ensuite</h2>
        <p className="mt-5.5 max-w-[44ch]">
          Quatre rendez-vous pour passer de vos questions à vos décisions, puis un suivi dans la
          durée.
        </p>
        <p className="mt-5.5">
          <ButtonLink to={`${PATHS.solutions}#methode`} variant="secondary">
            Voir le déroulé complet
          </ButtonLink>
        </p>
      </div>
      <Print
        src="/photos/ecoute.jpg"
        alt="Théo Maynadier à table, stylo en main, à l’écoute"
        caption="Vos projets, avant les produits."
        className="-rotate-2"
        imageClass="aspect-[1/0.8]"
      />
    </Container>
  );
}
