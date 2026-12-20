import clsx from 'clsx';
import type { ComponentProps } from 'react';

interface PrintProps extends ComponentProps<'figure'> {
  src: string;
  alt: string;
  caption: string;
  imageClass?: string;
  captionClass?: string;
  lazy?: boolean;
}

/** Une photo posée sur la page comme un tirage papier, avec une courte légende. */
export function Print({
  src,
  alt,
  caption,
  className,
  imageClass,
  captionClass = 'px-2.5 text-[17px] md:text-[20px]',
  lazy = false,
  ...props
}: PrintProps) {
  return (
    <figure
      className={clsx('rounded-carte bg-white px-3 pt-3 text-noir shadow-tirage', className)}
      {...props}
    >
      <img
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : undefined}
        className={clsx('w-full rounded-photo object-cover', imageClass)}
      />
      <figcaption
        className={clsx('pt-2.75 pb-3.5 font-titre leading-tight font-medium', captionClass)}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
