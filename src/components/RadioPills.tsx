import clsx from 'clsx';

const TONES = {
  cuivre: { checked: 'bg-cuivre text-noir', idle: 'bg-white text-noir group-hover:bg-gris' },
  petrole: {
    checked: 'bg-petrole text-white',
    idle: 'bg-gris text-noir group-hover:bg-petrole-doux',
  },
} as const;

export interface RadioOption<Value extends string> {
  value: Value;
  label: string;
}

interface RadioPillsProps<Value extends string> {
  name: string;
  options: readonly RadioOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  tone?: keyof typeof TONES;
}

/** Un choix unique, présenté en pastilles. À placer dans un fieldset ou un radiogroup. */
export function RadioPills<Value extends string>({
  name,
  options,
  value,
  onChange,
  tone = 'petrole',
}: RadioPillsProps<Value>) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <label key={option.value} className="group relative cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={() => {
              onChange(option.value);
            }}
            className="peer absolute inset-0 size-full cursor-pointer opacity-0"
          />
          <span
            className={clsx(
              'block rounded-[24px] px-5 py-2.75 transition-colors duration-200',
              'outline-offset-3 outline-(--contour,var(--color-petrole)) peer-focus-visible:outline-3',
              option.value === value ? TONES[tone].checked : TONES[tone].idle,
            )}
          >
            {option.label}
          </span>
        </label>
      ))}
    </div>
  );
}
