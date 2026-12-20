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
    <Block
      tone="petrole"
      relief="monogram"
      className="mt-14 grid items-center gap-x-16 gap-y-7 px-5.5 py-11 md:grid-cols-[1.2fr_1fr] md:px-14 md:py-19"
    >
      <h2 className="text-grand">{title}</h2>
      <div>
        <p className="mb-6 max-w-[40ch] text-[18px]">{text}</p>
        <ButtonLink to={CONTACT.bookingUrl}>{button}</ButtonLink>
      </div>
    </Block>
  );
}
