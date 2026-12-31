import { Bike, Bus, Footprints, UtensilsCrossed } from "lucide-react";

import { TODAY_NAME } from "./buses";
import { getBuilding, getFare } from "./campus";
import { toClock, toMoney, toWait } from "./format";
import type { Campus, ViewId } from "./useCampus";

/** Whatever is happening now stays above the tabs, on every screen. */
export function LiveBar({ campus }: { campus: Campus }) {
  const { ride, walk, hasArrived, order, seat, now, here, isCooking } = campus;
  const items: { view: ViewId; icon: typeof Bus; name: string; value: string }[] = [];
  if (ride) items.push({ view: "ride", icon: Bike, name: "Riding", value: `${now - ride.startedAt} min, ${toMoney(getFare(now - ride.startedAt))} EGP` });
  if (walk) items.push({ view: "walk", icon: Footprints, name: getBuilding(walk.toId).name, value: hasArrived ? "You are here" : `Walking, ${now - walk.startedAt} min` });
  if (order) items.push({ view: "order", icon: UtensilsCrossed, name: `Order ${order.number}`, value: isCooking ? `Ready in ${order.readyAt - now} min` : "Ready to pick up" });
  if (seat?.day === TODAY_NAME) items.push({ view: "ticket", icon: Bus, name: `Seat ${seat.number}`, value: seat.bus.time > now ? `Leaves in ${toWait(seat.bus.time - now)}` : `Left at ${toClock(seat.bus.time)}` });
  const others = items.filter(({ view }) => view !== here.view);
  if (others.length === 0) return null;
  return (
    <div className="cp-live">
      {others.map(({ view, icon: Icon, name, value }) => <button key={view} type="button" onClick={() => campus.open(view)}><Icon size={18} aria-hidden="true" /><span><strong>{name}</strong>{value}</span></button>)}
    </div>
  );
}
