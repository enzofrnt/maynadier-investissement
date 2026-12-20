import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import { NavLink, Link } from 'react-router';

import { ButtonLink } from '@/components/Button';
import { CONTACT, NAVIGATION, PATHS } from '@/config/site';

/** Le menu : en ligne sur grand écran, dans un panneau sous 1320 pixels. */
export function MainNav() {
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <nav
      ref={nav}
      aria-label="Navigation principale"
      data-menu={open ? 'open' : 'closed'}
      className="relative z-10 col-span-full flex items-center gap-3 pt-4 pr-4 pl-5 md:gap-6 md:pt-6 md:pr-9 md:pl-12"
    >
      <Link to={PATHS.home} className="mr-auto flex-none">
        <img
          src="/logo/logo-fond-sombre.svg"
          alt="MAYNADIER Patrimoine, accueil"
          className="w-[min(210px,48vw)] object-contain md:w-65.5"
        />
      </Link>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="liens"
        onClick={() => {
          setOpen(!open);
        }}
        className="inline-flex min-h-12 items-center gap-2.5 rounded-[24px] bg-white px-4.5 font-bold text-noir xl:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 8h16M4 16h16" />
        </svg>
        Menu
      </button>
      <div
        id="liens"
        className={clsx(
          'max-xl:absolute max-xl:inset-x-3 max-xl:top-19 max-xl:gap-0.5 max-xl:rounded-[24px] max-xl:bg-white max-xl:px-6 max-xl:pt-4.5 max-xl:pb-5.5 max-xl:text-noir max-xl:shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] max-xl:[--contour:var(--color-petrole)]',
          'md:max-xl:inset-x-6 md:max-xl:top-22',
          'xl:flex xl:items-center xl:gap-6.5',
          open
            ? 'max-xl:grid max-xl:transition max-xl:duration-300 max-xl:ease-souple max-xl:starting:-translate-y-3 max-xl:starting:opacity-0'
            : 'max-xl:hidden',
        )}
      >
        {NAVIGATION.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            onClick={() => {
              setOpen(false);
            }}
            className={({ isActive }) =>
              clsx(
                'py-3 whitespace-nowrap max-xl:font-titre max-xl:text-[25px] max-xl:leading-[1.2] max-xl:font-medium',
                isActive
                  ? 'underline decoration-cuivre decoration-3 underline-offset-8'
                  : 'hover:underline hover:underline-offset-[7px]',
              )
            }
          >
            {label}
          </NavLink>
        ))}
        <ButtonLink to={CONTACT.bookingUrl} className="max-xl:mt-3 max-xl:justify-center">
          Prendre rendez-vous
        </ButtonLink>
      </div>
    </nav>
  );
}
