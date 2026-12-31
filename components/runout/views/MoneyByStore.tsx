import { getRevenueByStore } from "../revenue";

const dollars = new Intl.NumberFormat("en", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function MoneyByStore() {
  const rows = getRevenueByStore();
  const most = rows[0].amount;
  return (
    <section>
      <h4>Money from each store, sample</h4>
      <dl className="ro-money">
        {rows.map(({ store, amount }) => <div key={store}><dt>{store}</dt><dd><span aria-hidden="true" style={{ width: `${(amount / most) * 100}%` }} />{dollars.format(amount)}</dd></div>)}
      </dl>
    </section>
  );
}
