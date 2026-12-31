"use client";

import { useState } from "react";

import { CampusPhone } from "../CampusPhone";
import { type Wire, WIRE_FLOWS } from "../wireframes/flows";
import { WireBlocks } from "../wireframes/WireBlocks";
import { SCREENS } from "./screens";

const STAGES = [{ id: "wire", name: "Wireframe" }, { id: "final", name: "Final screen" }] as const;
const TABS = ["Today", "Services", "Pass"];
type StageId = (typeof STAGES)[number]["id"];

export function Wireframes() {
  const [flow, setFlow] = useState(WIRE_FLOWS[0]);
  const [stage, setStage] = useState<StageId>("wire");
  return (
    <div className="cp-wires">
      <div className="cp-wires-bar">
        <div className="cp-wires-flows" role="group" aria-label="Flow">{WIRE_FLOWS.map((item) => <button key={item.id} type="button" aria-pressed={item.id === flow.id} onClick={() => setFlow(item)}>{item.name}</button>)}</div>
        <div className="cp-switch" role="group" aria-label="Stage">{STAGES.map(({ id, name }) => <button key={id} type="button" aria-pressed={id === stage} onClick={() => setStage(id)}>{name}</button>)}</div>
      </div>
      <ol>
        {flow.wires.map((wire) => (
          <li key={wire.id}>
            <div className="cp-shot"><div key={stage} inert><WirePhone wire={wire} stage={stage} /></div></div>
            <h3>{wire.name}</h3>
            <p>{wire.note}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function WirePhone({ wire, stage }: { wire: Wire; stage: StageId }) {
  const screen = stage === "final" && SCREENS.find(({ id }) => id === wire.screenId);
  if (screen) return <CampusPhone {...screen} isStill label={`${wire.name}, final screen`} />;
  return (
    <div className="cp-phone cp-wire" role="img" aria-label={`${wire.name}, wireframe`}>
      <div className="cp-wire-page"><WireBlocks blocks={wire.blocks} /></div>
      {wire.hasTabs && <ul className="cp-wire-tabs">{TABS.map((tab) => <li key={tab}>{tab}</li>)}</ul>}
    </div>
  );
}
