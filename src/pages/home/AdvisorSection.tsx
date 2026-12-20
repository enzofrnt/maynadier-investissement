import { Container } from '@/components/Container';
import { Print } from '@/components/Print';

export function AdvisorSection() {
  return (
    <Container
      id="cabinet"
      spacing="pt-18 pb-10 md:pt-32 md:pb-24"
      className="grid grid-cols-[minmax(0,1fr)] items-center gap-8.5 md:grid-cols-[1.12fr_1fr] md:gap-22"
    >
      <div className="relative isolate h-117.5 md:h-160">
        <div className="absolute top-6 right-5 bottom-12.5 left-0 -z-10 -rotate-3 rounded-bloc bg-cuivre md:top-8.5 md:right-17.5 md:bottom-15" />
        <Print
          src="/photos/portrait.jpg"
          alt="Théo Maynadier, souriant, en veste bleue"
          caption="Théo Maynadier"
          className="absolute top-0 left-3 w-102.5 max-w-[76%] -rotate-[1.4deg] md:left-8.5"
          imageClass="aspect-[4/4.75] object-[50%_20%]"
        />
        <Print
          src="/photos/scene.jpg"
          alt="Théo Maynadier sur scène, micro en main"
          caption="Sur scène, pour expliquer les SCPI."
          className="absolute right-0 bottom-0 w-63 max-w-[46%] rotate-4"
          imageClass="aspect-[1/0.95]"
          captionClass="px-1 text-[14px] md:px-2.5 md:text-[16px]"
        />
      </div>
      <div>
        <h2 className="mb-6.5 max-w-[11ch] text-grand">Votre conseiller a un visage</h2>
        <div className="space-y-4 text-[16px] *:max-w-[46ch] md:text-[18px]">
          <p>
            Je viens de la qualité aéronautique. J’y ai appris à vérifier, à documenter et à
            expliquer chaque décision.
          </p>
          <p>
            Depuis 2020, je fais la même chose avec le patrimoine des particuliers et des
            entreprises, à Toulouse et partout en France. Vous comprenez chaque solution avant de la
            choisir, et je reste votre interlocuteur ensuite.
          </p>
          <p>
            Je suis habilité sur trois métiers : le conseil en investissements financiers,
            l’assurance et le crédit. Vos projets se regardent donc ensemble, au même endroit.
          </p>
        </div>
      </div>
    </Container>
  );
}
