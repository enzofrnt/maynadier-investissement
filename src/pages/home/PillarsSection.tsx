import { Link } from 'react-router';

import { Block } from '@/components/Block';
import { Container } from '@/components/Container';
import { SectionHeading } from '@/components/SectionHeading';
import { PATHS } from '@/config/site';

const PILLARS = [
  { id: 'immobilier', name: 'Immobilier', text: 'Louer, acheter à plusieurs, emprunter.' },
  {
    id: 'placements',
    name: 'Placements',
    text: 'Faire travailler votre épargne, au risque que vous acceptez.',
  },
  {
    id: 'fiscalite',
    name: 'Fiscalité',
    text: 'Payer l’impôt dû, et connaître les choix que la loi vous laisse.',
  },
  { id: 'succession', name: 'Succession', text: 'Décider qui reçoit quoi, et quand.' },
  {
    id: 'entreprise',
    name: 'Entreprise',
    text: 'Protéger le dirigeant, associer les salariés, préparer la suite.',
  },
];

export function PillarsSection() {
  return (
    <>
      <Container spacing="pt-9 md:pt-14">
        <SectionHeading title="Cinq piliers, regardés ensemble">
          Un achat immobilier change votre impôt. Un placement change votre succession. Nous
          étudions l’ensemble avant de toucher à une partie.
        </SectionHeading>
      </Container>
      <Block
        as="div"
        relief="valleys"
        className="mt-14 px-2 py-5 md:px-[max(48px,calc((100%-1140px)/2))] md:pt-11 md:pb-12"
      >
        <ul>
          {PILLARS.map(({ id, name, text }) => (
            <li key={id}>
              <Link
                to={`${PATHS.solutions}#${id}`}
                className="grid items-center gap-x-10 gap-y-2 rounded-[20px] px-3.5 py-3.75 transition duration-400 ease-souple hover:translate-x-2.5 hover:bg-white focus-visible:translate-x-2.5 focus-visible:bg-white md:grid-cols-[minmax(260px,0.85fr)_1fr] md:px-7 md:py-4.75"
              >
                <b className="font-titre text-[clamp(34px,4.4vw,58px)] leading-none font-medium tracking-[-0.03em] text-petrole">
                  {name}
                </b>
                <span>{text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Block>
    </>
  );
}
