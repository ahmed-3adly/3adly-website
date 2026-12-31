import { BookSearch } from "../BookSearch";
import { LOANS, STUDY_ROOMS } from "../campusLife";
import { at } from "../format";
import { Row } from "../Row";
import { ROOM_GRACE } from "../rules";
import type { Campus } from "../useCampus";

export function LibraryView({ campus }: { campus: Campus }) {
  const { studyRoom, renewed, setRenewed } = campus;
  return (
    <>
      <BookSearch campus={campus} />
      <h4 className="cp-title">Your books</h4>
      <ul className="cp-list">
        {LOANS.map(({ id, name, by, due, isSoon, isWanted }) => {
          const isRenewed = renewed.includes(id);
          if (isWanted) return <Row key={id} title={name} detail={`${by}. ${due}. Somebody waits for it, so it cannot be renewed`} />;
          return <Row key={id} title={name} detail={`${by}. ${isRenewed ? "Due in 14 days" : due}`} end={isRenewed ? "Renewed" : <button type="button" className="cp-small" data-strong={isSoon || undefined} aria-label={`Renew ${name}`} onClick={() => { setRenewed([...renewed, id]); campus.setNote("Two more weeks"); }}>Renew</button>} />;
        })}
      </ul>
      <h4 className="cp-title">Study rooms today</h4>
      <ul className="cp-rooms">
        {STUDY_ROOMS.map(({ id, name, about, times }) => <li key={id}><p><strong>{name}</strong><small>{about}</small></p><div className="cp-chips">{times.map((time) => { const [hour, minute] = time.split(":").map(Number); const isMine = studyRoom?.roomId === id && studyRoom.time === at(hour, minute); return <button key={time} type="button" aria-pressed={isMine} aria-label={`${name}, ${time}`} disabled={at(hour, minute) < campus.now} onClick={() => campus.setStudyRoom(isMine ? null : { roomId: id, time: at(hour, minute) })}>{time}</button>; })}</div></li>)}
      </ul>
      <p className="cp-hint" role="status">{studyRoom ? `Booked for one hour and added to your day. Come within ${ROOM_GRACE} minutes, or it opens for others. Tap again to cancel.` : "Tap a time to book one hour."}</p>
      <button type="button" className="cp-button" data-quiet onClick={() => campus.open("floor", "library")}>Floors, toilets and lifts</button>
    </>
  );
}
