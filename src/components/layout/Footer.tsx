import type { ReactNode } from 'react';

import { Block } from '@/components/Block';
import { InlineLink } from '@/components/TextLink';
import { CONTACT, NAVIGATION, PATHS } from '@/config/site';

const CONTACT_LINKS = [
  { to: CONTACT.phoneUrl, label: CONTACT.phone },
  { to: CONTACT.emailUrl, label: CONTACT.email },
  { to: CONTACT.bookingUrl, label: 'Prendre rendez-vous' },
  { to: CONTACT.linkedinUrl, label: 'LinkedIn' },
  { to: PATHS.legal, label: 'Mentions légales et données' },
];

export function Footer() {
  return (
    <Block
      as="footer"
      tone="noir"
      relief="contours"
      className="mt-2 grid gap-x-12 gap-y-7 px-5.5 py-8 md:mt-3 md:grid-cols-[2fr_1fr_1fr] md:px-12 md:py-10"
    >
      <div>
        <img
          src="/logo/logo-fond-sombre.svg"
          alt="MAYNADIER Patrimoine"
          className="w-[min(330px,100%)] object-contain"
        />
        <p className="mt-4.5 max-w-[30ch]">
          Conseil en gestion de patrimoine, à Toulouse et partout en France.
        </p>
        <LegalNotice>
          Théo Maynadier EI – Conseiller en investissements financiers (CIF), membre n° E011133 de
          l'ANACOFI-CIF, association agréée par l'Autorité des marchés financiers. Mandataire
          d'intermédiaire en opérations de banque et en services de paiement, intermédiaire en
          assurance. Inscrit à l'ORIAS sous le n° 22004131 (
          <InlineLink to="https://www.orias.fr">www.orias.fr</InlineLink>). Sous le contrôle de
          l'Autorité de contrôle prudentiel et de résolution (ACPR), 4 place de Budapest, CS 92459,
          75436 Paris Cedex 09. Garantie financière et assurance responsabilité civile
          professionnelle conformes au Code des assurances. Immatriculé au RSAC de Toulouse sous le
          n° 909 071 185. Siège : 7 impasse des Horticulteurs, 31200 Toulouse.
        </LegalNotice>
        <p className="mt-2 text-[11px] leading-[1.4] font-light text-white/65">
          Développé par <InlineLink to="https://github.com/enzofrnt">Enzo Fournet</InlineLink>
        </p>
      </div>
      <FooterColumn title="Le cabinet" links={NAVIGATION} />
      <FooterColumn title="Me joindre" links={CONTACT_LINKS} />
    </Block>
  );
}

interface FooterColumnProps {
  title: string;
  links: readonly { to: string; label: string }[];
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h3 className="mb-3 text-[26px]">{title}</h3>
      <ul>
        {links.map(({ to, label }) => (
          <li key={to}>
            <InlineLink to={to} className="inline-block py-1.25">
              {label}
            </InlineLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Mentions réglementaires, à garder mot pour mot. */
function LegalNotice({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-[11px] leading-[1.4] font-light">{children}</p>;
}
