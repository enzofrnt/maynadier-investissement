interface SectionHeadingProps {
  title: string;
  children: string;
}

/** Un grand titre à gauche, son explication à droite. */
export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div className="mb-7 grid items-end gap-x-18 gap-y-5 md:mb-11 md:grid-cols-[1.35fr_1fr]">
      <h2 className="text-grand">{title}</h2>
      <p className="max-w-[46ch]">{children}</p>
    </div>
  );
}
