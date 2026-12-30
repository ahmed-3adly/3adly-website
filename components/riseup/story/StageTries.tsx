"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Clock, MapPin } from "lucide-react";

import { Diamond } from "../Diamond";
import { getSession, MUSEUM, STAGES, toRange } from "../sessions";

const TRIES = [
  { id: "bottom", name: "At the bottom", text: "The stage was the last thing on the page. People had to scroll to find it." },
  { id: "label", name: "A small label", text: "It moved to the top, but every stage looked the same." },
  { id: "band", name: "A colored band", text: "One color for each stage, on every card and every page." },
] as const;
type TryId = (typeof TRIES)[number]["id"];

const SESSION = getSession("empire");
const MOVE = { type: "spring", stiffness: 260, damping: 32 } as const;
const ICON_SIZE = 18;

export function StageTries() {
  const [active, setActive] = useState<TryId>("bottom");
  const stage = <motion.p layoutId="ru-stage" transition={MOVE} className="ru-stage" data-try={active}><strong>{STAGES[SESSION.stage]}</strong>{active === "band" && <span>{SESSION.kind}</span>}</motion.p>;

  return (
    <MotionConfig reducedMotion="user">
      <div className="ru-tries" role="group" aria-label="Three tries for the stage name">
        <div className="ru-steps" role="group" aria-label="Version">
          {TRIES.map(({ id, name, text }, index) => (
            <button key={id} type="button" aria-pressed={id === active} onClick={() => setActive(id)}><b>{index + 1}</b><span><strong>{name}</strong>{text}</span></button>
          ))}
        </div>
        <div className="ru-phone ru-draft" data-stage={SESSION.stage}>
          <p className="ru-bar">Session details</p>
          <div className="ru-draft-body">
            <div className="ru-draft-card">
              {active !== "bottom" && stage}
              <motion.div layout="position" transition={MOVE} className="ru-draft-text">
                <h3>{SESSION.title}</h3>
                <ul><li><Clock size={ICON_SIZE} aria-hidden="true" />{toRange(SESSION)}</li><li><MapPin size={ICON_SIZE} aria-hidden="true" />{MUSEUM}</li></ul>
              </motion.div>
            </div>
            <motion.div layout="position" transition={MOVE}>
              <h5>Speakers</h5>
              <ul className="ru-people">{SESSION.speakers.map(({ name, role }) => <li key={name}><Diamond name={name} /><span><strong>{name}</strong>{role}</span></li>)}</ul>
              <h5>About</h5>
              <p className="ru-about">{SESSION.about}</p>
            </motion.div>
            {active === "bottom" && <div className="ru-draft-end"><h5>Stage</h5>{stage}</div>}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
