interface TabsProps<Name extends string> {
  label: string;
  names: readonly Name[];
  active: NoInfer<Name>;
  counts?: Partial<Record<NoInfer<Name>, number>>;
  onPick: (name: NoInfer<Name>) => void;
}

export function Tabs<Name extends string>({ label, names, active, counts, onPick }: TabsProps<Name>) {
  return (
    <div className="ro-tabs" role="group" aria-label={label}>
      {names.map((name) => (
        <button key={name} type="button" aria-pressed={name === active} onClick={() => onPick(name)}>{name}{counts?.[name] !== undefined && <span>{counts[name]}</span>}</button>
      ))}
    </div>
  );
}
