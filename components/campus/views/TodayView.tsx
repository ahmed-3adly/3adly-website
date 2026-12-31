import { Bell } from "lucide-react";

import { Avatar } from "../Avatar";
import { toClock, toInline, toMoney } from "../format";
import { PinRow } from "../PinRow";
import { getService, STUDENT } from "../services";
import { getUpdates } from "../updates";
import type { Campus } from "../useCampus";
import { NowCard } from "./NowCard";

export function TodayView({ campus }: { campus: Campus }) {
  const { now, plan, open } = campus;
  const updates = getUpdates(campus).length;

  return (
    <div className="cp-today">
      <header><button type="button" className="cp-hello" aria-label="My profile" onClick={() => open("profile")}><Avatar name={STUDENT.name} /><span><strong>Hi {STUDENT.short}</strong><small>Thu, 23 April</small></span></button><div className="cp-today-tools"><button type="button" className="cp-round cp-bell" aria-label={`Updates, ${updates}`} onClick={() => open("updates")}><Bell size={19} aria-hidden="true" />{updates > 0 && <b>{updates}</b>}</button><button type="button" className="cp-balance" onClick={() => open("wallet")}><small>Wallet</small>{toMoney(campus.balance)} EGP</button></div></header>
      <NowCard campus={campus} />
      <PinRow pins={campus.pins} onOpen={open} />
      <h4 className="cp-title">Your day</h4>
      <ol className="cp-day">
        {plan.map(({ id, service, name, start, end, detail, place }) => (
          <li key={id} data-state={end <= now ? "done" : start <= now ? "now" : "next"}>
            <button type="button" onClick={() => open(place.view, place.id)}><time>{toClock(start)}</time><span><strong>{name}</strong><small>{end <= now ? "Finished" : `${getService(service).name}, ${toInline(detail)}`}</small></span></button>
          </li>
        ))}
      </ol>
    </div>
  );
}
