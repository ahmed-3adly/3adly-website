"use client";

import { ViewHead } from "../ViewHead";
import { TABLES, type TableId } from "../tables";
import { EditableTable } from "./EditableTable";

export function PlainTableView({ id }: { id: TableId }) {
  return <EditableTable id={id}>{(tools) => <ViewHead title={TABLES[id].title} note={TABLES[id].note}>{tools}</ViewHead>}</EditableTable>;
}
