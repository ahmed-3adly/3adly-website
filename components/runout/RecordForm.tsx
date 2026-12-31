"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";

import { getChanges, getProblems, type Change, type FormField, type FormValues } from "./form";

interface RecordFormProps {
  fields: FormField[];
  first: FormValues;
  saveLabel: string;
  /** Changes made outside these fields, such as a new cover. */
  otherChanges?: Change[];
  children?: ReactNode;
  onSave: (values: FormValues, changes: Change[]) => void;
  onCancel: () => void;
}

/** Adds and edits every kind of record, so people learn one form. */
export function RecordForm({ fields, first, saveLabel, otherChanges = [], children, onSave, onCancel }: RecordFormProps) {
  const formId = useId();
  const [values, setValues] = useState(first);
  const [problems, setProblems] = useState<FormValues>({});
  const setValue = (id: string, value: string) => {
    setValues((current) => ({ ...current, [id]: value }));
    setProblems((current) => Object.fromEntries(Object.entries(current).filter(([wrongId]) => wrongId !== id)));
  };
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const clean = Object.fromEntries(Object.entries(values).map(([id, value]) => [id, value.trim()]));
    const found = getProblems(fields, clean);
    setProblems(found);
    const firstWrong = fields.find(({ id }) => found[id]);
    if (firstWrong) return document.getElementById(`${formId}-${firstWrong.id}`)?.focus();
    onSave(clean, [...getChanges(fields, first, clean), ...otherChanges]);
  };

  return (
    <form className="ro-record-form" noValidate onSubmit={handleSubmit}>
      {children}
      {fields.map(({ id, label, type = "text", options, isRequired, isArabic, help, suggestion }) => {
        const inputId = `${formId}-${id}`;
        const shared = { id: inputId, value: values[id] ?? "", "aria-invalid": Boolean(problems[id]), "aria-describedby": `${inputId}-help`, required: isRequired };
        return (
          <div key={id} className="ro-input">
            <label htmlFor={inputId}>{label}{!isRequired && !options && ", optional"}</label>
            {options
              ? <select {...shared} onChange={(event) => setValue(id, event.target.value)}>{options.map((option) => <option key={option} value={option}>{option || "Not set"}</option>)}</select>
              : <input {...shared} type={type} lang={isArabic ? "ar" : undefined} dir={isArabic ? "rtl" : undefined} onChange={(event) => setValue(id, event.target.value)} />}
            <p id={`${inputId}-help`} role="status" data-bad={Boolean(problems[id])}>{problems[id] ?? help}</p>
            {suggestion && values[id] !== suggestion.value && <button type="button" className="ro-link" onClick={() => setValue(id, suggestion.value)}>{suggestion.label}</button>}
          </div>
        );
      })}
      <div className="ro-actions">
        <button type="submit" className="ro-button">{saveLabel}</button>
        <button type="button" className="ro-button" data-quiet onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
