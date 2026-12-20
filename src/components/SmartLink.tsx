import type { ComponentProps } from 'react';
import { Link } from 'react-router';

export type SmartLinkProps = Omit<ComponentProps<'a'>, 'href'> & { to: string };

/** Un lien vers une page du site ou vers l'extérieur : le bon élément est choisi selon l'adresse. */
export function SmartLink({ to, ...props }: SmartLinkProps) {
  const isPage = (to.startsWith('/') || to.startsWith('#')) && props.download === undefined;
  return isPage ? <Link to={to} {...props} /> : <a href={to} {...props} />;
}
