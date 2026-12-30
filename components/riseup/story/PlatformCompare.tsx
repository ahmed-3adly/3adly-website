import type { ReactNode } from "react";

import { LONG_TITLE } from "../sessions";

const PARTS: { name: string; iphone: ReactNode; android: ReactNode; iphoneNote: string; androidNote: string }[] = [
  {
    name: "The switch",
    iphone: <p className="ru-native" data-system="iphone"><b>Sessions</b><span>My Agenda</span></p>,
    android: <p className="ru-native" data-system="android"><b>Session</b><span>My Agenda</span></p>,
    iphoneNote: "Gray, like the switches in iOS",
    androidNote: "An outline in our own blue",
  },
  {
    name: "Long titles",
    iphone: <p className="ru-native-title">{LONG_TITLE}</p>,
    android: <p className="ru-native-title" data-cut>{LONG_TITLE}</p>,
    iphoneNote: "Shown in full",
    androidNote: "Cut after two lines",
  },
  {
    name: "Times",
    iphone: <p className="ru-native-time">4:55 PM - 5:25 PM</p>,
    android: <p className="ru-native-time">04:55 - 05:25</p>,
    iphoneNote: "Clear for everyone",
    androidNote: "Morning or evening? It did not say",
  },
];

export function PlatformCompare() {
  return (
    <div className="ru-compare">
      {PARTS.map(({ name, iphone, android, iphoneNote, androidNote }) => (
        <section key={name}>
          <h3>{name}</h3>
          <div><h4>iPhone</h4>{iphone}<p>{iphoneNote}</p></div>
          <div><h4>Android</h4>{android}<p>{androidNote}</p></div>
        </section>
      ))}
    </div>
  );
}
