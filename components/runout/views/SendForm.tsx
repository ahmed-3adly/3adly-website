"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

import { getMissing, type Release } from "../catalog";
import { useDesk } from "../DeskProvider";
import { Panel } from "../Panel";

interface SendFormProps {
  releases: Release[];
  onSent: () => void;
  onClose: () => void;
}

const CONNECTED = "Connected";
const STATE_COLUMN = 4;
const ICON_SIZE = 17;

export function SendForm({ releases, onSent, onClose }: SendFormProps) {
  const { desk, sendToStores } = useDesk();
  const [stores, setStores] = useState<string[]>([]);
  const territories = desk.tables.territories.map(([name]) => name);
  const formats = desk.tables.formats.map(([name]) => name);
  const [territory, setTerritory] = useState(territories[0]);
  const [format, setFormat] = useState(formats[0]);
  const ready = releases.filter((release) => !getMissing(release));
  const waiting = releases.filter(getMissing);
  const countNew = (store: string) => ready.filter(({ id }) => !desk.deliveries.some((delivery) => delivery.releaseId === id && delivery.store === store)).length;
  const total = stores.reduce((sum, store) => sum + countNew(store), 0);
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendToStores({ releaseIds: ready.map(({ id }) => id), stores, territory, format });
    onSent();
  };

  return (
    <Panel title="Send to stores" note={releases.length === 1 ? releases[0].title : `${releases.length} releases`} onClose={onClose}>
      <form className="ro-record-form" onSubmit={handleSubmit}>
        {waiting.map((release) => <p key={release.id} className="ro-warning">{release.title} still needs {getMissing(release)}, so it stays here.</p>)}
        <fieldset className="ro-choices">
          <legend>Stores</legend>
          {desk.tables.stores.map((row) => {
            const [name] = row;
            const count = countNew(name);
            const isPaused = row[STATE_COLUMN] !== CONNECTED;
            const note = isPaused ? "Paused in settings" : !ready.length ? "Nothing is ready yet" : count ? row[1] : "Already sent";
            return <label key={name}><input type="checkbox" checked={stores.includes(name)} disabled={isPaused || !count} onChange={() => setStores(stores.includes(name) ? stores.filter((store) => store !== name) : [...stores, name])} /><span><strong>{name}</strong><small>{note}</small></span></label>;
          })}
        </fieldset>
        <label className="ro-input"><span>Territory</span><select value={territory} onChange={(event) => setTerritory(event.target.value)}>{territories.map((name) => <option key={name}>{name}</option>)}</select></label>
        <label className="ro-input"><span>Audio</span><select value={format} onChange={(event) => setFormat(event.target.value)}>{formats.map((name) => <option key={name}>{name}</option>)}</select></label>
        <div className="ro-actions"><button type="submit" className="ro-button" disabled={!total}><Send size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />{total ? `Send ${total} ${total === 1 ? "package" : "packages"}` : "Choose a store"}</button></div>
      </form>
    </Panel>
  );
}
