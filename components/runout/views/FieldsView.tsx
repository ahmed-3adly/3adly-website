"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { useDesk } from "../DeskProvider";
import { BUILT_IN_FIELDS, ENTITIES, type Entity } from "../fields";
import { Tabs } from "../Tabs";
import { ViewHead } from "../ViewHead";
import { FieldForm, type FieldDraft } from "./FieldForm";
import { FormPreview } from "./FormPreview";

const EMPTY_DRAFT: FieldDraft = { name: "", type: "Text", isRequired: false, options: [] };
const ICON_SIZE = 17;

export function FieldsView() {
  const { desk, dispatch } = useDesk();
  const [entity, setEntity] = useState<Entity>("Artists");
  const [draft, setDraft] = useState<FieldDraft | null>(null);
  const [askId, setAskId] = useState<string | null>(null);
  const fields = desk.fields.filter((field) => field.entity === entity);
  const handlePick = (next: Entity) => { setEntity(next); setDraft(null); setAskId(null); };
  const handleSave = () => {
    if (!draft) return;
    dispatch({ type: "save-field", field: { ...draft, name: draft.name.trim(), entity } });
    setDraft(null);
  };

  return (
    <div className="ro-view" data-open="true">
      <div className="ro-list">
        <ViewHead title="Custom fields" note="Add what your team needs, without waiting for a developer.">
          {!draft && <button type="button" className="ro-button" onClick={() => { setDraft(EMPTY_DRAFT); setAskId(null); }}><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add field</button>}
        </ViewHead>
        <Tabs label="Fields on" names={ENTITIES} active={entity} onPick={handlePick} />
        {draft && <FieldForm key={draft.id ?? "new"} entity={entity} draft={draft} takenNames={[...BUILT_IN_FIELDS[entity], ...fields.filter(({ id }) => id !== draft.id).map(({ name }) => name)]} onChange={setDraft} onSave={handleSave} onCancel={() => setDraft(null)} />}
        {fields.length ? (
          <ul className="ro-fields">
            {fields.map(({ id, name, type, isRequired, options, used }) => (
              <li key={id}>
                <span><strong>{name}</strong><small>{type}{isRequired && ", required"}</small></span>
                {askId === id
                  ? <span className="ro-ask"><p>{used ? `${used} records have a value here. Deleting the field removes them.` : "No record uses this field yet."}</p><button type="button" className="ro-button" data-danger onClick={() => { dispatch({ type: "delete-field", id }); setAskId(null); }}>Delete field</button><button type="button" className="ro-button" data-quiet onClick={() => setAskId(null)}>Keep</button></span>
                  : <span className="ro-row-tools"><button type="button" className="ro-icon" aria-label={`Edit ${name}`} onClick={() => { setDraft({ id, name, type, isRequired, options }); setAskId(null); }}><Pencil size={ICON_SIZE} strokeWidth={1.75} /></button><button type="button" className="ro-icon" aria-label={`Delete ${name}`} onClick={() => setAskId(id)}><Trash2 size={ICON_SIZE} strokeWidth={1.75} /></button></span>}
              </li>
            ))}
          </ul>
        ) : !draft && <p className="ro-empty">No custom fields on {entity.toLowerCase()} yet.</p>}
      </div>
      <FormPreview entity={entity} fields={fields.filter(({ id }) => id !== draft?.id)} draft={draft} />
    </div>
  );
}
