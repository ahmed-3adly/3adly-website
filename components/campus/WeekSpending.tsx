import type { Payment } from "./activity";
import { toMoney } from "./format";
import { getService, type ServiceId } from "./services";

const PAYING: ServiceId[] = ["dining", "buses", "events", "bikes", "library"];

/** Where the money went, from the same payments as the list below. */
export function WeekSpending({ payments }: { payments: Payment[] }) {
  const parts = PAYING.map((id) => ({ id, name: getService(id).name, sum: -payments.filter(({ service, state }) => service === id && state !== "Refunded").reduce((sum, { amount }) => sum + amount, 0) })).filter(({ sum }) => sum > 0).toSorted((a, b) => b.sum - a.sum);
  const total = parts.reduce((sum, { sum: part }) => sum + part, 0);
  return (
    <section className="cp-week">
      <p>This week<strong>{toMoney(total)} EGP</strong></p>
      <ul>{parts.map(({ id, name, sum }) => <li key={id}><span>{name}</span><i aria-hidden="true"><em style={{ width: `${(sum / parts[0].sum) * 100}%` }} /></i><b>{toMoney(sum)}</b></li>)}</ul>
    </section>
  );
}
