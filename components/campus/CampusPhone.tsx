"use client";

import { type ComponentType, useState } from "react";
import { ChevronLeft, LayoutGrid, type LucideIcon, QrCode, Sun } from "lucide-react";

import { getBuilding } from "./campus";
import { CampusIntro } from "./CampusIntro";
import { getDish, getKitchen } from "./dining";
import { getEvent } from "./events";
import { LiveBar } from "./LiveBar";
import type { SetupStep } from "./onboarding/content";
import { Onboarding } from "./onboarding/Onboarding";
import { PhoneReminder } from "./PhoneReminder";
import { REMINDERS } from "./reminders";
import { getService, type ServiceId } from "./services";
import { Sheet } from "./Sheet";
import { CalendarSheet } from "./sheets/CalendarSheet";
import { DishSheet } from "./sheets/DishSheet";
import { DockSheet } from "./sheets/DockSheet";
import { ProblemSheet } from "./sheets/ProblemSheet";
import { SendSheet } from "./sheets/SendSheet";
import { TopUpSheet } from "./sheets/TopUpSheet";
import { type Campus, type SheetState, type Start, type Tab, useCampus, type ViewId } from "./useCampus";
import { AllView } from "./views/AllView";
import { BikeHelpView } from "./views/BikeHelpView";
import { BikesView } from "./views/BikesView";
import { BusesView } from "./views/BusesView";
import { CartView } from "./views/CartView";
import { ClinicView } from "./views/ClinicView";
import { CourseView } from "./views/CourseView";
import { CoursesView } from "./views/CoursesView";
import { DiningView } from "./views/DiningView";
import { EventsView } from "./views/EventsView";
import { EventView } from "./views/EventView";
import { FirstYearView } from "./views/FirstYearView";
import { FloorView } from "./views/FloorView";
import { KitchenView } from "./views/KitchenView";
import { LibraryView } from "./views/LibraryView";
import { MapView } from "./views/MapView";
import { OrderView } from "./views/OrderView";
import { PassView } from "./views/PassView";
import { PeopleView } from "./views/PeopleView";
import { PersonView } from "./views/PersonView";
import { PinsView } from "./views/PinsView";
import { ProfileView } from "./views/ProfileView";
import { ReceiptView } from "./views/ReceiptView";
import { RideView } from "./views/RideView";
import { ScanView } from "./views/ScanView";
import { TicketView } from "./views/TicketView";
import { TodayView } from "./views/TodayView";
import { UpdatesView } from "./views/UpdatesView";
import { WalletView } from "./views/WalletView";
import { WalkView } from "./views/WalkView";

const VIEWS: Record<ViewId, ComponentType<{ campus: Campus }>> = {
  today: TodayView, all: AllView, pass: PassView, wallet: WalletView, receipt: ReceiptView, buses: BusesView, ticket: TicketView, bikes: BikesView, scan: ScanView, bikehelp: BikeHelpView, ride: RideView, walk: WalkView, dining: DiningView, kitchen: KitchenView, cart: CartView, order: OrderView,
  events: EventsView, event: EventView, map: MapView, people: PeopleView, person: PersonView, profile: ProfileView, floor: FloorView, courses: CoursesView, course: CourseView, updates: UpdatesView, library: LibraryView, first: FirstYearView, clinic: ClinicView, pins: PinsView,
};
const TABS: { id: Tab; name: string; icon: LucideIcon }[] = [{ id: "today", name: "Today", icon: Sun }, { id: "all", name: "Services", icon: LayoutGrid }, { id: "pass", name: "Pass", icon: QrCode }];
const STEP_TITLES: Partial<Record<ViewId, string>> = { receipt: "Payment", ticket: "Your bus", ride: "Your ride", walk: "The way", cart: "Your order", order: "Your order", event: "Event", scan: "Scan a bike", bikehelp: "How bikes work", course: "Course", updates: "Updates", person: "Contact", profile: "Profile" };
const isTab = (view: ViewId) => TABS.some(({ id }) => id === view);

function getTitle({ view, id }: Campus["here"]) {
  if (view === "floor") return getBuilding(id?.split("/")[0] ?? "").name;
  if (view === "kitchen") return getKitchen(id ?? "").name;
  return STEP_TITLES[view] ?? getService(view as ServiceId).name;
}

function getSheet(campus: Campus, sheet: SheetState) {
  switch (sheet.kind) {
    case "dish": return { title: getDish(sheet.id).name, body: <DishSheet campus={campus} dish={getDish(sheet.id)} line={sheet.line} /> };
    case "topup": return { title: "Top up", body: <TopUpSheet campus={campus} missing={sheet.missing} isAtMethod={sheet.isAtMethod} /> };
    case "send": return { title: "Send money", body: <SendSheet campus={campus} /> };
    case "problem": return { title: "What went wrong?", body: <ProblemSheet campus={campus} id={sheet.id} /> };
    case "calendar": return { title: "Your phone calendar", body: <CalendarSheet campus={campus} event={getEvent(sheet.id)} /> };
    case "dock": return { title: "Where did you park?", body: <DockSheet campus={campus} /> };
  }
}

interface CampusPhoneProps extends Partial<Start> {
  label: string;
  /** Plays the opening animation before the app. */
  isOpening?: boolean;
  /** Starts with the first use of the app, at this step. */
  setup?: SetupStep;
}

export function CampusPhone({ label, moment = "bus", place = { view: "today" }, sheet: firstSheet, isOpening = false, setup, ...start }: CampusPhoneProps) {
  const campus = useCampus({ moment, place, sheet: firstSheet, ...start });
  const [hasIntro, setHasIntro] = useState(isOpening);
  const [isSettingUp, setIsSettingUp] = useState(setup !== undefined);
  const { here, sheet, note, tab, reminderId } = campus;
  const View = VIEWS[here.view];
  const isInside = !isTab(here.view);
  const open = sheet && getSheet(campus, sheet);

  return (
    <div className="cp-phone" role="group" aria-label={label}>
      {isSettingUp && setup ? <Onboarding campus={campus} firstStep={setup} onDone={() => { setIsSettingUp(false); campus.setNote("Ready. This is your day."); }} /> : <div className="cp-app" inert={open !== null || reminderId !== null}>
        {isInside && <header className="cp-bar">{campus.canGoBack && <button type="button" className="cp-round" aria-label="Back" onClick={campus.goBack}><ChevronLeft size={21} aria-hidden="true" /></button>}<h3>{getTitle(here)}</h3></header>}
        <div key={`${here.view}-${here.id ?? ""}`} className="cp-view" data-view={here.view} role="region" aria-label={isInside ? getTitle(here) : here.view} tabIndex={0}><View campus={campus} /></div>
        <LiveBar campus={campus} />
        <nav className="cp-tabs" aria-label="Campus app">{TABS.map(({ id, name, icon: Icon }) => <button key={id} type="button" aria-current={tab === id ? "page" : undefined} onClick={() => campus.openTab(id)}><Icon size={20} aria-hidden="true" />{name}</button>)}</nav>
      </div>}
      {hasIntro && <CampusIntro onSkip={() => setHasIntro(false)} />}
      {open && <Sheet key={open.title} title={open.title} shouldFocus={sheet !== firstSheet} onClose={() => campus.setSheet(null)}>{open.body}</Sheet>}
      {reminderId && <PhoneReminder campus={campus} event={getEvent(reminderId)} minutes={campus.calendar[reminderId] ?? REMINDERS[0].minutes} shouldFocus={reminderId !== start.booked?.reminderId} />}
      <p className="cp-note" role="status" data-on={note !== "" || undefined}>{note}</p>
    </div>
  );
}
