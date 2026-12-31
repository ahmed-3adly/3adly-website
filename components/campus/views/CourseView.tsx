import { useState } from "react";
import { Library, Map, UserRound } from "lucide-react";

import { getBuilding } from "../campus";
import { CLASSES, TASKS } from "../campusLife";
import { CheckList } from "../CheckList";
import { Chips } from "../Chips";
import { CourseFiles } from "../CourseFiles";
import { CourseMarks } from "../CourseMarks";
import { getCoursework, MOST_ABSENCES } from "../coursework";
import { toClock } from "../format";
import { PEOPLE } from "../people";
import { Row } from "../Row";
import type { Campus } from "../useCampus";

const VISIT_DAY = "Sunday";
const PARTS = ["Course", "Marks", "Files"] as const;
type Part = (typeof PARTS)[number];

/** The id is "studio" or, to start on one part, "studio/Marks". */
export function CourseView({ campus }: { campus: Campus }) {
  const [courseId, asked] = (campus.here.id ?? "").split("/");
  const [part, setPart] = useState<Part>(PARTS.find((name) => name === asked) ?? PARTS[0]);
  const lesson = CLASSES.find(({ id }) => id === courseId) ?? CLASSES[0];
  const work = getCoursework(lesson.id);
  const teacher = PEOPLE.find(({ name }) => name === lesson.teacher);
  const tasks = TASKS.filter(({ classId }) => classId === lesson.id);
  return (
    <>
      <section className="cp-course"><h4>{lesson.name}</h4><p>{work.code}, {work.credits} credits. {work.days}</p></section>
      <Chips label="Part of the course" options={PARTS} value={part} onPick={setPart} />
      {part === "Marks" && <CourseMarks work={work} />}
      {part === "Files" && <CourseFiles campus={campus} work={work} />}
      {part === "Course" && (
        <>
          <p className="cp-news"><strong>From {lesson.teacher}</strong>{work.news}</p>
          <dl className="cp-facts"><div><dt>{campus.now > lesson.end ? "Finished today" : "Today"}</dt><dd>{toClock(lesson.start)} to {toClock(lesson.end)}</dd></div><div><dt>Absent</dt><dd>{work.absences} of {MOST_ABSENCES} allowed</dd></div></dl>
          {campus.visit?.isShared && work.days.includes(VISIT_DAY) && <p className="cp-hint">{lesson.teacher} knows you have a clinic visit on Sunday at {campus.visit.time}, but not why.</p>}
          <h4 className="cp-title">To hand in</h4>
          <CheckList items={tasks.map(({ id, name, due }) => ({ id, name, detail: due }))} done={campus.doneTasks} onChange={campus.setDoneTasks} />
          <ul className="cp-list">
            <Row lead={<Map size={19} aria-hidden="true" />} title={`Way to room ${lesson.room}`} detail={getBuilding(lesson.buildingId).name} onOpen={() => campus.open("map", `${lesson.buildingId}/${lesson.room}`)} />
            {teacher && <Row lead={<UserRound size={19} aria-hidden="true" />} title={teacher.name} detail={teacher.hours} onOpen={() => campus.open("person", teacher.id)} />}
            <Row lead={<Library size={19} aria-hidden="true" />} title="Study room" detail="Book one hour in the library" onOpen={() => campus.open("library")} />
          </ul>
        </>
      )}
    </>
  );
}
