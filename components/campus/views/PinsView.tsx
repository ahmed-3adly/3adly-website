import { CheckList } from "../CheckList";
import { MOST_PINS } from "../onboarding/content";
import { SERVICES } from "../services";
import type { Campus } from "../useCampus";

export function PinsView({ campus }: { campus: Campus }) {
  const { pins } = campus;
  function handleChange(next: string[]) {
    if (next.length > MOST_PINS) return campus.setNote("Four fit on your page. Remove one first.");
    const changed = SERVICES.find(({ id }) => pins.includes(id) !== next.includes(id));
    if (changed) campus.togglePin(changed.id);
  }
  return (
    <>
      <p className="cp-lede">Choose up to four services for your first page. {pins.length} chosen.</p>
      <CheckList items={SERVICES.filter(({ id }) => id !== "pins" && id !== "wallet").map(({ id, name }) => ({ id, name, detail: pins.includes(id) ? "On your first page" : "In all services" }))} done={pins} onChange={handleChange} />
    </>
  );
}
