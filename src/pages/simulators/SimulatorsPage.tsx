import clsx from 'clsx';

import { CallToAction } from '@/components/CallToAction';
import { Container } from '@/components/Container';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { TabList } from '@/components/TabList';
import { InlineLink } from '@/components/TextLink';
import { useHashTab } from '@/lib/useHashTab';

import { CreditSimulator } from './credit/CreditSimulator';
import { IncomeTaxSimulator } from './income-tax/IncomeTaxSimulator';
import { InheritanceSimulator } from './inheritance/InheritanceSimulator';
import { RetirementPanel } from './RetirementPanel';
import { SavingsSimulator } from './savings/SavingsSimulator';

const TABS = [
  { id: 'credit', label: 'Crédit' },
  { id: 'epargne', label: 'Épargne' },
  { id: 'succession', label: 'Succession' },
  { id: 'impot', label: 'Impôt' },
  { id: 'retraite', label: 'Retraite' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const TAB_IDS: readonly [TabId, ...TabId[]] = [
  'credit',
  'epargne',
  'succession',
  'impot',
  'retraite',
];

export function SimulatorsPage() {
  const [active, select] = useHashTab(TAB_IDS);

  return (
    <Layout
      title="Simulateurs crédit, épargne, succession et impôt, MAYNADIER Patrimoine"
      description="Estimez une mensualité de crédit, une épargne régulière, des droits de succession ou votre tranche d’imposition en quelques secondes."
    >
      <PageHeader
        title="Posez vos chiffres, voyez l’ordre de grandeur"
        intro="Les calculs se font dans votre navigateur. Rien n’est envoyé ni enregistré."
      >
        <TabList
          label="Simulateurs"
          tabs={TABS}
          active={active}
          onSelect={select}
          className="flex sans-ascenseur gap-1 px-3 max-md:overflow-x-auto md:flex-wrap md:px-9"
          tabClass={(selected) =>
            clsx(
              'rounded-t-[20px] px-3.75 py-3.5 font-titre text-[18px] leading-[1.1] font-medium whitespace-nowrap transition-colors duration-200 md:px-6 md:py-4.5 md:text-[23px]',
              selected ? 'bg-white text-noir' : 'hover:bg-petrole-onglet',
            )
          }
        />
        {/* Les panneaux partagent la même case : la hauteur est celle du plus grand */}
        <div className="mx-2 grid rounded-panneau bg-white text-noir [--contour:var(--color-petrole)] md:mx-3">
          <CreditSimulator active={active === 'credit'} />
          <SavingsSimulator active={active === 'epargne'} />
          <InheritanceSimulator active={active === 'succession'} />
          <IncomeTaxSimulator active={active === 'impot'} />
          <RetirementPanel active={active === 'retraite'} />
        </div>
      </PageHeader>

      <main>
        <Limits />
        <CallToAction
          title="Un chiffre vous étonne ?"
          text="Notez-le. Nous le reprendrons ensemble avec votre situation complète."
          button="En parler avec Théo"
        />
      </main>
    </Layout>
  );
}

function Limits() {
  return (
    <Container
      spacing="pt-16 pb-8 md:pt-25 md:pb-14"
      className="grid gap-7 md:grid-cols-[1fr_1.5fr] md:gap-16"
    >
      <h2 className="text-moyen">Ce que ces calculs ne disent pas</h2>
      <div className="space-y-4 *:max-w-[62ch]">
        <p>
          <strong>Crédit.</strong> Mensualité constante, sans frais de dossier ni de garantie. Votre
          banque peut calculer l’assurance autrement. Ce n’est pas une offre de prêt.
        </p>
        <p>
          <strong>Épargne.</strong> Les rendements sont des hypothèses, pas des prévisions. Ils sont
          supposés constants, ce qui n’arrive jamais. Plus un rendement espéré est élevé, plus le
          risque de perte l’est aussi. Les versements d’une année commencent à rapporter l’année
          suivante. Impôts, frais et inflation ne sont pas comptés.
        </p>
        <p>
          <strong>Impôt.</strong> Barème 2026 sur les revenus de 2025, vérifié sur{' '}
          <InlineLink to="https://www.service-public.gouv.fr/particuliers/vosdroits/F1419">
            service-public.gouv.fr
          </InlineLink>
          , page du 12 novembre 2026. Plafond de l’avantage pour enfants et décote compris. Hors
          réductions et crédits d’impôt, garde alternée, handicap, revenus taxés à part et
          contribution sur les hauts revenus.
        </p>
        <p>
          <strong>Succession.</strong> Barème vérifié sur{' '}
          <InlineLink to="https://www.service-public.gouv.fr/particuliers/vosdroits/F35794">
            service-public.gouv.fr
          </InlineLink>
          , page du 19 août 2026. Hors assurance-vie, donations des quinze dernières années,
          handicap et cas d’exonération particuliers.
        </p>
      </div>
    </Container>
  );
}
