import { useState } from 'react';

import { Block } from '@/components/Block';
import { ButtonLink } from '@/components/Button';
import { RadioPills } from '@/components/RadioPills';
import { InlineLink } from '@/components/TextLink';
import { CONTACT } from '@/config/site';

/** Ce qu'il est utile d'avoir sous la main, selon le projet. */
const PROJECTS = {
  maison: [
    'Vos revenus et votre épargne actuelle',
    'Vos crédits en cours',
    'Le budget et la date envisagés',
  ],
  etudes: [
    'L’âge de vos enfants',
    'Ce que vous avez déjà mis de côté',
    'Ce que vous pouvez épargner par mois',
  ],
  retraite: [
    'Votre relevé de carrière, sur info-retraite.fr',
    'Votre dernier avis d’impôt',
    'Vos contrats d’épargne en cours',
  ],
  transmission: [
    'Votre situation familiale',
    'La liste de vos biens, même approximative',
    'Les donations déjà faites',
  ],
};

type Project = keyof typeof PROJECTS;

const OPTIONS: { value: Project; label: string }[] = [
  { value: 'maison', label: 'La maison' },
  { value: 'etudes', label: 'Les études des enfants' },
  { value: 'retraite', label: 'La retraite' },
  { value: 'transmission', label: 'La transmission' },
];

export function AppointmentSection() {
  const [project, setProject] = useState<Project>('maison');

  return (
    <Block
      id="rdv"
      tone="petrole"
      relief="monogram"
      className="mt-14 grid grid-cols-[minmax(0,1fr)] md:grid-cols-[1fr_1.05fr]"
    >
      <div className="px-5 pt-10 pb-8.5 md:px-12 md:pt-17 md:pb-16">
        <h2 className="mb-7.5 max-w-[12ch] text-[clamp(34px,4.2vw,54px)]">
          Quel projet <span className="whitespace-nowrap">voulez-vous</span> préparer ?
        </h2>
        <fieldset className="mb-6 min-w-0">
          <legend className="mb-2.75 font-bold">Votre projet</legend>
          <RadioPills
            name="projet"
            options={OPTIONS}
            value={project}
            onChange={setProject}
            tone="cuivre"
          />
        </fieldset>
        <div aria-live="polite" className="mb-7 min-h-[8.2em]">
          <p>
            <strong>Utile à avoir sous la main</strong>
          </p>
          <ul className="mt-2 list-disc pl-[1.1em] marker:text-cuivre">
            {PROJECTS[project].map((item) => (
              <li key={item} className="py-0.5">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <ButtonLink to={CONTACT.bookingUrl}>Choisir un créneau</ButtonLink>
        <p className="mt-4 text-[14px]">
          L’agenda s’ouvre sur Calendly. Vous préférez parler ?{' '}
          <InlineLink to={CONTACT.phoneUrl} className="underline-offset-4">
            {CONTACT.phone}
          </InlineLink>
        </p>
      </div>
      <div className="relative min-h-70 md:min-h-140">
        <img
          src="/photos/salon.jpg"
          alt="Salon lumineux ouvert sur une façade de brique toulousaine"
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </Block>
  );
}
