import clsx from 'clsx';
import type { ComponentProps } from 'react';

/** Une section à la largeur de lecture du site. Le rythme vertical se règle avec `spacing`. */
export function Container({
  className,
  spacing = 'py-9 md:py-14',
  ...props
}: ComponentProps<'section'> & { spacing?: string }) {
  return (
    <section
      className={clsx(
        'mx-auto w-[calc(100%-28px)] md:w-[min(1140px,100%-96px)]',
        spacing,
        className,
      )}
      {...props}
    />
  );
}
