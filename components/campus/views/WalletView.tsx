import { useState } from "react";
import { Plus, Send } from "lucide-react";

import { DAYS, type Payment } from "../activity";
import { Chips } from "../Chips";
import { toClock, toMoney } from "../format";
import { WeekSpending } from "../WeekSpending";
import { Row } from "../Row";
import { getService } from "../services";
import type { Campus } from "../useCampus";

const FILTERS = ["All", "Buses", "Dining", "Bikes", "Events"] as const;
type FilterName = (typeof FILTERS)[number];

const toSigned = (amount: number) => `${amount > 0 ? "+" : "−"}${toMoney(Math.abs(amount))}`;
const isQuiet = ({ state }: Payment) => state === "Paid" || state === "Received";

export function WalletView({ campus }: { campus: Campus }) {
  const [filter, setFilter] = useState<FilterName>("All");
  const shown = campus.payments.filter(({ service }) => filter === "All" || getService(service).name === filter);
  return (
    <>
      <section className="cp-wallet">
        <p>Balance</p>
        <strong>{toMoney(campus.balance)}<small>EGP</small></strong>
        <div><button type="button" onClick={() => campus.setSheet({ kind: "topup" })}><Plus size={18} aria-hidden="true" />Top up</button><button type="button" onClick={() => campus.setSheet({ kind: "send" })}><Send size={17} aria-hidden="true" />Send</button></div>
      </section>
      {campus.isFrozen && <p className="cp-warning">Your wallet is frozen. Money can come in, but nothing can be paid. You can open it again in your profile.</p>}
      <WeekSpending payments={campus.payments} />
      <Chips label="Show payments" options={FILTERS} value={filter} onPick={setFilter} />
      {shown.length === 0 && <p className="cp-empty">No payments here yet.</p>}
      {DAYS.map((day) => {
        const items = shown.filter((payment) => payment.day === day).toSorted((a, b) => b.time - a.time);
        if (items.length === 0) return null;
        return (
          <section key={day}>
            <h4 className="cp-title">{day}</h4>
            <ul className="cp-list">
              {items.map((payment) => {
                const Icon = getService(payment.service).icon;
                return <Row key={payment.id} lead={<Icon size={19} aria-hidden="true" />} title={payment.title} detail={isQuiet(payment) ? `${toClock(payment.time)}, ${payment.detail}` : payment.state} end={<b data-in={payment.amount > 0 || undefined}>{toSigned(payment.amount)}</b>} onOpen={() => campus.open("receipt", payment.id)} />;
              })}
            </ul>
          </section>
        );
      })}
    </>
  );
}
