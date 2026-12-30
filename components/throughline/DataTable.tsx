import type { ReactNode } from "react";

export interface Column<Row> {
  label: string;
  isNumber?: boolean;
  /** Where the cell goes when rows stack on a narrow screen: beside the name, or below it with its label. */
  stacked?: "lead" | "labelled";
  render: (row: Row) => ReactNode;
}

interface DataTableProps<Row> {
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  getKey: (row: Row) => string;
  selectedKey?: string;
}

/**
 * Tables never scroll sideways: on a narrow screen each row becomes a small block.
 * NOTE: the roles are written out because browsers drop table semantics once the display changes.
 */
export function DataTable<Row>({ caption, columns, rows, getKey, selectedKey }: DataTableProps<Row>) {
  return (
    <div className="tl-table">
      <table role="table" aria-label={caption}>
        <thead role="rowgroup"><tr role="row">{columns.map(({ label, isNumber }) => <th key={label} role="columnheader" scope="col" data-number={isNumber}>{label}</th>)}</tr></thead>
        <tbody role="rowgroup">
          {rows.map((row) => (
            <tr key={getKey(row)} role="row" data-selected={getKey(row) === selectedKey}>
              {columns.map(({ label, isNumber, stacked, render }, index) => index === 0
                ? <th key={label} role="rowheader" scope="row">{render(row)}</th>
                : <td key={label} role="cell" data-number={isNumber} data-stacked={stacked} data-label={label}>{render(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
