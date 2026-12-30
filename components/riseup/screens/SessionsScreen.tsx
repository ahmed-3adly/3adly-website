import { CalendarPlus, Columns3, List, SlidersHorizontal, X } from "lucide-react";

import { SessionCard } from "../SessionCard";
import { DAYS, STAGES } from "../sessions";
import { Timeline } from "../Timeline";
import { toToggled, type ListId, type Summit } from "../useSummit";
import { AgendaList } from "./AgendaList";

const LISTS: { id: ListId; name: string }[] = [{ id: "all", name: "Sessions" }, { id: "mine", name: "My Agenda" }];
const ICON_SIZE = 20;

export function SessionsScreen({ summit }: { summit: Summit }) {
  const { list, view, day, filters, filterCount, matches, mine } = summit;
  const isMineList = list === "mine";
  const isTimeline = view === "timeline";
  const isEmpty = (isMineList ? mine : matches).length === 0;

  return (
    <>
      <div className="ru-top">
        <div className="ru-switch" role="group" aria-label="List">
          {LISTS.map(({ id, name }) => <button key={id} type="button" aria-pressed={id === list} onClick={() => summit.setList(id)}>{name}</button>)}
        </div>
        <div className="ru-days" role="group" aria-label="Day">
          {DAYS.map(({ id, name }) => <button key={id} type="button" aria-pressed={id === day} onClick={() => summit.setDay(id)}>{name}<strong>{id} Mar</strong></button>)}
          {!isMineList && (
            <>
              <button type="button" className="ru-icon" aria-label={isTimeline ? "Show as a list" : "Show as a timeline"} onClick={() => summit.setView(isTimeline ? "list" : "timeline")}>{isTimeline ? <List size={ICON_SIZE} aria-hidden="true" /> : <Columns3 size={ICON_SIZE} aria-hidden="true" />}</button>
              <button type="button" className="ru-icon" aria-label="Filter" data-on={filterCount > 0} onClick={() => summit.setSheet("opened")}><SlidersHorizontal size={ICON_SIZE} aria-hidden="true" />{filterCount > 0 && <b>{filterCount}</b>}</button>
            </>
          )}
        </div>
        {!isMineList && filters.stages.length > 0 && (
          <div className="ru-chosen" role="group" aria-label="Chosen stages">
            {filters.stages.map((id) => <button key={id} type="button" data-stage={id} aria-label={`Remove ${STAGES[id]}`} onClick={() => summit.setFilters({ ...filters, stages: toToggled(filters.stages, id) })}>{STAGES[id].replace(" Stage", "")}<X size={14} aria-hidden="true" /></button>)}
          </div>
        )}
      </div>
      {isEmpty && <EmptyList isMine={isMineList} onShowAll={() => { summit.clearFilters(); summit.setList("all"); }} />}
      {!isEmpty && isMineList && <AgendaList summit={summit} />}
      {!isEmpty && !isMineList && (isTimeline ? <Timeline summit={summit} /> : <div className="ru-list">{matches.map((session) => <SessionCard key={session.id} session={session} summit={summit} />)}</div>)}
    </>
  );
}

function EmptyList({ isMine, onShowAll }: { isMine: boolean; onShowAll: () => void }) {
  return (
    <div className="ru-empty">
      <CalendarPlus size={36} strokeWidth={1.4} aria-hidden="true" />
      <h4>{isMine ? "Nothing in your agenda" : "No session fits"}</h4>
      <p>{isMine ? "Add a session with the plus button and it waits for you here." : "Try another stage or time."}</p>
      <button type="button" className="ru-button" onClick={onShowAll}>See all sessions</button>
    </div>
  );
}
