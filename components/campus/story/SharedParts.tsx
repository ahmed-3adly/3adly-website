import { Check } from "lucide-react";

import { getService, type ServiceId } from "../services";

const PARTS = ["Wallet", "Map", "Day", "Pass", "Updates"] as const;
type Part = (typeof PARTS)[number];

/** What each service really uses in the app on this page. */
const USES: { id: ServiceId; parts: Part[] }[] = [
  { id: "buses", parts: ["Wallet", "Map", "Day", "Pass", "Updates"] },
  { id: "dining", parts: ["Wallet", "Map", "Day", "Pass", "Updates"] },
  { id: "events", parts: ["Wallet", "Map", "Day", "Pass", "Updates"] },
  { id: "bikes", parts: ["Wallet", "Map", "Pass"] },
  { id: "clinic", parts: ["Map", "Pass", "Updates"] },
  { id: "courses", parts: ["Map", "Day", "Updates"] },
  { id: "library", parts: ["Map", "Day", "Pass", "Updates"] },
  { id: "people", parts: ["Map"] },
  { id: "first", parts: ["Map"] },
];

export function SharedParts() {
  return (
    <table className="cp-shared">
      <caption>Nine services stand on five shared parts</caption>
      <thead><tr><th scope="col"><span className="sr-only">Service</span></th>{PARTS.map((part) => <th key={part} scope="col">{part}</th>)}</tr></thead>
      <tbody>{USES.map(({ id, parts }) => {
        const { name, icon: Icon } = getService(id);
        return <tr key={id}><th scope="row"><Icon size={18} aria-hidden="true" />{name}</th>{PARTS.map((part) => <td key={part}>{parts.includes(part) ? <span><Check size={15} strokeWidth={2.5} aria-hidden="true" /><span className="sr-only">Yes</span></span> : <span className="sr-only">No</span>}</td>)}</tr>;
      })}</tbody>
    </table>
  );
}
