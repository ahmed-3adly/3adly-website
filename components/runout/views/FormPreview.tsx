import { BUILT_IN_FIELDS, type Entity } from "../fields";
import type { FieldDraft } from "./FieldForm";

interface FormPreviewProps {
  entity: Entity;
  fields: FieldDraft[];
  draft: FieldDraft | null;
}

export function FormPreview({ entity, fields, draft }: FormPreviewProps) {
  const isDraftShown = Boolean(draft?.name.trim());
  return (
    <section className="ro-preview" aria-label={`Preview of the ${entity} form`}>
      <h4>What the team will see</h4>
      <ul>
        {BUILT_IN_FIELDS[entity].map((name) => <li key={name}><span>{name}</span></li>)}
        {fields.map(({ name, type, isRequired }) => <li key={name} data-custom><span>{name}{isRequired && ", required"}</span><small>{type}</small></li>)}
        {draft && isDraftShown && <li data-draft><span>{draft.name}{draft.isRequired && ", required"}</span><small>{draft.type === "List" && draft.options.length ? draft.options.join(", ") : draft.type}</small></li>}
      </ul>
    </section>
  );
}
