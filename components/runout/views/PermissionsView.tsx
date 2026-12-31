"use client";

import { useState } from "react";

import { DataTable } from "../DataTable";
import { useDesk } from "../DeskProvider";
import { AREAS, RIGHTS, TEAMS, toggleRight, type Area, type Team } from "../permissions";
import { Tabs } from "../Tabs";
import { ViewHead } from "../ViewHead";

const TEAM_COLUMN = 1;

export function PermissionsView() {
  const { desk, dispatch } = useDesk();
  const [team, setTeam] = useState<Team>("Delivery");
  const rights = desk.permissions[team];
  const people = desk.tables.users.filter((row) => row[TEAM_COLUMN] === team).map(([name]) => name);

  return (
    <div className="ro-view">
      <div className="ro-list">
        <ViewHead title="Permissions" note="What each team can do. Nobody can edit what they cannot see." />
        <Tabs label="Team" names={TEAMS} active={team} onPick={setTeam} />
        <DataTable<Area> caption={`Rights of the ${team} team`} rows={[...AREAS]} getKey={(area) => team + area} columns={[
          { label: "Area", render: (area) => <strong>{area}</strong> },
          ...RIGHTS.map((right) => ({ label: right, render: (area: Area) => <label className="ro-right"><input type="checkbox" aria-label={`${right} ${area}`} checked={rights[area].includes(right)} onChange={() => dispatch({ type: "set-rights", team, area, rights: toggleRight(rights[area], right) })} /></label> })),
        ]} />
        <p className="ro-small">{people.length ? `In this team: ${people.join(", ")}` : "Nobody is in this team yet."}</p>
      </div>
    </div>
  );
}
