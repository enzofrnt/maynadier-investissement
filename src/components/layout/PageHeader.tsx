import clsx from 'clsx';
import type { ReactNode } from 'react';

import { Block } from '@/components/Block';

import { MainNav } from './MainNav';

interface PageHeaderProps {
  title: ReactNode;
  intro?: string;
  /** Boutons placés sous l'introduction. */
  actions?: ReactNode;
  /** Image placée à droite du titre. */
  aside?: ReactNode;
  /** Contenu pleine largeur placé sous le titre. */
  children?: ReactNode;
}

/** L'en-tête des pages intérieures : menu, titre, introduction. */
export function PageHeader({ title, intro, actions, aside, children }: PageHeaderProps) {
  return (
    <HeaderBlock className={clsx('pb-3', aside && 'grid items-center md:grid-cols-[1.25fr_1fr]')}>
      <div id="contenu" className="max-w-245 px-5 pt-13 pb-11 md:px-12 md:pt-21 md:pb-19">
        <h1 className={aside ? 'text-[clamp(36px,4.6vw,64px)]' : 'text-[clamp(38px,5.6vw,76px)]'}>
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-[50ch] text-[17px] md:text-[19px]">{intro}</p>}
        {actions}
      </div>
      {aside}
      {children}
    </HeaderBlock>
  );
}

/** Le bloc pétrole qui porte le menu. Il laisse dépasser le panneau du menu quand il est ouvert. */
export function HeaderBlock({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Block
      as="header"
      tone="petrole"
      relief="pages"
      className={clsx('z-10 has-data-[menu=open]:overflow-visible', className)}
    >
      <MainNav />
      {children}
    </Block>
  );
}
