import { PROBLEMS } from "../activity";
import { Row } from "../Row";
import type { Campus } from "../useCampus";

export function ProblemSheet({ campus, id }: { campus: Campus; id: string }) {
  return <ul className="cp-list">{PROBLEMS.map((problem) => <Row key={problem} title={problem} detail="A person will check it" onOpen={() => campus.report(id, problem)} />)}</ul>;
}
