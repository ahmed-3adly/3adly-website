import { CLASSES, PROGRESS, TASKS } from "../campusLife";
import { CheckList } from "../CheckList";
import { getCoursework, getScore } from "../coursework";
import { toClock } from "../format";
import type { Campus } from "../useCampus";

export function CoursesView({ campus }: { campus: Campus }) {
  return (
    <>
      <dl className="cp-numbers"><div><dt>Average</dt><dd>{PROGRESS.average}</dd></div><div><dt>Credits</dt><dd>{PROGRESS.credits} of {PROGRESS.allCredits}</dd></div></dl>
      <h4 className="cp-title">This term</h4>
      <ul className="cp-courses">
        {CLASSES.map(({ id, name, start, room }) => {
          const { code, marks } = getCoursework(id);
          return <li key={id}><button type="button" onClick={() => campus.open("course", id)}><span><strong>{name}</strong><small>{code}. Today {toClock(start)}, room {room}</small></span><b>{getScore(marks)}<small>of 100</small></b></button></li>;
        })}
      </ul>
      <h4 className="cp-title">To hand in</h4>
      <CheckList items={TASKS.map(({ id, name, course, due }) => ({ id, name, detail: `${course}. ${due}` }))} done={campus.doneTasks} onChange={campus.setDoneTasks} />
    </>
  );
}
