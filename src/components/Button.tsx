import clsx from 'clsx';
import type { ComponentProps } from 'react';

import { SmartLink, type SmartLinkProps } from './SmartLink';

const VARIANTS = {
  primary: 'bg-cuivre text-noir hover:bg-cuivre-survol',
  secondary: 'bg-petrole text-white hover:bg-petrole-survol',
} as const;

interface Variant {
  variant?: keyof typeof VARIANTS;
}

const buttonClass = (variant: keyof typeof VARIANTS, className?: string) =>
  clsx(
    'inline-flex min-h-13 items-center rounded-[26px] px-6.5 font-bold whitespace-nowrap',
    'transition duration-250 ease-souple hover:-translate-y-0.5 active:translate-y-0',
    VARIANTS[variant],
    className,
  );

export function Button({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<'button'> & Variant) {
  return <button type="button" className={buttonClass(variant, className)} {...props} />;
}

export function ButtonLink({ variant = 'primary', className, ...props }: SmartLinkProps & Variant) {
  return <SmartLink className={buttonClass(variant, className)} {...props} />;
}
