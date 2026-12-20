import { Link } from 'react-router';

import { Accordion } from '@/components/Accordion';
import { Block } from '@/components/Block';
import { CallToAction } from '@/components/CallToAction';
import { Container } from '@/components/Container';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { Print } from '@/components/Print';
import { StepList } from '@/components/StepList';

import { COMMITMENTS, GLOSSARY, KEY_IDEAS, STEPS } from './content';
import { PILLAR_COLORS } from './pillarColors';
import { PILLARS } from './pillars';
import { PillarTabs } from './PillarTabs';
import { VideoSection } from './VideoSection';

export function SolutionsPage() {
  return (
    <Layout
      title="Ingénierie patrimoniale, MAYNADIER Patrimoine"
      description="Immobilier, placements, fiscalité, succession, entreprise : les solutions expliquées simplement, avec leurs limites, et le déroulé des rendez-vous."
    >
      <PageHeader
        title="L’ingénierie patrimoniale, sans le jargon"
        intro="Regarder tout ce que vous avez, tout ce que vous voulez, puis choisir les bons outils. Dans cet ordre."
      >
        <nav
          aria-label="Les cinq piliers"
          className="mx-2 flex flex-wrap gap-0.75 rounded-panneau bg-white p-2.5 text-noir [--contour:var(--color-petrole)] md:mx-3 md:flex-nowrap md:p-4"
        >
          {PILLARS.map(({ id, name }) => (
            <Link
              key={id}
              to={`#${id}`}
              className={`flex min-h-15 flex-[1_1_30%] items-end rounded-[11px] px-3 py-2.75 font-titre text-[18px] leading-[1.1] font-medium transition-[flex-grow] duration-500 ease-souple hover:grow-[1.35] focus-visible:grow-[1.35] md:min-h-21 md:flex-1 md:px-4.5 md:py-3.5 md:text-[22px] ${PILLAR_COLORS[id].tile}`}
            >
              {name}
            </Link>
          ))}
        </nav>
      </PageHeader>

      <main>
        <PillarTabs />

        <Block
          id="methode"
          relief="steps"
          className="mt-14 grid grid-cols-[minmax(0,1fr)] items-center gap-9 px-5 pt-7.5 pb-9.5 md:grid-cols-2 md:gap-19 md:py-19 md:pr-16 md:pl-15"
        >
          <Print
            src="/photos/ecoute.jpg"
            alt="Théo Maynadier à table, stylo en main, à l’écoute"
            caption="On écoute d’abord, on note ensuite."
            className="-rotate-2"
            imageClass="aspect-[1/0.94] object-[60%_50%]"
            lazy
          />
          <div>
            <h2 className="mb-6.5 text-grand md:mb-8.5">
              Quatre <span className="whitespace-nowrap">rendez-vous,</span> puis un suivi
            </h2>
            <StepList steps={STEPS} small />
          </div>
        </Block>

        <Container
          id="cadre"
          spacing="pt-16 pb-8 md:pt-28 md:pb-16"
          className="grid gap-7 md:grid-cols-[1fr_1.5fr] md:gap-16"
        >
          <h2 className="text-grand">Le cadre, par écrit</h2>
          <dl className="grid gap-7">
            {COMMITMENTS.map(({ title, text }) => (
              <div key={title}>
                <dt className="mb-1.5 font-titre text-[25px] leading-[1.2] font-medium">{title}</dt>
                <dd className="max-w-[56ch]">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>

        <VideoSection />

        <Container>
          <h2 className="mb-7 max-w-[16ch] text-grand md:mb-11">
            Quatre idées qui évitent bien des erreurs
          </h2>
          <div className="gap-18 md:columns-2">
            {KEY_IDEAS.map(({ title, text }) => (
              <div key={title} className="break-inside-avoid pb-9.5">
                <h3 className="mb-2.5 text-[27px] leading-[1.15]">{title}</h3>
                <p className="max-w-[50ch]">{text}</p>
              </div>
            ))}
          </div>
        </Container>

        <Container
          spacing="pt-9 pb-16 md:pt-14"
          className="grid gap-7 md:grid-cols-[1fr_1.5fr] md:gap-x-16 md:gap-y-6"
        >
          <h2 className="text-moyen">Les mots qui reviennent souvent</h2>
          <Accordion
            headerClass="min-h-12.5"
            items={GLOSSARY.map(({ title, text }) => ({
              title,
              content: <p className="max-w-[58ch] pb-4">{text}</p>,
            }))}
          />
        </Container>

        <CallToAction
          title="Et dans votre cas ?"
          text="Le premier rendez-vous sert à poser vos questions et à voir si je peux vous être utile."
          button="Choisir un créneau"
        />
      </main>
    </Layout>
  );
}
