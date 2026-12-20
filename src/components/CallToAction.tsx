import { CONTACT } from '@/config/site';

import { Block } from './Block';
import { ButtonLink } from './Button';

interface CallToActionProps {
  title: string;
  text: string;
  button: string;
}

/** Le bloc de fin de page, qui mène à la prise de rendez-vous. */
export function CallToAction({ title, text, button }: CallToActionProps) {
  return (
    <Block className="mt-10 grid items-center gap-x-12 gap-y-5 px-5.5 py-7 md:mt-14 md:grid-cols-[1fr_1.4fr] md:px-14 md:py-8">
      <h2 className="text-moyen">{title}</h2>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <p className="max-w-[40ch]">{text}</p>
        <ButtonLink to={CONTACT.bookingUrl} variant="secondary">
          {button}
        </ButtonLink>
      </div>
    </Block>
  );
}
