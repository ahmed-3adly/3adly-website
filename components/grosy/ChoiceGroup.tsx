interface ChoiceGroupProps<T extends string> {
  label: string;
  options: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}

export function ChoiceButtons<T extends string>({ label, options, value, onChange }: ChoiceGroupProps<T>) {
  return (
    <div className="g-choices" role="group" aria-label={label}>
      {(Object.keys(options) as T[]).map((option) => (
        <button key={option} type="button" className="g-choice" aria-pressed={option === value} onClick={() => onChange(option)}>
          {options[option]}
        </button>
      ))}
    </div>
  );
}

export function ChoiceGroup<T extends string>(props: ChoiceGroupProps<T>) {
  return (
    <section className="g-section">
      <h4>{props.label}</h4>
      <ChoiceButtons {...props} />
    </section>
  );
}
