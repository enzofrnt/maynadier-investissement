import clsx from 'clsx';

import { SmartLink, type SmartLinkProps } from './SmartLink';

/** Un lien seul sur sa ligne, en gras. */
export function StandaloneLink({ className, ...props }: SmartLinkProps) {
  return (
    <SmartLink
      className={clsx(
        'inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-[6px] hover:decoration-cuivre',
        className,
      )}
      {...props}
    />
  );
}

/** Un lien au milieu d'une phrase. */
export function InlineLink({ className, ...props }: SmartLinkProps) {
  return <SmartLink className={clsx('underline', className)} {...props} />;
}
