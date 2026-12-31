import { Bus, UtensilsCrossed } from "lucide-react";

import { Row } from "../Row";
import { COLORS } from "./content";
import { HueBars } from "./HueBars";

const TYPE = [
  { sample: "20 min", name: "Number", detail: "Onest 600, 68 px", size: "4.25rem", spacing: "-0.055em" },
  { sample: "Your usual koshary?", name: "Title", detail: "Onest 600, 19 px", size: "1.1875rem", spacing: "-0.01em" },
  { sample: "Order now, pick it up at 12:23", name: "Text", detail: "Onest 400, 14 px", size: "0.875rem", spacing: "0" },
];
const PARTS = [
  { name: "Row", detail: "Every list: a bus, a payment, a person, a book" },
  { name: "Pay bar", detail: "Price on the left, one button on the right, in every service" },
  { name: "Live bar", detail: "What happens now, above the tabs, on every screen" },
];

export function SameParts() {
  return (
    <div className="cp-system">
      <ul className="cp-swatches">{COLORS.map(({ name, value, use, ratio, isLight }) => <li key={name} style={{ background: value, color: isLight ? "#081b31" : "#ffffff" }}><strong>{name}</strong><span>{use}</span><code>{ratio}<br />{value}</code></li>)}</ul>
      <HueBars />
      <ul className="cp-type">{TYPE.map(({ sample, name, detail, size, spacing }) => <li key={name}><p style={{ fontSize: size, letterSpacing: spacing }}>{sample}</p><small>{name}. {detail}</small></li>)}</ul>
      <div className="cp-parts">
        <div className="cp-parts-one"><ul className="cp-list"><Row lead={<Bus size={19} aria-hidden="true" />} title="Bus to El Maadi" detail="Seat 14, 18:30" end={<b>−35</b>} /><Row lead={<UtensilsCrossed size={19} aria-hidden="true" />} title="Koshary Corner" detail="Order 218" end={<b>−80</b>} /></ul></div>
        <div className="cp-parts-one"><div className="cp-parts-pay"><p><strong>35 EGP</strong><small>Wallet: 640 EGP</small></p><span className="cp-button">Book 07:30</span></div></div>
        <div className="cp-parts-one"><div className="cp-live"><p><UtensilsCrossed size={18} aria-hidden="true" /><span><strong>Order 218</strong>Ready in 6 min</span></p></div></div>
        {PARTS.map(({ name, detail }) => <p key={name}><strong>{name}</strong>{detail}</p>)}
      </div>
    </div>
  );
}
