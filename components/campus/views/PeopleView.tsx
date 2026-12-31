import { useState } from "react";
import { Search, Siren } from "lucide-react";

import { Avatar } from "../Avatar";
import { Chips } from "../Chips";
import { getLetter, PEOPLE, PERSON_KINDS } from "../people";
import { Row } from "../Row";
import type { Campus } from "../useCampus";

const FILTERS = ["All", ...PERSON_KINDS] as const;
type FilterName = (typeof FILTERS)[number];

export function PeopleView({ campus }: { campus: Campus }) {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState<FilterName>("All");
  const [letter, setLetter] = useState("");
  const query = text.trim().toLowerCase();
  const found = PEOPLE.filter(({ name, job, kind }) => (filter === "All" || kind === filter) && `${name} ${job}`.toLowerCase().includes(query)).toSorted((a, b) => getLetter(a.name).localeCompare(getLetter(b.name)));
  const letters = [...new Set(found.map(({ name }) => getLetter(name)))];
  const active = letters.includes(letter) ? letter : "";
  const shown = letters.filter((item) => !active || item === active);

  return (
    <>
      <label className="cp-search"><Search size={18} aria-hidden="true" /><input type="search" value={text} placeholder="Name, course or office" aria-label="Search people" onChange={(event) => setText(event.target.value)} /></label>
      <Chips label="Kind of contact" options={FILTERS} value={filter} onPick={setFilter} />
      {found.length === 0 && <p className="cp-empty">No one found. Try the office, like “fees”.</p>}
      <div className="cp-contacts">
        <div>
          {!query && filter === "All" && !active && <ul className="cp-list"><Row lead={<Siren size={19} aria-hidden="true" />} title="Campus emergency" detail="Always open, dial 1111" onOpen={() => campus.setNote("Calling 1111. This is a sample.")} /></ul>}
          {shown.map((item) => (
            <section key={item}>
              <h4>{item}</h4>
              <ul className="cp-list">{found.filter(({ name }) => getLetter(name) === item).map(({ id, name, job }) => <Row key={id} lead={<Avatar name={name} />} title={name} detail={job} onOpen={() => campus.open("person", id)} />)}</ul>
            </section>
          ))}
        </div>
        {letters.length > 1 && <div className="cp-letters" role="group" aria-label="First letter">{letters.map((item) => <button key={item} type="button" aria-pressed={item === active} onClick={() => setLetter(item === active ? "" : item)}>{item}</button>)}</div>}
      </div>
    </>
  );
}
