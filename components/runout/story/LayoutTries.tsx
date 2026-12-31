"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";

import { getRelease } from "../catalog";
import { DELIVERIES } from "../deliveries";
import { Ring } from "../Ring";

const TRIES = [
  { id: "row", name: "Open the row", text: "Fast to reach. But the other rows jump down, and five tries do not fit in one row." },
  { id: "page", name: "A full page", text: "Room for everything. But you lose the list, and most people only want to know why." },
  { id: "side", name: "A side panel", text: "The list stays in place and the reason is one click away. I chose this one, and kept the full page for long checks." },
] as const;
type TryId = (typeof TRIES)[number]["id"];

const MOVE = { type: "spring", stiffness: 240, damping: 32 } as const;
const ROWS = DELIVERIES.filter(({ releaseId }, index) => DELIVERIES.findIndex((other) => other.releaseId === releaseId) === index).slice(0, 4);
const [FAILED] = ROWS;

export function LayoutTries() {
  const [active, setActive] = useState<TryId>("row");

  return (
    <MotionConfig reducedMotion="user">
      <div className="ro-tries">
        <div className="ro-try-names" role="group" aria-label="Layouts I tried">
          {TRIES.map(({ id, name, text }) => <button key={id} type="button" aria-pressed={id === active} onClick={() => setActive(id)}><strong>{name}</strong><span>{text}</span></button>)}
        </div>
        <div className="ro ro-try" data-try={active} aria-label={`Layout: ${TRIES.find(({ id }) => id === active)?.name}`} role="group">
          {ROWS.map(({ id, releaseId, store, status }, index) => (
            <motion.p key={id} layout transition={MOVE} style={{ order: index * 2 }} className="ro-try-row" data-picked={id === FAILED.id}><strong>{getRelease(releaseId).title}</strong><span>{store}</span><Ring status={status} /></motion.p>
          ))}
          <motion.div layout transition={MOVE} className="ro-try-detail" style={{ order: 1 }}>
            <motion.div layout="position" transition={MOVE}><h4>Why {FAILED.store} refused it</h4><p>{FAILED.reason}</p><ul>{FAILED.attempts.map(({ what, when }) => <li key={when}>{what}<span>{when}</span></li>)}</ul></motion.div>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}
