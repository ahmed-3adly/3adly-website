import { useEffect, useRef } from "react";
import { X } from "lucide-react";

import { STAGE_IDS, STAGES } from "./sessions";
import { BLOCK_HOURS, isInBlock, toToggled, type Summit } from "./useSummit";

const BLOCKS = [14, 16, 18, 20];
const NOON = 12;

export function FilterSheet({ summit }: { summit: Summit }) {
  const { daySessions, filters, matches, sheet, setFilters, setSheet } = summit;
  const sheetRef = useRef<HTMLDivElement>(null);
  const isOpenedByPerson = sheet === "opened";

  useEffect(() => {
    if (!isOpenedByPerson) return;
    const opener = document.activeElement;
    sheetRef.current?.focus({ preventScroll: true });
    return () => { if (opener instanceof HTMLElement) opener.focus({ preventScroll: true }); };
  }, [isOpenedByPerson]);

  const close = () => setSheet("closed");
  return (
    <div className="ru-sheet-back" onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div ref={sheetRef} className="ru-sheet" role="dialog" aria-label="Filter sessions" tabIndex={-1} onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
        <header>
          <h4>What can I catch?</h4>
          <button type="button" className="ru-icon" aria-label="Close filter" onClick={close}><X size={20} aria-hidden="true" /></button>
        </header>

        <h5>Stage</h5>
        <div className="ru-tiles" role="group" aria-label="Stage">
          {STAGE_IDS.map((id) => {
            const count = daySessions.filter(({ stage }) => stage === id).length;
            const isChosen = filters.stages.includes(id);
            return (
              <button key={id} type="button" data-stage={id} aria-pressed={isChosen} disabled={count === 0 && !isChosen} onClick={() => setFilters({ ...filters, stages: toToggled(filters.stages, id) })}>
                <strong>{count}</strong>{STAGES[id].replace(" Stage", "")}
              </button>
            );
          })}
        </div>

        <h5>When are you free?</h5>
        <div className="ru-blocks" role="group" aria-label="Time">
          {BLOCKS.map((block) => {
            const sessions = daySessions.filter((session) => isInBlock(session, block));
            return (
              <button key={block} type="button" aria-pressed={filters.blocks.includes(block)} aria-label={`${block - NOON} to ${block - NOON + BLOCK_HOURS} PM, ${sessions.length} sessions`} disabled={sessions.length === 0 && !filters.blocks.includes(block)} onClick={() => setFilters({ ...filters, blocks: toToggled(filters.blocks, block) })}>
                <span>{sessions.map((session) => <i key={session.id} data-stage={session.stage} data-on={matches.includes(session)} />)}</span>
                {block - NOON}-{block - NOON + BLOCK_HOURS} PM
              </button>
            );
          })}
        </div>

        <button type="button" className="ru-toggle" role="switch" aria-checked={filters.isFreeOnly} onClick={() => setFilters({ ...filters, isFreeOnly: !filters.isFreeOnly })}>
          <span>Fits my agenda<small>Hide sessions that overlap my list</small></span><i aria-hidden="true" />
        </button>

        <footer>
          <button type="button" className="ru-button" data-quiet onClick={summit.clearFilters} disabled={summit.filterCount === 0}>Clear</button>
          <button type="button" className="ru-button" onClick={close}><span aria-live="polite">{matches.length === 1 ? "Show 1 session" : `Show ${matches.length} sessions`}</span></button>
        </footer>
      </div>
    </div>
  );
}
