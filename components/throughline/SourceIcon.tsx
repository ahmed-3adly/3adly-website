import type { ReactNode } from "react";

import type { Category } from "./network";

const SHAPES: Record<Category, ReactNode> = {
  Database: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
  File: <><path d="M6 3h8l4 4v14H6z" /><path d="M9 12h6M9 16h6" /></>,
  ERP: <><path d="M5 3h14v18l-3.5-2-3.5 2-3.500-2L5 21z" /><path d="M9 8h6M9 12h6" /></>,
  "Payment provider": <><path d="M3 6h18v12H3z" /><path d="M3 10h18" /></>,
  Bank: <path d="M3 9.500 12 4l9 5.500zM5.500 10v7M10 10v7M14 10v7M18.500 10v7M3 20h18" />,
  "Internal ledger": <><path d="M4 4h16v16H4z" /><path d="M12 4v16M4 9h16" /></>,
};

export function SourceIcon({ category }: { category: Category }) {
  return (
    <span className="tl-source-icon">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{SHAPES[category]}</svg>
    </span>
  );
}
