"use client";

import { useState } from "react";

import { Tabs } from "../Tabs";
import { TABLES } from "../tables";
import { ViewHead } from "../ViewHead";
import { EditableTable } from "./EditableTable";
import { RoleNames } from "./RoleNames";

const TABS = ["People", "Role names"] as const;
type TabName = (typeof TABS)[number];

export function ContributorsView() {
  const [tab, setTab] = useState<TabName>("People");
  const { title, note } = TABLES.contributors;
  const tabs = <Tabs label="Show" names={TABS} active={tab} onPick={setTab} />;

  if (tab === "People") return <EditableTable id="contributors">{(tools) => <><ViewHead title={title} note={note}>{tools}</ViewHead>{tabs}</>}</EditableTable>;
  return <div className="ro-view"><div className="ro-list"><ViewHead title={title} note="Stores name the same job in different ways. Set it once for each store." />{tabs}<RoleNames /></div></div>;
}
