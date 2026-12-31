import type { ReactNode } from "react";

export interface Column<Row> {
  label: string;
  isNumber?: boolean;
  /** Hidden first when there is little room. The details panel still shows it. */
  isExtra?: boolean;
  render: (row: Row) => ReactNode;
}

interface DataTableProps<Row> {
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  getKey: (row: Row) => string;
  selectedKey?: string;
  /** Puts a checkbox on every row. */
  picking?: { keys: string[]; getName: (row: Row) => string; onPick: (keys: string[]) => void };
}

/**
 * Tables never scroll sideways: with little room each row becomes a small block.
 * NOTE: the roles are written out because browsers drop table semantics once the display changes.
 */
export function DataTable<Row>({ caption, columns, rows, getKey, selectedKey, picking }: DataTableProps<Row>) {
  const isAllPicked = Boolean(picking && rows.length) && rows.every((row) => picking?.keys.includes(getKey(row)));
  const togglePick = (key: string) => picking?.onPick(picking.keys.includes(key) ? picking.keys.filter((item) => item !== key) : [...picking.keys, key]);
  const withPick = (content: ReactNode, name: string, isPicked: boolean, onChange: () => void) => picking ? <span className="ro-pick"><label><input type="checkbox" aria-label={name} checked={isPicked} onChange={onChange} /></label>{content}</span> : content;

  return (
    <table className="ro-table" role="table" aria-label={caption}>
      <thead role="rowgroup"><tr role="row">{columns.map(({ label, isNumber, isExtra }, index) => <th key={label} role="columnheader" scope="col" data-number={isNumber} data-extra={isExtra}>{index === 0 ? withPick(label, "Select all", isAllPicked, () => picking?.onPick(isAllPicked ? [] : rows.map(getKey))) : label}</th>)}</tr></thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={getKey(row)} role="row" data-selected={getKey(row) === selectedKey}>
            {columns.map(({ label, isNumber, isExtra, render }, index) => index === 0
              ? <th key={label} role="rowheader" scope="row">{withPick(render(row), `Select ${picking?.getName(row)}`, Boolean(picking?.keys.includes(getKey(row))), () => togglePick(getKey(row)))}</th>
              : <td key={label} role="cell" data-label={label} data-number={isNumber} data-extra={isExtra}>{render(row)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
