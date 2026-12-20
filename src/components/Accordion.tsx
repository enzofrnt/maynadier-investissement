import clsx from 'clsx';
import { useId, useRef, useState, type ReactNode } from 'react';

import { useReservedHeight } from '@/lib/useReservedHeight';

interface AccordionProps {
  items: readonly { title: string; content: ReactNode }[];
  /** Hauteur et marges du titre de chaque fiche. */
  headerClass: string;
}

/** Des fiches à déplier : toujours une ouverte, une seule, et la page garde la même hauteur. */
export function Accordion({ items, headerClass }: AccordionProps) {
  const [open, setOpen] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const id = useId();
  useReservedHeight(container);

  return (
    <div ref={container}>
      {items.map(({ title, content }, index) => {
        const isOpen = index === open;
        return (
          <div key={title}>
            <button
              type="button"
              data-header
              id={`${id}-titre-${index}`}
              aria-expanded={isOpen}
              aria-controls={`${id}-${index}`}
              onClick={() => {
                setOpen(index);
              }}
              className={clsx(
                'flex w-full items-center justify-between text-left font-titre text-[22px] leading-[1.2] font-medium hover:text-brun',
                headerClass,
              )}
            >
              {title}
              <span
                aria-hidden="true"
                className={clsx(
                  'mr-2 size-2.75 flex-none border-r-[2.5px] border-b-[2.5px] border-brun transition-transform duration-500 ease-in-out',
                  isOpen ? 'rotate-225' : 'rotate-45',
                )}
              />
            </button>
            <div
              id={`${id}-${index}`}
              role="region"
              aria-labelledby={`${id}-titre-${index}`}
              inert={!isOpen}
              // L'une se ferme au rythme où l'autre s'ouvre : la somme des hauteurs ne change pas
              className={clsx(
                'overflow-y-clip transition-[height,opacity] duration-500 ease-in-out',
                isOpen ? 'h-(--reserve)' : 'h-0 opacity-0',
              )}
            >
              <div data-reserve className="grid min-h-(--reserve)">
                {content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
