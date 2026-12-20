import clsx from 'clsx';

import { Accordion } from '@/components/Accordion';
import { Block } from '@/components/Block';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { TabList } from '@/components/TabList';
import { StandaloneLink } from '@/components/TextLink';
import { useHashTab } from '@/lib/useHashTab';

import { PILLAR_COLORS } from './pillarColors';
import { PILLARS, type Pillar, type PillarId, type Solution } from './pillars';

const TABS = PILLARS.map(({ id, name }) => ({ id, label: name }));
const PILLAR_IDS: readonly [PillarId, ...PillarId[]] = [
  'immobilier',
  'placements',
  'fiscalite',
  'succession',
  'entreprise',
];

export function PillarTabs() {
  const [active, select] = useHashTab(PILLAR_IDS);

  return (
    <Container id="piliers" spacing="pt-16 pb-12 md:pt-26 md:pb-21">
      <SectionHeading title="Une solution se choisit quand on l’a comprise">
        Nous comparons un large choix de solutions. Ouvrez celle qui vous parle : à quoi elle sert,
        à qui elle convient, ce qu’elle implique.
      </SectionHeading>
      <Block
        as="div"
        relief="valleys"
        className="grid min-h-130 grid-cols-[minmax(0,1fr)] items-start md:grid-cols-[270px_1fr]"
      >
        <TabList
          label="Les cinq piliers"
          tabs={TABS}
          active={active}
          onSelect={select}
          className="flex sans-ascenseur gap-0.5 px-2.5 pt-2.5 max-md:overflow-x-auto md:flex-col md:gap-1 md:pt-12 md:pr-0 md:pb-9 md:pl-6"
          tabClass={(selected, id) =>
            clsx(
              'flex-none rounded-t-[16px] px-3.75 py-3.5 text-center font-titre text-[18px] leading-[1.15] font-medium tracking-[-0.02em] whitespace-nowrap transition-colors duration-250',
              'md:rounded-l-[20px] md:rounded-tr-none md:px-5.5 md:py-4.25 md:text-left md:text-[27px] md:whitespace-normal',
              'flex items-center gap-2.5 before:size-4 before:flex-none before:rounded-[5px] before:ring-2 before:ring-white md:gap-3.5 md:before:size-5',
              PILLAR_COLORS[id].swatch,
              selected ? 'bg-white' : 'hover:bg-white/55',
            )
          }
        />
        {/* Les panneaux partagent la même case : la hauteur est celle du plus grand */}
        <div className="grid">
          {PILLARS.map((pillar) => (
            <PillarPanel key={pillar.id} pillar={pillar} active={pillar.id === active} />
          ))}
        </div>
      </Block>
      <p className="mt-4 text-[14px]">
        Information générale, qui ne remplace pas un conseil personnalisé. Les règles fiscales
        dépendent de votre situation et peuvent changer.
      </p>
    </Container>
  );
}

function PillarPanel({ pillar, active }: { pillar: Pillar; active: boolean }) {
  return (
    <section
      id={pillar.id}
      role="tabpanel"
      aria-labelledby={`onglet-${pillar.id}`}
      className={clsx(
        'col-start-1 row-start-1 mx-2 mb-2 min-w-0 rounded-b-[18px] bg-white px-5 pt-7 pb-5.5',
        'md:my-3 md:mr-3 md:ml-0 md:min-h-152.5 md:rounded-panneau md:px-11 md:pt-11.5 md:pb-8.5',
        !active && 'invisible',
      )}
    >
      <h3 className="mb-6 max-w-[17ch] text-petit">{pillar.title}</h3>
      <Accordion
        headerClass="min-h-14 gap-4 py-2"
        items={pillar.solutions.map((solution) => ({
          title: solution.name,
          content: <SolutionDetails {...solution} />,
        }))}
      />
      {pillar.tool && (
        <p className="mt-3">
          <StandaloneLink to={pillar.tool.to}>{pillar.tool.label}</StandaloneLink>
        </p>
      )}
    </section>
  );
}

function SolutionDetails({ purpose, audience, warning }: Solution) {
  const rowClass = 'grid gap-0.5 md:grid-cols-[140px_1fr] md:gap-4';

  return (
    <dl className="grid gap-3.5 pt-1.5 pb-5.5 [&_dd]:max-w-[54ch] [&_dt]:font-bold">
      <div className={rowClass}>
        <dt>À quoi ça sert</dt>
        <dd>{purpose}</dd>
      </div>
      <div className={rowClass}>
        <dt>Pour vous si</dt>
        <dd>{audience}</dd>
      </div>
      {/* Le risque s'affiche dans la même taille que l'avantage */}
      <div
        className={clsx(
          rowClass,
          '-mx-2.5 rounded-[16px] bg-gris px-2.5 py-3.5 md:-mx-4.5 md:px-4.5 md:py-4',
        )}
      >
        <dt className="text-brun">À savoir avant</dt>
        <dd>{warning}</dd>
      </div>
    </dl>
  );
}
