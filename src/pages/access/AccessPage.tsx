import clsx from 'clsx';

import { ArrowIcon } from '@/components/ArrowIcon';
import { Block } from '@/components/Block';
import { Container } from '@/components/Container';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { InlineLink } from '@/components/TextLink';
import { CONTACT } from '@/config/site';

import { CONTRACT_GROUPS, OFFICIAL_LINKS, type AccessLink } from './links';

const contractGroups = CONTRACT_GROUPS.map(({ title, links }) => ({
  title,
  links: links.filter((link) => link.visible),
})).filter(({ links }) => links.length > 0);

const officialLinks = OFFICIAL_LINKS.filter((link) => link.visible);

export function AccessPage() {
  return (
    <Layout
      title="Vos accès clients et sites utiles, MAYNADIER Patrimoine"
      description="Les espaces clients de vos contrats et les sites officiels, réunis sur une page."
    >
      <PageHeader
        title="Toutes vos portes, sur une seule page"
        intro="Vos contrats sont chez nos partenaires. Cliquez sur le logo qui figure sur votre relevé pour ouvrir votre espace."
      />
      <main>
        <Block
          relief="valleys"
          className="mt-2 px-3.5 pt-9 pb-4.5 md:mt-3 md:px-[max(36px,calc((100%-1140px)/2))] md:pt-18 md:pb-16"
        >
          <h2 className="mx-1.5 mb-5.5 text-moyen md:mx-0 md:mb-8.5">Choisissez votre contrat</h2>
          {contractGroups.map(({ title, links }) => (
            <div key={title} className="not-last:mb-9.5">
              {/* Un seul groupe : son titre n'apprend rien */}
              {contractGroups.length > 1 && <h3 className="mb-4 text-[25px]">{title}</h3>}
              <ul className="grid grid-cols-2 gap-2 md:grid-cols-[repeat(auto-fill,minmax(210px,1fr))] md:gap-3.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <ContractTile {...link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Block>

        <Container
          spacing="pt-12 pb-2 md:pt-18 md:pb-4"
          className="grid gap-x-14 gap-y-7 md:grid-cols-[260px_1fr]"
        >
          <h2 className="text-[clamp(30px,3.4vw,42px)]">Les sites officiels</h2>
          <ul>
            {officialLinks.map((link) => (
              <li key={link.name}>
                <OfficialRow {...link} />
              </li>
            ))}
          </ul>
        </Container>

        <Block className="mt-14 grid gap-x-16 gap-y-7 px-5.5 py-11 md:grid-cols-[1fr_1.3fr] md:gap-y-6 md:px-14 md:py-15">
          <h2 className="text-moyen">Un doute, un message étrange ?</h2>
          <div className="max-w-[58ch] space-y-3.5">
            <p>
              Ne donnez jamais vos identifiants ni vos codes reçus par SMS, même à votre conseiller.
              Avant de vous connecter, vérifiez l’adresse du site.
            </p>
            <p>
              Vous n’arrivez pas à entrer dans votre espace ? Appelez-moi au{' '}
              <InlineLink to={CONTACT.phoneUrl}>{CONTACT.phone}</InlineLink> ou écrivez à{' '}
              <InlineLink to={CONTACT.emailUrl}>{CONTACT.email}</InlineLink>.
            </p>
          </div>
        </Block>
      </main>
    </Layout>
  );
}

function ContractTile({ name, description, url, logo, darkLogo }: AccessLink) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      className="flex h-full flex-col rounded-carte bg-white px-2 pt-2 pb-3.5 transition duration-350 ease-souple hover:-translate-y-1 hover:shadow-[0_22px_34px_-24px_rgb(0_0_0/0.5)] md:px-3 md:pt-3 md:pb-4.5"
    >
      <span
        className={clsx(
          'flex aspect-[1.75] items-center justify-center overflow-hidden rounded-[14px] text-center font-titre text-[28px] leading-[1.1] font-medium',
          darkLogo && 'bg-petrole',
        )}
      >
        {logo ? <img src={logo} alt="" className="size-full object-cover" /> : name}
      </span>
      <b className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-0.5 font-titre text-[18px] leading-[1.2] font-medium md:px-2 md:pt-3.5 md:pb-0.75 md:text-[21px]">
        {name}
        <ArrowIcon className="flex-none text-brun" />
      </b>
      <span className="px-1.5 text-[14px] leading-[1.4] md:px-2 md:text-[15px]">{description}</span>
    </a>
  );
}

function OfficialRow({ name, description, url }: AccessLink) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-[18px] px-2 py-3 transition-colors duration-200 hover:bg-gris md:grid-cols-[minmax(190px,0.7fr)_1fr_auto] md:px-5.5 md:py-4"
    >
      <b className="font-titre text-[29px] leading-[1.1] font-medium tracking-[-0.02em]">{name}</b>
      <span className="max-md:col-start-1 max-md:row-start-2">{description}</span>
      <ArrowIcon className="text-brun max-md:col-start-2 max-md:row-span-2 max-md:row-start-1" />
    </a>
  );
}
