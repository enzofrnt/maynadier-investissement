import { useState } from 'react';

import { Button } from '@/components/Button';
import { StandaloneLink } from '@/components/TextLink';
import { CONTACT } from '@/config/site';

const CARD_TEXT = `Théo Maynadier, conseiller en gestion de patrimoine
MAYNADIER Patrimoine
${CONTACT.phone.replaceAll('\u00a0', ' ')}
${CONTACT.email}
Prendre rendez-vous : ${CONTACT.bookingUrl}`;

const isTouchScreen = () => window.matchMedia('(pointer: coarse)').matches;

/** Partage la fiche par le menu du téléphone, ou la copie sur un ordinateur. */
export function ShareActions() {
  const [message, setMessage] = useState('');

  const share = async () => {
    if ('share' in navigator && isTouchScreen()) {
      try {
        await navigator.share({ title: CONTACT.name, text: CARD_TEXT });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(CARD_TEXT);
      setMessage('Fiche copiée. Collez-la dans un message ou un mail.');
    } catch {
      setMessage('La copie est bloquée ici. Utilisez « Enregistrer le contact ».');
    }
  };

  return (
    <>
      <div className="mt-7.5 flex flex-wrap items-center gap-5.5">
        <Button onClick={() => void share()}>Partager ma fiche</Button>
        <StandaloneLink to={CONTACT.cardUrl} download>
          Enregistrer le contact
        </StandaloneLink>
      </div>
      <p role="status" className="mt-3.5 min-h-[1.6em] font-bold">
        {message}
      </p>
    </>
  );
}
