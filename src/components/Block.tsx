import clsx from 'clsx';
import type { HTMLAttributes } from 'react';

import { Relief, type ReliefTone } from './Relief';
import type { ReliefPattern } from './reliefPatterns';

const BACKGROUNDS: Record<ReliefTone, string> = {
  light: 'bg-gris',
  petrole: 'bg-petrole text-white [--contour:#fff]',
  noir: 'bg-noir text-white [--contour:#fff]',
};

interface BlockProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'header' | 'footer' | 'div';
  tone?: ReliefTone;
  relief?: ReliefPattern;
}

/** Le grand bloc arrondi du site, clair ou sombre, avec ou sans relief. */
export function Block({
  as: Tag = 'section',
  tone = 'light',
  relief,
  className,
  children,
  ...props
}: BlockProps) {
  return (
    <Tag
      className={clsx(
        'relative isolate overflow-hidden rounded-[24px] md:rounded-bloc',
        BACKGROUNDS[tone],
        className,
      )}
      {...props}
    >
      {relief && <Relief pattern={relief} tone={tone} />}
      {children}
    </Tag>
  );
}
