import { useLayoutEffect, type RefObject } from 'react';

const heightOf = (element: Element) => element.getBoundingClientRect().height;

/**
 * Réserve dans --reserve la hauteur de la plus haute fiche [data-reserve] du conteneur, puis fixe
 * la hauteur du conteneur : ses titres [data-header] et une fiche ouverte.
 * Ouvrir une fiche ne déplace donc jamais la page, même si l'on clique pendant le mouvement.
 */
export function useReservedHeight(container: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const box = container.current;
    if (!box) return;

    let width = -1;
    const measure = () => {
      box.style.removeProperty('--reserve');
      const contents = Array.from(box.querySelectorAll('[data-reserve]'), heightOf);
      const headers = Array.from(box.querySelectorAll('[data-header]'), heightOf);
      const reserve = Math.ceil(Math.max(0, ...contents));
      box.style.setProperty('--reserve', `${reserve}px`);
      box.style.setProperty(
        'height',
        `${headers.reduce((sum, height) => sum + height, reserve)}px`,
      );
    };
    const observer = new ResizeObserver(() => {
      if (box.clientWidth === width) return;
      width = box.clientWidth;
      measure();
    });

    measure();
    observer.observe(box);
    void document.fonts.ready.then(measure);
    return () => {
      observer.disconnect();
    };
  }, [container]);
}
