import clsx from 'clsx';
import { useState } from 'react';
import { Link } from 'react-router';

import { ButtonLink } from '@/components/Button';
import { HeaderBlock } from '@/components/layout/PageHeader';

import { BudgetBar } from './BudgetBar';
import { PhotoAlbum } from './PhotoAlbum';
import { photoUrl, PROFILES } from './profiles';

export function Hero() {
  const [profile, setProfile] = useState(PROFILES[0]);

  return (
    <HeaderBlock className="flex min-h-[max(800px,calc(100vh-24px))] flex-col">
      <div
        id="contenu"
        className="grid flex-1 grid-cols-[minmax(0,1fr)] items-center gap-6.5 px-5 py-6 pb-6.5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] md:gap-2 md:px-12 md:pt-4.5 md:pb-6"
      >
        <div>
          <h1 className="relative z-3 text-[clamp(38px,4.7vw,68px)]">
            Votre patrimoine se construit{' '}
            {/* Les quatre fins de phrase occupent la même place : la page ne bouge pas */}
            <span className="grid font-bold tracking-[-0.04em] text-cuivre">
              {PROFILES.map((item) => (
                <span
                  key={item.name}
                  className={clsx('col-start-1 row-start-1', item !== profile && 'invisible')}
                >
                  {item.promise}
                </span>
              ))}
            </span>
          </h1>
          <p className="mt-4 mb-5 max-w-[43ch] text-[16px] md:mt-5 md:mb-6 md:text-[18px]">
            Conseil en gestion de patrimoine, à Toulouse et partout en France. Nous partons de vos
            projets, puis nous vous aidons à choisir les placements.
          </p>
          <div className="flex flex-wrap items-center gap-5.5">
            <ButtonLink to="#rdv">Préparer un rendez-vous</ButtonLink>
            <Link
              to="#cabinet"
              className="flex items-center gap-3 text-[16px] leading-[1.3] hover:underline hover:underline-offset-4"
            >
              <img
                src="/photos/portrait.jpg"
                alt=""
                className="size-13 rounded-full object-cover object-[50%_12%]"
              />
              <span>
                avec Théo Maynadier,
                <br />
                votre conseiller
              </span>
            </Link>
          </div>
        </div>
        <PhotoAlbum profile={profile} />
      </div>

      <div className="z-4 mx-2 mb-2 grid grid-cols-[minmax(0,1fr)] items-center gap-4.5 rounded-panneau bg-white px-3.5 pt-4 pb-4.5 text-noir [--contour:var(--color-petrole)] md:mx-3 md:mb-3 md:gap-x-12 md:gap-y-3 md:px-9 md:pt-5 md:pb-6 lg:grid-cols-[auto_1fr]">
        <div
          role="group"
          aria-label="Où en êtes-vous ?"
          className="grid grid-cols-[repeat(4,1fr)] gap-1.25 md:flex md:gap-2"
        >
          {PROFILES.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={item === profile}
              onClick={() => {
                setProfile(item);
              }}
              className={clsx(
                'flex flex-col items-center gap-0.75 rounded-[17px] px-0.5 pt-1.25 pb-2 text-[15px] leading-[1.15] font-bold transition-colors duration-250',
                'md:min-h-13.5 md:flex-row md:gap-2.5 md:rounded-[27px] md:py-1.25 md:pr-4.5 md:pl-1.25 md:text-[17px] md:leading-[1.15]',
                item === profile ? 'bg-petrole text-white' : 'bg-gris hover:bg-petrole-doux',
              )}
            >
              <img
                src={photoUrl(item.photo, 160)}
                alt=""
                className="h-11.5 w-full rounded-[13px] object-cover md:size-11 md:rounded-full"
              />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <p className="mb-2 font-bold">{profile.comment}</p>
          <BudgetBar budget={profile.budget} />
          <p className="mt-1.75 text-[14px]">Budgets fictifs, pour illustrer.</p>
        </div>
      </div>
    </HeaderBlock>
  );
}
