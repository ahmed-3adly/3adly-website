import { BIKE_PRICE_PER_HOUR } from "../campus";
import { BIKE_MINIMUM, LONGEST_RIDE_HOURS } from "../rules";
import type { Campus } from "../useCampus";

const FACTS = [
  { name: "Price", value: `${BIKE_PRICE_PER_HOUR} EGP an hour` },
  { name: "To unlock", value: `${BIKE_MINIMUM} EGP in your wallet` },
  { name: "Longest ride", value: `${LONGEST_RIDE_HOURS} hours` },
  { name: "Station is full", value: "10 more minutes, free" },
  { name: "Hours", value: "07:00 to 21:00" },
];

const STEPS = [
  { name: "Choose a station", text: "The number on the map is the bikes that are free now." },
  { name: "Scan and unlock", text: "Point the camera at the code between the handles." },
  { name: "Ride", text: "Pay by the minute. Your ride stays in the bar on every screen." },
  { name: "Park at any station", text: "Push the bike in until it clicks. The receipt comes at once." },
];

export function BikeHelpView({ campus }: { campus: Campus }) {
  return (
    <>
      <ol className="cp-how">{STEPS.map(({ name, text }) => <li key={name}><div><strong>{name}</strong><p>{text}</p></div></li>)}</ol>
      <h4 className="cp-title">Good to know</h4>
      <dl className="cp-facts">{FACTS.map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      <p className="cp-hint">Something wrong with a bike? Say so on its receipt, and the workshop sees it.</p>
      <button type="button" className="cp-button" onClick={() => campus.open("bikes")}>Choose a station</button>
    </>
  );
}
