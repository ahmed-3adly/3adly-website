"use client";

import type { ComponentType } from "react";
import { CalendarDays, ChevronLeft, House, LayoutGrid, type LucideIcon } from "lucide-react";

import { FilterSheet } from "./FilterSheet";
import { DetailsScreen } from "./screens/DetailsScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { MenuScreen } from "./screens/MenuScreen";
import { SeatScreen } from "./screens/SeatScreen";
import { SessionsScreen } from "./screens/SessionsScreen";
import { SESSIONS } from "./sessions";
import { useSummit, type ScreenId, type Start, type Summit } from "./useSummit";

const SCREENS: Record<ScreenId, ComponentType<{ summit: Summit }>> = { home: HomeScreen, sessions: SessionsScreen, details: DetailsScreen, seat: SeatScreen, menu: MenuScreen };
const TITLES: Partial<Record<ScreenId, string>> = { details: "Session details", seat: "Your seat", menu: "Menu" };
const TABS: { id: ScreenId; name: string; icon: LucideIcon }[] = [
  { id: "home", name: "Home", icon: House },
  { id: "sessions", name: "Sessions", icon: CalendarDays },
  { id: "menu", name: "Menu", icon: LayoutGrid },
];
const DEFAULT_START: Start = { screen: "home", sessionId: SESSIONS[0].id, sheet: "closed", day: "16" };

interface EventPhoneProps {
  label: string;
  start?: Partial<Start>;
}

export function EventPhone({ label, start }: EventPhoneProps) {
  const summit = useSummit({ ...DEFAULT_START, ...start });
  const { screen, tab } = summit;
  const Screen = SCREENS[screen];
  const title = TITLES[screen];
  const canGoBack = screen === "details" || screen === "seat";
  const isSheetOpen = summit.sheet !== "closed";

  return (
    <div className="ru-phone" role="group" aria-label={label}>
      {title && (
        <header className="ru-bar">
          {canGoBack && <button type="button" className="ru-icon" aria-label="Back" onClick={summit.goBack}><ChevronLeft size={22} aria-hidden="true" /></button>}
          <h3>{title}</h3>
        </header>
      )}
      <div key={screen} className="ru-view" data-screen={screen} tabIndex={0} role="region" aria-label={title ?? screen} inert={isSheetOpen}><Screen summit={summit} /></div>
      <nav className="ru-tabs" aria-label="App" inert={isSheetOpen}>
        {TABS.map(({ id, name, icon: Icon }) => <button key={id} type="button" aria-current={id === tab ? "page" : undefined} onClick={() => summit.openTab(id)}><Icon size={21} aria-hidden="true" />{name}</button>)}
      </nav>
      {isSheetOpen && <FilterSheet summit={summit} />}
    </div>
  );
}
