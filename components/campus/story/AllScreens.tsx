"use client";

import { useRef, useState } from "react";

import { CampusPhone } from "../CampusPhone";
import { getService, SERVICES } from "../services";
import { ABOUT, type Screen, SCREEN_GROUPS, SCREENS } from "./screens";

const FIRST = SCREENS.find(({ id }) => id === "buses") ?? SCREENS[0];

export function AllScreens() {
  const [screen, setScreen] = useState<Screen>(FIRST);
  /** Opening the same screen again starts it from the beginning. */
  const [run, setRun] = useState(0);
  const phone = useRef<HTMLDivElement>(null);
  const { id, name, service } = screen;

  function handleOpen(next: Screen) {
    setScreen(next);
    setRun(run + 1);
  }

  return (
    <>
      <div className="cp-tour">
        <div>
          <div className="cp-tour-list" role="group" aria-label="Services">
            {SERVICES.map((item) => <button key={item.id} type="button" aria-pressed={item.id === service} onClick={() => handleOpen(SCREENS.find((other) => other.service === item.id) ?? FIRST)}><item.icon size={22} aria-hidden="true" />{item.name}</button>)}
          </div>
          <div className="cp-tour-text" aria-live="polite">{service ? <><h3>{getService(service).name}</h3><p>{ABOUT[service].text}</p><p>{ABOUT[service].link}</p></> : <><h3>{name}</h3><p>Here all services come together.</p></>}</div>
        </div>
        <div ref={phone}><CampusPhone key={`${id}-${run}`} {...screen} label={`${name}, working`} /></div>
      </div>
      <div className="cp-wall">
        {SCREEN_GROUPS.map((group) => (
          <section key={group.name}>
            <h3>{group.name}</h3>
            <ul>{group.screens.map((item) => (
              <li key={item.id} className="cp-shot"><div inert><CampusPhone {...item} isStill label={item.name} /></div><button type="button" className="cp-shot-open" onClick={() => { handleOpen(item); phone.current?.scrollIntoView({ block: "center" }); }}>{item.name}</button></li>
            ))}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
