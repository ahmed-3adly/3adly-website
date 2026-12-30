import type { ReactNode } from "react";

export interface Column<Row> {
  label: string;
  isNumber?: boolean;
  render: (row: Row) => ReactNode;
}

interface DataTableProps<Row> {
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  getKey: (row: Row) => string;
  selectedKey?: string;
}

/** The first column names the row. The box can take focus, so wide tables scroll from the keyboard. */
export function DataTable<Row>({ caption, columns, rows, getKey, selectedKey }: DataTableProps<Row>) {
  return (
    <div className="tl-table" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <thead><tr>{columns.map(({ label, isNumber }) => <th key={label} scope="col" data-number={isNumber}>{label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={getKey(row)} data-selected={getKey(row) === selectedKey}>
              {columns.map(({ label, isNumber, render }, index) => index === 0
                ? <th key={label} scope="row">{render(row)}</th>
                : <td key={label} data-number={isNumber}>{render(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
