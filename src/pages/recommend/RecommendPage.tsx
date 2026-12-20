import { ButtonLink } from '@/components/Button';
import { Container } from '@/components/Container';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { StepList } from '@/components/StepList';
import { StandaloneLink } from '@/components/TextLink';
import { CONTACT, FINZZACT } from '@/config/site';

import { ShareActions } from './ShareActions';

const STEPS = [
  {
    mark: '1',
    title: 'Vous parlez du cabinet',
    text: 'À quelqu’un qui se pose des questions sur son épargne, sa maison ou sa retraite.',
  },
  {
    mark: '2',
    title: 'Vous transmettez ma fiche',
    text: 'Par message ou par mail. Vous ne me donnez pas ses coordonnées : il garde la main.',
  },
  {
    mark: '3',
    title: 'Il m’appelle s’il le souhaite',
    text: 'Nous faisons connaissance, et nous voyons si je peux lui être utile.',
  },
];

const DONATIONS = [
  {
    from: 'Le conseiller participant',
    before: 'reverse ',
    amount: '1 %',
    after: ' de ses commissions et primes.',
  },
  { from: 'Finzzle groupe', before: 'ajoute ', amount: '25 %', after: ' du total collecté.' },
  {
    from: 'Premiers dons',
    before: '',
    amount: '200 000 €',
    after: ' en 2022, et autant en 2023, pour l’ensemble du réseau.',
  },
];

export function RecommendPage() {
  return (
    <Layout
      title="Recommander le cabinet et soutenir la Fondation Epic, MAYNADIER Patrimoine"
      description="Comment recommander MAYNADIER Patrimoine, et comment chaque recommandation peut aider des associations de la Fondation Epic."
    >
      <PageHeader
        title="Recommander, c’est aussi donner un coup de main"
        intro="Transmettez ma fiche de contact à un proche. S’il devient client, une part des commissions soutient des associations."
        actions={<ShareActions />}
        aside={<BusinessCard />}
      />
      <main>
        <Container
          spacing="pt-16 pb-8 md:pt-26 md:pb-18"
          className="grid gap-7 md:grid-cols-[1fr_1.2fr] md:gap-16"
        >
          <h2 className="text-grand">Trois gestes, et c’est votre proche qui décide</h2>
          <StepList steps={STEPS} />
        </Container>

        <Container>
          <a href={FINZZACT.url} className="block overflow-hidden rounded-[20px] md:rounded-bloc">
            <img
              src={FINZZACT.image}
              width="2000"
              height="600"
              alt={FINZZACT.alt}
              className="w-full"
            />
          </a>
          <div className="mt-12 grid gap-7 md:grid-cols-[1.2fr_1fr] md:gap-16">
            <div className="space-y-4">
              <h2 className="mb-5 text-grand">Où va l’argent</h2>
              <p>
                FinzzAct est le programme solidaire de Finzzle groupe, le réseau auquel le cabinet
                est adossé. Les dons vont à la Fondation Epic, qui choisit et suit des associations
                pour l’enfance, l’éducation et la planète.
              </p>
              <p>
                Vous ne versez rien. Votre recommandation ouvre la possibilité d’un don, sans
                montant fixé à l’avance.
              </p>
              <p className="flex flex-wrap items-center gap-5.5">
                <ButtonLink to={FINZZACT.url} variant="secondary">
                  Découvrir FinzzAct
                </ButtonLink>
                <StandaloneLink to="https://epic.foundation/fr/accueil/">
                  La Fondation Epic
                </StandaloneLink>
              </p>
            </div>
            <dl className="grid content-start gap-5.5">
              {DONATIONS.map(({ from, before, amount, after }) => (
                <div key={from}>
                  <dt className="font-bold text-brun">{from}</dt>
                  <dd className="text-[20px]">
                    {before}
                    <strong className="font-titre text-[34px] leading-[1.2] tracking-[-0.03em] whitespace-nowrap text-petrole">
                      {amount}
                    </strong>
                    {after}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-7 text-[14px]">
            Règles et montants publiés par Finzzle groupe sur la page FinzzAct, consultée en
            décembre 2026.
          </p>
        </Container>
      </main>
    </Layout>
  );
}

/** La carte de visite, posée sur deux cartons de couleur. */
function BusinessCard() {
  return (
    <div className="relative isolate mx-auto mt-10 mb-16 w-[min(430px,84%)]">
      <div className="absolute inset-0 -z-10 -rotate-7 rounded-[14px] bg-petrole-carton" />
      <div className="absolute inset-0 -z-10 rotate-5 rounded-[14px] bg-cuivre" />
      <div className="flex aspect-85/55 -rotate-[1.5deg] flex-col justify-between overflow-hidden rounded-[14px] bg-white px-7 py-6.5 text-[15.5px] leading-[1.45] text-noir shadow-tirage">
        <img
          src="/logo/logo-fond-clair.svg"
          alt="MAYNADIER Patrimoine"
          className="w-[74%] object-contain"
        />
        <p>
          <strong>{CONTACT.name}</strong>
          <br />
          Conseiller en gestion de patrimoine
          <br />
          {CONTACT.phone}
          <br />
          {CONTACT.email}
        </p>
      </div>
    </div>
  );
}
