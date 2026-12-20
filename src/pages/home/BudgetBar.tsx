import clsx from 'clsx';

import { BUDGET_ITEMS, type Profile } from './profiles';

const COLORS: Record<(typeof BUDGET_ITEMS)[number], string> = {
  Essentiel: 'bg-petrole text-white',
  Crédit: 'bg-noir text-white',
  Loisirs: 'bg-petrole-doux text-noir',
  Épargne: 'bg-cuivre text-noir',
};

/** La répartition du budget. Une part qui arrive pousse ses voisines, une part absente se referme. */
export function BudgetBar({ budget }: Pick<Profile, 'budget'>) {
  return (
    <div className="flex h-13 gap-0.75 md:h-14">
      {BUDGET_ITEMS.map((item, index) => {
        const share = budget[index] ?? 0;
        const unknown = share === 'unknown';
        return (
          <div
            key={item}
            style={{ width: `${unknown ? 0 : share}%` }}
            className={clsx(
              'flex items-center overflow-hidden rounded-[9px] text-[13px] leading-tight font-bold whitespace-nowrap md:text-[15px]',
              'transition-[width,min-width,padding,margin] duration-750 ease-souple',
              share === 0 ? '-ml-0.75 min-w-0' : 'min-w-16.5 md:min-w-21',
              share !== 0 && !unknown && 'pl-1.75 md:pl-2.75',
              unknown
                ? 'border-2 border-dashed border-noir pl-1.25 bg-hachures md:pl-2.25'
                : COLORS[item],
            )}
          >
            {share !== 0 && (
              <span>
                {item}
                <br />
                {unknown ? '?' : share} %
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
