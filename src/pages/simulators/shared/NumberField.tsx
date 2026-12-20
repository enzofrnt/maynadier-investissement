import clsx from 'clsx';
import { useId, useState } from 'react';

import { formatNumber, parseNumber } from '@/lib/format';

import { SWATCH_COLORS, type FieldSpec } from './fields';

interface NumberFieldProps {
  spec: FieldSpec;
  value: number;
  onChange: (value: number) => void;
}

/** Un nombre à taper ou à régler au curseur. Une saisie hors limites est signalée, sans être prise. */
export function NumberField({ spec, value, onChange }: NumberFieldProps) {
  const { label, min, max, step, unit, swatch } = spec;
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);

  const format = (number: number) => formatNumber(number, unit === '%' ? 2 : 0);
  const isValid = (number: number) => number >= min && number <= max;
  const error =
    draft !== null && !isValid(parseNumber(draft))
      ? `Entre ${format(min)} et ${format(max)}${unit && ` ${unit}`}.`
      : null;

  return (
    <div className="mb-1.5 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1">
      <label
        htmlFor={id}
        className="font-bold max-md:flex max-md:min-h-[2.6em] max-md:items-center max-md:text-[15px] max-md:leading-[1.3]"
      >
        {swatch && (
          <span
            aria-hidden="true"
            className={clsx(
              'mr-2.5 inline-block size-3.75 flex-none rounded-[5px] align-[-1px]',
              SWATCH_COLORS[swatch],
            )}
          />
        )}
        {label}
      </label>
      <span className="flex items-center rounded-[14px] bg-gris pr-3.5 font-bold outline-offset-2 outline-petrole focus-within:outline-3">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={draft ?? format(value)}
          aria-invalid={error !== null}
          aria-describedby={error ? `${id}-erreur` : undefined}
          onChange={(event) => {
            const text = event.target.value;
            setDraft(text);
            const number = parseNumber(text);
            if (isValid(number)) onChange(number);
          }}
          onBlur={() => {
            setDraft(null);
          }}
          className="min-h-11.5 w-24 pr-2 pl-3 text-right tabular-nums outline-none! md:w-29.5"
        />
        <span>{unit}</span>
      </span>
      {/* Le curseur double le champ : le clavier et les lecteurs d'écran passent par le champ */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          setDraft(null);
          onChange(event.target.valueAsNumber);
        }}
        className="col-span-full h-7 w-full cursor-pointer accent-petrole"
      />
      <p
        id={`${id}-erreur`}
        className="col-span-full min-h-5.5 text-[15px] leading-[22px] font-bold text-brun"
      >
        {error}
      </p>
    </div>
  );
}
