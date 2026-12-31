"use client";

import { useState, type FormEvent } from "react";

import { FIELD_TYPES, type CustomField, type Entity, type FieldType } from "../fields";

export type FieldDraft = Pick<CustomField, "name" | "type" | "isRequired" | "options"> & { id?: string };

interface FieldFormProps {
  entity: Entity;
  draft: FieldDraft;
  takenNames: string[];
  onChange: (draft: FieldDraft) => void;
  onSave: () => void;
  onCancel: () => void;
}

export function FieldForm({ entity, draft, takenNames, onChange, onSave, onCancel }: FieldFormProps) {
  const [wrong, setWrong] = useState<string | null>(null);
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const name = draft.name.trim().toLowerCase();
    if (!name) return setWrong("Give the field a name.");
    if (takenNames.some((taken) => taken.toLowerCase() === name)) return setWrong("This form already has a field with that name.");
    onSave();
  };

  return (
    <form className="ro-field-form" onSubmit={handleSubmit}>
      <div className="ro-input">
        <label htmlFor="ro-field-name">{draft.id ? "Name" : `New field on ${entity}`}</label>
        <input id="ro-field-name" value={draft.name} aria-invalid={Boolean(wrong)} aria-describedby="ro-field-help" onChange={(event) => { onChange({ ...draft, name: event.target.value }); setWrong(null); }} />
        <p id="ro-field-help" role="status" data-bad={Boolean(wrong)}>{wrong ?? "The form changes while you type."}</p>
      </div>
      <div className="ro-input">
        <label htmlFor="ro-field-type">Type</label>
        <select id="ro-field-type" value={draft.type} onChange={(event) => onChange({ ...draft, type: event.target.value as FieldType })}>{FIELD_TYPES.map((type) => <option key={type}>{type}</option>)}</select>
      </div>
      {draft.type === "List" && (
        <div className="ro-input">
          <label htmlFor="ro-field-options">Choices, with a comma between them</label>
          <input id="ro-field-options" defaultValue={draft.options.join(", ")} onChange={(event) => onChange({ ...draft, options: event.target.value.split(",").map((option) => option.trim()).filter(Boolean) })} />
        </div>
      )}
      <label className="ro-check"><input type="checkbox" checked={draft.isRequired} onChange={(event) => onChange({ ...draft, isRequired: event.target.checked })} />People must fill this in</label>
      <div className="ro-actions">
        <button type="submit" className="ro-button">{draft.id ? "Save changes" : "Save field"}</button>
        <button type="button" className="ro-button" data-quiet onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
