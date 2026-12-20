import type { ReactNode } from 'react';

import { Footer } from './Footer';

interface LayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

/** Ce que toutes les pages partagent : titre de l'onglet, lien d'évitement et pied de page. */
export function Layout({ title, description, children }: LayoutProps) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <a
        href="#contenu"
        className="absolute -top-20 left-5 z-20 rounded-[20px] bg-white px-5 py-3.5 underline focus:top-5"
      >
        Aller au contenu
      </a>
      {children}
      <Footer />
    </>
  );
}
