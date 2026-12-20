import clsx from 'clsx';

export interface Step {
  mark: string;
  title: string;
  text: string;
}

export function StepList({ steps, small = false }: { steps: readonly Step[]; small?: boolean }) {
  return (
    <ol className="grid gap-5.5">
      {steps.map(({ mark, title, text }) => (
        <li
          key={mark}
          className="grid grid-cols-[54px_1fr] items-start gap-3.5 md:grid-cols-[62px_1fr] md:gap-4.5"
        >
          <b
            className={clsx(
              'rounded-[20px] bg-petrole py-1.5 text-center text-white',
              small ? 'text-[15px]' : 'text-[16px]',
            )}
          >
            {mark}
          </b>
          <div>
            <h3 className="mb-0.5 text-[25px] leading-[1.3]">{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
