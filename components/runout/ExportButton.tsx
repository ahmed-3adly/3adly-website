"use client";

import { Download } from "lucide-react";

import { saveCsv } from "./files";

interface ExportButtonProps {
  name: string;
  columns: string[];
  rows: string[][];
}

const ICON_SIZE = 17;

/** Saves exactly the rows on the screen, after the filters. */
export function ExportButton({ name, columns, rows }: ExportButtonProps) {
  return <button type="button" className="ro-button" data-quiet disabled={!rows.length} onClick={() => saveCsv(name, columns, rows)}><Download size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Export</button>;
}
