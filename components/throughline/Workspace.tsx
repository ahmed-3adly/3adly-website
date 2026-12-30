"use client";

import { useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { Moon, Sun } from "lucide-react";

import { ASSISTANT_NAME } from "./answers";
import { Assistant } from "./Assistant";
import { getOpenCount, getTotal, type Source } from "./network";
import { ThroughlineLogo } from "./ThroughlineLogo";
import { THEMES, type Theme } from "./tokens";
import { AccountsView } from "./views/AccountsView";
import { DashboardView } from "./views/DashboardView";
import { MappingView } from "./views/MappingView";
import { ReconciliationsView } from "./views/ReconciliationsView";
import { ReviewView } from "./views/ReviewView";
import { RulesView } from "./views/RulesView";
import { RunView } from "./views/RunView";
import { SourcesView } from "./views/SourcesView";
import { ApiKeysView, AuditView, EntriesView, UsersView } from "./views/TableViews";
import { TransactionsView } from "./views/TransactionsView";
import type { NewPair, ViewId, ViewProps } from "./views/types";

interface View {
  id: ViewId;
  label: string;
  title?: string;
  count?: number;
  Component: ComponentType<ViewProps>;
}

const MENU: { label: string; views: View[] }[] = [
  { label: "Dashboard", views: [{ id: "dashboard", label: "Dashboard", title: "Money map", Component: DashboardView }] },
  { label: "Accounts", views: [{ id: "accounts", label: "Accounts", Component: AccountsView }] },
  { label: "Ledger", views: [
    { id: "transactions", label: "Transactions", Component: TransactionsView },
    { id: "entries", label: "Entries", Component: EntriesView },
  ] },
  { label: "Data sources", views: [
    { id: "sources", label: "Connected", title: "Data sources", Component: SourcesView },
    { id: "mapping", label: "File mapping", Component: MappingView },
    { id: "keys", label: "API keys", Component: ApiKeysView },
  ] },
  { label: "Reconciliation", views: [
    { id: "reconciliations", label: "Overview", title: "Reconciliations", Component: ReconciliationsView },
    { id: "review", label: "Review", title: "Review matches", count: getTotal(getOpenCount), Component: ReviewView },
    { id: "run", label: "Run audit", Component: RunView },
    { id: "rules", label: "Rules", title: "Matching rules", Component: RulesView },
  ] },
  { label: "Organization", views: [
    { id: "users", label: "Users", Component: UsersView },
    { id: "audit", label: "Audit log", Component: AuditView },
  ] },
];
const VIEWS = MENU.flatMap(({ views }) => views);
const ICON_SIZE = 16;

export function Workspace() {
  const [{ viewId, reconciliationId }, setPlace] = useState<{ viewId: ViewId; reconciliationId?: string }>({ viewId: "dashboard" });
  const [newPairs, setNewPairs] = useState<NewPair[]>([]);
  const [newSources, setNewSources] = useState<Source[]>([]);
  const [theme, setTheme] = useState<Theme>("light");
  const [isAsking, setIsAsking] = useState(false);
  const askRef = useRef<HTMLButtonElement>(null);
  const view = VIEWS.find(({ id }) => id === viewId) ?? VIEWS[0];
  const place = MENU.find(({ views }) => views.includes(view)) ?? MENU[0];
  const otherTheme: Theme = theme === "light" ? "dark" : "light";
  const handleNavigate = (nextId: ViewId, nextReconciliationId?: string) => setPlace({ viewId: nextId, reconciliationId: nextReconciliationId });
  const handleClose = () => { setIsAsking(false); askRef.current?.focus(); };
  const handleKeyDown = ({ key }: KeyboardEvent) => { if (key === "Escape") handleClose(); };

  return (
    <div className="tl tl-app" style={THEMES[theme]} role="group" aria-label="Throughline, working product">
      <header className="tl-sign">
        <ThroughlineLogo />
        <nav aria-label="Throughline menu">
          {MENU.map(({ label, views }) => <button key={label} type="button" aria-current={label === place.label ? "true" : undefined} onClick={() => handleNavigate(views[0].id)}>{label}</button>)}
        </nav>
        <button ref={askRef} type="button" className="tl-ask-button" aria-expanded={isAsking} onClick={() => setIsAsking(!isAsking)}>Ask {ASSISTANT_NAME}</button>
        <button type="button" className="tl-theme" aria-label={`Switch to ${otherTheme} theme`} onClick={() => setTheme(otherTheme)}>
          {theme === "light" ? <Moon size={ICON_SIZE} aria-hidden="true" /> : <Sun size={ICON_SIZE} aria-hidden="true" />}
        </button>
      </header>
      {isAsking && (
        <aside className="tl-help" aria-label={ASSISTANT_NAME} onKeyDown={handleKeyDown}>
          <Assistant key={`${viewId}-${reconciliationId}`} viewId={viewId} reconciliationId={reconciliationId} onClose={handleClose}
            onNavigate={(nextId, nextReconciliationId) => { handleNavigate(nextId, nextReconciliationId); handleClose(); }} />
        </aside>
      )}
      <div className="tl-place">
        <h3>{view.title ?? view.label}</h3>
        {place.views.length > 1
          ? <nav aria-label={place.label}>{place.views.map(({ id, label, count }) => <button key={id} type="button" aria-current={id === viewId ? "page" : undefined} onClick={() => handleNavigate(id)}>{label}{count && <b>{count}</b>}</button>)}</nav>
          : <p>10 to 16 December, sample data</p>}
      </div>
      <div className="tl-view" key={viewId}>
        <view.Component onNavigate={handleNavigate} reconciliationId={reconciliationId}
          newPairs={newPairs} onAddPair={(pair) => setNewPairs([pair, ...newPairs])}
          newSources={newSources} onAddSource={(source) => setNewSources([source, ...newSources])} />
      </div>
    </div>
  );
}
