import type { Source } from "../network";

export type ViewId =
  | "dashboard" | "accounts" | "transactions" | "entries"
  | "sources" | "mapping" | "keys"
  | "reconciliations" | "review" | "run" | "rules"
  | "users" | "audit";

export interface NewPair {
  a: string;
  b: string;
  frequency: string;
}

/** Everything is optional, because the case study also shows single screens without the menu. */
export interface ViewProps {
  onNavigate?: (view: ViewId, reconciliationId?: string) => void;
  reconciliationId?: string;
  newPairs?: NewPair[];
  onAddPair?: (pair: NewPair) => void;
  newSources?: Source[];
  onAddSource?: (source: Source) => void;
}
