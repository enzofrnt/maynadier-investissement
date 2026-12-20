import type { KeyboardEvent } from 'react';

const DIRECTIONS: Partial<Record<string, number>> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
};

interface TabListProps<Id extends string> {
  label: string;
  tabs: readonly { id: Id; label: string }[];
  active: Id;
  onSelect: (id: Id) => void;
  className: string;
  tabClass: (selected: boolean, id: Id) => string;
}

/** Des onglets utilisables au clavier. Chaque panneau porte l'id de son onglet. */
export function TabList<Id extends string>({
  label,
  tabs,
  active,
  onSelect,
  className,
  tabClass,
}: TabListProps<Id>) {
  const move = (event: KeyboardEvent, index: number) => {
    const direction = DIRECTIONS[event.key];
    if (!direction) return;
    event.preventDefault();
    const next = tabs[(index + direction + tabs.length) % tabs.length];
    if (!next) return;
    onSelect(next.id);
    document.getElementById(`onglet-${next.id}`)?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className={className}>
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`onglet-${tab.id}`}
          aria-controls={tab.id}
          aria-selected={tab.id === active}
          tabIndex={tab.id === active ? 0 : -1}
          className={tabClass(tab.id === active, tab.id)}
          onClick={() => {
            onSelect(tab.id);
          }}
          onKeyDown={(event) => {
            move(event, index);
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
