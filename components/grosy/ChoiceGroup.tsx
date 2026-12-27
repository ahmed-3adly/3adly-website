interface ChoiceGroupProps<T extends string> {
  label: string;
  options: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}

export function ChoiceGroup<T extends string>({ label, options, value, onChange }: ChoiceGroupProps<T>) {
  return (
    <section className="g-section">
      <h4>{label}</h4>
      <div className="g-choices" role="group" aria-label={label}>
        {(Object.keys(options) as T[]).map((option) => (
          <button key={option} type="button" className="g-choice" aria-pressed={option === value} onClick={() => onChange(option)}>
            {options[option]}
          </button>
        ))}
      </div>
    </section>
  );
}
